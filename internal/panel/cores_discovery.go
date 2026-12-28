// cores_discovery.go — BACKEND-38 (UI-API-CONTRACT §2.22): discovery of
// the tunnel-engine cores published in the PUBLIC Dark-modem/quantum-cores
// repository. The repo versions each core through GitHub releases with the
// architect-fixed tag shape `<core>-v<semver>` (e.g. frp-v0.61.0) and
// assets named `<core>-<os>-<arch>.tar.gz` (os/arch use the same enums the
// engine-artifact store already enforces) plus a detached ed25519 signature
// file `<asset>.sig`. The discovery rides the SAME mechanism as the §2.20
// agent-update feed: the GitHub releases API, a 10-minute success cache /
// 1-minute failure cache, and a ?refresh=1 drop throttled to 30 s.
//
// SECURITY INVARIANT M2 UNCHANGED: a repo-sourced artifact is stored only
// after the panel downloads the exact bytes, recomputes sha256 over them
// and verifies the detached ed25519 signature against the configured
// engine-artifact key — BEFORE anything is stored or served to agents
// (finishEngineArtifactStore, shared verbatim with the manual upload
// path). Agents still download + re-verify against their build-pinned key
// on their side. Explicit signed-channel candidates use separate private
// staging: importing them must not change what a legacy agent can pick.
// The manual upload and omitted-channel repo paths stay unchanged.

package panel

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"debug/elf"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"net/url"
	"os"
	"path"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// coresReleaseAPI is the releases API of the cores repository (public —
// the mirror/token logic of getJSONAt applies unchanged). A var purely as
// a test seam: the BACKEND-39 pagination test points it at a local
// page-shaped server; production always holds the real URL.
var coresReleaseAPI = "https://api.github.com/repos/Dark-modem/quantum-cores/releases"

// coresTagRe is the ONLY release tag shape the cores feed accepts:
// `<core>-v<semver>` where the version is 2 or 3 numeric segments — the
// 3-segment semver (frp-v0.61.2) plus the CALVER form the repo actually
// publishes for udp2raw (udp2raw-v20230206.0; real-feed check 2026-11-21,
// CORES-1). The core part is lowercase with -, _ allowed (the same
// charset family as engine ids) and the version only digits+dots, so a
// parsed tag can never carry path separators, "..", "?" or spaces into a
// download URL. Non-numeric or suffixed versions (v0.61.0-rc1, vX.Y.Z)
// stay refused.
var coresTagRe = regexp.MustCompile(`^([a-z][a-z0-9_-]*)-v(\d+\.\d+(\.\d+)?)$`)

// coresNaiveTagRe is the naive core's OWN tag contract (BACKEND-47):
// `naive-v<4 numeric segments>-<build>` — the shape the real repo
// publishes (naive-v154.0.8037.49-5). Every other core keeps coresTagRe
// UNCHANGED; naive would not match it (4 segments + a build suffix).
var coresNaiveTagRe = regexp.MustCompile(`^(naive)-v(\d+\.\d+\.\d+\.\d+-\d+)$`)

// coresNaiveVersionRe splits a naive version into its four numeric
// components + the build number for ordering.
var coresNaiveVersionRe = regexp.MustCompile(`^(\d+)\.(\d+)\.(\d+)\.(\d+)-(\d+)$`)

// coresTagParts is the ONLY release-tag parser: the dedicated naive shape
// first, then the historical coresTagRe for every other core. version is
// the tag's version text WITHOUT the leading "v".
func coresTagParts(tag string) (core, version string, ok bool) {
	if m := coresNaiveTagRe.FindStringSubmatch(tag); m != nil {
		return m[1], m[2], true
	}
	if m := coresTagRe.FindStringSubmatch(tag); m != nil {
		return m[1], m[2], true
	}
	return "", "", false
}

// parseNaiveVersion decodes a naive version ("154.0.8037.49-5").
func parseNaiveVersion(v string) ([5]int, bool) {
	var nums [5]int
	m := coresNaiveVersionRe.FindStringSubmatch(v)
	if m == nil {
		return nums, false
	}
	for i := 0; i < 5; i++ {
		nums[i], _ = strconv.Atoi(m[i+1])
	}
	return nums, true
}

// compareCoreTagVersions orders two version texts for one core: naive's
// four numeric components + build number compare numerically; every other
// core keeps the historical compareVersions.
func compareCoreTagVersions(core, a, b string) int {
	if core != "naive" {
		return compareVersions("v"+a, "v"+b)
	}
	na, oka := parseNaiveVersion(a)
	nb, okb := parseNaiveVersion(b)
	if !oka || !okb {
		return compareVersions("v"+a, "v"+b)
	}
	for i := 0; i < 5; i++ {
		if na[i] != nb[i] {
			if na[i] < nb[i] {
				return -1
			}
			return 1
		}
	}
	return 0
}

// coresAssetRe matches a usable release asset: `<core>-<os>-<arch>.tar.gz`
// (the trailing .sig companion files are NOT usable artifacts — they ride
// alongside by name).
var coresAssetRe = regexp.MustCompile(`\.tar\.gz$`)

// coresReleaseAssetURL builds the canonical download URL for one asset of
// a contract-shaped tag. The tag is already coresTagRe-shaped and the
// asset name is derived from validated fields, so no request input
// reaches a URL unescaped.
func coresReleaseAssetURL(tag, asset string) string {
	return "https://github.com/Dark-modem/quantum-cores/releases/download/" + tag + "/" + asset
}

// coresReleasesFetcher is swapped in tests (never touches the network) —
// the cores twin of releasesFetcher. Handlers read through
// fetchCoresReleasesCached, so a mocked seam still exercises the cache.
var coresReleasesFetcher = fetchCoresReleasesUncached

