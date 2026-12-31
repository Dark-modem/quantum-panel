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

## 6. Duplication and reordering of simulated packets (TW-NETWORK-135)

Local loopback only; no server was executed. Audited on PR #877 head
`af6bd52fe55c1a038dd0ec025dd1d2289353039d`, base `dev`
`66eb291f63be45d29b60e979fd6ce6e0f33d7b90`.

### Gaps found, with executed evidence

| # | Gap | Evidence (executed locally) | Effect |
|---|---|---|---|
| K | No duplication injection or detection: `Profile` had no duplicate field and the client read exactly one framed reply, then closed | Probe server sent the framed reply twice on one connection; replicating the client's exact read sequence returned `ok` with 1 duplicate sent and 0 detected, the copy discarded unread on close | A duplicated reply was a silent false pass; dedup behaviour could never be audited, and `rx` could not be checked against duplicates |
| L | Reordering unobservable by construction: probes strictly sequential (max 1 in flight), no arrival-order field in the report | Jitter profile (20 ms base, 60 ms jitter, n=20): 20/20, report probe sequence trivially 0..19, no `arrival_order`/duplicate keys in output | Arrival order equalled send order regardless of jitter magnitude; any reorder conclusion from this harness would have been fabricated |
| M | No distinction between loss and reordering in any ordering metric (none existed) | Code read: only `tx`/`rx`/loss aggregates | A future naive ordering count would misclassify lost probes as reordered |

### Fix applied in `docs/local_impairment_harness.py` (existing path only)

1. `Profile.duplicate_probability`: proxy sends an extra copy of the reply
   on the same connection, deterministic per (seed, profile, probe).
   Client counts duplicates via an explicit 50 ms post-reply drain,
   enabled only when the profile injects duplicates; the report states
   `check_enabled` and, when disabled, that an unexpected duplicate would
   be invisible. RTT is measured to the first reply, drain excluded;
   `rx` counts probes, never copies.
2. `Profile.reorder_probability` + `reorder_extra_delay_ms`: reply held
   back deterministically per probe; client timeout includes the hold.
   `measure(..., concurrency=N)` pipelines probes (default 1, unchanged
   sequential semantics) and records `arrival_order`,
   `out_of_order_arrivals`, `inversions`, `max_displacement`, and
   `held_for_reorder`. With `concurrency=1` the report marks reordering
   `observable: false` instead of implying order was verified.
3. Ordering metrics cover successful arrivals only, so injected loss is
   not misread as reordering. Forward-leg duplication (echo executed
   twice) is not modelled; only the client-observable duplicate reply is.

### Executed locally after the fix (loopback, seed 135)

| Profile | Result |
|---|---|
| Baseline sequential n=20 | 20/20; duplicate check explicitly disabled, reordering explicitly unobservable |
| Duplicate 100%, n=30, concurrency 10 | 30/30, injected 30, observed 30, `rx` not inflated, 0 suspected wall steps |
| Duplicate 50%, n=100, concurrency 10 | 100/100, injected 48, observed 48 |
| Reorder 50% held 150 ms, n=40, concurrency 20 | 40/40, held 19, out-of-order arrivals 20, inversions 271, max displacement 22 |
| Reorder 50% held 50 ms, sequential n=10 | 10/10, `observable: false`, out-of-order 0 (not claimed as verified order) |
| Combined 5% loss + 20/10 ms delay/jitter + 30% duplicate + 30% reorder hold 150 ms, n=100, concurrency 20 | 94/100 (measured loss 6.0%), duplicates injected 27 / observed 27, held 24, out-of-order 68, arrival list length = `rx` = 94 |
| Regression sanity: 10% loss n=200 / 100 ms delay n=10 / 5000-byte payload n=5 | 172/200 (14.0% at n=200, binomial noise; tolerance reading needs n=1000 per §2.8) / 10/10 RTT avg 202.46 ms / 5/5 byte-identical |

### `not_executed` for TW-NETWORK-135 (explicit, with reason)

