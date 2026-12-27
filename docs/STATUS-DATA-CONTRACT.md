# Status and Display-Data Contract (Phase 1)

Status: proposal (phase 1, documentation only)
Owners: Network & Tunnel Cores, with Network/Lab Testing
Scope: the status vocabulary and the data the tunnel, core and benchmark
page skeletons may display, plus the test scenarios later phases will run.
No server test is run or implied by this document.

Inputs (all on `dev`): `docs/CORE-CONTRACT.md`,
`docs/API-CONTRACT-CORES-BENCHMARK-DASHBOARD.md`,
`docs/agents-topologies-tunnels-api-contract.md`,
`docs/FRONTEND2-PAGE-PLAN.md`, `docs/ctunnel-test-matrix-and-lab-plan.md`.
Where those documents already specify endpoints or fields, this contract
references them instead of restating them; it only fixes the shared status
language, the display-data rules, and the skeleton states.

## 1. One status vocabulary

Today three vocabularies coexist: core health
(`starting|healthy|degraded|unhealthy|stopped|failed`, CORE-CONTRACT §3.4),
dashboard health (`healthy|degraded|down|unknown`, API-CONTRACT §3.4) and
tunnel lifecycle (`provisioning→registering→active`, plus
`stopped|error|deleting`, agents-topologies-tunnels §5). The skeletons use
exactly one display vocabulary, mapped as follows:

| Display state | Meaning | Sources |
|---|---|---|
| `starting` | Desired on, not yet proven working | lifecycle provisioning/registering; core starting |
| `healthy` | Observed working within thresholds | core healthy; dashboard healthy |
| `degraded` | Working, but a threshold or redundancy is lost | core/dashboard degraded |
| `unhealthy` | Observed not working | core unhealthy/failed; dashboard down; lifecycle error |
| `stopped` | Desired off, or observed stopped | core stopped; lifecycle stopped; `enabled:false` |
| `unknown` | No fresh observation | dashboard unknown; stale/missing heartbeat |

Rules:

- Every status carries `state`, a machine-readable `reason_code`, a human
  `detail`, and `observed_at` (RFC 3339). Lifecycle phase is shown beside
  the state, never instead of it.
- Display precedence is **observed > lifecycle > desired**: what the agent
  last reported wins over provisioning state, which wins over the
  `enabled` flag. A tunnel desired-on but observed-down shows
  `unhealthy`, not `active`.
- `unknown` is honest and first-class. Stale data shows its age; a feed
  failure never renders as an empty list or as `healthy`.
- No sentinel values in display data (`latency_ms:-1` and friends are
  replaced by `null` + `unknown`). Absent metrics are unknown, never 0.
- Identity: numeric tunnel ID is primary, `tunnel_key` is an alias, legacy
  `at_…` appears only as `legacy_id`.

## 2. Data allowed on the skeletons

### 2.1 Never displayed, in any response or log view

- Agent key hashes, enroll-token hashes, tunnel pairing tokens.
  Enroll tokens are shown once at minting, prefix only afterwards.
- Core/engine secrets from params: schema-marked, stored 0600, stripped
  on export, redacted in per-instance logs (CORE-CONTRACT §3.2/§3.6).
- Signing-key material. Only `key_configured: boolean` is displayable.
- Panel host identity: it stays out of the UI API and out of resource
  aggregates.

### 2.2 Allowed, with the honesty rules of §1

- Core catalog: core id, latest/installed version, `outdated` (nullable),
  license, upstream, platforms, typed methods
  (`{id, name, layer, transport, ipver, engine}`, `methods_schema: 1`).
- Per-agent core state: `agent_id, installed_version, outdated, active`
  where `active` is `null` until the agent reports a running executable;
  it is never inferred from installation. Fleet aggregates must not mask
  per-agent state.
- Tunnel state: desired config summary (engine, method, endpoints by
  server name), lifecycle phase, observed health, wire/payload counters
  with known-flags, uptime, restart count, typed last error.
- Benchmark: capability, run phase, per-method results
  (`rtt_ms, loss_pct, jitter_ms, throughput_mbps, score, status, error`),
  `cleanup_confirmed`, and a recommendation with rationale and the run it
  is based on.
- IP addresses already present in current models (`public_ip`,
  topology local/remote IPs) may be shown to operators; they are not
  secrets, but they are never joined with tokens or key material in one
  payload.

### 2.3 Product rules the skeletons must encode

- Benchmark only recommends. Applying a method requires employer
  approval relayed by the Senior Manager (`approval_id`); the UI never
  presents apply as one-click, and autopilot is removed or notify-only.
- Only ctunnel is in scope for new managed work. Other cores may appear
  in the catalog; enabling them shows `can_enable:false` with a
  `block_reason` until their turn in the CORE-CONTRACT roadmap.