// fetchCoresReleasesUncached walks the cores release list (same paging
// ceiling and keep-what-we-have semantics as the panel-update feed).
func fetchCoresReleasesUncached() ([]ghRelease, error) {
	var all []ghRelease
	// ponytail: 10 pages x 100 = 1000 releases ceiling; raise if the repo ever outgrows it.
	for page := 1; page <= 10; page++ {
		var rels []ghRelease
		if err := getJSONAt(coresReleaseAPI, fmt.Sprintf("?per_page=100&page=%d", page), &rels); err != nil {
			if page == 1 {
				return nil, err
			}
			break // keep what we have
		}
		all = append(all, rels...)
		if len(rels) < 100 {
			break
		}
	}
	return all, nil
}

var (
	coresRelMu    sync.Mutex
	coresRelCache []ghRelease
	coresRelErr   error
	coresRelAt    time.Time
)

// fetchCoresReleasesCached caches the cores release list for 10 minutes
// (failures for 1 minute) — the same L23 rate-limit protection the
// panel-update feed rides.
//
// GitHub rate-limit math (BACKEND-39 live-path hardening, unauthenticated
// budget = 60 requests/hour per IP on api.github.com): the discovery
// handler and the repo-resolve path share THIS ONE cache, so a polling
// panel costs at most one feed request per 10 minutes = 6/h — a tenth of
// the budget. The authenticated ?refresh=1 drop is throttled to 30 s
// (worst case 2/min by a scripting operator); once GitHub starts
// answering 403, every failure is cached for a full minute, which caps
// the sustained attempt rate at the 60/h ceiling itself — the panel
// degrades into cached errors instead of hammering. Asset downloads ride
// github.com release redirects to the asset CDN (release-assets.githubusercontent.com
// today, objects.githubusercontent.com legacy — both on the download allowlist,
// isOfficialGitHubURL), which are NOT part of the api.github.com budget, and stay
// bounded by engineArtifactMaxUpload + the downloader timeout.
func fetchCoresReleasesCached() ([]ghRelease, error) {
	coresRelMu.Lock()
	defer coresRelMu.Unlock()
	ttl := 10 * time.Minute
	if coresRelErr != nil {
		ttl = time.Minute
	}
	if !coresRelAt.IsZero() && time.Since(coresRelAt) < ttl {
		return append([]ghRelease(nil), coresRelCache...), coresRelErr
	}
	rels, err := coresReleasesFetcher()
	coresRelCache, coresRelErr, coresRelAt = rels, err, time.Now()
	return append([]ghRelease(nil), rels...), err
}

// dropCoresReleaseCache makes the next fetch hit GitHub again (Check Now),
// throttled to 30 s like the panel-update feed.
func dropCoresReleaseCache() {
	coresRelMu.Lock()
	defer coresRelMu.Unlock()
	if time.Since(coresRelAt) > 30*time.Second {
		coresRelAt = time.Time{}
	}
}

// coresReleaseCheckedAt is when the cores release list was last fetched
// (zero: never).
func coresReleaseCheckedAt() time.Time {
	coresRelMu.Lock()
	defer coresRelMu.Unlock()
	return coresRelAt
}

// coresFeedStaleAfter is the documented staleness threshold for the
// cores feed: it matches the 10-minute success cache TTL in
// fetchCoresReleasesCached, so data older than this is past the cache
// contract and the next request would refetch. Exposed on the wire as
// stale_after_seconds so clients need not hard-code it.
const coresFeedStaleAfter = 10 * time.Minute

// coresCheckedStaleness derives the additive staleness fields from a
// successful checked_at: age in whole seconds (clamped at 0 for clock
// skew) and whether that age exceeds coresFeedStaleAfter. Pure, so the
// contract is testable without waiting out the cache TTL.
func coresCheckedStaleness(checkedAt, now time.Time) (ageSeconds int64, stale bool) {
	age := now.Sub(checkedAt)
	if age < 0 {
		age = 0
	}
	return int64(age / time.Second), age > coresFeedStaleAfter
}

// coreAssetView is the wire shape of one discovered release asset
// (§2.22): the tar.gz artifacts only. os/arch parse out of the name and
// are null when the name does not carry them (honest unknown — the UI
// renders null as "—").
type coreAssetView struct {
	Name string  `json:"name"`
	Os   *string `json:"os"`
	Arch *string `json:"arch"`
	Size int64   `json:"size"`
	URL  string  `json:"url"`
}

// coreRow is the wire shape of one discovered core (§2.22). Error is
// populated when the core is discoverable but its latest release lists no
// usable artifacts (normally empty). BACKEND-43 addendum fields (all
// additive, ALWAYS present): methods is the core MANIFEST.json methods[]
// with every id normalized to a JSON string (null when the manifest does
// not publish one or is unreachable); installed_version is the newest version any enrolled
// agent reported installed ("" = none reported); outdated compares that
// against latest_version (null when either side is unknown — the §2.20
// honest-unknown rule). agents (phase 1) is the per-agent matrix behind
// that fleet aggregate: every enrolled agent with its own reported
// version/outdated (null = that agent reported nothing — never guessed),
// always an array. license/upstream (ui/ux-1 addendum, ALWAYS
// present) are the manifest's own informational lines VERBATIM
// ("" = not published / manifest unreachable — never guessed).
type coreRow struct {
	Core             string             `json:"core"`
	LatestTag        string             `json:"latest_tag"`
	LatestVersion    string             `json:"latest_version"`
	PublishedAt      string             `json:"published_at,omitempty"`
	Assets           []coreAssetView    `json:"assets"`
	Error            string             `json:"error,omitempty"`
	Methods          json.RawMessage    `json:"methods"`
	InstalledVersion string             `json:"installed_version"`
	Outdated         *bool              `json:"outdated"`
	Agents           []coreAgentVersion `json:"agents"`
	License          string             `json:"license"`
	Upstream         string             `json:"upstream"`
}

