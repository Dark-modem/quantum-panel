# Cores, benchmark, and dashboard API — phase-0 map and contract proposal

Status: **proposal only**. This document maps the panel-side code that exists on
`dev` at `ed54b43f3878dc8060ccf383cbed2680596436dd` and proposes the contract
to freeze before implementation. It changes no behavior.

Scope and ownership (Backend Go #2): the panel-side **cores** APIs, the
**benchmark** logic and APIs, and the **dashboard** APIs in `quantum-panel`.
The tunnel cores themselves belong to the network/core specialist; agents,
topologies, and tunnels belong to Backend Go #1. Two product rules frame
everything below:

1. Only **ctunnel** is in scope for new managed work until it is fully tested;
   other cores are added one by one afterwards. The code already encodes this
   as `store.NewManagedCore = "ctunnel"` (`internal/store/models.go:18`) and
   `requireNewManagedCore` (`internal/panel/uiapi.go:43`).
2. A benchmark only **recommends** a method. Applying the winning method
   requires employer approval, relayed through the senior manager. No
   benchmark path may switch a live carrier on its own authority.

All routes below sit under the configured base path (`base` in
`internal/panel/main.go`); paths are written without that prefix.

## 1. What exists today

### 1.1 Cores

| Route | Handler | Notes |
| --- | --- | --- |
| `GET /api/cores/available` | `handleCoresAvailable` (`cores_discovery.go:351`) | Two modes, see below. Auth required. `?refresh=1` drops the release and manifest caches. |
| `GET /api/cores/available?channel=<c>&arch=<amd64\|arm64>` | `handleCoreChannelAvailable` (`cores_discovery.go:592`) | Signed release-channel catalog mode; strict query validation. |
| `POST /api/cores/frp/agents/{id}/apply` | `handleSelectiveFRPApply` (`cores_discovery.go:443`) | Legacy one-agent selective FRP activation. Auth + CSRF. |
| `GET /api/agent/core-staged/{candidate}` | `handleSelectiveFRPStageGet` | Agent-facing staged-pack download; rate-limited, no session auth (grant header instead). |
| `GET /api/ui/engines` and `GET /api/mesh/engines` | `handleEngineTab` (`engineartifacts.go:157`) | Artifacts, per-agent engine catalog, enabled counts, coverage warnings, `key_configured`. |
| `GET /api/ui/engines/artifacts`, `GET /api/mesh/engines/artifacts` | `handleEngineArtifactList` | Signed artifact store listing. |
| `POST /api/ui/engines/artifacts`, `POST /api/mesh/engines/artifacts` | `handleEngineArtifactUpload` | Upload, or import from the cores repo with `source=repo` (`resolveCoreArtifactFromRepo`, `cores_discovery.go:946`), behind the verify-then-store gate. Auth + CSRF. |
| `DELETE /api/mesh/engines/artifacts/{id}` | `handleEngineArtifactDelete` | No `/api/ui` alias for delete. Auth + CSRF. |
| `GET /api/ui/engines/keysnippet`, `GET /api/mesh/engines/keysnippet` | `handleEngineKeySnippet` | Signing-key snippet for operators. |
| `GET /api/ui/engines/templates`, `GET /api/mesh/engines/templates` | `handleEngineTemplates` (`enginetemplates.go:504`) | Engine parameter templates. |
| `GET /api/ui/agents/{id}/engines` | `handleUIAgentEngines` | Per-agent engine rows (`uiEngineList`, `uiapi.go:120`). |
| `POST /api/ui/agents/{id}/engines/{engine}/enable` / `disable` | `handleUIEngineEnable` / `handleUIEngineDisable` | Enable is gated to ctunnel for new work (`E-ENGINE-UNTESTED`). Auth + CSRF. |
| `GET /api/agent/engine-artifacts`, `GET /api/agent/engine-artifacts/file/{name}` | `handleEngineManifest`, `handleEngineManifestFile` | Agent-facing signed manifest and file delivery; rate-limited, no session auth. |
| `POST /api/mesh/agents/{id}/engine-catalog` | `handleMeshAgentCatalog` | Agent hello-catalog ingestion (params schemas). Auth + CSRF. |

Legacy discovery shape (`coreRow`, `cores_discovery.go:246`): one row per core
discovered from `Dark-modem/quantum-cores` releases (`<core>-v<semver>` tags,
newest non-draft wins), with `core`, `latest_tag`, `latest_version`,
`published_at`, `assets[]` (`name`, `os`, `arch`, `size`, `url`; os/arch are
`null` when the asset name does not carry them), `error`, and the additive
always-present fields `methods` (the core `MANIFEST.json` `methods[]`
**verbatim**, `null` when unpublished/unreachable), `installed_version`
(newest version any enrolled agent reported, `""` = none), `outdated`
(`null` when either side is unknown), `license`, and `upstream`. The envelope
is `{cores, checked_at?}` or `{cores: null, error}` on feed failure — still
HTTP 200. Caching is 10 min / 1 min with a 30 s refresh throttle.

Channel mode shape is different: `{channel, generation, expires_at, cores[]}`
where each row is `{core, arch, candidate, active_status}` and
`active_status` is honestly `unknown` because hello/artifact records do not
identify the running executable.

Manifest handling (`cores_manifest.go`) joins `MANIFEST.json` methods into the
method board; method identity is the manifest `name` (the driver-consumable
spelling), falling back to the verbatim `id` text, because live manifests
publish numeric ids. Engine/core aliases (`wst`↔`wstunnel`,
`singbox`↔`sing-box`) live in `coresEngineAlias`.

### 1.2 Benchmark

| Route | Handler | Notes |
| --- | --- | --- |
| `GET /api/benchmark` | `handleBenchmarkGet` (`benchmark.go:763`) | Saved legacy carrier report; **runs a benchmark if none is saved**. |
| `POST /api/benchmark/run` | `handleBenchmarkRun` (`benchmark.go:772`) | Synchronous legacy carrier probe; malformed JSON is ignored. |
| `POST /api/benchmark/apply` | `handleBenchmarkApply` (`benchmark.go:782`) | Switches the active carrier. Auth + CSRF. |
| `POST /api/benchmark/autopilot` | `handleBenchmarkAutoPilot` (`benchmark.go:809`) | Enables automatic carrier switching on a loss threshold. Auth + CSRF. |
| `POST /api/benchmark/pair-run` | `handleBenchmarkPairRun` (`benchmark_pair.go:200`) | Validates the pair, then always refuses: `503 E-BENCH-07`. |
| `GET /api/benchmark/pair` | `handleBenchmarkPairGet` (`benchmark_pair.go:235`) | Pair run state/history; `active_measurement_supported: false`. |
| `POST /api/benchmark/pair-stop` | `handleBenchmarkPairStop` | Stop a recorded run. Auth + CSRF, strict body. |
| `POST /api/benchmark/pair-clear` | `handleBenchmarkPairClear` | Clear a terminal run view. Auth + CSRF, strict body. |
| `GET /api/benchmark/method-board?iran=<agent>&kharej=<agent>` | `handleMethodBoard` (`methodboard.go:363`) | Read-only historical board; `run=1` is refused with `405 E-BENCH-07`. |

Adjacent, boundary to confirm: `GET/POST /api/perf`, `GET/POST /api/pathtest`,
`GET /api/optimization/kernel`, and `GET /api/overnight/checker` are
measurement-adjacent surfaces that currently sit outside the benchmark
namespace.

Legacy carrier benchmark (`benchmark.go`): probes direct/GRE, FOU, WSS,
backhaul, and FRP candidates against a target host (TCP, TLS, and ping
probes), scores each `carrierMetric` (`avg_rtt_ms`, `min_rtt_ms`,
`max_rtt_ms`, `packet_loss`, `jitter_ms`, `score` 0–100, `status`,
`is_active`, `is_recommended`), and persists a `benchmarkReport`
(`timestamp`, `duration_sec`, `target_host`, `target_role`, `peer_url`,
`peer_internal_ip`, `active_carrier`, `best_carrier`, `auto_pilot`,
`metrics[]`) to `benchmark_report.json`. `benchmarkRunRequest` accepts
arbitrary `target_host` and per-carrier ports.

Pair benchmark (`benchmark_pair.go`, `benchmark_pair_lifecycle.go`): the
management-plane coordinator for the two-datacenter case. `pairRequest` is
strictly decoded (8 KiB cap, unknown fields rejected) and validated:
`topology_id`, distinct `iran_server`/`foreign_server` that both belong to
that enabled topology, distinct enrolled `iran_agent`/`foreign_agent`, and
`engines` exactly `["ctunnel"]`, plus optional `methods`. The lifecycle code
(journal, leases, ownership fences, cleanup receipts, ranking in
`assessPair`/`rankPair`) exists, but there is **no measurement driver**:
stock agents expose no opted-in, resource-scoped measurement or cleanup
receipt, so `pair-run` deliberately refuses and the method board is
history-only. Legacy pair history is imported as unverified.

### 1.3 Dashboard

Three overlapping snapshots exist:

| Route | Handler | Shape |
| --- | --- | --- |
| `GET /api/dashboard` | `handleDashboard` (`dashboard.go:37`) | Legacy host/tunnel snapshot: `online`, `health`/`health_state`, `peer_count`, `peers`, `ping_ok`, `ping`, `icmp_filtered`, `reasons`, `latency_ms`, `latency_kind`, `snapshot_age_ms`, `snapshot_at`, `role`, `remote_pub`, `active_engine`, `active_carrier`, `auto_failover`, `last_error`, `gre`, `frp`, `traffic`, `history`, `server_traffic`, `server_connections`, `server_history`, `counters_at`, `main_name`, `uptime`, `system`, `conns`, `bagher`, `matrix`, `xray`, `checked`. |
| `GET /api/ui/overview` | `uiOverviewServe` (`overview.go:13`) | Store aggregate: `generated_at` (unix seconds), `cached`, `counts` (datacenters/servers/agents/topologies/tunnels), `resources` (agent cpu/mem/disk aggregates), `host`, `traffic` (`today`/`7d`/`30d`/`per_datacenter`), `alerts.open`, `pending_confirmations`, `certificate`. |
| `GET /api/mesh/overview`, alias `GET /api/ui/mesh/overview` | `handleMeshOverview` (`meshapi.go:236`) | Raw entity lists: `datacenters`, `servers`, `topologies` (with `members`, `tunnel_count`), `agents`. |

`GET /api/status`, `GET /api/ui/session`, `GET /api/ui/traffic-series`, and
`GET /api/history` feed dashboard-adjacent widgets. Unavailable values are
`null` and rendered as N/A; the panel host's own identity is deliberately
absent from the UI API.

### 1.4 Cross-cutting conventions today

- Auth: session auth on operator routes; CSRF on mutations. Agent-facing
  artifact/manifest routes are rate-limited without session auth.
- Payloads are mostly untyped `map[string]any`; only cores rows, benchmark
  report/metrics, and pair request/results have named structs.
- Errors use several helpers and code families (`E-ACTION-*`, `E-BENCH-*`,
  `E-CARRIER-*`, `E-CHANNEL-*`, `E-ENGINE-UNTESTED`, `E-IN-*`, `E-SYS-*`)
  with no single catalogue in the repo.
- Timestamps mix RFC 3339 strings, unix seconds, and unix milliseconds.
- The referenced `UI-API-CONTRACT.md` is not in this repository; `docs/`
  contains only `ENGINE-ARTIFACTS.md`. The route surface is guarded by
  `routes_test.go` (golden parity), but payload shapes are not.

## 2. Gaps and breakages

Severity: **blocker** = prevents the scoped feature; **major** = wrong or
unsafe behavior against the product rules; **minor** = contract debt.

1. **Blocker — pair benchmark cannot measure.** `POST /api/benchmark/pair-run`
   validates and then always returns `503 E-BENCH-07`
   (`benchmark_pair.go:200`); `GET /api/benchmark/pair` reports
   `active_measurement_supported: false`; the method board refuses `run=1`
   (`methodboard.go:363`). Tunnel creation therefore has no working
   method-comparison benchmark yet. The missing piece is an agent-side,
   opted-in, resource-scoped measurement driver with cleanup receipts —
   panel-side lifecycle/ranking code already exists.
2. **Major — legacy benchmark can apply and auto-apply.** `POST
   /api/benchmark/apply` switches the carrier and `POST
   /api/benchmark/autopilot` enables automatic switching, with no employer
   approval gate. That contradicts the recommend-only rule. Until the pair
   benchmark lands, these endpoints need an explicit approval requirement or
   deprecation, decided by the senior manager.
3. **Major — `GET /api/benchmark` has side effects.** With no saved report it
   runs probes (`benchmark.go:763`). A read must not generate load; return
   the saved report or an honest empty state.
4. **Major — legacy run input is unvalidated.** `POST /api/benchmark/run`
   ignores malformed JSON and accepts arbitrary `target_host`/ports
   (`benchmark.go:61`, `benchmark.go:772`), unlike the strict pair decoder.
   It is also synchronous with no `run_id`, progress, cancellation, or
   idempotency, so a slow probe holds the request and a retry re-probes.
5. **Major — ctunnel is not first-class in the engine list.**
   `uiKnownEngines` (`uiapi.go:56`) does not contain `ctunnel`, so the
   per-agent engines grid only shows ctunnel when the agent catalog or a
   desired row already mentions it — the one core allowed for new work is
   the one not guaranteed a row. There is also no ctunnel engine image
   route alongside the other `/img/engines/*` assets.
6. **Minor — cores discovery failure is indistinguishable from empty.**
   Feed failure returns HTTP 200 with `{cores: null, error}` and no
   `checked_at`/staleness, so clients cannot tell "no cores" from "feed
   down, showing nothing" or how old a cached answer is.
7. **Minor — `methods` is an unvalidated passthrough.** The manifest
   `methods[]` is forwarded verbatim with no schema version; consumers must
   already cope with numeric-vs-string ids. The contract should pin the
   method entry shape instead of passing raw JSON through.
8. **Minor — installed/outdated is fleet-aggregated.** `installed_version`
   is the newest version any agent reported, which masks agents still on
   old versions. There is no per-agent core matrix in the cores API.
9. **Minor — legacy FRP core surface remains.** `POST
   /api/cores/frp/agents/{id}/apply` and the staged-download route keep a
   non-ctunnel core apply path alive inside the cores namespace. It needs
   an explicit keep/deprecate decision under the ctunnel-only rule, and its
   grant-header auth should be documented in the contract.
10. **Minor — three dashboard snapshots overlap.** `/api/dashboard`,
    `/api/ui/overview`, and `/api/mesh/overview` duplicate health, counts,
    and traffic with different freshness semantics (`snapshot_age_ms` vs
    `cached` vs none), different timestamp formats, and sentinel values
    (`latency_ms: -1`) beside the null-for-unknown rule. `/api/ui/overview`
    also swallows store list errors (`dcs, _ := ...`) and can report
    zero counts for a broken store, and it includes a `host` block despite
    the no-panel-host rule for resources.
11. **Minor — no payload contract in repo.** No OpenAPI/schema, no error
    catalogue, and the referenced UI API contract document is absent, so
    frontend and backend can drift silently. `routes_test.go` pins paths,
    not shapes.

Existing test coverage is real but uneven: cores discovery/manifest/channel
and pair lifecycle have extensive hermetic tests; benchmark has scoring and
endpoint tests; dashboard has renderer/traffic tests but no golden payload
test for any of the three snapshots.

## 3. Proposed contract

Principles: additive first (no breaking change to current clients),
typed DTOs instead of `map[string]any`, honest unknowns (`null`, never
sentinels or guessed values), reads never mutate or probe, and every
mutating benchmark outcome separated into *recommendation* vs *application*.

### 3.1 Common envelope and errors

New or revised responses carry:

```json
{
  "contract_version": 1,
  "generated_at": "2026-12-27T00:00:00Z",
  "data": { },
  "meta": { "source": "live|cached|saved|legacy", "age_ms": 0 }
}
```

Errors keep the existing code families but gain one catalogue in this
document's successor, with `{code, message, field?, detail?}` and correct
HTTP status (validation 400/422, conflict 409, capability unavailable 503).
Timestamps are RFC 3339 UTC everywhere; durations are milliseconds as
integers. This envelope is introduced per-endpoint behind the existing
paths only when the frontend owner agrees; until then, shapes below are
the `data` payloads.

### 3.2 Cores

- `GET /api/cores/available` keeps both modes but documents them as two
  named variants (`legacy-feed` and `channel`) with a `mode` field.
  Feed failure returns the last cached rows with `meta.source: "cached"`
  and `age_ms`, or `503` with an error code when nothing is cached —
  never `cores: null` with HTTP 200. `refresh=1` stays, rate-limited.
- `methods[]` becomes a typed entry:
  `{id: string, name: string, layer, transport, ipver, engine}` decoded
  panel-side (numeric manifest ids normalized to strings), with
  `methods_schema: 1`. Raw passthrough is dropped after frontend sign-off.
- Add per-agent truth: `agents[]: {agent_id, core, installed_version,
  outdated, active}` joined from hello catalogs, keeping the fleet
  aggregate for compatibility. `active` stays `null` until an agent
  reports the running executable; never infer it.
- `ctunnel` joins `uiKnownEngines` (first, as the only new-managed core)
  and gets an engine image route; non-ctunnel rows keep
  `can_enable: false` with `block_reason` until each core is admitted.
- The selective FRP apply/staged routes are marked legacy in the contract
  with a removal condition, or removed if the senior manager confirms no
  live user.

### 3.3 Benchmark

- Capability discovery: `GET /api/benchmark/pair` keeps
  `active_measurement_supported` and adds `capability: {driver: bool,
  cleanup_receipts: bool, methods: [...]}` so the UI can explain, not
  guess. `pair-run` keeps refusing with `E-BENCH-07` until the agent
  driver exists; that refusal is contractual, not a bug to paper over.
- When the driver lands: `POST /api/benchmark/pair-run` returns
  `202 {run_id, phase: "queued"}`; `GET /api/benchmark/pair?run_id=`
  returns phase, per-method results (`method`, `engine`, measured
  `rtt_ms`, `loss_pct`, `jitter_ms`, `throughput_mbps`, `score`, `status`,
  `error`), `cleanup_confirmed`, and a `recommendation` object
  `{method, engine, rationale, based_on_run_id}`. Stop/clear keep their
  strict bodies. Runs are idempotent per `Idempotency-Key`.
- Recommendation vs application are separate resources. Applying requires
  `POST /api/benchmark/apply {run_id, method, approval_id}` where
  `approval_id` is the employer approval relayed by the senior manager;
  without it the endpoint returns `403 E-BENCH-08`. Autopilot is removed
  or redefined as "notify on threshold", never auto-switch.
- Legacy carrier benchmark: `GET /api/benchmark` returns the saved report
  or `{report: null}` without probing. `POST /api/benchmark/run` adopts
  the pair decoder discipline (strict fields, bounded body, targets
  restricted to enrolled peers) and the same async `run_id` model, or is
  deprecated once pair benchmark covers the use case.
- Method board stays read-only history; `run=1` refusal remains until it
  can delegate to a real pair run.

### 3.4 Dashboard

- One snapshot contract, three views: `/api/ui/overview` becomes the
  canonical aggregate; `/api/dashboard` is documented as the legacy
  host/tunnel view with a deprecation path; `/api/mesh/overview` is
  documented as entity lists, not a dashboard. All three gain
  `generated_at` (RFC 3339), `age_ms`, and per-section `source`.
- Unknowns are `null` everywhere (replace `latency_ms: -1`); health is a
  single enum (`healthy|degraded|down|unknown`) with `reasons[]`.
- Store errors surface as section-level `{error: {code, message}}` with
  the rest of the snapshot intact, instead of silent zero counts.
- `range` parameters are validated against an enum (`1h|24h|7d|30d`)
  with `400` on anything else.
- The panel host stays out of resource aggregates; if `host` remains, it
  is renamed and documented as panel-process health only.

### 3.5 Verification

- Golden JSON tests for each snapshot/report shape, extending
  `routes_test.go` from path parity to payload parity.
- Contract tests for the refusal paths (`E-BENCH-07`, approval-less
  apply, strict decoders) so the recommend-only rule is enforced by tests,
  not convention.
- A test that `ctunnel` always appears in the per-agent engine list.
- Docs-only changes like this one run markdown/link checks; code changes
  run `go build ./...`, `go vet ./...`, `gofmt -l .`, and
  `go test -count=1 ./...` (CI parity), reporting any test not run with
  the reason instead of claiming success.

## 4. Open questions for the senior manager

1. Legacy `apply`/`autopilot`: gate behind employer approval now, or
   deprecate immediately in favor of pair benchmark?
2. Selective FRP core routes: any live user, or remove under the
   ctunnel-only rule?
3. Are `/api/perf` and `/api/pathtest` part of benchmark ownership, or
   Backend Go #1 / network specialist territory?
4. Envelope adoption: per-endpoint additive, or wait for a `/api/ui/v2`
   namespace with the frontend owners?
5. Agent measurement driver: which repo owns the opt-in capability and
   cleanup receipt protocol (agent, protocol, or cores)?

## 5. Phase 1 implemented: dashboard skeleton states

The first phase-1 slice implements the state contract the dashboard
skeleton renders against. Loading is a client state (before the first
response, or while refetching with no prior data); the API never
fabricates placeholder values for it. Every dashboard payload now
carries `contract_version: 1` and a `data_state`:

| `data_state` | Meaning | Skeleton rendering |
| --- | --- | --- |
| `empty` | Nothing exists yet (no datacenters/servers/agents/topologies/tunnels for `/api/ui/overview`; no links for `/api/dashboard`) | Empty state with the next setup action; counts are real zeros, resource maxima are `null` |
| `ready` | Data exists and every section loaded | Normal cards |
| `partial_error` | At least one store section failed (`/api/ui/overview` only) | Ready sections render; failed sections show an error state from `errors[]` (`{section, code, message}`), never silent zeros |

Companion rules implemented with it:

- `/api/ui/overview` surfaces per-section store errors in `errors[]`
  (always present, empty when healthy) and adds `generated_at_rfc3339`
  beside the legacy unix `generated_at`.
- Resource `max` entries are `null` when no agent has reported yet,
  instead of a fake `{agent: "", value: 0}` row.
- `/api/dashboard` renders unknown `latency_ms` as `null`, never `-1`.
- `/api/dashboard?range=` is validated against `1h|24h|7d|30d|90d`
  (empty means the 24h default); anything else is `400 E-IN-06`
  instead of a silent fallback.

Still open from section 2: pair-benchmark measurement driver, legacy
benchmark apply/autopilot approval gate, ctunnel in `uiKnownEngines`,
cores feed-failure shape, typed `methods[]`, and converging the three
dashboard snapshots.

## 6. Phase 1 delivered after the skeleton (PRs to `dev`)

Each item below is a small PR to `dev` with repository CI green;
merge order is the employer's. Until a PR merges, its fields are not
on `dev` yet.

Cores:

- `GET /api/cores/available` carries `contract_version: 1` in every
  state. Healthy-empty: `data_state: "empty"`, `cores: []`,
  success-only `checked_at` plus `checked_age_seconds`,
  `checked_stale`, `stale_after_seconds: 600`. Feed failure:
  `data_state: "error"`, `cores: []`, `error`/`error_code`/`hint`,
  and none of the success-only fields. Both wire shapes are pinned
  by contract tests (#167, #183).

Benchmark:

- `GET /api/benchmark` distinguishes missing report (`empty`) from
  unreadable/corrupt report (`error`, `E-SYS-01`) (#126).
- Run and GET stamp `contract_version: 1` and `data_state`
  `ready`/`partial_error`; `partial_error` carries `error`,
  `error_code: E-BENCH-01`, and a catalog `hint`, with per-carrier
  `error_detail` staying in `metrics`. Already-running with no saved
  report answers `E-BENCH-02` instead of `null` (#165).
- Saved reports carry `report_age_seconds` and
  `report_generated_at_rfc3339`; no staleness flag is invented
  (#168).
- `POST /api/benchmark/run` validates `target_role` as exactly
  `iran` or `foreign` (`400 E-IN-06` otherwise; empty keeps
  defaults) (#143), decodes strict fields with an 8192-byte bounded
  body like the pair decoder (#174). Apply/autopilot are unchanged
  and still need an employer decision.

Dashboard overview (`GET /api/ui/overview`), from dashboard spec
#188 rulings Q1–Q6:

- Q3: `counts.tunnels` splits `{total, up, degraded, down,
  disabled}`; `disabled` is only `Enabled=false`, and an enabled
  tunnel with no report counts as `down`, so `total - up` is
  `degraded + down + disabled` and must not be labelled "Disabled"
  alone (#197).
- Q1: `sources` gives a per-source last-success timestamp
  (`datacenters`, `servers`, `agents`, `topologies`, `tunnels`,
  `host`, `alerts`); a failed section is `ok: false` with
  `last_success_at: null`. Traffic reports `computed_at` and
  `cache_age_seconds`. No stale threshold is set in the payload;
  the limit comes from QA evidence (#203).
- Q6: `host.uptime_s` is the panel host's real uptime from
  `/proc/uptime`, `null` when unavailable, separate from
  `resources.max_uptime_s` (agents) (#205).
- Q5: `traffic.today`/`7d`/`30d` are real cumulative byte totals;
  billable/upload/payload figures are the Iran side, wire/payload
  rx/tx are all sides, and no rate fields appear (#208).
- Q2: `connections` defines the datum as established TCP
  (ESTABLISHED) on tunnel service ports at sampling time, split
  `iran`/`foreign`, never all connections or UDP sessions. Until
  agents report it, counts are `null` with an honest error; the
  online-agent count is not connections (#211).
