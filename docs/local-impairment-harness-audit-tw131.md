# Local impairment harness audit — delay / jitter / packet loss (TW-NETWORK-131)

- Owner: Network & Lab Engineer (network/lab testing), with the tunnel-cores specialist for ctunnel-method rows.
- Date: 2026-12-31. Fresh `dev` at audit: `66eb291f63be45d29b60e979fd6ce6e0f33d7b90`.
- Scope: loopback/local only (`127.0.0.1`). No Iran server was contacted, no server matrix was run, and nothing here is ctunnel/panel/agent execution.
- Corrected harness: `docs/local_impairment_harness.py` (this PR). It binds/connects only to `127.0.0.1`; do not point it at a server.
- Merge: PR to `dev` only, never `main`. Green CI alone is not merge readiness; a separate QA ruling is required and merging is by the CEO's Muse.

## 1. Gaps found in the previous local harness (TW-NETWORK-127 ad-hoc script), with evidence

All probes below were executed locally in this task.

| # | Gap | Evidence | Effect on L1–L5 reading |
|---|---|---|---|
| A | Loss applied per leg while L1 names an end-to-end step (`docs/outage-packet-loss-scenarios.md` L1: measured loss vs injected loss) | Exact: intended 1/5/10/20% applied per leg gives effective end-to-end 1.99/9.75/19.0/36.0%. TW-127 measured 20% per leg as 41% | L1 "measured vs injected" comparison is off by ~2x; a method could be failed/passed against the wrong injected value |
| B | Same delay sample slept on both legs (perfectly correlated legs) | One-way jitter stdev 30 ms: RTT jitter stdev 59.93 ms same-sample vs 42.58 ms independent (analytic 60.0 vs 42.43) | L3 jitter is overstated by factor sqrt(2); `jitter_breach` thresholds would trip early |
| C | `max(0, base+gauss)` clamp not recorded | Base 20 ms: applied mean 20.02 ms at jitter 5, 24.57 ms at jitter 30 (25.14% clamped), 35.32 ms at jitter 60 (37.06% clamped) | Nominal base delay is not the applied delay when jitter >= base; L2/L3 RTT error is misattributed |
| D | Fixed 1 s client timeout conflates delay with loss | 600 ms one-way, 0% injected loss: 0/5 counted received, 100% counted loss under old logic | Any profile with RTT > timeout reads as total loss; L4 bad-path profile is the exposed case |
| E | Single `recv(2048)`, no framing, no payload verification | 5000-byte payload: 2048 bytes received, not byte-identical, still counted as success | Truncated/corrupt echo is a false pass; larger probe payloads silently invalidate a run |
| F | No error taxonomy, global mutable profile, shared RNG across threads, population stdev only | Code read of the TW-127 script; timeout vs reset vs mismatch were indistinguishable in its output | Failures cannot be assigned a `failure_cause`; seeded runs are not reproducible under thread reordering |

## 2. Fix applied in `docs/local_impairment_harness.py`

1. Loss is specified end-to-end; symmetric per-leg rate derived as `q = 1 - sqrt(1 - p)` (1% -> 0.501%/leg, 5% -> 2.532%/leg, 10% -> 5.132%/leg) and both values are recorded.
2. Delay/jitter sampled independently per leg.
3. Applied one-way delay mean and zero-clamp count recorded per profile.
4. Client timeout derived from the profile, `2*(base + 5*jitter) + 1 s`, and recorded; timeout is a separate error class from loss.
5. Length-prefixed framing, read-exactly, byte-identical payload verification; mismatch counted separately.
6. Per-probe deterministic RNG seeded by (seed, profile, probe id, leg); immutable profile snapshot per connection.
7. Error taxonomy (`timeout` / `empty_or_reset` / `payload_mismatch`); RTT avg/min/p50/p95/max + sample stdev.
8. L1 sample size raised to 1000 probes/step: at n=200 the 10% step read 14.0% in this audit (binomial noise), which is not a tolerance-grade reading.

Residual limits, explicit: TCP connection-drop models a failed probe, not packet loss with retransmission; UDP, tc/netem, namespace isolation, iperf3 throughput, and any panel/agent/ctunnel behaviour are not covered by this harness.

## 3. Executed locally with the corrected harness (simulation only, seed 131)

| Profile | Result |
|---|---|
| Baseline | 50/50, loss 0.0%, RTT avg 0.68 ms, p95 0.97 ms |
| L1 loss 1% end-to-end | 995/1000, measured loss 0.5% |
| L1 loss 5% end-to-end | 958/1000, measured loss 4.2% |
| L1 loss 10% end-to-end | 881/1000, measured loss 11.9% |
| L2 delay 25/50/100/200 ms one-way | 30/30 each, RTT avg 51.79/101.89/202.09/402.02 ms (tracks 2x one-way) |
| L3 jitter 5/15/30/60 ms on 20 ms base | 50/50 each, RTT stdev 7.58/19.82/35.88/68.33 ms; applied one-way mean 19.44/22.55/24.36/35.60 ms, clamped legs 0/10/24/38 of 100 |
| L4 combined 5% loss + 100 ms delay + 30 ms jitter | 98/100, measured loss 2.0%, RTT avg 205.68 ms, p95 275.21 ms |
| L5 cuts 1 s and 2 s | 0/10 during each cut, 20/20 after each restore |
| Regression: pure 600 ms one-way delay, no loss | 5/5, loss 0.0%, RTT avg 1202.29 ms (old logic: 100% counted loss) |
| Regression: 5000-byte payload | 5/5 byte-identical (old logic: truncated at 2048, false pass) |