// parseCoreAssetOSArch extracts the os/arch segments from
// `<core>-<os>-<arch>.tar.gz` (right-anchored split, so core names with
// dashes keep parsing). nil pointers = the name does not carry them.
func parseCoreAssetOSArch(name string) (*string, *string) {
	base := strings.TrimSuffix(name, ".tar.gz")
	parts := strings.Split(base, "-")
	if len(parts) < 3 {
		return nil, nil
	}
	osName, archName := parts[len(parts)-2], parts[len(parts)-1]
	return &osName, &archName
}

// discoverCores groups a cores release list per core: the newest non-draft
// `<core>-v<semver>` tag wins (the contract has no prerelease concept for
// cores). nil = nothing discoverable (empty repo or no tag in the
// contract shape); rows are sorted by core name and assets by asset name
// so the answer is deterministic.
func discoverCores(rels []ghRelease) []coreRow {
	type latest struct {
		tag, ver string
		rel      *ghRelease
	}
	bests := map[string]*latest{}
	for i := range rels {
		if rels[i].Draft {
			continue
		}
		core, verText, ok := coresTagParts(rels[i].Tag)
		if !ok {
			continue
		}
		ver := "v" + verText
		cur := bests[core]
		if cur == nil || compareCoreTagVersions(core, verText, strings.TrimPrefix(cur.ver, "v")) > 0 {
			bests[core] = &latest{tag: rels[i].Tag, ver: ver, rel: &rels[i]}
		}
	}
	if len(bests) == 0 {
		return nil
	}
	cores := make([]string, 0, len(bests))
	for c := range bests {
		cores = append(cores, c)
	}
	sort.Strings(cores)
	rows := make([]coreRow, 0, len(bests))
	for _, c := range cores {
		b := bests[c]
		row := coreRow{
			Core:          c,
			LatestTag:     b.tag,
			LatestVersion: strings.TrimPrefix(b.ver, "v"),
			PublishedAt:   b.rel.PublishedAt,
			Assets:        []coreAssetView{},
		}
		for _, ga := range b.rel.Assets {
			if !coresAssetRe.MatchString(ga.Name) {
				continue // tar.gz artifacts only; the .sig companion rides by name
			}
			osName, archName := parseCoreAssetOSArch(ga.Name)
			row.Assets = append(row.Assets, coreAssetView{
				Name: ga.Name, Os: osName, Arch: archName, Size: ga.Size, URL: ga.BrowserDownloadURL,
			})
		}
		sort.Slice(row.Assets, func(i, j int) bool { return row.Assets[i].Name < row.Assets[j].Name })
		if len(row.Assets) == 0 {
			row.Error = fmt.Sprintf("latest release %s lists no <core>-<os>-<arch>.tar.gz assets", b.tag)
		}
		rows = append(rows, row)
	}
	return rows
}

// Only an explicit selector invokes strict parsing. The legacy handler
// deliberately ignores malformed refresh values, but a malformed channel
// pair must not accidentally trigger its live feed. Scan keys even when
// url.ParseQuery would drop a pair (for example an invalid value escape).
func coreChannelQueryPresent(raw string) bool {
	for _, pair := range strings.FieldsFunc(raw, func(r rune) bool { return r == '&' || r == ';' }) {
		key, _, _ := strings.Cut(pair, "=")
		if key, err := url.QueryUnescape(key); err == nil && strings.EqualFold(key, "channel") {
			return true
		}
	}
	return false
}

// handleCoresAvailable is GET /api/cores/available (§2.22). An explicit
// channel selects only that signed catalog scope. Without a channel, this
// retains the legacy GitHub feed and its best-effort manifest/status fields.
func handleCoresAvailable(w http.ResponseWriter, r *http.Request) {
	if coreChannelQueryPresent(r.URL.RawQuery) {
		if channel, invalid := releaseChannelQuery(w, r.URL.RawQuery); !invalid {
			handleCoreChannelAvailable(w, r, channel)
		}
		return
	}
	if r.URL.Query().Get("refresh") == "1" {
		dropCoresReleaseCache()
		dropCoresManifestCache()
	}
	rels, err := fetchCoresReleasesCached()
	var rows []coreRow
	if err == nil {
		rows = discoverCores(rels)
	}
	// the additive fills (methods[] + license/upstream + installed/outdated):
	// best-effort, never fatal — the endpoint's §2.22.1 honest-partial
	// contract stands
	s := meshStorePeek()
	for i := range rows {
		if entry := fetchCoresManifestCached(rows[i].Core); entry != nil {
			rows[i].Methods = entry.Methods
			rows[i].License = entry.License
			rows[i].Upstream = entry.Upstream
		}
		if s != nil {
			rows[i].InstalledVersion, rows[i].Outdated =
				coreRowInstalledOutdated(s, rows[i].Core, rows[i].LatestVersion)
			rows[i].Agents = coreRowAgentVersions(s, rows[i].Core, rows[i].LatestVersion)
		}
		if rows[i].Agents == nil {
			rows[i].Agents = []coreAgentVersion{}
		}
	}
	if rows == nil {
		rows = []coreRow{}
	}
	resp := map[string]any{"contract_version": 1, "cores": rows, "data_state": coresDataState(len(rows), err)}
	if err != nil {
		// Partial-error 200 keeps the legacy "error" string and adds the
		// standard error envelope fields (error_code/hint) so clients see
		// one error shape across cores/benchmark endpoints.
		resp["error"] = err.Error()
		resp["error_code"] = "E-UPDATE-01"
		resp["hint"] = errCatalog["E-UPDATE-01"].Hint
	} else if t := coresReleaseCheckedAt(); !t.IsZero() {
		// checked_at stays success-only; the staleness fields ride with
		// it (additive) so the UI can show data age honestly instead of
		// computing it from a bare timestamp. On failure none of the
		// four fields appear — a failed fetch must not date the data.
		resp["checked_at"] = t.Unix()
		ageSeconds, stale := coresCheckedStaleness(t, time.Now())
		resp["checked_age_seconds"] = ageSeconds
		resp["checked_stale"] = stale
		resp["stale_after_seconds"] = int64(coresFeedStaleAfter / time.Second)
	}
	writeJSON(w, resp)
}