- Envelope for new/changed endpoints:
  `{contract_version, generated_at, data, meta:{source, age_ms}}` with
  `source: live|cached|saved|legacy`; errors as
  `{code, message, field?, detail?}`. Timestamps are RFC 3339 only.

## 3. Skeleton states per page

Every skeleton renders all of: loading, empty (genuinely none), error
(feed/API failure, distinct from empty), stale (data + age), and the
populated state. Polling cadence and stale presentation are uniform
across the three pages.

- **Tunnels**: list + detail + health cards. Each row: display state
  (§1), lifecycle phase, engine/method, both endpoint servers, counters,
  last error. Backup tunnels show weight and failover state; a backup
  that has never been observed healthy shows `unknown`, not `healthy`.
- **Cores**: catalog list + detail, artifacts and checker cards,
  per-agent installed/active matrix, coverage warnings (e.g. missing
  arm64, missing panel template), `key_configured`. ctunnel is always
  present in the engine list with its image route.
- **Benchmark**: wizard + history. Until an agent measurement driver
  with cleanup receipts exists, the skeleton renders capability and
  refusal states honestly (`active_measurement_supported:false`,
  `E-BENCH-07`) and history only — never fabricated results. A run is
  async (`202 {run_id, phase:"queued"}`) once measurement exists.

## 4. Test scenarios for later phases (planned, not run)

No server test runs in phase 1. These scenarios are prepared now so later
phases execute them unchanged, through the readiness checklist before any
costly Iran/foreign server is requested.

### 4.1 Contract tests (no servers needed)

- Golden JSON payload tests for every skeleton endpoint, including
  `unknown`/stale/error envelopes and nullable fields.
- Refusal paths: benchmark run without capability (`E-BENCH-07`), apply
  without approval (`E-BENCH-08`), enable of a non-ctunnel core
  (`can_enable:false`), strict decoders rejecting unknown fields.
- Secret-leak tests: no key hash, token, pairing token or params secret
  in any skeleton payload or log view; export stripping verified.
- Status mapping tests: every lifecycle/health input maps to exactly one
  display state; precedence observed > lifecycle > desired.
- ctunnel always present in the engine list; feed failure renders error,
  not empty.

### 4.2 Lab scenarios (later phases, checklist-gated)

From the ctunnel test matrix, per method, both directions, at least
three repetitions, median + spread:

- P0: establishment time/failure cause; up/down throughput vs the panel
  number (differences over 15% explained); ping/jitter idle and
  saturated; packet loss idle and loaded, independently verified;
  benchmark recommendation vs independent winner.
- P1: full path cut; ctunnel process death; panel/agent death; backup
  switch and failback without flapping; stepped loss 1/5/10%; added
  delay/jitter accuracy.
- P2: soak; CPU/RAM/overhead vs manifest; multi-tunnel interference;
  server reboot recovery.
- Cheap netem/container simulation first; pinned versions/commits;
  per-run report in the matrix format; unrun tests reported as unrun
  with the reason, never as passed.

### 4.3 Display verification

- Each skeleton state in §3 rendered from fixture payloads (loading,
  empty, error, stale, populated, degraded, unknown) in FA-RTL and EN,
  dark and light.
- Benchmark skeleton shows recommendation + approval requirement, with
  no one-click apply path.

## 5. Open questions

- Envelope adoption per endpoint vs a versioned `/api/ui/v2`.
- Legacy benchmark apply/autopilot: gate or deprecate; selective FRP
  import keep or remove.
- Measurement-driver ownership (agent vs lab) and cleanup-receipt format.
- Topologies + tunnels in one tab or split (Frontend #2 decision).
- Minimum foreign-end health semantics before a core is
  benchmark-eligible (carried from CORE-CONTRACT §5).

## Appendix: evidence index

- `docs/CORE-CONTRACT.md` §1.3, §2, §3.2, §3.4–§3.9, §5 — driver
  contract, ctunnel gaps, health/metrics/logs/errors, testing bar.
- `docs/API-CONTRACT-CORES-BENCHMARK-DASHBOARD.md` §1–§4 — cores and
  benchmark endpoints/fields, honest unknowns, envelope, refusals,
  golden-payload tests, open ownership questions.
- `docs/agents-topologies-tunnels-api-contract.md` §2, §5, §6 — tunnel
  lifecycle, identity, token/secret handling, display precedence
  proposal.
- `docs/FRONTEND2-PAGE-PLAN.md` §2–§4, §6–§7 — page skeletons, states,
  recommend-only benchmark UI, UI test inventory.
- `docs/ctunnel-test-matrix-and-lab-plan.md` §2–§3 — P0/P1/P2 lab
  scenarios, readiness checklist, report format.

Not verified: live endpoint behaviour against these contracts, UI test
results, and any server/lab measurement. None was run for this document.
