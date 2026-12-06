package panel

import (
	"bytes"
	"context"
	"debug/elf"
	"errors"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	releaseChannelAgentOriginEnv = "QUANTUM_CHANNEL_AGENT_ORIGIN"
	releaseChannelAgentPrefix    = "channel-agent-linux-"
	releaseChannelIDLength       = 64
)

var (
	releaseChannelAgentIDRE   = regexp.MustCompile(`^agt_[0-9a-f]{12}$`)
	releaseChannelAgentNameRE = regexp.MustCompile(`^channel-agent-linux-(amd64|arm64)-(agt_[0-9a-f]{12})$`)
	releaseChannelOriginRE    = regexp.MustCompile(`^[A-Za-z0-9](?:[A-Za-z0-9.\-]{0,251}[A-Za-z0-9])?\.?$`)

	// Bound concurrent catalog artifact downloads and avoid racing replacements
	// of the staged slot when more than one operator hits Apply.
	releaseChannelAgentApplyMu sync.Mutex

	releaseChannelArtifactClient = &http.Client{
		Timeout: 45 * time.Second,
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			u := req.URL
			if len(via) >= 4 || u.Scheme != "https" || u.User != nil || u.Opaque != "" ||
				(u.Host != "release-assets.githubusercontent.com" && u.Host != "objects.githubusercontent.com") {
				return errors.New("untrusted release artifact redirect")
			}
			return nil
		},
	}
)

func releaseChannelAgentEligible(a agentRecord) bool {
	return !a.Revoked && a.Status != agentStatusRevoked && releaseChannelAgentIDRE.MatchString(a.ID) &&
		a.OS == "linux" && (a.Arch == "amd64" || a.Arch == "arm64")
}

// Caller holds agentRegMu. Return the registry failure separately from an
// absent, revoked or incompatible target.
func releaseChannelAgentLookup(id string) (agentRecord, error) {
	agents, _, err := agentRegistryLoad()
	if err != nil {
		return agentRecord{}, err
	}
	for _, a := range agents {
		if a.ID == id && releaseChannelAgentEligible(a) {
			return a, nil
		}
	}
	return agentRecord{}, nil
}

func releaseChannelAgentMatch(c *releaseChannelCatalog, s releaseChannelSelection, a agentRecord) (releaseChannelEntry, bool) {
	e, ok := c.Select("agent", s.Channel, a.OS, a.Arch)
	return e, ok && time.Now().Before(c.ExpiresAt) && c.candidate(e, a.ID).ID == s.CandidateID
}

func releaseChannelAgentRequestCanceled(w http.ResponseWriter, ctx context.Context) bool {
	if ctx.Err() == nil {
		return false
	}
	writeReleaseChannelError(w, http.StatusRequestTimeout, "E-CHANNEL-07", "Agent apply was canceled before dispatch")
	return true
}