// ---- one-agent selective FRP activation ----------------------------------

const (
	coreSelectiveProbeOp = "core.frp.selective.probe.v1"
	coreSelectiveApplyOp = "core.frp.selective.apply.v1"
	coreSelectiveCap     = "frp-single-server-exec-v1"
	coreSelectiveHeader  = "X-Quantum-Core-Grant"
	coreSelectiveMaxPack = 32 << 20 // bounded on both sides of the enrolled transport
)

var (
	coreSelectiveAgentID  = regexp.MustCompile(`^agt_[0-9a-f]{12}$`)
	coreSelectiveTunnelID = regexp.MustCompile(`^[A-Za-z0-9._-]{1,64}$`)
	coreSelectiveApplyMu  sync.Mutex
	coreScopedCommand     = func(c *agentConn, op string, p map[string]string, budget time.Duration) (agentCommandResult, error) {
		return c.command(op, p, budget, true)
	}
)

type coreSelectiveSelection struct {
	Channel   string `json:"channel"`
	Arch      string `json:"arch"`
	Candidate string `json:"candidate_id"`
}

type coreSelectiveProof struct {
	Status     string `json:"status"`
	Capability string `json:"capability"`
	AgentID    string `json:"agent_id"`
	Arch       string `json:"arch"`
	InstanceID string `json:"instance_id"`
	PID        int    `json:"pid"`
	ExecSHA    string `json:"exec_sha256"`
	Candidate  string `json:"candidate_id"`
	ArchiveSHA string `json:"archive_sha256"`
}

func (s coreSelectiveSelection) exact(c *releaseChannelCatalog) (releaseChannelEntry, bool) {
	if c == nil || !time.Now().Before(c.ExpiresAt) {
		return releaseChannelEntry{}, false
	}
	e, ok := selectCoreChannelEntry(c, "frp", s.Channel, s.Arch)
	return e, ok && c.candidate(e, "").ID == s.Candidate
}

func coreSelectiveParseProof(res agentCommandResult, agentID, arch string) (coreSelectiveProof, bool) {
	var p coreSelectiveProof
	_, err := decodeReleaseChannelObject(res.Data, &p, "status", "capability", "agent_id", "arch", "instance_id", "pid", "exec_sha256", "candidate_id", "archive_sha256")
	return p, err == nil && p.Capability == coreSelectiveCap && p.AgentID == agentID && p.Arch == arch &&
		coreSelectiveTunnelID.MatchString(p.InstanceID) && p.PID > 0 && releaseChannelIDRE.MatchString(p.ExecSHA)
}

