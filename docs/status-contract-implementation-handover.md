# Status contract implementation handover

- Author: Network & Lab Engineer, network/lab testing (originally Quantum Network Lab).
- Status: **handover documentation only. No code change, server request, installation, or execution was performed.** Every scenario remains `not_executed`.
- Audience: backend owners for agents/topologies/tunnels and cores/benchmark/dashboard APIs, with the network/tunnel-cores specialist.
- Source contract: `docs/network-lab-status-data-contract.md`, currently a skeleton-page proposal; code search on panel `dev` 4c782e9 and agent `dev` ed86538 found no `observed_at`, `failure_cause`, `stale_after`, `not_executed`, or `degraded` in code yet.

## Fields to implement

| Field | Rule |
|---|---|
| `status` | Only the shared vocabulary: `unknown`, `provisioning`, `up`, `degraded`, `failover`, `down`, `recovering`, `disabled`; pages invent no local strings |
| `observed_at` | RFC 3339 UTC, millisecond precision, from an NTP-synchronized clock |
| `source` | Which component observed the status |
| `failure_cause` | Shared taxonomy label or `unknown`; never a guessed narrower cause |
| Metrics | Download, upload, ping idle/under load, jitter idle/under load, packet loss, recovery time, resource use |
| `stale_after_s` | 30 seconds for tunnel/core status, 120 seconds for benchmark history summaries, pending feed-interval recalibration |

## Validation rules

- Unmeasured metric is `null` with a reason, never `0`; measured zero stays `0`.
- Past `stale_after_s`, the last value stays visible marked stale with its age; it never silently becomes fresh.
- `degraded`: loss at or above 3 percent, RTT at or above 2x baseline, or jitter at or above 30 ms, sustained 30 seconds.
- `down`: no successful probe/traffic for 30 seconds, or loss at or above 50 percent sustained 30 seconds.
- Recovery to `up` only after 15 seconds below degraded thresholds.
- No secret, credential, command-line secret, or unmasked IP by default reaches the browser.

## Tests the implementation must pass

1. Vocabulary test: every emitted status is in the shared set; unknown input maps to `unknown`.
2. Null-versus-zero test: unmeasured metric serializes as `null` with reason; measured zero serializes as `0`.
3. Stale test: payload older than `stale_after_s` is marked stale with age in both status and benchmark summary paths.
4. Threshold tests: degraded/down/recovery transitions at the exact approved boundaries and sustain times.
5. Failure-cause test: each taxonomy label has a data source or falls back to `unknown`.
6. Scrubbing test: no secret or unmasked IP in any browser payload.

## Acceptance

Implementation is accepted when the tests above pass in CI, the lab scenarios can record real status sequences against the contract, and the document status changes from proposal to implemented with the manager's ruling. Until then, lab documents keep `not_executed` and no display claim is made.

## Dependency

Depends on the status/data contract, thresholds, failure-cause taxonomy map, staleness map, and clock-sync design. Code implementation belongs to the backend owners; this handover changes no code.

## Final gap reconciliation (TW-NETWORK-13)