Real packet duplication/reordering on a ctunnel path, UDP/netem
duplication (`tc netem duplicate`/`reorder`), forward-leg duplication
with double echo execution, dedup/reorder behaviour of panel/agent/ctunnel
code, and any Iran/abroad server scenario: no pinned lab topology or
server authorisation in this task, UDP/namespace execution blocked in
this environment, and server execution was explicitly prohibited.
Owner: network testing / lab; prerequisite is a pinned lab topology with
reviewed impairment scripts, then the readiness checklist before any
server window. Green CI alone is not merge readiness; QA ruling required,
merge by CEO's Muse, PR to `dev` only.

## 7. Asymmetric path and one-way connectivity (TW-NETWORK-137)

Local loopback only; no server was executed. Audited on PR #877 head
`153880b98a700774551998ccdb853e79ebc58175`, base `dev` (fresh `dev` at
audit `875bed23183fbf3aaa0101f71d5968699af8bfce`, zero file overlap).

### Gaps found, with executed evidence

| # | Gap | Evidence (executed locally) | Effect |
|---|---|---|---|
| N | Identical loss/delay/jitter forced on both legs; no per-direction fields | `Profile` fields had no forward/reverse entries; 100 ms delay profile: RTT avg 201.97 ms, applied mean 100 ms pooled over 6 legs with no leg tag | Asymmetric paths (e.g. fwd 10 ms / rev 190 ms, same RTT) inexpressible; RTT could not be attributed to a direction, so one-way delay conclusions were impossible |
| O | Only "down" state closed the connection immediately | `down=True` n=5: 0/5, all `empty_or_reset`, elapsed 0.006 s total | Modelled a reset detectable in ~1 ms, not a silent one-way blackhole detected only by timeout; failover-detection timing read from this harness would be wildly optimistic |
| P | Forward-down vs reverse-down indistinguishable; upstream execution unrecorded | Report had no echo/upstream counter (code read + probe keys) | Reverse-down, where the request executed upstream and a retry duplicates it, looked identical to forward-down where nothing executed |

### Fix applied in `docs/local_impairment_harness.py` (existing path only)

1. Per-leg overrides `loss/delay/jitter_forward|reverse` (default `None`
   = symmetric value, so existing profiles are unchanged); applied delay
   reported per leg; effective end-to-end loss computed and recorded as
   `1-(1-q_fwd)(1-q_rev)`; client timeout derived from per-leg sums.
2. `down_forward` / `down_reverse`: silent one-way blackholes. The
   connection is held with no reply until the client times out.
   Legacy `down=True` immediate-close semantics preserved for L5.
3. `echo_executions` counted per profile, distinguishing reverse-down
   (upstream executed) from forward-down (never reached).

### Executed locally after the fix (loopback, seed 137)

| Profile | Result |
|---|---|
| Baseline n=10 | 10/10, echo executions 10 |
| Asymmetric delay fwd 10 / rev 190 ms, n=10 | 10/10, RTT avg 201.75 ms, applied forward mean 10.0 ms, reverse mean 190.0 ms |
| Asymmetric loss fwd 0% / rev 20%, n=400 | 316/400, measured loss 21.0% vs effective injected 20.0%, echo executions 400/400 (all loss on reply leg) |
| Symmetric 10% end-to-end loss regression, n=200 | 182/200, measured 9.0%, effective injected 10.0% (semantics unchanged) |
| One-way forward silent down, n=5 | 0/5, 5 timeouts, echo executions 0 |
| One-way reverse silent down, n=5 | 0/5, 5 timeouts, echo executions 5 (retry would duplicate upstream) |
| Legacy `down=True`, n=5 | 0/5, 5 `empty_or_reset`, echo 0 (L5 semantics preserved) |

### `not_executed` for TW-NETWORK-137 (explicit, with reason)

Real asymmetric routing / one-way connectivity on a ctunnel path,
UDP/netem per-direction impairment, NAT/firewall one-way state expiry,
panel/agent failover detection timing under silent one-way failure, and
any Iran/abroad server scenario: no pinned lab topology or server
authorisation in this task, UDP/namespace execution blocked in this
environment, server execution explicitly prohibited. Owner: network
testing / lab; prerequisite is a pinned lab topology with reviewed
per-direction impairment scripts, then the readiness checklist before
any server window. Green CI alone is not merge readiness; QA ruling
required, merge by CEO's Muse, PR to `dev` only.