func handleSelectiveFRPApply(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1024))
	var s coreSelectiveSelection
	_, decodeErr := decodeReleaseChannelObject(data, &s, "channel", "arch", "candidate_id")
	if err != nil || decodeErr != nil || r.URL.RawQuery != "" || r.URL.ForceQuery || !coreSelectiveAgentID.MatchString(id) ||
		!isReleaseChannel(s.Channel) || !coreChannelArchValid(s.Arch) || !releaseChannelIDRE.MatchString(s.Candidate) {
		writeReleaseChannelError(w, http.StatusBadRequest, "E-CHANNEL-01", "FRP apply requires one Agent ID and exactly channel, arch and candidate_id from discovery")
		return
	}
	if !coreSelectiveApplyMu.TryLock() {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-07", "another selective FRP activation is in progress")
		return
	}
	defer coreSelectiveApplyMu.Unlock()
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	e, ok := s.exact(c)
	if !ok {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	body, err := readCoreChannelStage(s.Candidate)
	if err != nil {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-05", "the exact FRP pack is not privately staged")
		return
	}
	key, keyErr := engineArtifactVerifyKey()
	sig, sigErr := base64.StdEncoding.Strict().DecodeString(e.Signature)
	roles := make(map[string]string, 2)
	if keyErr != nil || sigErr != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "FRP staging verification is unavailable")
		return
	}
	sha, err := verifyEngineArtifactBytes(body, key, sig, e.SHA256)
	if err != nil || inspectCoreChannelPack(body, "frp", s.Arch, roles) != nil {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-06", "the private FRP stage does not match the signed pack")
		return
	}
	out := map[string]any{"status": "staged", "active_status": coreChannelActiveUnknown, "agent_id": id,
		"core": "frp", "arch": s.Arch, "channel": s.Channel, "candidate_id": s.Candidate, "sha256": sha, "generation": c.Generation}
	staged := func(reason string) {
		out["reason"] = reason
		writeReleaseChannelJSON(w, http.StatusAccepted, out)
	}
	conn := coreSelectiveConn(id, s.Arch)
	if conn == nil || !coreStageEnrolled(id, "") {
		staged("target Linux v2 session or architecture is unknown")
		return
	}
	probe, err := coreScopedCommand(conn, coreSelectiveProbeOp, map[string]string{"agent_id": id, "arch": s.Arch}, 6*time.Second)
	before, valid := coreSelectiveParseProof(probe, id, s.Arch)
	if err != nil || !probe.OK || !valid || before.Status != "ready" || before.Candidate != "" || before.ArchiveSHA != "" {
		staged("target did not prove a supported managed FRP process and rollback pin")
		return
	}
	if r.Context().Err() != nil {
		return
	}
	if coreSelectiveConn(id, s.Arch) != conn || !coreStageEnrolled(id, "") {
		staged("target session changed during capability check")
		return
	}
	c = loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	if _, ok := s.exact(c); !ok {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	until := time.Unix(min(c.ExpiresAt.Unix(), time.Now().Add(40*time.Second).Unix()), 0)
	if time.Until(until) < time.Second {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	var token [32]byte
	if _, err := rand.Read(token[:]); err != nil {
		staged("private transfer grant could not be created")
		return
	}
	grant := &coreStageGrant{conn: conn, scope: s, token: hex.EncodeToString(token[:]), expires: until, body: body}
	coreStageGrantMu.Lock()
	coreStageCurrentGrant = grant
	coreStageGrantMu.Unlock()
	defer func() {
		coreStageGrantMu.Lock()
		coreStageCurrentGrant = nil
		coreStageGrantMu.Unlock()
	}()
	LogSecurityAudit("core_frp_selective_requested", cfg.Username, ClientIP(r), "agent="+id+" candidate="+s.Candidate)
	res, err := coreScopedCommand(conn, coreSelectiveApplyOp, map[string]string{
		"agent_id": id, "arch": s.Arch, "candidate_id": s.Candidate, "sha256": sha, "signature": e.Signature,
		"grant": grant.token, "instance_id": before.InstanceID, "previous_pid": strconv.Itoa(before.PID),
		"previous_exec_sha256": before.ExecSHA, "expires_at": strconv.FormatInt(until.Unix(), 10),
	}, time.Until(until)+12*time.Second) // wait for bounded rollback even after the fetch grant expires
	coreStageGrantMu.Lock()
	consumed := grant.consumed
	coreStageGrantMu.Unlock()
	after, valid := coreSelectiveParseProof(res, id, s.Arch)
	if err != nil || !consumed || !valid || after.Candidate != s.Candidate || after.ArchiveSHA != sha ||
		after.InstanceID != before.InstanceID || coreSelectiveConn(id, s.Arch) != conn || !coreStageEnrolled(id, "") {
		staged("no exact current-process proof from the selected Agent session")
		return
	}
	if !res.OK && after.Status == "rolled_back" && after.ExecSHA == before.ExecSHA && after.PID != before.PID {
		out["status"] = "rolled_back"
		LogSecurityAudit("core_frp_selective_rolled_back", cfg.Username, ClientIP(r), "agent="+id+" candidate="+s.Candidate)
		staged("candidate not activated; previous executable restored")
		return
	}
	if !res.OK || after.Status != "active" || after.ExecSHA != roles["frps"] ||
		(before.ExecSHA != after.ExecSHA && before.PID == after.PID) {
		staged("candidate executable and bounded health were not proved")
		return
	}
	out["status"], out["active_status"] = "active", "active"
	out["instance_id"], out["pid"], out["exec_sha256"] = after.InstanceID, after.PID, after.ExecSHA
	LogSecurityAudit("core_frp_selective_active", cfg.Username, ClientIP(r), "agent="+id+" candidate="+s.Candidate)
	writeReleaseChannelJSON(w, http.StatusOK, out)
}

// ---- explicit signed channel discovery and staging ------------------------

// Canonical quantum-cores pack IDs and the executable roles consumed by
// the corresponding drivers. Matrix and WireGuard are builtins, not packs.
var coreChannelPackRoles = map[string][]string{
	"backhaul": {"backhaul"}, "chisel": {"chisel"}, "ctunnel": {"ctunnel-engine"},
	"easytier": {"easytier-core"}, "frp": {"frpc", "frps"}, "gost": {"gost"},
	"hysteria": {"hysteria"}, "naive": {"naive"}, "rathole": {"rathole"},
	"sing-box": {"sing-box"}, "udp2raw": {"udp2raw"}, "waterwall": {"waterwall"},
	"wstunnel": {"wstunnel"}, "xray": {"xray"},
}

const coreChannelActiveUnknown = "unknown"

// A verified pack can be large. Allow one explicit import in memory at a
// time; do not queue more downloads or affect any legacy upload.
var coreChannelImportMu sync.Mutex

func coreChannelArchValid(arch string) bool { return arch == "amd64" || arch == "arm64" }

func selectCoreChannelEntry(c *releaseChannelCatalog, core, channel, arch string) (releaseChannelEntry, bool) {
	e, ok := c.Select("core/"+core, channel, "linux", arch)
	return e, ok && e.Name == core+"-linux-"+arch+".tar.gz"
}

func handleCoreChannelAvailable(w http.ResponseWriter, r *http.Request, channel string) {
	q := r.URL.Query()
	arches := q["arch"]
	for key := range q {
		if key != "arch" && strings.EqualFold(key, "arch") {
			arches = nil
			break
		}
	}
	if len(arches) != 1 || !coreChannelArchValid(arches[0]) {
		writeReleaseChannelError(w, http.StatusBadRequest, "E-CHANNEL-01", "arch must be exactly one of amd64 or arm64")
		return
	}
	arch := arches[0]
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	type coreCandidateRow struct {
		Core         string                  `json:"core"`
		Arch         string                  `json:"arch"`
		Candidate    releaseChannelCandidate `json:"candidate"`
		ActiveStatus string                  `json:"active_status"`
	}
	rows := make([]coreCandidateRow, 0, len(coreChannelPackRoles))
	for core := range coreChannelPackRoles {
		if e, ok := selectCoreChannelEntry(c, core, channel, arch); ok {
			// Agent hello and artifact/cache records do not identify the
			// executable actually running. Never infer active from them.
			rows = append(rows, coreCandidateRow{core, arch, c.candidate(e, ""), coreChannelActiveUnknown})
		}
	}
	sort.Slice(rows, func(i, j int) bool { return rows[i].Core < rows[j].Core })
	writeReleaseChannelJSON(w, http.StatusOK, map[string]any{
		"channel": channel, "generation": c.Generation, "expires_at": c.ExpiresAt, "cores": rows,
	})
}

// Detect presence, not truthiness, before either legacy source switch. A
// malformed, mixed, or query-supplied selector cannot resolve legacy latest.
func coreChannelImportRequested(r *http.Request) bool {
	isSelector := func(k string) bool {
		return strings.EqualFold(k, "channel") || strings.EqualFold(k, "candidate_id")
	}
	for k := range r.Form {
		if isSelector(k) {
			return true
		}
	}
	for k := range r.MultipartForm.File {
		if isSelector(k) {
			return true
		}
	}
	return false
}

// handleCoreChannelImport is an internal dispatch after multipart parsing,
// not an independently registered route.
func handleCoreChannelImport(w http.ResponseWriter, r *http.Request, form *multipart.Form) {
	values := form.Value
	valid := r.URL.RawQuery == "" && len(form.File) == 0 && len(values) == 5
	for _, k := range []string{"source", "channel", "candidate_id", "core", "arch"} {
		valid = valid && len(values[k]) == 1
	}
	if !valid || values["source"][0] != "repo" || !isReleaseChannel(values["channel"][0]) ||
		!releaseChannelIDRE.MatchString(values["candidate_id"][0]) || len(coreChannelPackRoles[values["core"][0]]) == 0 ||
		!coreChannelArchValid(values["arch"][0]) {
		writeReleaseChannelError(w, http.StatusBadRequest, "E-CHANNEL-01", "multipart import requires only source=repo, channel, candidate_id, core and arch from discovery")
		return
	}
	channel, id, core, arch := values["channel"][0], values["candidate_id"][0], values["core"][0], values["arch"][0]
	if !coreChannelImportMu.TryLock() {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-07", "another Core channel import is in progress")
		return
	}
	defer coreChannelImportMu.Unlock()

	loadExact := func() (releaseChannelEntry, *releaseChannelCatalog) {
		c := loadReleaseChannelForRequest(w)
		if c == nil {
			return releaseChannelEntry{}, nil
		}
		e, ok := selectCoreChannelEntry(c, core, channel, arch)
		if !ok || !time.Now().Before(c.ExpiresAt) || c.candidate(e, "").ID != id {
			refuseStaleReleaseChannelCandidate(w)
			return releaseChannelEntry{}, nil
		}
		return e, c
	}
	e, c := loadExact()
	if c == nil {
		return
	}
	key, err := engineArtifactVerifyKey()
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "Core artifact signing key is unavailable or invalid")
		return
	}
	sig, err := base64.StdEncoding.Strict().DecodeString(e.Signature)
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "Core catalog artifact signature is not valid base64")
		return
	}
	body, err := fetchCoreChannelArtifact(r.Context(), e.URL)
	if err == nil {
		_, err = verifyEngineArtifactBytes(body, key, sig, e.SHA256)
	}
	if err == nil {
		err = verifyCoreChannelPack(body, core, arch)
	}
	if err != nil {
		// Do not echo a CDN query, internal file path or artifact content.
		writeReleaseChannelError(w, http.StatusBadGateway, "E-CHANNEL-06", "Core pack could not be downloaded and verified for the selected name and architecture")
		return
	}
	if r.Context().Err() != nil {
		return
	}
	// Re-open the signed catalog after the bounded download: a stale or
	// replaced publisher proof must not result in anything persisted.
	if _, c = loadExact(); c == nil {
		return
	}
	if err := stageCoreChannelArtifact(id, body); err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "cannot persist the verified Core pack in private staging")
		return
	}
	LogSecurityAudit("core_channel_artifact_staged", cfg.Username, ClientIP(r),
		fmt.Sprintf("core=%s arch=%s channel=%s generation=%d candidate=%s", core, arch, channel, c.Generation, id))
	writeReleaseChannelJSON(w, http.StatusOK, map[string]any{
		"status": "staged", "active_status": coreChannelActiveUnknown, "channel": channel,
		"candidate_id": id, "core": core, "arch": arch, "generation": c.Generation, "sha256": e.SHA256,
	})
}

