# Network lab status and display-data contract — phase one

- Owner: network testing / lab (Quantum Network Lab), with the tunnel-cores specialist.
- Status: proposal for the skeleton pages (tunnels, cores, benchmark). No test was executed on any server in this task.
- Builds on: `docs/ctunnel-test-matrix-and-lab-plan.md` (phase zero), `docs/API-CONTRACT-CORES-BENCHMARK-DASHBOARD.md`, `docs/CORE-CONTRACT.md`, `docs/agents-topologies-tunnels-api-contract.md`, `docs/FRONTEND2-PAGE-PLAN.md`.
- Scope: ctunnel core only. Benchmark only recommends the better method; applying the winner requires employer approval.

## 1. Principles

1. **One status vocabulary.** Tunnels, cores, and benchmark runs use the shared enums in §2. Pages must not invent local status strings.
2. **Null is not zero.** A metric that was not measured is `null` with a reason; it is never rendered as `0`. A measured zero is `0`.
3. **Freshness is data.** Every status/metric payload carries `observed_at` and `source`; the UI shows staleness instead of silently presenting old values as current.
4. **Display only allowed data.** Skeleton pages render only the fields listed in §3. Anything in §4 must never reach the browser.
5. **Honest test state.** A scenario that did not run is `not_executed` with a reason; it is never shown as passed.

## 2. Shared status contract

### 2.1 Tunnel status (`tunnel.status`)

| Value | Meaning | UI treatment |
|---|---|---|
| `unknown` | No observation yet, or observation expired | Grey; show last `observed_at` if any |
| `provisioning` | Being created/configured | Spinner; no metrics |
| `up` | Data plane verified passing traffic | Green; metrics allowed |
| `degraded` | Passing traffic but breaching a threshold (loss/jitter/RTT) | Amber; show breached metric |
| `failover` | Backup tunnel currently carrying traffic | Amber; show primary/backup roles |
| `down` | Verified not passing traffic | Red; show `failure_cause` |
| `recovering` | Restart/repair in progress after `down` | Spinner; show elapsed recovery time |
| `disabled` | Intentionally off by operator | Grey; no alarms |

Required fields: `id`, `topology_id`, `core` (e.g. `ctunnel`), `method_id` (from the core manifest), `role` (`primary`/`backup`), `status`, `observed_at`, `source` (`agent`/`panel_probe`/`benchmark`/`lab`), and, when `down` or `degraded`, `failure_cause` from §2.4.

### 2.2 Core status (`core.status`)

| Value | Meaning |
|---|---|
| `available` | Artifact present and verified (checksum matches manifest) |
| `installing` | Download/install in progress |
| `installed` | Installed, not necessarily running |
| `running` | At least one tunnel using this core is `up`/`degraded`/`failover` |
| `error` | Install or runtime failure; `failure_cause` required |
| `unavailable` | Not present for this platform/version |

Required fields: `core`, `version`, `platform`, `status`, `methods[]` (id, name, overhead bytes — from the manifest, e.g. `ctunnel/MANIFEST.json` in quantum-cores), `observed_at`.

### 2.3 Benchmark run status (`benchmark.status`)

| Value | Meaning |
|---|---|
| `queued` | Accepted, not started |
| `running` | Measuring; partial results must be labelled partial |
| `completed` | All planned methods measured |
| `partial` | Some methods measured, others `not_executed` with reasons |
| `failed` | Run aborted; `failure_cause` required |
| `not_executed` | Planned but never ran; reason required |

Per-method result fields (all nullable, §1 rule 2): `method_id`, `download_mbps`, `upload_mbps`, `rtt_ms {avg,min,max}`, `jitter_ms {idle,under_load}`, `packet_loss_pct {idle,under_load}`, `recovery_time_s`, `cpu_pct`, `ram_mb`, `score`, `recommended` (bool), `failure_cause`, `repetitions`, `observed_at`.

### 2.4 Failure cause taxonomy (`failure_cause`)

