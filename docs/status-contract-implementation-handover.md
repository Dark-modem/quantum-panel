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