No payload mismatches and no timeouts occurred in any corrected-harness profile above; all counted loss was `empty_or_reset` from injected drops/cuts.

## 4. Executed vs `not_executed` (explicit)

- Executed: the local link-level profiles and regression probes in §1 and §3 only.
- `not_executed`, with reasons: real L1–L5 as ctunnel scenarios, O1–O6, T1–T8, B1–B7, N1–N8, failover/failback timing, panel/agent status transitions (`degraded`, `packet_loss_breach`, `jitter_breach`), per-method ranking, and benchmark repeatability. Reason: no pinned panel/agent/ctunnel topology exists locally, namespace/UDP execution is blocked in this environment, iperf3 is absent, and Iran/abroad server execution was prohibited in this task. Owner: network testing / lab, with tunnel-cores specialist for method rows; next prerequisite is a pinned lab topology with reviewed scripts, then the readiness checklist before any server window.
- The corrected harness must be re-run against a real topology before any L1 tolerance, L3 breach threshold, or L4 profile conclusion is claimed for a ctunnel method.

## 5. Timestamp accuracy, event ordering, and clock drift (TW-NETWORK-133)

Audited against `docs/clock-sync-timestamp-design.md` on fresh `dev` (`66eb291f63be45d29b60e979fd6ce6e0f33d7b90`): durations on one host use a monotonic clock, `observed_at` is UTC with millisecond precision, status sequences are non-decreasing, clock offset/sync state is recorded, and unmeasured values are `null` with a reason, never `0`. Local only; no server was executed.

### Gaps found in the harness as merged-ready candidate (head `988ad682acfd7abb3918a5d1ff2cb32ddcdd3658`), with evidence

| # | Gap | Evidence | Effect |
|---|---|---|---|
| G | RTT measured with wall clock (`time.time()` subtraction), no monotonic clock anywhere | Code read; simulated NTP step during a true 200 ms RTT: wall-measured RTT = -300/100/300/700 ms for steps of -500/-100/+100/+500 ms, monotonic stays 200 ms | An NTP step mid-run fabricates or erases RTT/recovery time; negative RTT possible; violates the dev clock design |
| H | No `observed_at` at all in the report; no timezone, no run start/end | Code read: no UTC/timestamp field in output | Reports from two runs/hosts cannot be ordered or correlated; staleness and switch timing cannot be audited post-hoc |
| I | No per-probe sequence/timestamp in output | Code read: only aggregates recorded | Event ordering (probe order, cut/restore order) cannot be verified from the report; a backward wall step would be invisible |
| J | No clock offset / NTP sync state recorded | Local probe: `timedatectl` fails (no system bus), `chronyc`/`ntpq` not installed, so sync state is unreadable here and was silently absent | Cross-host durations would be reported as exact with unknown uncertainty, against the design |

Measured locally: `CLOCK_REALTIME`/`CLOCK_MONOTONIC` resolution 1 ns (observed min delta ~0.24-0.29 us in a tight loop), so clock resolution is not the limiting factor at millisecond reporting. Wall-vs-monotonic rate difference over a 5 s local window was -0.39 ppm (-0.002 ms), i.e. no meaningful drift on this host in that window; this is not an NTP offset estimate and does not prove synchronisation.

### Fix applied in `docs/local_impairment_harness.py`

1. All durations (RTT) use `time.monotonic_ns()`; wall clock is never subtracted for a duration.
2. Each profile records `observed_at_start_utc` / `observed_at_end_utc` (UTC, millisecond precision, `Z`).
3. Per-probe records: `seq`, monotonic offset, outcome, RTT (null when not ok), and `wall_step_suspected` when |wall delta - monotonic delta| > 50 ms for that probe.
4. Per-profile `clock` block: duration/observed-at clock names, both resolutions, wall-vs-monotonic drift over the profile, suspected wall-step count, probe-sequence non-decreasing check, and `ntp_synchronized: null` + `estimated_clock_offset_ms: null` with the reason sync state could not be read locally.

Executed locally after the fix (loopback): baseline 10/10 RTT avg 1.13 ms, L2 100 ms one-way 5/5 RTT avg 201.92 ms, L4 combined 19/20 RTT avg 196.90 ms; every profile carried UTC start/end timestamps, non-decreasing probe sequence, 0 suspected wall steps, and drift within 0.001 ms over the profile.

Note: this commit changes the PR head, so the TW-NETWORK-132 QA package pinned to `988ad682acfd7abb3918a5d1ff2cb32ddcdd3658` is superseded and a fresh QA package on the new head is required before any merge ruling.

### `not_executed` for TW-NETWORK-133 (explicit, with reason)

Cross-host clock offset measurement, NTP synchronisation verification on lab endpoints, staleness/backup-switch/failback timing under real clock offset, and any Iran/abroad timestamp comparison: no lab pair or server was available/authorised in this task, and sync state is unreadable in this environment (see gap J). Owner: network testing / lab; prerequisite is a pinned lab topology with readable NTP state on each endpoint, recorded at run start and end per the clock design.