func handleReleaseChannelAgentApply(w http.ResponseWriter, r *http.Request, data []byte) {
	s, ok := parseReleaseChannelApply(w, data)
	if !ok {
		return
	}
	id := r.PathValue("id")
	if !releaseChannelAgentIDRE.MatchString(id) {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	if !releaseChannelAgentApplyMu.TryLock() {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-07", "another Agent catalog apply is in progress")
		return
	}
	defer releaseChannelAgentApplyMu.Unlock()
	c := loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	agentRegMu.Lock()
	a, err := releaseChannelAgentLookup(id)
	agentRegMu.Unlock()
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-AGENT-06", "cannot read the agent registry")
		return
	}
	e, ok := releaseChannelAgentMatch(c, s, a)
	if !ok {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	name, stagedURL, err := releaseChannelAgentLocation(a, s)
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", err.Error())
		return
	}
	if _, err := agentUpdateVerifyKey(agentUpdatePubKeyPEM); err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "Agent artifact signing pin is unavailable")
		return
	}
	online, dispatch := agentHubOnlineFn.get(), agentHubCommandFn.get()
	if online == nil || dispatch == nil || !online(id) {
		writeReleaseChannelError(w, http.StatusConflict, "E-CHANNEL-07", "Agent is not connected; no update was queued")
		return
	}
	artifact, err := fetchReleaseChannelAgent(r.Context(), e)
	if err == nil {
		err = agentUpdateVerifyArtifact(artifact, agentUpdateRequest{Version: e.Version, URL: stagedURL, SHA256Hex: e.SHA256, Signature: e.Signature})
	}
	if err == nil {
		err = verifyReleaseChannelAgentELF(artifact, e.Arch)
	}
	if releaseChannelAgentRequestCanceled(w, r.Context()) {
		return
	}
	if err != nil {
		// Do not echo outbound URLs or transport errors containing a CDN query.
		LogSecurityAudit("agent_channel_artifact_refused", cfg.Username, ClientIP(r), "agent="+id+" channel="+s.Channel+" candidate="+s.CandidateID)
		writeReleaseChannelError(w, http.StatusBadGateway, "E-CHANNEL-06", "Agent artifact could not be downloaded and verified")
		return
	}
	// The download may be slow. Re-open the trusted snapshot and re-check
	// the registered scope immediately before publishing any bytes.
	c = loadReleaseChannelForRequest(w)
	if c == nil {
		return
	}
	agentRegMu.Lock()
	a, err = releaseChannelAgentLookup(id)
	_, matches := releaseChannelAgentMatch(c, s, a)
	var stageErr error
	if err == nil && matches && r.Context().Err() == nil {
		stageErr = stageReleaseChannelAgentArtifact(name, s.CandidateID, artifact)
	}
	agentRegMu.Unlock()
	if err != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-AGENT-06", "cannot read the agent registry")
		return
	}
	if !matches || !time.Now().Before(c.ExpiresAt) {
		refuseStaleReleaseChannelCandidate(w)
		return
	}
	if stageErr != nil {
		writeReleaseChannelError(w, http.StatusServiceUnavailable, "E-CHANNEL-05", "cannot publish the verified Agent artifact in local staging")
		return
	}
	if releaseChannelAgentRequestCanceled(w, r.Context()) {
		return
	}
	res, err := dispatch(id, agentCmdAgentUpdate, map[string]string{
		"version": e.Version, "url": stagedURL, "sha256": strings.ToLower(e.SHA256), "signature": e.Signature,
	}, agentCommandTimeout)
	if err != nil || !res.OK {
		LogSecurityAudit("agent_channel_ack_missing", cfg.Username, ClientIP(r), "agent="+id+" channel="+s.Channel+" candidate="+s.CandidateID)
		writeReleaseChannelError(w, http.StatusBadGateway, "E-CHANNEL-06", "Agent did not acknowledge queuing the update; check Agent state before retrying")
		return
	}
	LogSecurityAudit("agent_channel_queued", cfg.Username, ClientIP(r), "agent="+id+" channel="+s.Channel+" candidate="+s.CandidateID)
	writeReleaseChannelJSON(w, http.StatusAccepted, map[string]string{
		"status": "queued", "channel": s.Channel, "candidate_id": s.CandidateID, "agent_id": id,
		"note": "Agent acknowledged the command; the running version is reported after it reconnects.",
	})
}

// Never derive the Agent-facing origin from the authenticated browser's
// Host or forwarded headers. The Agent already enforces equality with its
// own enrolled HTTPS origin when it downloads the command's artifact.
func releaseChannelAgentLocation(a agentRecord, s releaseChannelSelection) (name, artifactURL string, err error) {
	raw := os.Getenv(releaseChannelAgentOriginEnv)
	u, parseErr := url.Parse(raw)
	if parseErr != nil || !strings.HasPrefix(raw, "https://") || strings.ContainsAny(raw, "?#%") || u.Hostname() == "" ||
		u.User != nil || u.Opaque != "" || (u.Path != "" && u.Path != "/") || strings.HasSuffix(u.Host, ":") ||
		(net.ParseIP(u.Hostname()) == nil && !releaseChannelOriginRE.MatchString(u.Hostname())) {
		return "", "", errors.New("configure QUANTUM_CHANNEL_AGENT_ORIGIN as the enrolled Agent HTTPS origin")
	}
	if p := u.Port(); p != "" {
		if n, err := strconv.ParseUint(p, 10, 16); err != nil || n == 0 {
			return "", "", errors.New("invalid port in QUANTUM_CHANNEL_AGENT_ORIGIN")
		}
	}
	mu.Lock()
	basePath := cfg.BasePath
	mu.Unlock()
	if !agentArtifactNameRe.MatchString(basePath) {
		return "", "", errors.New("Agent artifact serving requires a configured Panel base path")
	}
	name = releaseChannelAgentPrefix + a.Arch + "-" + a.ID
	u.Path = "/" + basePath + "/api/agent/artifact/" + name
	u.RawQuery = url.Values{"channel": {s.Channel}, "candidate_id": {s.CandidateID}}.Encode()
	return name, u.String(), nil
}

func fetchReleaseChannelAgent(ctx context.Context, e releaseChannelEntry) ([]byte, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, e.URL, nil)
	if err != nil {
		return nil, err
	}
	resp, err := releaseChannelArtifactClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK || resp.ContentLength > agentUpdateMaxArtifact {
		return nil, errors.New("artifact is unavailable or exceeds the size limit")
	}
	b, err := io.ReadAll(io.LimitReader(resp.Body, agentUpdateMaxArtifact+1))
	if err != nil || len(b) > agentUpdateMaxArtifact {
		return nil, errors.New("cannot read bounded artifact")
	}
	return b, nil
}