// The URL comes only from the verified catalog's exact entry. The legacy
// downloader accepts proxy mirrors and does not restrict redirects or bound
// response bytes during the download, so it must not be used for this path.
func fetchCoreChannelArtifact(ctx context.Context, rawURL string) ([]byte, error) {
	transport := http.DefaultTransport
	if base, ok := transport.(*http.Transport); ok {
		direct := base.Clone()
		direct.Proxy = nil
		direct.DisableCompression = true
		defer direct.CloseIdleConnections()
		transport = direct
	}
	client := &http.Client{
		Transport: transport, Timeout: 45 * time.Second,
		CheckRedirect: func(r *http.Request, via []*http.Request) error {
			u := r.URL
			if len(via) >= 4 || u.Scheme != "https" || u.User != nil || u.Opaque != "" ||
				(u.Host != "release-assets.githubusercontent.com" && u.Host != "objects.githubusercontent.com") {
				return errors.New("untrusted Core release asset redirect")
			}
			return nil
		},
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, rawURL, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept-Encoding", "identity")
	req.Header.Set("User-Agent", "quantum-panel-core-channel/"+panelVersion)
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK || resp.ContentLength > engineArtifactMaxUpload {
		return nil, errors.New("Core release asset response was unsuccessful or too large")
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, engineArtifactMaxUpload+1))
	if err != nil || len(body) == 0 || int64(len(body)) > engineArtifactMaxUpload {
		return nil, errors.New("Core release asset is unreadable, empty or too large")
	}
	return body, nil
}