- Author of this section: Network & Lab Engineer, network/lab testing.
- Checked 2026-12-30 against panel `dev` `16b5fcdb07cc4881efd403cacec22904ec1dd251` (`internal/panel/overview.go`, `internal/panel/dashboard.go`) and agent `dev` `ed86538e0d672c88f37c69557b152bd9f8d6e598` (`internal/agent/agent_health.go`, `internal/agent/agent_state.go`), plus Backend output merged to `dev` (#850 `data_state`, #849 `contract_version`, #211 honest-null connections) and still-open Backend PRs #221/#485/#497 (generated_at/age naming, not on `dev`, so not counted as closed). GitHub code search was not relied on: it returned zero even for fields present on `dev`.
- Implementation stays with the owners below; this section only records the reconciliation. No code was changed and no scenario was executed.

| # | Gap | State | Evidence on `dev` today | Owner | Acceptance criterion |
|---|---|---|---|---|---|
| 1 | `observed_at` per entity | Open | Overview emits response-level `generated_at` (epoch seconds) and `generated_at_rfc3339`; no per-entity `observed_at`, no millisecond precision, nothing in the checked agent files | Backend #1 (agents/topologies/tunnels), Backend #2 for dashboard surfaces | Every status entity carries RFC 3339 UTC `observed_at` with millisecond precision from a synchronised clock; contract test pins format and per-entity presence |
| 2 | `stale_after_s` and stale marking | Open | Overview records last-success timestamps so the UI can label stale data and explicitly sets no staleness threshold; dashboard emits `snapshot_age_ms`; no `stale_after_s` field or stale marking on `dev`; age naming is only in open #221/#485/#497 | Backend #1, with Backend #2 for dashboard/benchmark summaries | Payload carries `stale_after_s` (30 s status, 120 s benchmark summary until recalibrated); past it, values are marked stale with age and never shown fresh; stale test passes in both paths |
| 3 | `failure_cause` | Open | Absent from the checked panel and agent files | Backend #1 | Every non-`up` transition records a taxonomy label or `unknown`, never a guessed narrower cause; failure-cause test passes |
| 4 | `degraded` and shared status vocabulary | Partially closed | Overview tunnel counts use `up`/`degraded`/`down`/`disabled` from the health verdict; `unknown`, `provisioning`, `failover`, `recovering` are not emitted as entity status in the checked files, and the approved degraded/down/recovery thresholds with sustain times are not pinned there | Backend #1, coverage Backend #2 | Every emitted status is in the shared vocabulary, unknown input maps to `unknown`, and threshold tests pass at the exact boundaries and sustain times in the validation rules above |
| 5 | `not_executed` with reason | Open | Present in lab documents only; absent from the checked panel and agent code, so an unexecuted scenario could still be displayed as passed | Backend #2, coverage Backend #1 | Unexecuted scenarios serialize as `not_executed` with a reason and are never rendered as `passed`; contract test pins both |
| 6 | Null versus zero, and masking | Partially closed | `contract_version` and `data_state` are on `dev` for overview/dashboard (#850/#849) and honest-null connections merged in #211; the unknown-`generated_at`-null contract is only in open #485, and no secret/unmasked-IP scrubbing was verified in the checked files | Backend #1 (masking), Backend #2 (null contracts) | Unmeasured metrics serialize as `null` with a reason, measured zero as `0`, in every status/benchmark path; scrubbing test proves no secret or unmasked IP reaches the browser |
| 7 | `contract_version` / `data_state` envelope | Closed for overview/dashboard scope | Both fields emitted by overview and dashboard on `dev`, pinned by merged contract tests #850/#849 | Backend #2 | Already met for overview/dashboard; extending the envelope to any new status surface reopens this row for that surface |

Count: 7 rows — 1 closed (scoped), 2 partially closed, 4 open. The contract therefore remains a proposal for the open rows; document status changes to implemented only when the acceptance criteria above pass in CI and the manager rules.

## Gap closure pass (TW-NETWORK-14)

- Author: Network & Lab Engineer, network/lab testing.
- Re-verified 2026-12-30 on the same branch of PR #854 (no new PR): panel `dev` is still `16b5fcdb07cc4881efd403cacec22904ec1dd251` and agent `dev` is still `ed86538e0d672c88f37c69557b152bd9f8d6e598`, so no Backend code landed since TW-NETWORK-13. Backend PRs #221, #485, and #497 are still open and `dirty`, so their age/`generated_at` naming is still not counted as closed. Counts are therefore unchanged and are not restated as progress: 1 closed (scoped), 2 partially closed, 4 open.
- What this pass closes is only the network/lab-owned part: there is no pending network decision left for any row. The vocabulary, thresholds, sustain times, staleness values (30 s status, 120 s benchmark summary), null-versus-zero rule, and `not_executed` rule above are final until recalibration after a real Iran/outside baseline. Every remaining gap is code implementation by the named Backend owner; none is closed by this document, and no scenario was executed (all remain `not_executed`).

### Boundary semantics the implementation tests must pin

| Rule | Just below (no transition) | At/above (transition after sustain) |
|---|---|---|
| `degraded` by loss | 2.99% loss, or 3% for 29 s | 3% loss sustained 30 s |
| `degraded` by RTT | 1.99x baseline, or 2x for 29 s | 2x baseline sustained 30 s |
| `degraded` by jitter | 29.9 ms, or 30 ms for 29 s | 30 ms sustained 30 s |
| `down` by loss | 49.9% loss, or 50% for 29 s | 50% loss sustained 30 s |
| `down` by silence | last successful probe/traffic 29 s ago | no successful probe/traffic for 30 s |
| Recovery to `up` | 14 s below all degraded thresholds | 15 s below all degraded thresholds |
| Stale marking | age equal to `stale_after_s` is still fresh | age greater than `stale_after_s` is marked stale with age, never shown fresh |
| Null versus zero | unmeasured metric is `null` with a reason | measured zero is `0` and carries no unmeasured reason |

### Exact next action per open or partial row

| # | Owner | Exact next action | Evidence required for QA |
|---|---|---|---|
| 1 | Backend #1, Backend #2 for dashboard | Add per-entity `observed_at` (RFC 3339 UTC, millisecond precision, synchronised clock) to agent health/state reporting (`internal/agent/agent_health.go`, `internal/agent/agent_state.go` in quantum-agent) and to every panel status entity; keep response-level `generated_at` only as envelope metadata | Contract test on `dev` asserting format and per-entity presence on every status surface |
| 2 | Backend #1, Backend #2 for dashboard/benchmark | Emit `stale_after_s` (30 status, 120 benchmark summary) beside each status/summary payload and mark values stale with age once age exceeds it, in both paths; land or supersede the naming in open #221/#485/#497 instead of leaving three dirty variants | Stale test passing in status and benchmark-summary paths at the boundary above |
| 3 | Backend #1 | Record `failure_cause` on every non-`up` transition from the shared taxonomy, falling back to `unknown` when no source proves a narrower cause | Failure-cause test: each label has a data source or serializes as `unknown` |
| 4 | Backend #1, coverage Backend #2 | Emit only the shared vocabulary (`unknown`, `provisioning`, `up`, `degraded`, `failover`, `down`, `recovering`, `disabled`) as entity status, map unknown input to `unknown`, and implement the degraded/down/recovery thresholds exactly as tabled above (today only tunnel counts use `up`/`degraded`/`down`/`disabled`) | Vocabulary test plus threshold tests at every boundary in the table above |
| 5 | Backend #2, coverage Backend #1 | Serialize unexecuted scenarios as `not_executed` with a reason in code, and ensure no rendering path can show them as `passed` | Contract test pinning both the serialization and the never-`passed` rendering |
| 6 | Backend #1 (masking), Backend #2 (null contracts) | Extend honest-null beyond connections (#211) to every status/benchmark metric, land the unknown-`generated_at`-null contract from open #485, and scrub secrets and unmasked IPs from every browser payload | Null-versus-zero test in every path plus a scrubbing test over browser payloads |
| 7 | Backend #2 | No action for overview/dashboard (closed, scoped, #850/#849); any new status surface must carry `contract_version`/`data_state` from its first commit or this row reopens for that surface | Existing merged contract tests; new-surface test when a surface is added |

QA note: green CI on this PR is documentation evidence only and is not merge readiness; a separate QA ruling is required, base `dev` only, never `main`.

## Scenario mapping for phase 2 (TW-NETWORK-30)

- Author: Network & Lab Engineer, network/lab testing. Cross-reference added 2026-12-30 so QA reads the same mapping in PR #854 and PR #856 (`docs/phase2-agent-acceptance-and-backend-dependencies.md`, TW-NETWORK-30 section). Documentation only; no code changed, no scenario executed, counts unchanged (1 closed scoped, 2 partially closed, 4 open).
- Row 1 `observed_at` blocks A1-A15 and L1-L4 (every executed row asserts a timestamped sequence). Row 2 stale blocks A4, A5, A6, A9, A12, L1, L3. Row 3 `failure_cause` blocks A2, A4, A5, A6, A8, A9, A10, A12, A13, L1, L2. Row 4 vocabulary/thresholds blocks A1-A14, L1, L2, L4, verified over evidence in A15; `failover` is a tunnel-entity status (S7/L2), recorded separately from agent status. Row 5 `not_executed` blocks A15, L5, and honest reporting of every unexecuted row. Row 6 null/masking blocks A1, A2, A4, A9, A10, A15, L1, L3. Row 7 envelope: closed for overview/dashboard only; the phase 2 agent status payload is a new surface, so row 7 is reopened for that surface (Backend #2) for A1, A3, A6, A7, A12, A14, L4 until the envelope is carried there or waived in writing per scenario.
- `error` is not in the shared vocabulary and must never be emitted as entity status (S11 in PR #853 corrected to `down`/`unknown` with `failure_cause`); `measured_threshold_pending` is a verdict, and stale marking is a marking with age, neither is a status. The entity `failure_cause` taxonomy (row 3, Backend #1) is distinct from the lab result-record cause list in PR #853 runbook section 5; records carry both.
