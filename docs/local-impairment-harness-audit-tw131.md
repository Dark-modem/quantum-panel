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

## 8. Bandwidth limit and queue congestion (TW-NETWORK-139)

Local loopback only; no server was executed. Audited on PR #877 head
`d8aed3a616b6807e7c8c52d196b7cbd2606a0533`, fresh `dev`
`875bed23183fbf3aaa0101f71d5968699af8bfce` (zero file overlap; the
harness is not on `dev` yet, so the fix lands on the existing PR #877
path, not a new feature branch).

### Gaps found, with executed evidence (seed 139, before the fix)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| Q | No bandwidth field; payload size did not affect RTT | 64 B / 5000 B / 50000 B payloads, n=5 each: RTT avg 1.35 / 0.95 / 0.98 ms | Serialization delay inexpressible; a constrained Iran/outside link could not be simulated, and benchmark throughput conclusions from this harness would be fabricated |
| R | No shared queue: each connection slept its delay in its own thread | 100 ms delay, concurrency 20, n=20: RTT avg 205.09 ms, max 208.69 ms, total elapsed 0.221 s (vs 1.013 s for 5 sequential) | Queueing delay growth / bufferbloat under concurrency inexpressible; every probe got full rate simultaneously |
| S | No tail-drop accounting; harness's own accept backlog masqueraded as loss | Baseline concurrency 100, n=100: 80/100, 20 client `timeout`s, 0 injected loss (listen backlog was 50) | Harness capacity overflow was counted as measured loss, indistinguishable from injected loss or a down path |
| T | No throughput/goodput or queue metrics in the report | Report keys had no bandwidth/queue/goodput field (code read + probe output) | Congestion could neither be injected nor read back; loss could not be split into queue drop vs random loss |

### Fix applied in `docs/local_impairment_harness.py` (existing path only)

1. `Profile.bandwidth_kbps` (per direction, `None` = unlimited, existing
   profiles unchanged) and `queue_capacity_probes` (default 32). Each
   direction is a shared FIFO bottleneck: a probe reserves a
   serialization slot of `(payload+8)*8/bandwidth`, waits behind earlier
   probes, and is tail-dropped at capacity.
2. Queue tail drops are counted in the queue stats, separately from
   injected random loss; the report also gives measured loss excluding
   queue drops. Order per leg: queue admission/serialization, then
   random loss, then propagation delay/jitter.
3. Report: per-direction queue capacity/max depth/tail drops/admitted/
   queue-wait avg+max, serialization ms per leg, payload length, and
   achieved goodput (`rx*payload*8/elapsed`; for sequential echo this
   is about half the link rate because both directions serialize).
4. Client timeout includes worst-case queueing
   (`2*(capacity+1)*serialization`), so queueing is not read as loss.
5. Listen backlog raised 50 -> 256 so harness accept capacity is not
   mistaken for simulated congestion (gap S).

Residual limits, explicit: this is a FIFO drop-tail model only — no
AQM (CoDel/RED), no ECN marking, no per-flow fairness, no TCP
congestion-window dynamics (the harness drops whole probes, it does
not run a congestion controller), and bandwidth is symmetric unless
future per-leg fields are added by a later task.

### Executed locally after the fix (loopback, seed 139)

| Profile | Result |
|---|---|
| Baseline n=20 | 20/20, RTT avg 0.66 ms, queue model explicitly unlimited |
| Bandwidth 256 kbps, 8000 B payload, sequential n=5 | 5/5, serialization 250.25 ms/leg, RTT avg 502.78 ms (tracks 2x serialization), goodput 127.26 kbps |
| Bandwidth 1024 kbps, 8000 B, sequential n=5 | 5/5, serialization 62.562 ms/leg, RTT avg 127.12 ms |
| Queue congestion 256 kbps, capacity 4, concurrency 10, 8000 B | 4/10, 6 forward tail drops counted as queue drops (loss excluding queue drops 0.0%), max depth 4, queue wait avg 374.51 ms / max 748.87 ms, RTT avg 878.05 ms, echo executions 4 (dropped probes never reached upstream) |
| Queue 256 kbps, capacity 32, concurrency 10, 8000 B | 10/10, 0 drops, max depth 10, queue wait avg 1124.55 ms / max 2249.81 ms, RTT avg 1628.67 ms, goodput 232.02 kbps (forward bottleneck saturated, near the 256 kbps limit) |
| Regression: baseline concurrency 100, n=100 | 100/100, 0 timeouts (before fix: 80/100, 20 false timeouts) |
| Regression: 10% loss n=200 / asymmetric delay fwd10/rev190 n=10 / duplication 50% n=50 | 176/200 (12.0%, binomial noise at n=200) / 10/10 RTT avg 201.76 ms / 50/50 |

### `not_executed` for TW-NETWORK-139 (explicit, with reason)

Real bandwidth-constrained ctunnel throughput, tc/netem rate limiting
(`tbf`/`htb`), AQM/ECN behaviour, TCP congestion control under a real
bottleneck, bufferbloat on panel/agent paths, per-method throughput
ranking (B1–B7), and any Iran/abroad server scenario: no pinned lab
topology or server authorisation in this task, namespace/netem
execution blocked in this environment, iperf3 absent, and server
execution was explicitly prohibited. Owner: Network & Lab Engineer
(network/lab testing), with the tunnel-cores specialist for method
rows; prerequisite is a pinned lab topology with reviewed rate-limit
scripts, then the readiness checklist before any server window.
Green CI alone is not merge readiness; QA ruling required, merge by
CEO's Muse, PR to `dev` only. Note: this commit changes the PR #877
head, so the TW-NETWORK-138 QA package pinned to `d8aed3a` is
superseded and a fresh QA package on the new head is required.

## 9. Multipath routing and simulated path switching (TW-NETWORK-141)