`link_down`, `peer_unreachable`, `process_died`, `panel_unreachable`, `agent_unreachable`, `auth_failed`, `config_invalid`, `method_unsupported`, `packet_loss_breach`, `jitter_breach`, `rtt_breach`, `resource_exhausted`, `timeout`, `unknown`. Free-text detail goes in `failure_detail` and must be scrubbed per §4.

### 2.5 Freshness

- `observed_at` is RFC 3339 UTC. `stale_after_s` is declared per payload type (proposal: tunnel status 30 s, core status 300 s, benchmark results do not expire but show run time).
- Past `stale_after_s`, UI keeps the last value visibly marked stale and status falls back to `unknown` for tunnels.

## 3. Allowed display data per skeleton page

### Tunnels page
Tunnel id/name, topology, core + method name, role (primary/backup), status (§2.1), failure cause, observed_at/staleness, and — only when `up`/`degraded`/`failover` — RTT, jitter, packet loss, throughput. Endpoint locations as country/datacenter labels only.

### Cores page
Core name, version, platform, status (§2.2), method list with overhead, license, upstream project name. No artifact URLs with credentials, no checksums beyond a short prefix if needed for support.

### Benchmark page
Run status (§2.3), per-method table with every metric in §2.3, repetitions, recommended method clearly labelled as a recommendation (not applied), not-executed methods with reasons, run timestamps and topology labels. Applying a winner is not a UI action until employer approval exists.

## 4. Never display / never send to the browser

Passwords, tokens, private keys, shared secrets, full credential-bearing URLs, raw config files, unmasked peer credentials, and unscrubbed logs or error strings that may contain any of these. IP addresses: show only if the manager approves a masking rule; until then, datacenter/country labels only. This list applies to API responses, not just rendering.

## 5. Test scenarios for later phases (mapped to this contract)

No server test execution in phase one. These scenarios extend the phase-zero matrix (`docs/ctunnel-test-matrix-and-lab-plan.md`, P0/P1/P2) and each asserts contract behaviour, not just traffic:

| ID | Scenario | Contract assertion |
|---|---|---|
| S1 | Tunnel brought up per ctunnel method | `provisioning → up`; metrics non-null only after `up` |
| S2 | Link cut on primary | `up → down` with `failure_cause=link_down`; backup enters `failover` |
| S3 | ctunnel process killed | `down`/`recovering` with `process_died`; `recovery_time_s` recorded |
| S4 | Packet loss steps 1/5/10% | `degraded` at agreed threshold with `packet_loss_breach`; loss values match injected loss within tolerance |
| S5 | Added delay/jitter | jitter idle vs under load reported separately; breach cause correct |
| S6 | Benchmark with one method unsupported | Run is `partial`; that method is `not_executed`/`method_unsupported`, metrics `null`, never `0` |
| S7 | Agent stops reporting | Tunnel status becomes stale then `unknown`; old metrics marked stale |
| S8 | Benchmark recommendation vs independent measurement | `recommended` matches independent winner or difference is explained in the report; nothing auto-applied |
| S9 | Core artifact checksum mismatch | Core `error`, tunnel never `up`, cause recorded, no secret material in `failure_detail` |
| S10 | Page payload audit | Tunnels/cores/benchmark API responses contain no §4 fields |

## 6. Acceptance checks for this contract (later phases)

1. Contract tests assert the enums, required fields, null-vs-zero, and freshness rules for each payload.
2. Skeleton pages render every status value in §2, including `unknown`, `partial`, and `not_executed`, in Persian RTL and English.
3. S10 payload audit passes before any page is called done.
4. Completion is declared only after the relevant checks actually ran; anything not run is reported as not executed with a reason.

## 7. Open questions for the senior manager

1. IP display rule: masked, datacenter label only, or full IP for operators?
2. `stale_after_s` values per payload type.
3. Degraded thresholds for loss/jitter/RTT per method, or one global set?
4. Should `score` formula be displayed/explained on the benchmark page?
