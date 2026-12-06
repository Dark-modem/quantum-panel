package panel

import (
	"bytes"
	"crypto/ed25519"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"encoding/pem"
	"errors"
	"fmt"
	"io"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"time"
	"unicode/utf8"
)

const (
	releaseChannelCatalogEnv = "QUANTUM_CHANNEL_CATALOG_DIR"
	releaseChannelCatalogMax = 1 << 20
	channelBeta              = "beta"
)

var (
	releaseChannelVersionRE = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._+\-]{0,127}$`)
	releaseChannelCommitRE  = regexp.MustCompile(`^[0-9a-f]{40}$`)
	releaseChannelSHA256RE  = regexp.MustCompile(`^[0-9a-fA-F]{64}$`)
	releaseChannelIDRE      = regexp.MustCompile(`^[0-9a-f]{64}$`)
	releaseChannelTimeRE    = regexp.MustCompile(`^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\.[0-9]{1,9})?(Z|\+00:00)$`)
	releaseChannelCoreIDRE  = regexp.MustCompile(`^[a-z][a-z0-9_-]{0,31}$`)
)

// releaseChannelEntry is an exact reviewed artifact, not a GitHub tag hint.
// Catalog authenticity never replaces the artifact signing key used by the
// consuming role. The three receipt/approval fields are signed digest claims.
type releaseChannelEntry struct {
	Component         string `json:"component"`
	Channel           string `json:"channel"`
	OS                string `json:"os"`
	Arch              string `json:"arch"`
	Version           string `json:"version"`
	Name              string `json:"name"`
	URL               string `json:"url"`
	Commit            string `json:"commit"`
	SHA256            string `json:"sha256"`
	Signature         string `json:"signature,omitempty"`
	TestReceiptSHA256 string `json:"test_receipt_sha256"`
	ReleaseSetSHA256  string `json:"release_set_sha256"`
	ApprovalSHA256    string `json:"approval_sha256,omitempty"`
}

type releaseChannelSelector struct{ component, channel, goos, arch string }

type releaseChannelCatalog struct {
	Generation uint64
	ExpiresAt  time.Time
	entries    map[releaseChannelSelector]releaseChannelEntry
	proof      string // signing key + exact catalog bytes; refreshed at apply
}

// Select is the shared lookup for Panel, Agent, and Core. Only scripts may
// have an "any" entry; consumers must request that scope explicitly. No
// latest, cross-channel, or cross-architecture fallback is implied.
func (c *releaseChannelCatalog) Select(component, channel, goos, arch string) (releaseChannelEntry, bool) {
	e, ok := c.entries[releaseChannelSelector{component, channel, goos, arch}]
	return e, ok
}

// releaseChannelConfigured reports whether an administrator pointed this
// Panel at a catalog directory at all. Until then every endpoint keeps the
// contract it had before the catalog existed. A directory that is set but
// cannot be read is an error (loadReleaseChannelCatalog), never a reason to
// answer from the legacy path.
func releaseChannelConfigured() bool {
	return os.Getenv(releaseChannelCatalogEnv) != ""
}

// loadReleaseChannelCatalog reads the admin-provisioned files afresh. In
// particular, publisher.pem is not taken from a release, browser, or updater
// key fallback. Invalid, unconfigured, or expired catalogs return an error.
func loadReleaseChannelCatalog() (*releaseChannelCatalog, error) {
	dir := os.Getenv(releaseChannelCatalogEnv)
	if !filepath.IsAbs(dir) || filepath.Clean(dir) != dir || filepath.Dir(dir) == dir {
		return nil, errors.New("configure QUANTUM_CHANNEL_CATALOG_DIR as an absolute catalog directory")
	}
	body, sig, publisher, err := readReleaseChannelFiles(dir)
	if err != nil {
		return nil, err
	}
	publisher = bytes.TrimSpace(publisher)
	block, rest := pem.Decode(publisher)
	if block == nil || !bytes.HasPrefix(publisher, []byte("-----BEGIN PUBLIC KEY-----")) ||
		bytes.Count(publisher, []byte("-----BEGIN")) != 1 || block.Type != "PUBLIC KEY" || len(block.Headers) != 0 || len(bytes.TrimSpace(rest)) != 0 {
		return nil, errors.New("publisher.pem must contain one Ed25519 SPKI public key")
	}
	parsed, err := x509.ParsePKIXPublicKey(block.Bytes)
	key, ok := parsed.(ed25519.PublicKey)
	if err != nil || !ok {
		return nil, errors.New("publisher.pem must contain an Ed25519 SPKI public key")
	}
	if len(sig) != ed25519.SignatureSize || !ed25519.Verify(key, body, sig) {
		return nil, errors.New("release catalog signature verification failed")
	}
	c, err := parseReleaseChannelCatalog(body)
	if err != nil {
		return nil, err
	}
	h := sha256.New()
	_, _ = h.Write(key)
	_, _ = h.Write(body)
	c.proof = hex.EncodeToString(h.Sum(nil))
	return c, nil
}

func parseReleaseChannelCatalog(body []byte) (*releaseChannelCatalog, error) {
	var doc struct {
		SchemaVersion int               `json:"schema_version"`
		Generation    uint64            `json:"generation"`
		ExpiresAt     string            `json:"expires_at"`
		Entries       []json.RawMessage `json:"entries"`
	}
	if _, err := decodeReleaseChannelObject(body, &doc, "schema_version", "generation", "expires_at", "entries"); err != nil {
		return nil, fmt.Errorf("invalid release catalog: %w", err)
	}
	if doc.SchemaVersion != 1 || doc.Generation == 0 || doc.Entries == nil {
		return nil, errors.New("invalid catalog schema version, generation, or entries")
	}
	expires, err := time.Parse(time.RFC3339Nano, doc.ExpiresAt)
	if err != nil || !releaseChannelTimeRE.MatchString(doc.ExpiresAt) {
		return nil, errors.New("catalog expiration must be UTC RFC3339")
	}
	if !time.Now().Before(expires) {
		return nil, errors.New("release channel catalog has expired")
	}
	c := &releaseChannelCatalog{Generation: doc.Generation, ExpiresAt: expires.UTC(), entries: make(map[releaseChannelSelector]releaseChannelEntry, len(doc.Entries))}
	for i, data := range doc.Entries {
		var e releaseChannelEntry
		fields, err := decodeReleaseChannelObject(data, &e, "component", "channel", "os", "arch", "version", "name", "url", "commit", "sha256",
			"signature", "test_receipt_sha256", "release_set_sha256", "approval_sha256")
		if err == nil {
			err = validateReleaseChannelEntry(e, fields)
		}
		if err != nil {
			return nil, fmt.Errorf("invalid release catalog entry %d: %w", i+1, err)
		}
		selector := releaseChannelSelector{e.Component, e.Channel, e.OS, e.Arch}
		if _, duplicate := c.entries[selector]; duplicate {
			return nil, errors.New("duplicate catalog component/channel/os/arch")
		}
		c.entries[selector] = e
	}
	return c, nil
}

// encoding/json normally accepts duplicate keys and case-insensitive field
// aliases. The signed format and explicit apply bodies allow neither.
func decodeReleaseChannelObject(data []byte, dst any, allowed ...string) (map[string]bool, error) {
	d := json.NewDecoder(bytes.NewReader(data))
	if tok, err := d.Token(); err != nil || tok != json.Delim('{') {
		return nil, errors.New("expected a JSON object")
	}
	seen := make(map[string]bool, len(allowed))
	for d.More() {
		tok, err := d.Token()
		key, ok := tok.(string)
		if err != nil || !ok || !slices.Contains(allowed, key) || seen[key] {
			return nil, errors.New("unknown or duplicate JSON field")
		}
		seen[key] = true
		var raw json.RawMessage
		if err := d.Decode(&raw); err != nil || bytes.Equal(raw, []byte("null")) {
			return nil, errors.New("invalid or null JSON field")
		}
	}
	if tok, err := d.Token(); err != nil || tok != json.Delim('}') {
		return nil, errors.New("expected the end of a JSON object")
	}
	if _, err := d.Token(); err != io.EOF || !utf8.Valid(data) || json.Unmarshal(data, dst) != nil {
		return nil, errors.New("invalid JSON value or trailing data")
	}
	return seen, nil
}

func isReleaseChannel(ch string) bool {
	return ch == channelStable || ch == channelBeta || ch == channelDev
}

func validateReleaseChannelEntry(e releaseChannelEntry, fields map[string]bool) error {
	script := false
	switch e.Component {
	case "panel", "agent":
	case "panel-installer", "agent-installer", "panel-console":
		script = true
	default:
		id, core := strings.CutPrefix(e.Component, "core/")
		if !core || !releaseChannelCoreIDRE.MatchString(id) {
			return errors.New("invalid component")
		}
	}
	if !isReleaseChannel(e.Channel) || e.OS != "linux" || (e.Arch != "amd64" && e.Arch != "arm64" && !(script && e.Arch == "any")) {
		return errors.New("invalid channel, operating system, or architecture")
	}
	if !releaseChannelVersionRE.MatchString(e.Version) || (e.Component == "agent" && !agentUpdateVersionRe.MatchString(e.Version)) || !agentArtifactNameRe.MatchString(e.Name) {
		return errors.New("invalid version or asset name")
	}
	if !releaseChannelCommitRE.MatchString(e.Commit) || !releaseChannelSHA256RE.MatchString(e.SHA256) ||
		!releaseChannelSHA256RE.MatchString(e.TestReceiptSHA256) || !releaseChannelSHA256RE.MatchString(e.ReleaseSetSHA256) {
		return errors.New("invalid commit, artifact, test-receipt, or release-set digest")
	}
	if (e.Channel == channelDev && fields["approval_sha256"]) || (e.Channel != channelDev && !releaseChannelSHA256RE.MatchString(e.ApprovalSHA256)) {
		return errors.New("approval digest is required for beta/stable and forbidden for dev")
	}
	if !script || fields["signature"] {
		sig, err := base64.StdEncoding.Strict().DecodeString(e.Signature)
		if err != nil || len(sig) != ed25519.SignatureSize || base64.StdEncoding.EncodeToString(sig) != e.Signature {
			return errors.New("invalid base64 Ed25519 artifact signature")
		}
	}
	if !validReleaseChannelURL(e, script) {
		return errors.New("asset URL must identify the named GitHub release asset or a commit-pinned script")
	}
	return nil
}

func validReleaseChannelURL(e releaseChannelEntry, script bool) bool {
	if !strings.HasPrefix(e.URL, "https://") || strings.ContainsAny(e.URL, "%#?") {
		return false
	}
	u, err := url.Parse(e.URL)
	if err != nil || u.User != nil || u.Opaque != "" || u.RawPath != "" || !strings.HasPrefix(u.Path, "/") {
		return false
	}
	parts := strings.Split(strings.TrimPrefix(u.Path, "/"), "/")
	if len(parts) < 4 || parts[len(parts)-1] != e.Name {
		return false
	}
	for _, part := range parts {
		if !releaseChannelVersionRE.MatchString(part) {
			return false
		}
	}
	if u.Host == "github.com" {
		return len(parts) == 6 && parts[2] == "releases" && parts[3] == "download" && !strings.EqualFold(parts[4], "latest")
	}
	return script && u.Host == "raw.githubusercontent.com" && parts[2] == e.Commit
}