// Inspect signed tar.gz bytes, never extract or execute them. Require the
// expected executable roles exactly once with the requested ELF64 machine.
// Limit expanded reads independently of the compressed download size.
func verifyCoreChannelPack(body []byte, core, arch string) error {
	return inspectCoreChannelPack(body, core, arch, nil)
}

// For selective FRP the expected executable digest comes from the signed
// archive itself, independently of the Agent's proof or archive digest.
func inspectCoreChannelPack(body []byte, core, arch string, digests map[string]string) error {
	gz, err := gzip.NewReader(bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer gz.Close()
	stream := &io.LimitedReader{R: gz, N: (512 << 20) + 1}
	tr := tar.NewReader(stream)
	wanted := make(map[string]bool, len(coreChannelPackRoles[core]))
	for _, role := range coreChannelPackRoles[core] {
		wanted[role] = false
	}
	machine := elf.EM_X86_64
	if arch == "arm64" {
		machine = elf.EM_AARCH64
	}
	for {
		h, err := tr.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			return err
		}
		if h.Typeflag == tar.TypeDir {
			continue
		}
		if h.Typeflag != tar.TypeReg || h.Size > 256<<20 {
			return errors.New("unsupported or oversized Core pack entry")
		}
		role := path.Base(h.Name)
		seen, required := wanted[role]
		if !required {
			continue
		}
		if seen {
			return errors.New("duplicate Core executable role")
		}
		var hdr [64]byte
		if _, err := io.ReadFull(tr, hdr[:]); err != nil {
			return err
		}
		kind := elf.Type(binary.LittleEndian.Uint16(hdr[16:]))
		if string(hdr[:7]) != "\x7fELF\x02\x01\x01" || (kind != elf.ET_EXEC && kind != elf.ET_DYN) ||
			elf.Machine(binary.LittleEndian.Uint16(hdr[18:])) != machine {
			return errors.New("Core executable role has the wrong ELF format or architecture")
		}
		if digests != nil {
			if h.Size > 64<<20 {
				return errors.New("oversized selective FRP executable")
			}
			sum := sha256.New()
			_, _ = sum.Write(hdr[:])
			if _, err := io.Copy(sum, tr); err != nil {
				return err
			}
			digests[role] = hex.EncodeToString(sum.Sum(nil))
		}
		wanted[role] = true
	}
	// Reading to EOF checks the gzip checksum and the expansion bound even
	// when tar's end-of-archive marker preceded the gzip trailer.
	if _, err := io.Copy(io.Discard, stream); err != nil || stream.N == 0 {
		return errors.New("invalid or oversized expanded Core pack")
	}
	for _, seen := range wanted {
		if !seen {
			return errors.New("missing required Core executable role")
		}
	}
	return nil
}

// ---- repo-source resolution for the legacy artifacts store (§2.22) ---------

// coresAssetDownloader is swapped in tests (prod = the generic GitHub
// release-asset downloader with its domain allow-list and mirror
// fallbacks — downloadFile).
var coresAssetDownloader = downloadFile

// pickCoreRelease resolves the release for one core: an explicit version
// (0.61.0 or v0.61.0 → tag frp-v0.61.0) must exist verbatim, otherwise
// the core's newest non-draft contract-shaped tag wins.
func pickCoreRelease(core, version string, rels []ghRelease) (string, *ghRelease, error) {
	if version != "" {
		tag := core + "-v" + strings.TrimPrefix(version, "v")
		for i := range rels {
			if rels[i].Draft {
				continue
			}
			if rels[i].Tag == tag {
				return tag, &rels[i], nil
			}
		}
		return "", nil, fmt.Errorf("no release %s in the cores repo feed", tag)
	}
	bestTag, bestVer := "", ""
	var bestRel *ghRelease
	for i := range rels {
		if rels[i].Draft {
			continue
		}
		coreName, verText, ok := coresTagParts(rels[i].Tag)
		if !ok || coreName != core {
			continue
		}
		ver := "v" + verText
		if bestTag == "" || compareCoreTagVersions(core, verText, strings.TrimPrefix(bestVer, "v")) > 0 {
			bestTag, bestVer, bestRel = rels[i].Tag, ver, &rels[i]
		}
	}
	if bestTag == "" {
		return "", nil, fmt.Errorf("no release for core %s in the cores repo feed", core)
	}
	return bestTag, bestRel, nil
}

// fetchCoreSig downloads the detached signature `<asset>.sig` of one
// release and returns the 64-byte ed25519 signature. The file may be raw
// bytes or base64 (trimmed); anything else is refused (fail-closed). The
// read is capped — a signature file is tiny by definition.
func fetchCoreSig(tag, asset string) ([]byte, error) {
	tmp, err := os.CreateTemp("", ".cores-sig-*")
	if err != nil {
		return nil, err
	}
	tmpName := tmp.Name()
	defer os.Remove(tmpName)
	if err := coresAssetDownloader(coresReleaseAssetURL(tag, asset+".sig"), tmp); err != nil {
		return nil, fmt.Errorf("cannot fetch the detached signature %s.sig: %w", asset, err)
	}
	tmp.Close()
	f, err := os.Open(tmpName)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	data, err := io.ReadAll(io.LimitReader(f, 1<<20))
	if err != nil {
		return nil, err
	}
	// Raw 64 bytes FIRST — a raw signature may legitimately END in a
	// whitespace-valued byte, so nothing may be trimmed before this check.
	// Then the trailing-newline case (65 raw bytes), then base64.
	if len(data) == 64 {
		return data, nil
	}
	line := strings.TrimSpace(string(data))
	if len(line) == 64 {
		return []byte(line), nil
	}
	sig, err := base64.StdEncoding.DecodeString(line)
	if err != nil || len(sig) != 64 {
		return nil, errors.New("signature file is neither raw 64-byte ed25519 nor base64 of it")
	}
	return sig, nil
}