func verifyReleaseChannelAgentELF(artifact []byte, arch string) error {
	binary, err := elf.NewFile(bytes.NewReader(artifact))
	if err != nil {
		return errors.New("invalid Agent ELF artifact")
	}
	defer binary.Close()
	if binary.Class != elf.ELFCLASS64 || binary.Data != elf.ELFDATA2LSB ||
		(binary.OSABI != elf.ELFOSABI_NONE && binary.OSABI != elf.ELFOSABI_LINUX) ||
		(binary.Type != elf.ET_EXEC && binary.Type != elf.ET_DYN) ||
		!((arch == "amd64" && binary.Machine == elf.EM_X86_64) || (arch == "arm64" && binary.Machine == elf.EM_AARCH64)) {
		return errors.New("Agent ELF type or architecture does not match")
	}
	for _, p := range binary.Progs {
		if p.Type == elf.PT_LOAD && p.Flags&elf.PF_X != 0 && p.Off <= uint64(len(artifact)) &&
			p.Filesz <= uint64(len(artifact))-p.Off && binary.Entry >= p.Vaddr && binary.Entry-p.Vaddr < p.Filesz {
			return nil
		}
	}
	return errors.New("Agent ELF executable entry point is missing")
}

func releaseChannelAgentStageDir() string { return filepath.Join(configDir, "channel-agent-updates") }

// Stage one bounded slot per Agent/arch rather than accumulating binaries
// across releases. The fixed-size candidate ID header and bytes are replaced
// atomically together; the serving route strips the header before transfer.
func stageReleaseChannelAgentArtifact(name, candidateID string, artifact []byte) error {
	dir := releaseChannelAgentStageDir()
	if err := os.MkdirAll(dir, 0700); err != nil {
		return err
	}
	st, err := os.Lstat(dir)
	if err != nil || !st.IsDir() || st.Mode().Perm()&0077 != 0 {
		return errors.New("Agent staging directory is not private")
	}
	f, err := os.CreateTemp(dir, ".staging-*")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	defer f.Close()
	if _, err := f.WriteString(candidateID); err != nil {
		return err
	}
	if _, err := f.Write(artifact); err != nil {
		return err
	}
	if err := f.Sync(); err != nil {
		return err
	}
	if err := f.Close(); err != nil {
		return err
	}
	return os.Rename(f.Name(), filepath.Join(dir, name))
}

func handleReleaseChannelAgentArtifact(w http.ResponseWriter, r *http.Request, name string) {
	w.Header().Set("Cache-Control", "private, no-store")
	match := releaseChannelAgentNameRE.FindStringSubmatch(name)
	if match == nil {
		http.NotFound(w, r)
		return
	}
	arch, id := match[1], match[2]
	key := r.Header.Get(agentKeyHeader)
	if key == "" || r.Header.Get(agentIDHeader) != id || !isRequestHTTPS(r) {
		http.Error(w, "Agent authorization required", http.StatusForbidden)
		return
	}
	agentRegMu.Lock()
	a, err := releaseChannelAgentLookup(id)
	agentRegMu.Unlock()
	if err != nil || a.Arch != arch || !constantTimeHashEqual(a.KeyHash, agentSha256Hex(key)) {
		http.Error(w, "Agent authorization required", http.StatusForbidden)
		return
	}
	q, err := url.ParseQuery(r.URL.RawQuery)
	s := releaseChannelSelection{Channel: q.Get("channel"), CandidateID: q.Get("candidate_id")}
	if err != nil || len(q) != 2 || len(q["channel"]) != 1 || len(q["candidate_id"]) != 1 ||
		!isReleaseChannel(s.Channel) || !releaseChannelIDRE.MatchString(s.CandidateID) {
		http.NotFound(w, r)
		return
	}
	c, err := loadReleaseChannelCatalog()
	if err != nil {
		http.NotFound(w, r)
		return
	}
	e, ok := c.Select("agent", s.Channel, a.OS, arch)
	if !ok || !time.Now().Before(c.ExpiresAt) || c.candidate(e, id).ID != s.CandidateID {
		http.NotFound(w, r)
		return
	}
	dir := releaseChannelAgentStageDir()
	dirInfo, err := os.Lstat(dir)
	if err != nil || !dirInfo.IsDir() || dirInfo.Mode().Perm()&0077 != 0 {
		http.NotFound(w, r)
		return
	}
	path := filepath.Join(dir, name)
	prev, err := os.Lstat(path)
	if err != nil || !prev.Mode().IsRegular() || prev.Mode().Perm()&0077 != 0 {
		http.NotFound(w, r)
		return
	}
	f, err := os.Open(path)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	defer f.Close()
	st, err := f.Stat()
	if err != nil || !os.SameFile(st, prev) || st.Size() <= releaseChannelIDLength || st.Size() > agentUpdateMaxArtifact+releaseChannelIDLength {
		http.NotFound(w, r)
		return
	}
	var header [releaseChannelIDLength]byte
	if _, err := io.ReadFull(f, header[:]); err != nil || string(header[:]) != s.CandidateID {
		http.NotFound(w, r)
		return
	}
	size := st.Size() - releaseChannelIDLength
	w.Header().Set("Content-Type", "application/octet-stream")
	w.Header().Set("Content-Length", strconv.FormatInt(size, 10))
	_, _ = io.CopyN(w, f, size)
}
