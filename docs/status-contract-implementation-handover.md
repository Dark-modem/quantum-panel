# Status contract implementation handover

- Author: Quantum Network Lab, network testing / lab.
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