// resolveCoreArtifactFromRepo implements the source=repo arm of
// POST /api/mesh/engines/artifacts (§2.22): resolve the release + the
// arch-resolved asset from the cores feed, download the asset and its
// detached signature, verify sha256 + ed25519 over the exact bytes
// (finishEngineArtifactStore — the SAME M2 tail the manual upload runs),
// then store exactly like an upload. The download name is derived; the
// signature and the bytes always come from the release.
func resolveCoreArtifactFromRepo(w http.ResponseWriter, r *http.Request, engine, version, goos, goarch, name, sigB64 string) {
	// Strict form: on this path the operator names the core (+optional
	// version/arch) — the bytes, the signature and the download name come
	// from the release. Anything else is refused before any fetch.
	switch {
	case !engineArtifactEngineRe.MatchString(engine):
		writeAPIError(w, r, "E-IN-06", "invalid engine id (lowercase letters, digits, -, _; starts with a letter)")
		return
	case !engineArtifactArchValid[goarch]:
		writeAPIError(w, r, "E-IN-06", "unsupported goarch (amd64, arm64, arm, 386)")
		return
	case !engineArtifactOSValid[goos]:
		writeAPIError(w, r, "E-IN-06", "unsupported goos (linux)")
		return
	case name != "":
		writeAPIError(w, r, "E-IN-06", "download name is derived automatically for repo-sourced artifacts")
		return
	case sigB64 != "":
		writeAPIError(w, r, "E-IN-06", "the signature comes from the release's detached .sig asset — do not send one")
		return
	case version != "" && !engineArtifactVersionRe.MatchString(version):
		writeAPIError(w, r, "E-IN-06", "invalid version tag")
		return
	}
	if r.MultipartForm != nil && len(r.MultipartForm.File["file"]) > 0 {
		writeAPIError(w, r, "E-IN-06", "source=repo takes no file field — the artifact is downloaded from the release")
		return
	}
	// The M2 key gate comes BEFORE any download work: a misconfigured
	// engine-artifact key fails fast with the fix-carrying message.
	key, err := engineArtifactVerifyKey()
	if err != nil {
		writeAPIError(w, r, "E-ENG-03", err.Error())
		return
	}

	rels, err := fetchCoresReleasesCached()
	if err != nil {
		writeAPIError(w, r, "E-UPDATE-01", "cores release feed: "+err.Error())
		return
	}
	tag, rel, perr := pickCoreRelease(engine, version, rels)
	if perr != nil {
		writeAPIError(w, r, "E-IN-04", perr.Error())
		return
	}
	asset := engine + "-" + goos + "-" + goarch + ".tar.gz"
	url := ""
	listed := false
	for _, ga := range rel.Assets {
		if ga.Name == asset {
			listed = true
			url = ga.BrowserDownloadURL
			break
		}
	}
	if !listed {
		writeAPIError(w, r, "E-IN-04", fmt.Sprintf("release %s has no %s asset", tag, asset))
		return
	}
	if url == "" {
		url = coresReleaseAssetURL(tag, asset) // listed without a URL: canonical form
	}

	if err := os.MkdirAll(engineArtifactDir(), 0o700); err != nil {
		writeAPIError(w, r, "E-SYS-01", "cannot create engine-artifacts dir: "+err.Error())
		return
	}
	tmp, err := os.CreateTemp(engineArtifactDir(), ".repo-*")
	if err != nil {
		writeAPIError(w, r, "E-SYS-01", "cannot create temp file: "+err.Error())
		return
	}
	tmpName := tmp.Name()
	cleanup := true
	defer func() {
		if cleanup {
			_ = os.Remove(tmpName)
		}
	}()
	if err := tmp.Chmod(0o600); err != nil {
		writeAPIError(w, r, "E-SYS-01", "cannot chmod temp file: "+err.Error())
		return
	}
	if err := coresAssetDownloader(url, tmp); err != nil {
		tmp.Close()
		writeAPIError(w, r, "E-UPDATE-02", "cores asset download: "+err.Error())
		return
	}
	_ = tmp.Close() // downloadFile closes on success too; double close is a no-op error
	fi, err := os.Stat(tmpName)
	if err != nil {
		writeAPIError(w, r, "E-SYS-01", "cannot stat downloaded artifact: "+err.Error())
		return
	}
	if fi.Size() == 0 {
		writeAPIError(w, r, "E-IN-01", "downloaded artifact is empty")
		return
	}
	if fi.Size() > engineArtifactMaxUpload {
		writeAPIError(w, r, "E-IN-01", "artifact too large (limit "+strconv.FormatInt(engineArtifactMaxUpload>>20, 10)+" MiB)")
		return
	}
	sig, serr := fetchCoreSig(tag, asset)
	if serr != nil {
		if strings.HasPrefix(serr.Error(), "cannot fetch") {
			writeAPIError(w, r, "E-UPDATE-02", serr.Error())
			return
		}
		writeAPIError(w, r, "E-IN-06", serr.Error())
		return
	}

	// The tag is authoritative for the stored version (an explicit version
	// was already normalized into it by pickCoreRelease).
	version = strings.TrimPrefix(tag, engine+"-v")
	storeName := engine + "-" + version + "-" + goos + "-" + goarch + ".tar.gz"
	if finishEngineArtifactStore(w, r, tmpName, engine, version, goos, goarch, storeName, key, sig,
		map[string]any{"source": "repo", "tag": tag}) {
		cleanup = false
	}
}

// coresDataState mirrors the dashboard skeleton contract for the cores
// feed: "error" when discovery failed (never an empty-looking success),
// "empty" when the feed answered with no cores, otherwise "ready".
func coresDataState(rowCount int, err error) string {
	if err != nil {
		return "error"
	}
	if rowCount == 0 {
		return "empty"
	}
	return "ready"
}
