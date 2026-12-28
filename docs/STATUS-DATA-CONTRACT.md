# Status and Display-Data Contract (Phase 1)

Status: proposal (phase 1, documentation only)
Owners: Network & Tunnel Cores, with Network/Lab Testing
Scope: the status vocabulary and the data the tunnel, core and benchmark
page skeletons may display, plus the test scenarios later phases will run.
No server test is run or implied by this document.

Canonical reference: `docs/network-lab-status-data-contract.md` (PR #40,
network lab) is the single reference for status and display data. This
document aligns to its enums and adds only the derivation, skeleton-state
and test-scenario detail below; where the two differ, PR #40 wins.

Inputs (all on `dev` unless noted): `docs/CORE-CONTRACT.md`,
`docs/API-CONTRACT-CORES-BENCHMARK-DASHBOARD.md`,
`docs/agents-topologies-tunnels-api-contract.md`,
`docs/FRONTEND2-PAGE-PLAN.md`, `docs/ctunnel-test-matrix-and-lab-plan.md`.
Where those documents already specify endpoints or fields, this contract
references them instead of restating them; it only fixes the shared status
language, the display-data rules, and the skeleton states.

## 1. One status vocabulary (canonical: PR #40)

The enums in `docs/network-lab-status-data-contract.md` §2 are canonical.
Pages and APIs use exactly these values and invent no local status
strings:

- `tunnel.status`: `unknown`, `provisioning`, `up`, `degraded`,
  `failover`, `down`, `recovering`, `disabled`
- `core.status`: `available`, `installing`, `installed`, `running`,
  `error`, `unavailable`
- `benchmark.status`: `queued`, `running`, `completed`, `partial`,
  `failed`, `not_executed`
- `failure_cause`: `link_down`, `peer_unreachable`, `process_died`,
  `panel_unreachable`, `agent_unreachable`, `auth_failed`,
  `config_invalid`, `method_unsupported`, `packet_loss_breach`,
  `jitter_breach`, `rtt_breach`, `resource_exhausted`, `timeout`,
  `unknown`; free text goes in scrubbed `failure_detail`.

Required fields and freshness follow PR #40 §2.1–§2.5: every payload
carries `observed_at` (RFC 3339 UTC) and `source`
(`agent`/`panel_probe`/`benchmark`/`lab`); `stale_after_s` is declared
per payload type (tunnel status 30 s, core status 300 s, benchmark
results show run time). Past `stale_after_s` the last value stays visible
marked stale and tunnel status falls back to `unknown`. Null is not
zero: an unmeasured metric is `null` with a reason, never `0` and never
a sentinel such as `latency_ms:-1`.

### Mapping from existing vocabularies

Existing core-health, dashboard-health and tunnel-lifecycle values map
onto the canonical enums; they are inputs to derivation, not display
strings:

| Existing value | Canonical value |
|---|---|
| lifecycle provisioning/registering; core starting | `tunnel.status=provisioning` |
| core/dashboard healthy, data plane verified | `tunnel.status=up` |
| core/dashboard degraded | `tunnel.status=degraded` (+ breach `failure_cause`) |
| backup carrying traffic | `tunnel.status=failover` |
| core unhealthy/failed; dashboard down; lifecycle error | `tunnel.status=down` (+ `failure_cause`) |
| restart/repair after down | `tunnel.status=recovering` |
| desired off; lifecycle/core stopped | `tunnel.status=disabled` |
| no/expired observation; dashboard unknown | `tunnel.status=unknown` |
| artifact present and verified | `core.status=available` |
| download/install in progress | `core.status=installing` |
| installed, not running | `core.status=installed` |
| a tunnel using the core is up/degraded/failover | `core.status=running` |
| install/runtime failure | `core.status=error` (+ `failure_cause`) |
| not present for platform/version | `core.status=unavailable` |

Derivation precedence is **observed > lifecycle > desired**: what the
agent last reported wins over provisioning state, which wins over the
`enabled` flag. A tunnel desired-on but observed-down is `down`, never
`up`. Identity: numeric tunnel ID is primary, `tunnel_key` is an alias,
legacy `at_…` appears only as `legacy_id`. Metrics (RTT, jitter, loss,
throughput) are shown only when a tunnel is `up`, `degraded` or
`failover`.

## 2. Data allowed on the skeletons

### 2.1 Never displayed, in any response or log view

- Agent key hashes, enroll-token hashes, tunnel pairing tokens.
  Enroll tokens are shown once at minting, prefix only afterwards.
- Core/engine secrets from params: schema-marked, stored 0600, stripped
  on export, redacted in per-instance logs (CORE-CONTRACT §3.2/§3.6).
- Signing-key material. Only `key_configured: boolean` is displayable.
- Panel host identity: it stays out of the UI API and out of resource
  aggregates.
- IP addresses: until a masking rule is approved, endpoints are shown
  only as datacenter/country labels. No IP address reaches the browser
  in any payload (PR #40 §4). This overrides any earlier allowance for
  operator-visible IPs.
- Artifact URLs with credentials and full checksums; at most a short
  checksum prefix for support.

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
- Endpoint locations as datacenter/country labels only (see §2.1 IP
  rule). Server names may be shown; addresses may not.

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
populated state, rendering every canonical enum value from §1
including `unknown`, `partial` and `not_executed`. Polling cadence and stale presentation are uniform
across the three pages.

- **Tunnels**: list + detail + health cards. Each row: `tunnel.status` (§1), role, core/method, both endpoint
  datacenter/country labels, counters,
  last error. Backup tunnels show weight and failover state; a backup
  that has never been observed `up` shows `unknown`, not `up`.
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

Contract assertions S1–S10 from PR #40 §5 are the acceptance mapping for
these scenarios (provisioning→up, link cut→down/failover, process
death→down/recovering, loss steps→degraded, unsupported method→partial/
not_executed with null metrics, stale→unknown, checksum mismatch→core
error, payload audit with no §2.1 fields).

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

- Each skeleton state in §3 rendered from fixture payloads (loading, empty, error, stale, populated, and every §1 enum value) in FA-RTL and EN,
  dark and light.
- Benchmark skeleton shows recommendation + approval requirement, with
  no one-click apply path.

## 5. Open questions

- IP masking rule: until the Senior Manager approves one, the §2.1
  datacenter/country-label-only rule stands (PR #40 §7.1).
- `stale_after_s` values and degraded thresholds per method vs global
  (PR #40 §7.2–§7.3); whether the benchmark `score` formula is shown.

- Envelope adoption per endpoint vs a versioned `/api/ui/v2`.
- Legacy benchmark apply/autopilot: gate or deprecate; selective FRP
  import keep or remove.
- Measurement-driver ownership (agent vs lab) and cleanup-receipt format.
- Topologies + tunnels in one tab or split (Frontend #2 decision).
- Minimum foreign-end health semantics before a core is
  benchmark-eligible (carried from CORE-CONTRACT §5).

## Appendix: evidence index

- `docs/network-lab-status-data-contract.md` (PR #40) §1–§7 — canonical
  status enums, failure-cause taxonomy, freshness, allowed/never
  display data, S1–S10 scenario assertions. Single reference per QA
  review of this document.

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