Local loopback only; no server was executed. Audited on PR #877 head
`e9c498dfaf6587962ba04497ea6574917abed441`, fresh `dev`
`9c66d2093be99d2fbc1454ad4f93ddbdd4984cab` (ahead 10 / behind 19, zero
file overlap: only this document and the harness, neither on `dev` yet,
so the fix lands on the existing PR #877 path, not a new feature).

### Gaps found, with executed evidence (seed 141, before the fix)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| U | Exactly one path: one `Profile` per `measure()`, one proxy, no path list or selection policy | `Profile` fields and `Harness` methods contain no path/switch/failover API; primary `down=True`, n=10: 0/10, 10 `empty_or_reset` | Backup-tunnel behaviour (60 s switch target, 120 s failback stability defaults) is inexpressible; a down primary reads as total loss even if a healthy backup exists |
| V | No mid-run path switch; the only "switch" is mutating `h.profile`, unrecorded | Flipped 150 ms -> 0 ms profile mid-run (n=20, concurrency 5): 20/20, RTT min 2.05 / avg 153.17 / max 304.20 ms, report still names only the 150 ms profile, no switch record, no per-probe path tag | Switch time, switch latency, probes lost during switch and in-flight fate are unobservable; mixed-path RTTs average into a number no path actually had |
| W | No failover trigger or detection accounting | Code read + gap U probe: nothing counts consecutive failures or distinguishes immediate-close down from silent one-way down for detection time | Failover detection latency (fast reset vs silent blackhole timeout) cannot be measured against the switch target |
| X | No per-path statistics | Report/probe keys contain no path field (probe keys: seq, offset, outcome, rtt, duplicates, wall-step) | Striping over unequal paths hides which path lost probes or carried the delay; loss/RTT cannot be attributed per path |

### Fix applied in `docs/local_impairment_harness.py` (existing path only)

1. `Harness.measure_multipath(paths, ...)`: a list of named path
   `Profile`s, each with its own proxy listener, bottleneck queues and
   derived timeout, so paths share no impairment or queue state.
2. Policies: `round_robin` striping, and `primary_backup` with
   scheduled switch/failback (`switch_schedule={probe: path}`, applied
   before that probe starts) and/or failover after K consecutive
   failures on the active path (to the next path). `switch_delay_ms`
   models the switch gap: no new probe is sent during it.
3. Every probe records `path`/`path_index`; every switch is recorded
   with reason (`scheduled`/`failover`), from/to path, trigger probe,
   monotonic offset, in-flight count at switch (in-flight probes keep
   their old-path snapshot), probes lost before the first ok on the
   new path, and switch latency (trigger to first ok on the new path,
   including the switch gap). Detection time is the trigger offset.
4. Report gives per-path tx/rx/measured loss/RTT avg+min+max/queue
   tail drops; aggregate RTT over mixed paths is explicitly not
   reported alone. Single-path `measure()` is unchanged in behaviour.

Residual limits, explicit: path selection is per-probe over separate
TCP connections, not packet-level multipath (no MPTCP subflows, no
per-packet striping/reordering across paths within one flow, no
congestion coupling between paths, no routing-protocol convergence);
failover detection is consecutive-probe-failure only, with no
hysteresis/flap damping beyond the K threshold and scheduled failback.

### Executed locally after the fix (loopback, seed 141)

| Case | Result |
|---|---|
| Round-robin striping, fast 10 ms / slow 100 ms one-way, n=20 | 20/20; per-path RTT avg 21.90 ms (fast, 10/10) vs 201.98 ms (slow, 10/10), no switches |
| Primary down, failover after 3 consecutive failures, 200 ms switch gap, n=15 | 12/15; primary 0/3, backup 12/12 RTT avg 41.59 ms; switch at offset 1.5 ms (immediate-close detection), switch latency 242.42 ms, 0 lost after trigger, echo executions 12 |
| Scheduled switch at probe 5 to slow backup, failback at probe 10, 200 ms gap, n=15 | 15/15; primary 10/10 RTT avg 41.64 ms, backup 5/5 RTT avg 161.88 ms; switch latencies 362.08 ms and 243.68 ms, 0 lost |
| Primary silent one-way down (`down_forward`), failover after 2, 200 ms gap, n=8 | 6/8; primary 0/2 both `timeout`, backup 6/6; switch triggered at offset 2003.32 ms (detection bounded by 2x client timeout, vs 1.5 ms for immediate-close), switch latency 243.54 ms, echo executions 6 |
| Striping lossy/clean, path A 10% end-to-end loss, path B clean, n=200, concurrency 10 | 189/200; A 89/100 (11.0% measured), B 100/100, loss attributed to A only |
| Regression: baseline n=20 / asymmetric fwd10-rev190 n=5 | 20/20 RTT avg 0.81 ms / 5/5 RTT avg 202.29 ms |

### `not_executed` for TW-NETWORK-141 (explicit, with reason)

Real multipath ctunnel routing, MPTCP/packet-level striping, routing
convergence, backup-tunnel switch/failback timing on a real topology
(60 s / 120 s defaults remain uncalibrated), flap damping under real
link oscillation, and any Iran/abroad server scenario: no pinned lab
topology or server authorisation in this task, namespace/netem
execution blocked in this environment, and server execution was
explicitly prohibited. Real S1-S11 remain 0/11 executed,
`not_executed`. Owner: Network & Lab Engineer (network/lab testing),
with the tunnel-cores specialist for method rows; prerequisite is a
pinned lab topology with reviewed scripts, then the readiness
checklist before any server window. Green CI alone is not merge
readiness; QA ruling required, merge by CEO's Muse, PR to `dev` only.
Note: this commit changes the PR #877 head, so QA packages pinned to
`e9c498d` are superseded and a fresh QA package on the new head is
required.

## 10. DNS cache and simulated record expiry (TW-NETWORK-143)

Audited on fresh `dev` (`9c66d2093be99d2fbc1454ad4f93ddbdd4984cab`):
the panel's DNS failover (`internal/panel/cluster_dns.go`) rewrites the
A/AAAA set to the healthy hubs, reconciles every 30 s, never removes
the last record, floors TTL at 60 s on Cloudflare, and states users
move "after the record's TTL". Local only; no server, no real DNS
query, and no Cloudflare/webhook call was executed.

### Gaps found in the harness as QA candidate (head `0ca64b8eb4720855df929de05d67e43f20e23699`), with evidence

| # | Gap | Evidence | Effect |
|---|---|---|---|
| Y | No name resolution at all: probes connect to an IP literal; zero DNS/TTL/resolver mentions in the harness | Code read + grep (0 matches); closest model of a record change, scheduled multipath switch at probe 2, recovered on probe 2 itself: 8/10, switch latency 41.65 ms, 0 lost after trigger | DNS failover reads as instant; the TTL window in which clients keep hitting a dead hub is invisible, so recovery time is understated by up to the full TTL (60 s floor in production) |
| Z | No stale-answer accounting: a probe served by a retired-but-live hub is indistinguishable from one served by the current record | Code read: no resolved-vs-authoritative endpoint, no cache age/TTL-remaining field | "Healthy" readings can come from a hub the record no longer names; failover verification can pass on stale answers |
| AA | No client-fleet cache spread: one implicit client, so expiry is a single instant | Code read: `measure`/`measure_multipath` have no client identity or cache state | Fleet convergence (staggered expiry, and a refresh just before the change resetting a client's TTL) cannot be expressed; a single-client run overstates how fast all users move |
| AB | No lookup counting, so TTL=0-style behaviour (lookup per probe, load on the resolver/authoritative) is the silent default | Code read: every probe implicitly "resolves" instantly and free | The cost side of a short TTL is unmeasured while its benefit (fast convergence) is overstated per gap Y |

### Fix applied in `docs/local_impairment_harness.py`

`measure_dns_cache()` puts a simulated local resolver in front of the
existing named path Profiles (no new endpoint feature): the
authoritative record starts at `paths[0]` and changes on
`record_schedule={probe: path}`; each of `clients` clients has its own
cache with `ttl_ms` (scaled-down TTL, monotonic expiry, age < TTL is a
hit, TTL=0 looks up every probe) and optional staggered
`initial_cache_age_ms`. Probes are sequential at a nominal
`probe_interval_ms` start spacing. Every probe records client,
resolved vs authoritative path, cache hit/miss, cache age, TTL
remaining, stale flag, outcome and RTT. The report counts lookups,
cache hits, stale probes split `stale_ok` vs `stale_failed`, per-path
tx/rx/loss/RTT, and per record change each client's convergence probe
and delay. `main()` gains the four cases below. No real DNS query is
sent; resolution is simulated in-process.

Residual limits, explicit: one A-style endpoint per record (no
multi-record answer ordering/round-robin, no AAAA preference), no
negative caching/NXDOMAIN, no serve-stale-on-error, no resolver
hierarchy (stub vs recursive vs authoritative), no TTL clamping by
intermediate resolvers, and the panel's 30 s reconcile + provider
propagation delay are not modelled -- only client cache expiry after
the record has already changed.

### Executed locally after the fix (loopback, seed 143, TTL scaled to 1000 ms, probe interval 100 ms)

| Case | Result |
|---|---|
| Hub down, record fixed at probe 2, TTL 1000 ms, n=15 | 5/15; 2 lookups, 13 hits, 8 stale probes all `stale_failed`; convergence at probe 10, 800.07 ms after the record change (old model: probe 2, 0 lost) |
| Same, TTL 0, n=10 | 8/10; 10 lookups, 0 hits, 0 stale; convergence at probe 2, delay 0.05 ms -- instant recovery is the TTL=0 special case, at 5x the lookups of the TTL case above |
| Slow hub retired at probe 2 (record to fast hub), TTL 1000 ms, n=15 | 15/15 but 5 `stale_ok` probes still served by the slow hub (RTT avg 162.31 ms vs 21.42 ms fast); convergence probe 7, 812.53 ms after change (probe spacing slips because slow RTT > interval) |
| Fleet of 3 clients, initial cache ages 0/400/800 ms, TTL 1000 ms, record fixed at probe 3, n=30 | 20/30; 7 lookups, 23 hits, 7 `stale_failed`; convergence delays 400.00 / 900.00 / 1100.01 ms by client -- the 800 ms-age client refreshed at probe 2, just before the change, resetting its TTL and converging last, after a full TTL |
| Regression: baseline n=20 / multipath round-robin n=20 | 20/20 RTT avg 0.65 ms / 20/20, per-path RTT avg 21.45 vs 201.75 ms |

### `not_executed` for TW-NETWORK-143 (explicit, with reason)

Real DNS resolution and cache behaviour of any stub/recursive resolver,
Cloudflare or webhook record writes, the panel's 30 s reconcile loop,
TTL clamping/propagation through public resolvers, AAAA selection, and
any Iran/abroad server scenario: no server authorisation in this task
and server execution was explicitly prohibited; the scaled 1000 ms TTL
does not calibrate the production 60 s floor or the 60 s/120 s
switch/failback defaults. Real S1-S11 remain 0/11 executed,
`not_executed`. Owner: Network & Lab Engineer (network/lab testing),
with the tunnel-cores specialist for method rows; prerequisite is a
pinned lab topology with reviewed scripts, then the readiness
checklist before any server window. Green CI alone is not merge
readiness; QA ruling required, merge by CEO's Muse, PR to `dev` only.
Note: this commit changes the PR #877 head, so QA packages pinned to
`0ca64b8` are superseded and a fresh QA package on the new head is
required.

### TW-NETWORK-145 response to the QA-ruling state (2026-12-31 Tehran)

Re-read live via the GitHub API before acting: PR #877 open, base
`dev` only, head `580f779adc90f86b2bbc01ffa02386bb7a182255`, fresh
`dev` still `9c66d2093be99d2fbc1454ad4f93ddbdd4984cab`, ahead 12 /
behind 19 before this commit, changed files only the two docs files
above (zero overlap with `dev`), mergeable true, state `unstable`,
0 reviews, 19 issue comments. No QA verdict on TW-NETWORK-143/144
exists on the PR yet: the last QA verdict is TW-QA-114, which
accepted TW-NETWORK-141/142 pinned to the previous head `0ca64b8`
and was superseded by the 143 push. So the DNS package is neither
merge-ready nor rejected; it is unruled, and the one actionable
defect is CI.

CI on exact head `580f779` completed 5/6 success with one
`build-vet-test` failure (run `52903776650`, annotation only
"Process completed with exit code 1", no test annotation), while
the same job name succeeded on the same head in run `52903782318`
and this PR changes only two docs files: flaky/unrelated evidence,
recorded, not hidden. A rerun of the failed jobs was attempted
under TW-NETWORK-145 and refused with 403 "Resource not accessible
by personal access token" (`actions=write` required; the dedicated
token is Actions read-only by design). This commit on the same
branch (no new PR) therefore retriggers CI so a full-green exact
head can be presented for the QA ruling; it also records that the
full harness `main()` suite, listed as not re-run in the
TW-NETWORK-144 package, was run locally under TW-NETWORK-145
(loopback only) and exited 0, including the DNS-cache cases.

Merge-ready remains 0/1 pending a separate QA ruling on the new
exact head; green CI alone is not merge readiness and merge is by
CEO's Muse. `not_executed` is unchanged: no real DNS, no
Cloudflare/webhook write, no panel reconcile, no Iran/abroad
server scenario; real S1-S11 remain 0/11 executed, `not_executed`.
Owner: Network & Lab Engineer (network/lab testing).

## 11. Random packet loss, fixture determinism and recovery (TW-NETWORK-146)

Audited on the TW-NETWORK-145 head (`471b1ff`, PR #877, base `dev`
only, fresh `dev` `9c66d2093be99d2fbc1454ad4f93ddbdd4984cab`, CI 6/6
success, clean): the harness already injected i.i.d. Bernoulli loss
end-to-end (per-leg q = 1-sqrt(1-p), TW-NETWORK-131) with per-probe
RNG seeded by (seed, profile name, probe id, leg). Local only; no
server and no Iran test server was used.

### Gaps found, with executed evidence (seed 146, loopback)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AC | No drop attribution and no seed in the report: a lost probe is only `empty_or_reset`, random loss indistinguishable from queue tail drop or down, leg unknown | `measure(loss10, n=100)` report keys contain no `seed` and no attribution/drop key; probe record keys are only seq/offset/outcome/rtt/duplicates/wall-step | Determinism is unverifiable from the report alone; a CI/QA re-read cannot tell injected loss from harness/queue artefacts, which is exactly the confusion TW-NETWORK-139 had to unwind for queue drops |
| AD | Constant loss rate for a whole run; no episode onset/healing, no recovery metric | Profile loss fields are only `loss_end_to_end/loss_forward/loss_reverse` (no schedule/burst field); loss100 then healed had to be two separate `measure()` calls (0/5 then 5/5) with no recovery key or latency | "Link loses packets then recovers" -- the recovery half of L5-style testing for random loss -- cannot be expressed or timed; only hard down (L5) had a cut, and its recovery was also just a second run |
| AE | `measured_loss_pct` is a bare point estimate: no expected count, no interval | Same injected 10% at n=50 measured 4-16% across 10 seeds (146-155); report had no CI/expected key. At n=1000, L1 10% measured 11.9% (Wilson95 10.04-14.05, injected just below the interval) | Small-n readings read as precise; a fixture pattern can be mistaken for a real deviation (or a real deviation hidden) with no stated uncertainty |
| AF | Fixture identity is coupled to the profile name, silently | Same seed 146, n=100, loss 10%: profile `loss10` lost seqs [3,5,6,20,21,24,35,44,62,76,82] (11.0%) identically on repeat, but renaming to `loss10-renamed` lost [12,36,51,82,94] (5.0%). Cross-process determinism itself held: identical RNG draws under PYTHONHASHSEED 0/1/42 | Renaming a profile for clarity changes the fixture and the measured loss; two runs are comparable only if seed AND name match, which the report did not record (gap AC) |

### Fix applied in `docs/local_impairment_harness.py`

Every injected drop is now logged with probe seq, leg, cause
(`random_loss` / `queue_tail` / `down` / `down_forward` /
`down_reverse`) and profile. `measure()` reports `seed`,
`loss_attribution` (drops, by cause, by leg) and `loss_statistics`
(injected %, expected lost probes, binomial sd, measured lost/%,
95% Wilson interval, whether injected lies inside it).
`measure_packet_loss(base_profile, phases)` runs sequential phases
(label, probe count, end-to-end loss) over one continuing probe
sequence -- phases share the base profile name so the RNG stream is
one fixture and only the loss threshold changes -- reporting
per-phase expected vs measured loss with Wilson interval, drop
attribution, loss runs/longest run, and at each phase change the
onset (first lost probe) or recovery (first ok probe, probes after
change, monotonic recovery delay). `main()` gains a
clean/loss50/healed episode and an i.i.d. 10% attribution case.

Residual limits, explicit: loss is still i.i.d. Bernoulli within a
phase -- no Gilbert-Elliott burst correlation, so real burstiness is
understated and the longest run is a fixture artefact, not a channel
property; a dropped connection models a failed probe, not packet
loss with retransmission (no TCP congestion-window/retx behaviour,
no UDP); recovery delay is bounded below by the probe interval and
the phase-change instant is the scheduled boundary, not a detected
healing; Wilson interval assumes independent probes.

### Executed locally after the fix (loopback, seed 146 unless stated)

| Case | Result |
|---|---|
| Episode clean10 / loss50x20 / healed10, interval 50 ms, run twice | Identical lost seqs both runs [16,18,20,22,23,24,26,27,29]; 31/40; loss50 phase 11/20, measured 45.0%, expected 10.0, sd 2.24, Wilson95 [25.82, 65.79]; onset first loss at seq 16 (6 probes after change), recovery first ok seq 30 (0 probes after change, 38.25 ms); longest loss run 3; attribution random_loss 9 (fwd 4 / rev 5), drop seqs exactly equal lost seqs |
| `measure(loss10, n=100)` attribution vs independent RNG recomputation | Measured 11.0%, Wilson95 [6.25, 18.63], expected 10.0 sd 3.0; attribution random_loss 11 (fwd 10 / rev 1) and the logged seqs match an independent recomputation of the seeded draws exactly -- the leg imbalance is this fixture's pattern, not a leg bias (n=200 i.i.d. case in `main()`: 9.0%, fwd 9 / rev 9; L1 n=1000 legs 54/65 at 10%) |
| Queue congestion case (256 kbps, cap 4, concurrency 10) | Attribution `queue_tail` 6, equal to queue `tail_drops_total` 6, zero random_loss -- causes are now separable in one report |
| Full `main()` suite | Exit 0, including new episode (seed 131: clean 10/10, loss50 9/20, healed 10/10, recovery seq 30, 38.31 ms) and i.i.d. 10% attribution (182/200, Wilson95 [5.77, 13.78]) |
| Regression | Baseline 20/20; multipath round-robin 20/20; DNS cache case 5/15 with 8 stale_failed, unchanged |

### `not_executed` for TW-NETWORK-146 (explicit, with reason)

Real packet loss on any link (netem/namespace impairment is blocked
locally), burst-correlated loss, TCP retransmission/congestion
response, UDP loss behaviour, ctunnel behaviour under loss, and any
Iran/abroad server scenario: no server authorisation in this task
and server execution was explicitly prohibited. The scaled episode
does not calibrate the 60 s backup-switch / 120 s failback defaults.
Real S1-S11 remain 0/11 executed, `not_executed`; Phase 1 remains
53/56. Owner: Network & Lab Engineer (network/lab testing), with
the tunnel-cores specialist for method rows; prerequisite is a
pinned lab topology with reviewed scripts, then the readiness
checklist before any server window. This commit moves the PR #877
head, so QA packages pinned to `471b1ff` are superseded; green CI
alone is not merge readiness, QA ruling required, merge by CEO's
Muse, PR to `dev` only. Merge-ready: 0/1 pending QA ruling.

## 12. Traffic shaping and egress QoS priority queueing (TW-NETWORK-148)

Audited on the TW-NETWORK-147 head (`ff42b95`, PR #877, base `dev`
only, fresh `dev` `a0463fb5477d5dbb421034d11ac5bbb97ded5dfb`):
the harness already modelled a shared FIFO bottleneck with
serialization and tail drop (TW-NETWORK-139) and path choice
(TW-NETWORK-141). This section is the complement -- egress queue
discipline -- and does not repeat either. Simulated locally only;
no server and no Iran test server was used.

### Gaps found, with executed evidence (seed 148, before the fix)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AG | No priority classes or scheduler: the only queue is FIFO | `hasattr(Harness, "measure_qos")` is false; Profile fields end at `bandwidth_kbps/queue_capacity_probes`; source mentions of qos/priority/dscp/starvation/weighted are all 0; `_Bottleneck.transmit(serialization_ms)` takes no class | Delivery order is arrival order by construction: an urgent/control probe queued behind bulk waits the full bulk backlog, and strict-priority vs weighted sharing cannot be compared at all |
| AH | No traffic shaping: bandwidth is serialization only, no token bucket | No shaper/token field anywhere (mentions 0); a 256 kbps profile spaces every packet by serialization from the first byte | Burst allowance is inexpressible: a shaped uplink that passes a 2 kB burst then paces at rate reads identically to a hard rate cap, so burst-then-pace behaviour (and its queueing delay) cannot be fixture-tested |
| AI | No per-class accounting, so starvation is invisible | Reports carry aggregate tx/rx and one queue's depth/wait/drops; no per-class delivered share, wait, or first-delivery field exists | Low-class starvation under sustained high-class load -- the classic strict-priority failure -- can be neither produced nor detected; aggregate rx stays healthy while one class gets nothing |
| AJ | No deterministic QoS fixture identity in any report | No scheduler/class/rate/horizon record exists to record; the FIFO queue result depends on thread arrival timing under concurrency | Two QoS readings would not be comparable: delivery order could differ by scheduling jitter with no recorded fixture to blame |

### Fix applied in `docs/local_impairment_harness.py`

`measure_qos(classes, arrivals, egress_kbps, scheduler=...,
shaper_rate_kbps=..., shaper_burst_bytes=..., horizon_ms=...,
starvation_wait_ms=...)` is a deterministic discrete-event egress
fixture (no sockets, no wall clock, `rng_used: false` recorded):
named classes with priority, weight and per-class queue capacity
(tail drop attributed `queue_tail_qos`); `strict_priority` or
`weighted_fair` (start-time fair queueing tags) scheduling;
non-preemptive serialization at `egress_kbps`; an optional
aggregate token-bucket shaper (rate + burst, tokens spent at
packet start; a packet waiting for tokens has not started, so a
higher class arriving during the wait re-selects ahead of it);
and an optional horizon after which queued/in-service packets
are `undelivered_at_horizon`, never delivered or dropped. The
report records fixture identity (scheduler, classes, rates,
burst, horizon, seed, tie-break rule), delivery order,
per-packet arrival/start/finish/wait/outcome, per-class
offered/delivered/dropped/undelivered, delivered byte share vs
weight share, wait avg/max, first delivery, and
`starved_classes` with reasons (zero delivered by horizon, or
max wait over a stated threshold). Invalid scheduler, unknown
class and burst smaller than the largest packet (which could
never start) are rejected with `ValueError`. `main()` gains
strict, weighted and shaper cases.

Residual limits, explicit: no DSCP marking/classification, no
policing (excess drop vs shaping delay are different; only
shaping is modelled), no AQM (RED/CoDel), no per-class shaper
or class hierarchy, and `weighted_fair` is an SFQ approximation,
not a kernel HTB/CBQ/tc qdisc; arrivals are a stated fixture,
not a traffic generator, and packet sizes are exact (no L2
overhead/fragmentation). Results are fixture properties, not
measurements of any real link or tunnel.

### Executed locally after the fix (simulated, seed 148 unless stated)

| Case | Result |
|---|---|
| Strict priority, 800 kbps (1000 B = 10 ms), low at 0/1 ms, high at 2/3 ms, low at 4 ms | Delivery order [0,2,3,1,4]: seq 0 already in service is not preempted, both high packets overtake queued low seq 1 (wait 29 ms vs high waits 8/17 ms) |
| Backlogged 8 high + 8 low at t=0, horizon 80 ms, weights 3:1 | Strict: order [0..7], high 8 delivered (100% bytes), low 0, `starved_classes=[low: zero_delivered_by_horizon]`. Weighted: order [0,1,2,8,3,4,5,9], high 6 / low 2, delivered byte share exactly 75.0/25.0 = weight share, no starved class |
| Sustained high every 10 ms + one low at 1 ms, horizon 95 ms | Strict: low delivered 0/1, undelivered_at_horizon 1, starved. Weighted: low delivered 1/1, wait 29 ms, first delivery 40 ms, not starved |
| Token-bucket shaper 800 kbps, burst 2000 B, egress 8000 kbps, 5x1000 B at t=0 | Starts [0,1,10,20,30] ms: burst passes 2 packets at egress speed, then pacing at exactly the shaper rate (1000 B per 10 ms) |
| Shaper re-selection, burst 1000 B, low seq1 queued for tokens, high seq2 arrives at 5 ms | Order [0,2,1], starts seq2 10 ms / seq1 20 ms: the token-waiting low packet had not started, so high correctly re-selected ahead |
| Per-class queue capacity 1, 3 low arrivals | Order [0,1], seq 2 dropped `queue_tail_qos`, attributed in `drops` |
| Determinism and validation | Repeat strict run byte-identical (`repeat == strict`); unknown scheduler, unknown class and burst<largest packet each raise `ValueError` with the stated reason |
| Full `main()` suite | Exit 0, including the three new QoS cases (strict/weighted order [0,2,3,1,4], shaper starts [0,1,10,20,30] ms); regression baseline 50/50, multipath round-robin 20/20 unchanged |

### `not_executed` for TW-NETWORK-148 (explicit, with reason)

Any real qdisc/shaper (tc/HTB/CBQ/netem is blocked locally and
no server execution was authorised), DSCP marking or
classification in ctunnel/panel/agent, policing, AQM behaviour,
per-class/hierarchical shaping, QoS interaction with TCP
congestion control or tunnel encapsulation overhead, and any
Iran/abroad server scenario. The scaled fixture does not
calibrate the 60 s backup-switch / 120 s failback defaults.
Real S1-S11 remain 0/11 executed, `not_executed`; Phase 1
remains 53/56. Owner: Network & Lab Engineer (network/lab
testing), with the tunnel-cores specialist for method rows;
prerequisite is a pinned lab topology with reviewed scripts,
then the readiness checklist before any server window. This
commit moves the PR #877 head, so QA packages pinned to
`ff42b95` are superseded; green CI alone is not merge readiness,
QA ruling required, merge by CEO's Muse, PR to `dev` only.
Merge-ready: 0/1 pending QA ruling.

## 13. Small MTU and simulated packet fragmentation (TW-NETWORK-150)

Audited on the TW-NETWORK-149 head (`2cd74d6`, PR #877, base `dev`
only, fresh `dev` `a0463fb5477d5dbb421034d11ac5bbb97ded5dfb`).
This section complements delay/jitter (§3, whole-probe timing) and
duplication/reordering (§6, whole-reply level) and does not repeat
either: here the unit is the fragment and the question is
reassembly. Simulated locally only; no server and no Iran test
server was used.

### Gaps found, with executed evidence (before the fix)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AK | No MTU/fragmentation model at all | Source mentions of mtu/fragment/mss/pmtu/reassembly/segment are all 0 in the harness (the only "fragmentation" mention in this audit was a QoS residual limit); `Profile` fields end at `bandwidth_kbps/queue_capacity_probes`; payloads are sent whole as framed TCP | A small-MTU tunnel path (encapsulation overhead shrinking usable MTU) reads identically to a 1500-byte path; overhead and fragment count are invisible |
| AL | Fragment-order reconstruction untestable | No fragment identity (offset/index) exists to arrive out of order; §6 reordering is whole replies | Whether reassembly reconstructs byte-identically from reversed fragment arrival cannot be fixture-tested |
| AM | Fragment loss has no whole-datagram consequence | Loss (§11) is per-probe/per-leg; one lost unit loses one probe | The defining fragmentation failure -- one lost fragment loses the entire datagram, with missing byte ranges -- is inexpressible, so loss amplification by fragment count cannot be shown |
| AN | No DF/PMTUD signal, reassembly timeout, or fixture identity | No dont_fragment, timeout-from-first-fragment, or fixture record exists | Oversize-with-DF drop vs silent fragmentation, and late-fragment expiry, cannot be distinguished; two readings would carry no fixture to compare |

### Fix applied in `docs/local_impairment_harness.py`

`measure_fragmentation(datagram_sizes, mtu_bytes, header_bytes=20,
dont_fragment=False, drop_fragments=(), arrival_order=None,
duplicate_fragments=(), fragment_interval_ms=1.0,
reassembly_timeout_ms=None)` is a deterministic discrete fixture
(no sockets, no wall clock, `rng_used: false` recorded): payloads
split so header+chunk <= MTU with non-final chunks a multiple of
8 bytes (IP fragment-offset units); fragments arrive in a stated
order at a stated interval; stated fragments are dropped (whole
datagram lost, missing indices and byte ranges reported); a
duplicate fragment is ignored and counted; reassembly must
reconstruct the deterministic payload byte-identically within an
optional timeout from first fragment arrival, else the outcome is
`incomplete_reassembly_timeout` with late fragments named;
`dont_fragment=True` drops an oversize payload whole as
`dropped_fragmentation_needed`, never fragmented. The report
records fixture identity (MTU, header, capacity, non-final chunk,
DF, interval, timeout, seed), per-datagram fragment
sizes/offsets/wire sizes, arrival order, outcome, overhead/wire
bytes, payload efficiency and reassembly latency. Invalid MTU,
unknown drop/duplicate fragment, non-permutation arrival order,
and drop+duplicate of one fragment raise `ValueError`. `main()`
gains in-order, reversed-arrival, one-fragment-lost and DF cases
at MTU 576.

Residual limits, explicit: no real PMTUD blackhole or ICMP
fragmentation-needed handling, no overlapping-fragment or
kernel reassembly-cache behaviour, header is a stated constant
(no tunnel encapsulation modelled), and arrival order/interval
are a stated fixture, not a link. Results are fixture
properties, not measurements of any real link or tunnel.

### Executed locally after the fix (simulated, seed 150 unless stated)

| Case | Result |
|---|---|
| MTU 576, header 20, payloads [2000, 500] in order | 2000 B -> 4 fragments [552,552,552,344], wire 2080 B, efficiency 96.15%, reassembled byte-identical, latency 3.0 ms at 1 ms interval; 500 B -> 1 fragment, reassembled |
| Reversed fragment arrival [3,2,1,0] | Reassembled byte-identical, 2/2 -- reconstruction is by offset, not arrival order |
| One fragment lost (index 2 of 2000 B) | `incomplete_fragment_loss`, missing range [1104,1656], whole datagram lost; 500 B datagram still reassembled (1/2) |
| DF at MTU 576, payloads [2000, 500] | 2000 B `dropped_fragmentation_needed`, 0 fragments sent; 500 B reassembled |
| Small MTU 256, payload 2000 B | 9 fragments [232x8,144], overhead 180 B, wire 2180 B, efficiency 91.74%, reassembled |
| Exact fit / one over, MTU 576 | 556 B -> 1 fragment; 557 B -> [552,5] (non-final chunk stays a multiple of 8) |
| Duplicate fragment, reassembly timeout | Duplicate index 1 ignored and counted, reassembled; interval 10 ms + timeout 25 ms -> `incomplete_reassembly_timeout`, late fragment [3], missing [1656,2000] |
| Determinism and validation | Repeat run byte-identical; MTU<=header, tiny MTU (chunk capacity <8), unknown drop, non-permutation order, drop+duplicate and empty input each raise `ValueError` |
| Full `main()` suite | Exit 0, including the four new fragmentation cases (2/2, 2/2 reversed, 1/2 fragment-lost, DF drop); regression baseline 50/50, multipath round-robin 20/20, QoS strict order [0,2,3,1,4] unchanged |

### `not_executed` for TW-NETWORK-150 (explicit, with reason)

Real fragmentation/PMTUD on any link or tunnel (no server
authorisation; server execution explicitly prohibited in this
task), ICMP fragmentation-needed / PMTUD blackhole behaviour in
ctunnel/panel/agent, overlapping-fragment handling, kernel
reassembly limits, and any Iran/abroad server scenario. The
scaled fixture does not calibrate the 60 s backup-switch / 120 s
failback defaults. Real S1-S11 remain 0/11 executed,
`not_executed`; Phase 1 remains 53/56. Owner: Network & Lab
Engineer (network/lab testing), with the tunnel-cores specialist
for method rows; prerequisite is a pinned lab topology with
reviewed scripts, then the readiness checklist before any server
window. This commit moves the PR #877 head, so QA packages pinned
to `2cd74d6` are superseded; green CI alone is not merge
readiness, QA ruling required, merge by CEO's Muse, PR to `dev`
only. Merge-ready: 0/1 pending QA ruling.

## 14. Variable delay and jitter: distribution, ordering, reproducibility (TW-NETWORK-152)

Audited on the TW-NETWORK-151 head (`bf252e9`, PR #877, base `dev`
only, fresh `dev` `a0463fb5477d5dbb421034d11ac5bbb97ded5dfb`).
This section complements MTU/fragmentation (§13), QoS/shaping
(§12) and random loss (§11) and does not repeat the basic
delay/jitter correction (§3) or whole-reply reordering (§6):
here the question is whether a variable-delay fixture is
deterministic, what distribution/correlation it can express,
and whether delivery ordering under jitter is reproducible
from the report. Simulated locally only; no server and no
Iran test server was used.

### Gaps found, with executed evidence (before the fix, seed 152, loopback)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AO | Delivery order under jitter not reproducible at a fixed seed; renaming the profile changes the samples | Same profile `jitter-A` (20 ms base, 30 ms jitter, n=30, concurrency 10) run twice: arrival orders differed, RTT avg 53.81 vs 52.40 ms; tight profile (5/2 ms, n=30, concurrency 30) gave 3 distinct arrival orders in 3 runs. Identical parameters renamed `jitter-A` -> `jitter-B`: applied mean 25.22 -> 24.43 ms (RNG streams keyed by profile name) | A jitter ordering conclusion cannot be replayed or compared across runs/fixtures; the seed alone does not identify the fixture |
| AP | Gaussian i.i.d. only: no distribution choice, no temporal correlation, no spike | `Profile` carries only `delay_ms/jitter_ms` (gaussian stdev); no distribution/correlation/spike field or `measure_jitter` exists; every probe/leg is an independent sample | Heavy-tailed, bimodal (two unequal paths), bounded-uniform, persistent delay episodes (correlated jitter) and occasional spikes are inexpressible, so `jitter_breach`-style thresholds cannot be fixture-tested against them |
| AQ | Applied-delay reporting is a mean, not a distribution, with no per-probe sample | Report `applied_delay_one_way_ms` keys are only legs/mean/clamped_at_zero/forward/reverse (forward/reverse = legs+mean); probe keys carry no applied delay; `self.applied` tuples are (leg, applied, clamped) with no seq tag | Which probe got which delay, and the applied stdev/min/p50/p95/max, cannot be recovered, so ordering cannot be attributed to samples and the truncated (clamped) distribution cannot be checked |
| AR | Only jitter metric is RTT sample stdev; no fixture identity/hash | `rtt_ms` keys are avg/min/p50/p95/max/stdev_sample; no packet-delay-variation, RFC 3550 interarrival jitter, autocorrelation, or sample hash anywhere in the report | Successive-probe variation, correlated vs i.i.d. jitter at equal stdev, and exact run-to-run sample equality are indistinguishable |

### Fix applied in `docs/local_impairment_harness.py`

`measure_jitter(n, base_delay_ms, jitter_ms, distribution,
send_interval_ms, correlation, spike_probability,
spike_extra_ms, label)` is a deterministic discrete fixture
(no sockets, no wall clock, `rng_used: true` recorded):
delivery = send + applied forward + applied reverse, arrival
order is delivery order with seq tie-break, so identical
inputs give byte-identical output. RNG streams key on
(seed, leg, seq) only; `label` is recorded but excluded, so
renaming cannot change samples. Distributions: gaussian
(base + N(0, jitter), clamped at zero and counted), uniform
(base + U(-jitter, +jitter), clamped and counted), exponential
(base + Exp(mean=jitter), extra delay only), bimodal
(base +/- jitter, p=1/2). `correlation` is an AR(1)
coefficient on the gaussian innovations per leg, so delay
episodes persist; spike probability/extra adds a counted
deterministic extra delay per leg. The report records fixture
identity (all parameters, jitter-parameter meaning, seed,
stream keying), per-probe send/raw/applied/clamped/spike per
leg with RTT, delivery, arrival position and displacement,
applied distribution per leg (mean/stdev/min/p50/p95/max,
clamps, spikes, lag-1 autocorrelation), RTT summary,
packet-delay-variation (abs successive RTT difference),
RFC 3550 interarrival jitter estimator, RTT lag-1
autocorrelation, ordering metrics (arrival order,
out-of-order, inversions, max displacement, max lateness vs
nominal), and a SHA-256 `sample_hash_sha256` over the
canonical per-probe samples. Invalid distribution, n<=0,
negative delay/jitter/interval, correlation outside (-1, 1),
correlation on a non-gaussian distribution, and spike
probability without spike extra raise `ValueError`. `main()`
gains gaussian, correlated rho=0.9, exponential and
bimodal+spike cases.

Residual limits, explicit: no queueing interaction (jitter
here is propagation only; §8/§12 own queueing), no loss or
retransmission, distributions are stated fixtures not fitted
to any real link, AR(1) is gaussian-only, and the discrete
fixture does not model OS sleep granularity that `measure()`
still has. Results are fixture properties, not measurements
of any real link or tunnel.

### Executed locally after the fix (simulated, seed 152 unless stated)

| Case | Result |
|---|---|
| Gaussian base 20 / jitter 30, interval 10 ms, n=100 | Applied forward mean 26.59 ms (nominal 20; 18/100 clamped at zero), stdev 23.06, p95 72.32, max 123.48; RTT mean 53.12, stdev 32.08, p95 111.06; PDV mean 39.19 / max 116.46; RFC 3550 jitter 41.17 ms; ordering 64 out-of-order, 167 inversions, max displacement 8; sample hash `4871991dc4d57cc6...` |
| Reproducibility | Repeat run byte-identical; renamed label gives identical sample hash and ordering; arrival order recomputed independently from per-probe send+applied samples matches the report exactly |
| Correlation, base 50 / jitter 20, n=200 | i.i.d. forward lag-1 autocorrelation 0.000 vs rho=0.9 fixture 0.895, at near-equal RTT mean/stdev (99.45/28.25 i.i.d. vs 98.50/28.76 correlated) -- correlation is now distinguishable from stdev |
| Exponential mean 30 on base 20, n=200 | Applied forward mean 49.89, p95 98.39, max 159.37, 0 clamped; RTT mean 100.66, p95 187.07, max 269.16; 119 out-of-order, 384 inversions, max displacement 19 |
| Uniform half-width 30 on base 50, n=200 | Applied forward mean 51.22, stdev 16.87 (analytic 30/sqrt(3)=17.32), min 20.24 / max 79.42 inside [20, 80]; RTT stdev 23.19; PDV mean 25.67 |
| Bimodal +/-40 on base 50 + 5% spike +200 ms, n=200 | Spikes forward 15/200; RTT mean 123.00, p50 100, p95 300, max 500; PDV mean 91.26 / max 400; RFC 3550 jitter 104.73 ms; 139 out-of-order, 784 inversions, max displacement 36 |
| Validation | Unknown distribution, correlation=1.0, correlation on uniform, spike probability without extra, n=0 and negative jitter each raise `ValueError` |
| Full `main()` suite | Exit 0, including the four new jitter cases (gaussian RTT mean 43.97 / 57 out-of-order; correlated rho=0.9 30 out-of-order; exponential RTT p95 202.20; bimodal+spike RTT p95 300); regression baseline 50/50 unchanged |

### `not_executed` for TW-NETWORK-152 (explicit, with reason)

Real variable delay/jitter on any link or tunnel (no server
authorisation; server execution explicitly prohibited in this
task), ctunnel/panel/agent `jitter_breach`/`degraded`
transitions under jitter, jitter interacting with queueing,
loss or retransmission on a real path, and any Iran/abroad
server scenario. The scaled fixture does not calibrate the
60 s backup-switch / 120 s failback defaults. Real S1-S11
remain 0/11 executed, `not_executed`; Phase 1 remains 53/56.
Owner: Network & Lab Engineer (network/lab testing), with the
tunnel-cores specialist for method rows; prerequisite is a
pinned lab topology with reviewed scripts, then the readiness
checklist before any server window. This commit moves the
PR #877 head, so QA packages pinned to `bf252e9` are
superseded; green CI alone is not merge readiness, QA ruling
required, merge by CEO's Muse, PR to `dev` only.
Merge-ready: 0/1 pending QA ruling.

## 15. Flow control and simulated send-window cap (TW-NETWORK-154)

Audited on the TW-NETWORK-152 head (`266b17d`, PR #877, base `dev`
only, fresh `dev` `a0463fb5477d5dbb421034d11ac5bbb97ded5dfb`).
This section complements bandwidth/queue congestion (§8), QoS
shaping (§12) and jitter (§14): here the question is whether a
sender capped by a byte send window -- min(cwnd, rwnd) -- is
expressible at all. Simulated locally only; no server and no
Iran test server was used, and no new `not_executed` scenario is
presented as success evidence.

### Gaps found, with executed evidence (before the fix, seed 154, loopback)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AS | No send window at all: no cwnd/rwnd field, no flow-control fixture | `measure()` parameters are only profile/n/payload_len/concurrency; `Profile` fields carry no window field; `measure_flow_control` does not exist | A window smaller than the bandwidth-delay product (throughput stuck at window/RTT on a fast link) is inexpressible, so a tunnel that looks slow because of its window reads as a slow path |
| AT | Only in-flight control is the concurrency thread pool, uncapped in bytes | 20 probes x 8000 B, 100 ms one-way delay, concurrency 20: 20/20, RTT avg 209.17 ms, all 160 kB in flight at once over a ~200 ms RTT path | In-flight bytes are whatever the caller asks for; no cap is enforced or reported, so window-limited behaviour cannot be distinguished from link-limited behaviour |
| AU | No receiver window, zero-window stall, ack clocking or BDP reporting | Report keys carry no in-flight, window, BDP, stall or persist field; nothing in the harness models an advertised window closing | A receiver that stops reading (zero window, persist probes, stall) and recovery when it reopens are invisible; completion time has no window attribution |
| AV | No window growth (slow start) | No cwnd state exists to grow; every run sends at full concurrency from the first probe | Ramp-up over the first RTTs and its completion-time cost cannot be fixture-tested |

### Fix applied in `docs/local_impairment_harness.py`

`measure_flow_control(total_bytes, mss_bytes, base_rtt_ms,
link_kbps, cwnd_bytes, rwnd_bytes, initial_cwnd_bytes,
zero_window_ms, persist_interval_ms, label)` is a deterministic
discrete-event fixture (no sockets, no wall clock, `rng_used:
false` recorded): in-flight unacknowledged bytes never exceed
min(cwnd, rwnd), a segment is acked `base_rtt_ms` after it
finishes serializing on the optional link, and each ack frees
window and clocks further sends. `rwnd_bytes=None` means the
receiver is not the limit; rwnd below cwnd makes the receiver
the limiter. `initial_cwnd_bytes` below the cap models slow
start (cwnd +1 MSS per ack, doubling per RTT, up to the cap).
`zero_window_ms` models a zero advertised window at t=0: the
sender stalls, sends a persist probe every
`persist_interval_ms`, and starts only when the window opens.
The report records fixture identity, per-segment
send/tx/ack/in-flight/cwnd/effective-window/clocked-by-ack, max
in-flight vs cap and cap violations, completion time,
throughput vs the analytic window/RTT cap and vs link rate,
BDP and window-vs-BDP, link utilisation, limiting factor
(cwnd/rwnd/link), stall and persist probes, initial vs
ack-clocked sends, cwnd start/final/growth steps, and a SHA-256
sample hash (label excluded). Invalid totals, RTT, link rate,
window below MSS, initial cwnd outside [MSS, cap], and negative
zero-window/persist values raise `ValueError`. `main()` gains
cwnd-capped, rwnd-capped, link-limited and zero-window cases.

Residual limits, explicit: no loss or retransmission, no AIMD /
congestion avoidance or ssthresh, no delayed ACK, Nagle, pacing,
ECN or real TCP/QUIC window autotuning, ack is a fixed
base-RTT after serialization (no ack compression or reverse-path
queueing), and the zero window is only at t=0, not mid-transfer.
Results are fixture properties, not measurements of any real
link or tunnel.

### Executed locally after the fix (simulated, seed 154 unless stated)

| Case | Result |
|---|---|
| cwnd 10 kB, RTT 100 ms, 100 kB, no link limit | Max in-flight 10000 B = cap, 0 violations, completion 1000 ms, throughput 800.0 kbps = analytic window/RTT cap 800.0; 10 initial + 90 ack-clocked sends; limiting factor cwnd |
| cwnd 50 kB, same otherwise | Completion 200 ms, throughput 4000.0 kbps = window/RTT cap; window, not link, sets the rate |
| rwnd 10 kB with cwnd 100 kB | Identical timing to cwnd 10 kB (1000 ms, 800.0 kbps, same sample hash), limiting factor rwnd -- receiver window is the cap |
| Link 800 kbps, window 100 kB, RTT 100 ms | BDP 10000 B, window/BDP 10.0, completion 1100 ms (1000 ms serialization + RTT), throughput 727.27 kbps, link utilisation 90.91%, limiting factor link |
| Link 100 Mbps, cwnd 10 kB, RTT 100 ms | BDP 1250000 B, window/BDP 0.008, completion 1001.52 ms, throughput 798.79 kbps vs window cap 800.0, link utilisation 0.8% -- fast link, window-capped |
| Zero window 500 ms, persist 200 ms, then cwnd 10 kB, 20 kB | Stall 500 ms, 2 persist probes, no sends before the window opens, completion 700 ms |
| Slow start initial cwnd 1 kB, cap 64 kB, 63 kB, RTT 100 ms | Sends per RTT round 1/2/4/8/16/32 (doubling), completion 600 ms, max in-flight 32000 B, 0 cap violations |
| Partial last segment (10500 B, MSS 1000) | 11 segments, completion 200 ms, max in-flight 10000 B, 0 violations |
| Reproducibility | Renamed label gives identical sample hash; in-flight cap recomputed independently from per-segment send/ack times never exceeds the window |
| Validation | 8 invalid inputs (zero total/RTT/link, window below MSS, rwnd below MSS, initial cwnd above cap, negative zero-window, zero persist interval) each raise `ValueError` |
| Full `main()` suite | Exit 0, including the four new flow-control cases (cwnd 1000 ms/800 kbps, rwnd 1000 ms/800 kbps, link 1100 ms/727.27 kbps, zero-window 700 ms); regression baseline 50/50 unchanged |

### `not_executed` for TW-NETWORK-154 (explicit, with reason)

Real flow control on any link or tunnel (no server
authorisation; server execution explicitly prohibited in this
task), ctunnel/panel/agent window or throughput-threshold
transitions, window behaviour interacting with loss,
retransmission, queueing or a real receiver on a real path, and
any Iran/abroad server scenario. The scaled fixture does not
calibrate the 60 s backup-switch / 120 s failback defaults.
Real S1-S11 remain 0/11 executed, `not_executed`; Phase 1
remains 53/56. Owner: Network & Lab Engineer (network/lab
testing), with the tunnel-cores specialist for method rows;
prerequisite is a pinned lab topology with reviewed scripts,
then the readiness checklist before any server window. This
commit moves the PR #877 head, so QA packages pinned to
`266b17d` are superseded; green CI alone is not merge readiness,
QA ruling required, merge by CEO's Muse, PR to `dev` only.
Merge-ready: 0/1 pending QA ruling.

## 16. ECN marking and DSCP rewrite/removal (TW-NETWORK-156)

Audited on the TW-NETWORK-154 head (`1624e4e`, PR #877, base `dev`
only, fresh `dev` `1aefc0063c860e2dfa17f07df787b8e369e3ac77`).
This section complements bandwidth/queue congestion (§8), QoS
shaping (§12) and flow control (§15): here the question is
whether the marks themselves -- DSCP class and ECN codepoint --
survive, are rewritten, or are bleached on a simulated path.
Simulated locally only; no server and no Iran test server was
used, and no conclusion is drawn beyond the simulation. Marks
are recorded exactly; nothing here measures a real path.

### Gaps found, with executed evidence (before the fix, seed 156, loopback)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| AW | No ECN at all: no codepoint field, no marking fixture | `measure_ecn_dscp` does not exist; `measure()` parameters are only profile/n/payload_len/concurrency; `Profile` fields end at `bandwidth_kbps/queue_capacity_probes`; source mentions of ecn/not-ect/ect(/ce_mark are all 0 | CE marking under congestion, and the difference between ECT(0), ECT(1), CE and Not-ECT, are inexpressible; a tunnel path that marks or bleaches ECN reads identically to one that preserves it |
| AX | No DSCP field or rewrite/removal model | Source mentions of dscp are 2, both residual-limit statements ("No DSCP marking"); no dscp/diffserv/ds_byte/bleach field or report key | DSCP remarking (one class rewritten into another) and bleaching to 0 are invisible, so QoS class survival across a simulated path cannot be checked at all |
| AY | No mark recording in any report | Baseline report keys carry no dscp/ecn/ds-byte field (5/5 probes, keys read back) | Even a hypothetical marking hop would leave no exact record of marks before/after, so bleaching could neither be proven nor excluded |
| AZ | No mark-vs-drop distinction | Nothing models a mark decision, so Not-ECT (drop instead of mark), already-CE (stays CE) and ECN clearing have no representation | Congestion signalling would be conflated with loss or ignored; endpoint-visible CE counts cannot be fixture-tested |

### Fix applied in `docs/local_impairment_harness.py`

`measure_ecn_dscp(packets, hops, label)` is a deterministic
discrete fixture (no sockets, no wall clock, `rng_used: false`
recorded): each packet is `(dscp, ecn[, queue_depth])` with
DSCP 0-63 and ECN 0-3 or the names `Not-ECT` / `ECT(1)` /
`ECT(0)` / `CE`; the DS byte `(dscp << 2) | ecn` is recorded
exactly at entry, after every hop and at exit. Each hop may
rewrite DSCP by `dscp_map` (unmapped values preserved) or
`dscp_set` outright (`dscp_set=0` models removal/bleaching to
best effort), trigger a mark decision when a packet's
`queue_depth` reaches `ecn_mark_threshold` (or `ecn_mark_all`),
and/or clear ECN with `ecn_clear` (a bleaching fault, rejected
in combination with marking on the same hop). Marking follows
the codepoint rules: ECT(0)/ECT(1) become CE, already-CE stays
CE, and Not-ECT that would be marked is dropped instead
(`drop_not_ect_on_mark`, default true; false passes it
unmarked and records that). DSCP rewriting never touches the
ECN bits and vice versa. The report records fixture identity,
per-packet initial/final marks, per-hop before/after
DSCP/ECN/DS byte with actions and `mark_triggered`, outcome
and `dropped_at_hop`, totals (CE marks, already-CE, Not-ECT
drops/passes, ECN bleaching with CE bleaching split out, DSCP
rewrites, DSCP bleaching to zero, preserved hop events),
end-to-end unchanged counts, initial->final transition counts
for delivered packets, and a SHA-256 sample hash (label
excluded). Invalid DSCP/ECN/queue values, empty packets/hops,
conflicting `dscp_map`+`dscp_set`, clear-plus-mark, unknown hop
keys and duplicate hop names raise `ValueError`. `main()` gains
preserve, mark+rewrite, bleach and CE-survives-DSCP-clear cases.

Residual limits, explicit: no real AQM (CoDel/RED/PIE) or queue
(the mark trigger is a stated queue-depth threshold, not a
queue simulation), no policer/shaper interaction, no tunnel
encapsulation marking propagation (inner/outer header rules),
no endpoint ECN response (ECE/CWR, congestion-window
reduction, AccECN), and no per-class queue treatment of the
rewritten DSCP. Results are fixture properties, not
measurements of any real link, tunnel or provider remarking
behaviour.

### Executed locally after the fix (simulated, seed 156 unless stated)

| Case | Result |
|---|---|
| Preserve hop, no mark: (46, ECT(0)), (34, ECT(1)), (0, Not-ECT) | 3/3 delivered, DS bytes 186 / 137 / 0 unchanged, 0 rewrites, 0 marks, DSCP and ECN unchanged end-to-end 3/3 |
| Mark threshold queue>=10 + DSCP map {46->0, 34->26}, 5 packets | ECT(0) DSCP46 queue12 -> DSCP0 CE, DS byte 186->3; ECT(1) DSCP34 -> DSCP26 CE, 137->107; Not-ECT queue12 dropped at the hop, not marked; already-CE stays CE (DSCP46->0, 187->3); ECT(0) queue3 below threshold stays ECT(0) (DSCP46->0, 186->2). Totals: CE marked 2, already-CE 1, Not-ECT dropped 1, DSCP rewritten 4, bleached to zero 3; delivered 4/5 |
| Bleach hop `dscp_set=0` + `ecn_clear`: (46, CE), (34, ECT(0)), (0, Not-ECT) | 3/3 delivered all DS byte 0; ECN bleached 2 (CE bleached 1 split out), DSCP rewritten 2, bleached to zero 2; the already-zero packet records no action |
| Two hops: AQM mark then DSCP clear, (46, ECT(0), queue12) | Hop 1 ECT(0)->CE with DSCP46 preserved; hop 2 DSCP46->0 with CE preserved; final DS byte 3 -- DSCP removal does not clear CE in the fixture |
| Not-ECT with `drop_not_ect_on_mark=false`, mark-all | Delivered unmarked, recorded `not_ect_passed_unmarked` 1, DS byte 0 unchanged |
| Reproducibility / exactness | Renamed label gives identical sample hash; every recorded DS byte recomputed independently as `(dscp<<2)\|ecn` matches |
| Validation | 13 invalid inputs (DSCP 64/-1/bool, ECN 4/unknown name, negative queue, empty packets/hops, map+set conflict, clear+mark conflict, unknown hop key, duplicate hop name, map value 64) each raise `ValueError` |
| Full `main()` suite | Exit 0, including the four new ECN/DSCP cases (preserve 3/3, mark+rewrite 4/5 delivered with 1 Not-ECT drop, bleach 3/3 to DS byte 0, CE-survives 1/1); regression baseline 50/50 unchanged |

### `not_executed` for TW-NETWORK-156 (explicit, with reason)

Real ECN marking or DSCP remarking/bleaching on any link,
tunnel or provider path (no server authorisation; server
execution explicitly prohibited in this task), ctunnel/panel/
agent marking or QoS-class transitions, AQM behaviour in a real
queue, encapsulation marking propagation, endpoint ECN
response, and any Iran/abroad server scenario. The fixture does
not calibrate the 60 s backup-switch / 120 s failback defaults
and supports no conclusion about real-path marking. Real S1-S11
remain 0/11 executed, `not_executed`; Phase 1 remains 53/56.
Owner: Network & Lab Engineer (network/lab testing), with the
tunnel-cores specialist for method rows; prerequisite is a
pinned lab topology with reviewed scripts, then the readiness
checklist before any server window. This commit moves the PR
#877 head, so QA packages pinned to `1624e4e` are superseded;
green CI alone is not merge readiness, QA ruling required,
merge by CEO's Muse, PR to `dev` only. Merge-ready: 0/1
pending QA ruling.

## 17. Open Network PR queue re-read + packet corruption (TW-NETWORK-158)

Queue re-read against fresh `dev`
`1aefc0063c860e2dfa17f07df787b8e369e3ac77` (2026-12-31, before
this commit). Only Network & Lab Engineer PRs are listed; the
many other open PRs on `dev` are not ours. Green CI alone is
not merge readiness for any row; QA ruling is separate and
merge is by the CEO's Muse. Merge-ready: 0/3 pending QA.

| PR | Head | Base | Mergeable | CI on head | Ahead/behind `dev` | Files | Dependency |
|---|---|---|---|---|---|---|---|
| #877 | `2c345171e22c3bf44b193feb2a7685d21809d3a3` | `dev` | true / clean | 6/6 success (govulncheck, build-vet-test, ui-smoke, each x2) | ahead 20, behind 55, diverged | `docs/local-impairment-harness-audit-tw131.md`, `docs/local_impairment_harness.py` | none on #861/#856 (disjoint files); this commit moves its head |
| #861 | `66720388403a402791860a40a1d587de8be2ac95` | `dev` | true / clean | 6/6 success (same three checks x2) | ahead 20, behind 97, diverged | `docs/local-loopback-tunnel-matrix-execution-tw-network-82.md` | none on #877/#856 (disjoint files) |
| #856 | `d509f118994cc278472a257ba296a7fbeaa67108` | `dev` | true / clean | 6/6 success (same three checks x2) | ahead 6, behind 112, diverged | `docs/local-lab-execution-tw-network-33.md`, `docs/phase1-network-evidence-index-tw-network-34.md`, `docs/phase2-agent-acceptance-and-backend-dependencies.md` | none on #877/#861 (disjoint files) |

All three are clean against current `dev` despite being behind
it, because their files are disjoint from each other and from
the intervening `dev` changes; "behind" here is not dirty.
No row is declared merge-ready.

### Gaps found, with executed evidence (before the fix, seed 158, loopback)

| # | Gap | Evidence | Effect |
|---|---|---|---|
| BA | No corruption injection at all | Source mentions of corrupt / checksum / crc32 / bit_flip are all 0; `measure_corruption` does not exist; `Profile` fields end at `bandwidth_kbps/queue_capacity_probes` | A bit-flipped packet (netem corrupt) is inexpressible, so receiver checksum-drop behaviour cannot be fixture-tested |
| BB | No checksum model or detection accounting | Baseline report keys carry no corrupt/crc/checksum field; payload verification only compares the echo byte-identically | Detected-corrupt drop vs delivered-intact vs delivered-corrupt cannot be distinguished or counted |
| BC | Re-checksummed corruption unrepresentable | Nothing recomputes a checksum after damage | The worst case -- a downstream device re-checksumming damaged data so the receiver accepts it -- reads identically to a clean path |

### Fix applied in `docs/local_impairment_harness.py`

`measure_corruption(payload_lens, corruptions, label)` is a
deterministic discrete fixture (no sockets, no wall clock,
`rng_used: false` recorded): frame = 4-byte big-endian seq
header + deterministic payload + CRC-32 trailer over
header+payload. Stated bit flips address exact frame byte/bit
offsets (header, payload or CRC field, counted by region),
optionally with `fix_crc` recomputing the trailer after
corruption. Receiver rule: CRC mismatch is
`detected_corrupt_dropped`, never delivered; CRC match with a
frame differing from the original is
`delivered_corrupt_undetected`, counted separately; cancelling
flips are a recorded no-op delivered intact. The report records
fixture identity, per-packet flips, net changed bits/bytes,
original/received SHA-256, outcome, totals, net bit-error rate
and a SHA-256 sample hash (label excluded). Invalid payload
lengths, seq, byte/bit offsets and unknown spec keys raise
`ValueError`. `main()` gains clean, payload/header/CRC-flip,
fix-crc-undetected and cancelling-flip cases.

Residual limits, explicit: no real NIC checksum offload,
IP/TCP/UDP checksum, tunnel AEAD authentication failure,
retransmission, FEC or error-correction behaviour is modelled;
CRC-32 is a fixture detector, not a claim about any product
checksum, and a single-bit flip is always CRC-detectable here
by construction, so detection rates are fixture properties.

### Executed locally after the fix (simulated, seed 158 unless stated)

| Case | Result |
|---|---|
| Clean 3x64 B | 3/3 `delivered_ok`, 0 flips, BER 0.0 |
| Payload flip (seq1 byte10 bit0), header flip (seq2 byte0 bit7), CRC-field flip (seq3 byte71 bit3), 4x64 B | 1 delivered_ok, 3 `detected_corrupt_dropped`; flips by region header/payload/crc_field 1/1/1; net changed 3 bits / 3 bytes; BER 0.001302 |
| `fix_crc` payload flip, 2x64 B | 1 delivered_ok, 1 `delivered_corrupt_undetected` (CRC ok at receiver, frame differs; net 17 bits / 5 bytes = 1 payload bit + recomputed CRC trailer) |
| Cancelling flips (same bit twice), 1x64 B | `delivered_ok`, flips_applied 2, net changed 0, no_op_packets 1 |
| Multi-flip 3 payload bits + zero-length payload packet | Zero-length packet delivered_ok; multi-flip packet detected and dropped; net 3 bits |
| Reproducibility | Renamed label gives identical sample hash |
| Validation | 10 invalid inputs (empty payloads, seq out of range, byte out of frame, bit 8/-1/bool, negative/bool payload length, unknown spec key, non-int payload) each raise `ValueError` |
| Full `main()` suite | Exit 0, including the four new corruption cases (clean 3/3, flips 1 ok + 3 detected, fix-crc 1 undetected, cancelling 1 ok); regression baseline 50/50 unchanged |

### `not_executed` for TW-NETWORK-158 (explicit, with reason)

Real packet corruption or checksum failure on any link, tunnel
or provider path (no server authorisation; server execution
explicitly prohibited in this task), ctunnel/panel/agent
integrity-check transitions, AEAD authentication failure,
retransmission/FEC recovery, and any Iran/abroad server
scenario. The fixture does not calibrate the 60 s backup-switch
/ 120 s failback defaults and supports no conclusion about
real-path corruption rates. Real S1-S11 remain 0/11 executed,
`not_executed`; Phase 1 remains 53/56. Owner: Network & Lab
Engineer (network/lab testing), with the tunnel-cores
specialist for method rows; prerequisite is a pinned lab
topology with reviewed scripts, then the readiness checklist
before any server window. This commit moves the PR #877 head,
so QA packages pinned to `2c34517` are superseded; green CI
alone is not merge readiness, QA ruling required, merge by
CEO's Muse, PR to `dev` only. Merge-ready: 0/1 pending QA
ruling (queue-wide 0/3 above).
