#!/usr/bin/env python3
"""Local loopback impairment harness (TW-NETWORK-131 correction).

Scope guard: binds/connects only to 127.0.0.1. This is a link-level
simulation for lab preparation; it is NOT ctunnel/panel/agent execution
and must never be reported as a real Iran/abroad scenario result.

Corrections vs the TW-NETWORK-127 ad-hoc harness:
1. Loss is specified end-to-end. The symmetric per-leg rate is derived as
   q = 1 - sqrt(1 - p), so measured loss compares to the injected value
   named in L1 (1%/5%/10%), instead of silently doubling it per leg.
2. Delay/jitter is sampled independently per leg (the old code slept the
   same sample twice, inflating RTT jitter stdev from sqrt(2)*sigma to
   2*sigma).
3. Applied delay per leg is recorded; clamping at zero is counted, so a
   base<<jitter profile reports its real applied mean instead of the
   nominal base (20 ms base + 60 ms jitter applies ~35 ms mean).
4. Client timeout is derived from the profile
   (2*(base + 5*jitter) + 1 s margin) and recorded, so pure delay is
   not miscounted as loss; timeouts are a separate error class.
5. Length-prefixed framing with read-exactly and byte-identical payload
   verification (the old single recv(2048) counted a truncated 5000-byte
   echo as success).
6. Per-probe deterministic RNG seeded by (seed, profile, probe id, leg),
   so results do not depend on thread scheduling; profile is an
   immutable snapshot per run, not mutated global state.
7. Error taxonomy: timeout / empty_or_reset / payload_mismatch counted
   separately; RTT reported as avg/min/p50/p95/max + sample stdev.

8. Timestamps (TW-NETWORK-133, per docs/clock-sync-timestamp-design.md):
   durations use time.monotonic_ns(), never wall-clock subtraction, so an
   NTP step cannot fabricate or erase RTT/recovery time. Each profile
   records observed_at UTC (millisecond precision, Z) at start/end, a
   per-probe sequence with monotonic offset, wall-vs-monotonic drift over
   the profile, and a wall-step flag per probe (|wall delta - monotonic
   delta| > 50 ms). NTP sync state/offset are recorded as null with a
   reason when they cannot be read locally, never as 0.

9. Duplication / reordering (TW-NETWORK-135): the old harness could neither
   inject nor observe either -- probes were strictly sequential (max one in
   flight, so arrival order equalled send order trivially) and the client
   read exactly one framed reply then closed, silently discarding a
   duplicate copy as "ok". Profiles now carry duplicate_probability (extra
   copy of the reply on the same connection, deterministic per probe) and
   reorder_probability + reorder_extra_delay_ms (reply held back, so later
   probes overtake it when concurrency > 1). measure() records arrival
   order, out-of-order arrivals, inversions, max displacement, and
   duplicates injected vs observed. Duplicate observation uses an explicit
   post-reply drain window, enabled only when the profile injects
   duplicates, and the report states whether the check was enabled; with
   it disabled a duplicate is still invisible, now explicitly rather than
   silently. RTT is measured to the first reply, before the drain.

10. Asymmetric path / one-way connectivity (TW-NETWORK-137): the old
    profile forced identical loss/delay/jitter on both legs, applied-delay
    records carried no leg tag, and the only "down" state closed the
    connection immediately -- a reset the client detects in milliseconds,
    indistinguishable forward-down vs reverse-down, with upstream (echo)
    execution unrecorded. Per-leg overrides (loss/delay/jitter forward and
    reverse, defaulting to the symmetric values) now express asymmetric
    paths, applied delay is reported per leg, effective end-to-end loss
    is computed as 1-(1-q_fwd)(1-q_rev), and down_forward/down_reverse
    model silent one-way blackholes: the connection is held without a
    reply until the client times out. Echo executions are counted per
    profile, so reverse-down (upstream executed, client sees timeout --
    retry would duplicate the request) is distinguishable from
    forward-down (upstream never reached). Legacy down=True keeps its
    immediate-close semantics for L5.

11. Bandwidth limit / queue congestion (TW-NETWORK-139): the old profile
    had no bandwidth or queue field, each connection slept its delay in
    its own thread, and payload size did not affect RTT (64 B and 50 kB
    both ~1 ms), so serialization delay, queueing delay growth under
    concurrency, and tail drop were all inexpressible; worse, at
    concurrency 100 the harness's own listen(50) backlog produced 20
    client timeouts counted as measured loss with no queue accounting.
    Profiles now carry bandwidth_kbps (per direction, None = unlimited)
    and queue_capacity_probes (default 32 when bandwidth is set): each
    direction is a shared FIFO bottleneck where a probe reserves a
    serialization slot of (payload+8)*8/bandwidth, waits behind earlier
    probes, and is tail-dropped (counted separately as a queue drop,
    not injected loss) when the queue is full. The report records queue
    depth/wait/drops per direction, serialization time, and achieved
    goodput, and the client timeout includes worst-case queueing.
    Listen backlog is raised so harness accept capacity is not mistaken
    for simulated congestion.

12. Multipath routing / simulated path switching (TW-NETWORK-141): the
    old harness had exactly one path -- one Profile per measure(), one
    proxy, no per-probe path tag -- so a down primary read as total loss
    with no backup to switch to, and the only "switch" (mutating
    h.profile mid-run) was unrecorded: fast/slow RTTs mixed into one
    average (2 ms and 304 ms probes averaged 153 ms) while the report
    still named only the first profile. measure_multipath() now takes a
    list of named path Profiles, each with its own proxy port and
    bottleneck queues, and a selection policy: round_robin striping, or
    primary_backup with a scheduled switch/failback
    (switch_schedule={probe: path}) and/or failover after K consecutive
    failures, plus an optional simulated switch_delay_ms gap during
    which no probe is sent. Every probe records its path, every switch
    is recorded with reason, trigger probe and monotonic offset, and the
    report gives per-path tx/rx/loss/RTT, probes lost between trigger
    and first success on the new path, switch latency (trigger to first
    ok on the new path), and probes in flight across a switch (they keep
    their old-path snapshot). Aggregate RTT over mixed paths is reported
    only alongside per-path RTT, never alone.

13. DNS cache / simulated record expiry (TW-NETWORK-143): the old harness
    connected to an IP literal only -- no name, no resolver, no TTL -- so
    a record change (the panel's DNS failover rewrites the A/AAAA set,
    cluster_dns.go, TTL floored at 60 s on Cloudflare) read as instant
    recovery: the closest model, a scheduled path switch, recovered on
    the very next probe. A real client keeps using its cached answer
    until the TTL expires, so a dead hub keeps receiving (and failing)
    probes after the record is already fixed, and a live-but-retired hub
    keeps serving stale probes that look healthy. measure_dns_cache()
    adds a simulated local resolver in front of the named path Profiles:
    an authoritative record (one endpoint) that changes on a probe
    schedule, a per-client cache with ttl_ms (scaled-down TTL; 0 = look
    up every probe), optional staggered initial cache ages for a client
    fleet, and per-probe resolved-vs-authoritative endpoint, cache
    hit/miss, cache age, TTL remaining and stale flag. The report counts
    lookups, stale probes split stale-ok vs stale-failed, and per record
    change the convergence delay/probes until a client first resolves
    the new endpoint (bounded by the TTL, never instant unless TTL=0).
    No real DNS query is sent; resolution is simulated locally.

14. Random packet loss episodes and recovery (TW-NETWORK-146): loss was
    i.i.d. Bernoulli at one constant rate for a whole measure() run, the
    report carried no seed and no drop attribution (a lost probe was
    just empty_or_reset, indistinguishable random loss vs queue tail
    drop vs down, leg unknown), measured_loss_pct was a bare point
    estimate with no expected count or interval, and a loss episode
    that heals (onset, burst, recovery latency) was inexpressible --
    L5 cuts are down=True, not random loss. Determinism itself held
    (per-probe RNG seeded by seed+profile name+probe+leg, identical
    across processes/PYTHONHASHSEED) but was unverifiable from the
    report, and renaming a profile silently changed the loss pattern.
    Now every injected drop is logged with probe, leg and cause
    (random_loss / queue_tail / down / down_forward / down_reverse),
    measure() reports the seed, loss attribution and binomial/Wilson
    statistics, and measure_packet_loss() runs sequential phases
    (label, probe count, end-to-end loss) over one continuing probe
    sequence, reporting per-phase expected vs measured loss with a
    95% Wilson interval, loss runs, and recovery (first ok probe and
    delay after loss drops at a phase change). Phases share the base
    profile name so the RNG stream is one fixture, not renamed per
    phase. Still i.i.d. within a phase: no Gilbert-Elliott burst
    correlation, and a dropped connection is a failed probe, not
    retransmission.

15. Traffic shaping and egress QoS priority queueing (TW-NETWORK-148):
    the only queue was the TW-NETWORK-139 shared FIFO bottleneck --
    no priority class, no scheduler, no token-bucket shaper, no
    per-class accounting -- so an urgent probe waited behind bulk
    in arrival order, a burst allowance could not be expressed
    (bandwidth was serialization only), and low-class starvation
    under sustained high-class load was neither producible nor
    reportable. measure_qos() is a deterministic discrete-event
    egress fixture (no sockets, no wall clock, rng_used=False in
    the report): named classes with priority/weight/per-class
    queue capacity (tail drop attributed queue_tail_qos),
    strict_priority or weighted_fair (start-time fair queueing
    tags) scheduling, non-preemptive serialization at egress_kbps,
    an optional aggregate token-bucket shaper (rate + burst;
    a packet waiting for tokens has not started, so a higher
    class arriving during the wait re-selects ahead of it), and
    an optional horizon after which queued/in-service packets are
    undelivered_at_horizon, never delivered or dropped. The
    report records fixture identity, delivery order, per-packet
    arrival/start/finish/wait, per-class offered/delivered/
    dropped/undelivered, delivered byte share vs weight share,
    wait avg/max, first delivery, and starved classes with
    reasons (zero delivered by horizon, or max wait over a stated
    threshold). No DSCP marking, policing, AQM, per-class shaper
    or real qdisc (HTB/CBQ/tc) is modelled; weighted_fair is an
    SFQ approximation, not a kernel scheduler.

16. Small MTU and simulated fragmentation (TW-NETWORK-150): the
    harness sent whole framed payloads over loopback -- no MTU,
    no fragmentation, no reassembly -- so a tunnel path with a
    small MTU (encapsulation overhead shrinking the usable MTU)
    read identically to a 1500-byte path, fragment loss losing
    the whole datagram was inexpressible, and out-of-order
    fragment arrival had no reconstruction to check.
    measure_fragmentation() is a deterministic discrete fixture
    (no sockets, no wall clock, rng_used=False): payloads are
    split so header+chunk <= mtu_bytes with non-final chunks a
    multiple of 8 bytes (IP fragment-offset units), fragments
    arrive in a stated order at a stated interval, stated
    fragments are dropped, a duplicate fragment is ignored and
    counted, and reassembly must reconstruct the payload
    byte-identically before an optional reassembly timeout
    (from first fragment arrival); a missing or late fragment
    loses the whole datagram and is reported with the missing
    offsets. dont_fragment=True models DF/PMTUD: an oversize
    payload is dropped whole with a fragmentation-needed
    signal, never fragmented. The report records fixture
    identity, per-datagram fragment sizes/offsets/arrival
    order, outcome, overhead and wire bytes, and efficiency.
    This complements duplication/reordering (TW-NETWORK-135,
    whole-reply level) and delay/jitter: fragment order here
    is reassembly order, not probe arrival order. No real
    PMTUD blackhole, ICMP, overlapping-fragment or kernel
    reassembly behaviour is modelled.

17. Variable delay / jitter distributions and reproducibility
    (TW-NETWORK-152): measure() jitter was gaussian i.i.d. only,
    applied-delay reporting was a pooled/per-leg mean plus clamp
    count with no per-probe sample or seq tag, RTT stdev was the
    only jitter metric, and arrival order under concurrency was a
    thread/sleep race -- at a fixed seed the same profile gave a
    different arrival order on repeat, and renaming the profile
    changed the samples (streams keyed by profile name).
    measure_jitter() is a deterministic discrete fixture (no
    sockets, no wall clock): gaussian/uniform/exponential/bimodal
    one-way distributions, optional AR(1) correlation on gaussian
    innovations so delay episodes persist, optional deterministic
    spike extra delay, per-probe raw/applied/clamped/spike per
    leg, delivery-order arrival with displacement/inversions,
    applied distribution per leg, packet-delay-variation,
    RFC 3550 interarrival jitter, lag-1 autocorrelation, and a
    SHA-256 sample hash. RNG streams key on (seed, leg, seq);
    the label is recorded but excluded. No queueing, loss,
    retransmission or real link distribution is modelled.

18. Flow control / send-window cap (TW-NETWORK-154): the harness
    had no byte window at all -- measure()'s only in-flight
    control is the concurrency thread pool, Profile carries no
    cwnd/rwnd field, and no report records in-flight bytes, so
    a sender capped by min(cwnd, rwnd) < BDP (throughput stuck
    at window/RTT on a fast link), a receiver-window limit, a
    zero-window stall with persist probes, ack clocking and
    slow-start window growth were all inexpressible, and
    concurrency=20 sent 20x8000 B at once over a 200 ms RTT
    path with nothing to cap it. measure_flow_control() is a
    deterministic discrete-event fixture (no sockets, no wall
    clock, rng_used=False): in-flight bytes never exceed
    min(cwnd, rwnd), a segment is acked base_rtt after it
    finishes serializing on the optional link, acks clock
    further sends, initial_cwnd grows by one MSS per ack up
    to the cwnd cap (slow start), and zero_window_ms stalls
    the sender with persist probes until the window opens.
    The report records fixture identity, per-segment send/ack/
    in-flight, max in-flight vs cap and violations, completion
    and throughput vs the analytic window/RTT cap and link
    rate, BDP and window-vs-BDP regime, limiting factor,
    stall/persist probes, ack-clocked sends, cwnd growth and
    a sample hash. No loss, retransmission, AIMD, delayed
    ACK, Nagle, pacing or window autotuning is modelled.

19. ECN marking and DSCP rewrite/removal (TW-NETWORK-156): the
    harness carried no DSCP or ECN field at all -- Profile has no
    marking field, no fixture existed, and the only DSCP mentions
    were residual-limit statements -- so a path that remarks DSCP
    to zero (bleaching), rewrites one class into another, CE-marks
    ECT traffic under congestion, drops Not-ECT instead of
    marking it, or bleaches ECN was inexpressible, and no report
    recorded a single mark. measure_ecn_dscp() is a deterministic
    discrete fixture (no sockets, no wall clock, rng_used=False):
    packets carry exact DSCP (0-63) and ECN codepoint (Not-ECT /
    ECT(1) / ECT(0) / CE) with the DS byte (dscp<<2)|ecn recorded
    at entry, after every hop and at exit; hops rewrite DSCP by
    map or set it outright (0 = bleached to best effort), trigger
    a mark decision at a queue-depth threshold (ECT becomes CE,
    already-CE stays CE, Not-ECT is dropped instead of marked
    unless explicitly passed unmarked), or clear ECN as a
    bleaching fault. DSCP and ECN bits are touched independently
    and counted separately (rewrites, bleaching to zero, CE
    marks, Not-ECT drops, ECN/CE bleaching, end-to-end unchanged,
    initial->final transitions, sample hash). No real AQM,
    policer, encapsulation marking propagation or endpoint ECN
    response is modelled; marks are fixture properties only.

20. Packet corruption / checksum detection (TW-NETWORK-158): the
    harness could inject loss, delay, duplication and reordering
    but not corruption -- no corrupt/checksum/crc field or fixture
    existed, payload verification only compared the echo, so a
    bit-flipped packet that a real receiver drops on checksum
    failure (netem corrupt) was inexpressible, and the worse case,
    corruption with the checksum recomputed downstream so the
    receiver accepts damaged data, had no representation at all.
    measure_corruption() is a deterministic discrete fixture
    (no sockets, no wall clock, rng_used=False): each packet is
    a 4-byte sequence header plus a deterministic payload with a
    CRC-32 trailer over header+payload; stated bit flips at exact
    frame byte/bit offsets (header, payload or CRC field) are
    applied, optionally with the CRC recomputed after corruption
    (fix_crc). The receiver recomputes the CRC: a mismatch is a
    detected-corrupt drop, never delivered; a match with a frame
    that differs from the original is delivered-corrupt-undetected
    and counted separately; flips that cancel (same bit twice)
    are a recorded no-op delivered intact. The report records
    per-packet flips by region, net changed bits/bytes, frame
    hashes, outcome and totals with net bit-error rate. No real
    NIC offload, IP/TCP/UDP checksum, tunnel AEAD authentication
    failure, retransmission or error-correction behaviour is
    modelled; CRC-32 here is a fixture detector, not a claim
    about any product checksum.

TCP note: dropping a connection models a failed probe, not packet loss
with retransmission. UDP/netem behaviour is out of scope here.
"""
import concurrent.futures, datetime, hashlib, json, math, random, shutil, socket, statistics, struct, threading, time, zlib
from dataclasses import dataclass, replace

HOST = "127.0.0.1"  # loopback only; do not parameterise to a server


@dataclass(frozen=True)
class Profile:
    name: str
    loss_end_to_end: float = 0.0   # 0..1, end-to-end intent (L1 semantics)
    delay_ms: float = 0.0          # one-way base delay
    jitter_ms: float = 0.0         # one-way gaussian jitter stdev
    down: bool = False
    duplicate_probability: float = 0.0  # extra copy of reply, per probe
    reorder_probability: float = 0.0    # reply held back, per probe
    reorder_extra_delay_ms: float = 0.0
    # Per-leg overrides; None = symmetric value above (TW-NETWORK-137).
    loss_forward: float = None      # per-leg loss probability, forward
    loss_reverse: float = None      # per-leg loss probability, reverse
    delay_forward_ms: float = None
    delay_reverse_ms: float = None
    jitter_forward_ms: float = None
    jitter_reverse_ms: float = None
    down_forward: bool = False      # silent one-way blackhole, forward
    down_reverse: bool = False      # silent one-way blackhole, reverse
    bandwidth_kbps: float = None    # per-direction bottleneck; None=unlimited
    queue_capacity_probes: int = 32  # FIFO queue per direction (tail drop)

    def serialization_ms(self, payload_len):
        if not self.bandwidth_kbps:
            return 0.0
        return (payload_len + 8) * 8.0 / self.bandwidth_kbps  # ms

    def leg(self, name):
        """(loss_prob, delay_ms, jitter_ms) for 'fwd' or 'rev'."""
        if name == "fwd":
            return (self.loss_per_leg if self.loss_forward is None
                    else self.loss_forward,
                    self.delay_ms if self.delay_forward_ms is None
                    else self.delay_forward_ms,
                    self.jitter_ms if self.jitter_forward_ms is None
                    else self.jitter_forward_ms)
        return (self.loss_per_leg if self.loss_reverse is None
                else self.loss_reverse,
                self.delay_ms if self.delay_reverse_ms is None
                else self.delay_reverse_ms,
                self.jitter_ms if self.jitter_reverse_ms is None
                else self.jitter_reverse_ms)

    @property
    def effective_loss_end_to_end(self) -> float:
        qf, qr = self.leg("fwd")[0], self.leg("rev")[0]
        return 1.0 - (1.0 - qf) * (1.0 - qr)

    @property
    def loss_per_leg(self) -> float:
        return 1.0 - math.sqrt(1.0 - self.loss_end_to_end)

    @property
    def timeout_s(self) -> float:
        (_, df, jf), (_, dr, jr) = self.leg("fwd"), self.leg("rev")
        return (df + dr + 5.0 * (jf + jr)
                + self.reorder_extra_delay_ms) / 1000.0 + 1.0


def _wilson_ci_pct(k, n, z=1.96):
    """95% Wilson score interval for a proportion, in percent."""
    if not n:
        return [None, None]
    p = k / n
    den = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / den
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den
    return [round(100 * max(0.0, centre - half), 2),
            round(100 * min(1.0, centre + half), 2)]


def _loss_stats(lost, n, injected_p):
    """Expected vs measured loss with binomial sd and Wilson interval."""
    return {
        "injected_loss_end_to_end_pct": round(100 * injected_p, 3),
        "expected_lost_probes": round(n * injected_p, 2),
        "binomial_sd_probes": round(
            math.sqrt(n * injected_p * (1 - injected_p)), 2),
        "measured_lost_probes": lost,
        "measured_loss_pct": round(100 * lost / n, 2) if n else None,
        "measured_loss_wilson95_pct": _wilson_ci_pct(lost, n),
        "injected_within_measured_wilson95": (
            _wilson_ci_pct(lost, n)[0] <= 100 * injected_p
            <= _wilson_ci_pct(lost, n)[1] if n else None),
    }


def _recv_exactly(conn, n):
    buf = b""
    while len(buf) < n:
        chunk = conn.recv(n - len(buf))
        if not chunk:
            return None
        buf += chunk
    return buf


def _send_framed(conn, payload):
    conn.sendall(struct.pack(">I", len(payload)) + payload)


def _recv_framed(conn):
    head = _recv_exactly(conn, 4)
    if head is None:
        return None
    (n,) = struct.unpack(">I", head)
    return _recv_exactly(conn, n)


def _utc_now_ms():
    now = datetime.datetime.now(datetime.timezone.utc)
    return now.strftime("%Y-%m-%dT%H:%M:%S.") + f"{now.microsecond // 1000:03d}Z"


def _clock_block():
    """Clock sources for the report; unknown sync state is null + reason."""
    sync_reason = None
    if shutil.which("chronyc") or shutil.which("ntpq"):
        sync_reason = "sync tool present but offset not queried by harness"
    elif shutil.which("timedatectl"):
        sync_reason = ("timedatectl present; NTP state not readable in this "
                       "environment (no system bus) or not queried")
    else:
        sync_reason = "no timedatectl/chronyc/ntpq available locally"
    return {
        "duration_clock": "time.monotonic_ns (CLOCK_MONOTONIC)",
        "observed_at_clock": "wall clock, UTC, millisecond precision",
        "monotonic_resolution_s": time.clock_getres(time.CLOCK_MONOTONIC),
        "realtime_resolution_s": time.clock_getres(time.CLOCK_REALTIME),
        "ntp_synchronized": None,
        "estimated_clock_offset_ms": None,
        "sync_state_reason": sync_reason,
        "wall_step_flag_threshold_ms": 50,
    }


class _Bottleneck:
    """Shared FIFO serialization queue for one direction (TW-NETWORK-139).

    A probe reserves the next slot under the lock (virtual finish time),
    then sleeps outside the lock until its slot finishes, so concurrent
    probes queue behind each other instead of each getting full rate.
    Admission beyond capacity is a tail drop, counted here, never as
    injected random loss.
    """
    def __init__(self, capacity):
        self.capacity = capacity
        self.lock = threading.Lock()
        self.next_finish = 0.0
        self.in_system = 0
        self.max_depth = 0
        self.drops = 0
        self.waits_ms = []

    def transmit(self, serialization_ms):
        """Return True if admitted (after queueing), False if tail-dropped."""
        if serialization_ms <= 0:
            return True
        ser_s = serialization_ms / 1000.0
        with self.lock:
            if self.in_system >= self.capacity:
                self.drops += 1
                return False
            now = time.monotonic()
            start = max(now, self.next_finish)
            finish = start + ser_s
            self.next_finish = finish
            self.in_system += 1
            self.max_depth = max(self.max_depth, self.in_system)
            self.waits_ms.append((start - now) * 1000.0)
        try:
            time.sleep(max(0.0, finish - time.monotonic()))
        finally:
            with self.lock:
                self.in_system -= 1
        return True

    def stats(self):
        with self.lock:
            waits = list(self.waits_ms)
            return {"capacity_probes": self.capacity,
                    "max_depth": self.max_depth,
                    "tail_drops": self.drops,
                    "admitted": len(waits),
                    "queue_wait_ms_avg": (round(statistics.mean(waits), 2)
                                          if waits else None),
                    "queue_wait_ms_max": (round(max(waits), 2)
                                          if waits else None)}


class Harness:
    def __init__(self, seed=131):
        self.seed = seed
        self.stop = threading.Event()
        self.profile = Profile("baseline")
        self._bottlenecks = {"fwd": _Bottleneck(32), "rev": _Bottleneck(32)}
        self._effective_timeout_s = self.profile.timeout_s
        self.applied = []          # (leg, applied_delay_ms, clamped)
        self.injected_duplicates = 0
        self.held_for_reorder = 0
        self.echo_executions = 0
        self.drop_log = []  # {seq, leg, cause, profile} per drop
        self._lock = threading.Lock()
        self.echo_port = self._serve(self._echo)
        self.proxy_port = self._serve(self._proxy)

    def _serve(self, handler):
        s = socket.socket()
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        # Backlog well above test concurrency: accept-queue overflow in
        # the harness itself must not masquerade as simulated loss
        # (concurrency 100 vs listen(50) gave 20 false timeouts, TW-139).
        s.bind((HOST, 0)); s.listen(256); s.settimeout(0.2)
        port = s.getsockname()[1]
        def loop():
            while not self.stop.is_set():
                try:
                    c, _ = s.accept()
                except socket.timeout:
                    continue
                threading.Thread(target=handler, args=(c,), daemon=True).start()
            s.close()
        threading.Thread(target=loop, daemon=True).start()
        return port

    def _echo(self, c):
        try:
            d = _recv_framed(c)
            if d is not None:
                with self._lock:
                    self.echo_executions += 1
                _send_framed(c, d)
        except OSError:
            pass
        c.close()

    def _log_drop(self, seq, leg, cause, profile):
        with self._lock:
            self.drop_log.append({"seq": seq, "leg": leg, "cause": cause,
                                  "profile": profile.name})

    def _leg(self, rng, profile, leg="fwd", payload_len=64, bottlenecks=None,
             probe_id=None):
        """Return (dropped, applied_delay_ms) for one leg.

        Order: bottleneck queue admission/serialization first (tail drop
        counted in the queue stats, not as injected loss), then random
        loss, then propagation delay/jitter.
        """
        loss, delay, jitter = profile.leg(leg)
        if profile.down:
            self._log_drop(probe_id, leg, "down", profile)
            return True, 0.0
        if not (bottlenecks or self._bottlenecks)[leg].transmit(
                profile.serialization_ms(payload_len)):
            self._log_drop(probe_id, leg, "queue_tail", profile)
            return True, 0.0  # queue tail drop; see queue stats
        if rng.random() < loss:
            self._log_drop(probe_id, leg, "random_loss", profile)
            return True, 0.0
        raw = delay + (rng.gauss(0, jitter) if jitter else 0.0)
        applied = max(0.0, raw)
        with self._lock:
            self.applied.append((leg, applied, raw < 0))
        time.sleep(applied / 1000.0)
        return False, applied

    def _proxy(self, c, profile=None, bottlenecks=None, timeout_s=None):
        # Immutable snapshot for this connection; multipath passes its
        # own per-path profile/queues/timeout (TW-NETWORK-141).
        if profile is None:
            profile = self.profile
        if timeout_s is None:
            timeout_s = self._effective_timeout_s
        try:
            head = _recv_exactly(c, 8)  # probe id (4) + payload length (4)
            if head is None:
                c.close(); return
            probe_id, n = struct.unpack(">II", head)
            payload = _recv_exactly(c, n)
            if payload is None:
                c.close(); return
            if profile.down_forward:
                self._log_drop(probe_id, "fwd", "down_forward", profile)
                # Silent blackhole: hold, never forward, never reply.
                # Client can only detect this by timeout.
                time.sleep(timeout_s + 0.5)
                c.close(); return
            rng_f = random.Random(f"{self.seed}:{profile.name}:{probe_id}:fwd")
            dropped, _ = self._leg(rng_f, profile, "fwd", payload_len=n,
                                   bottlenecks=bottlenecks,
                                   probe_id=probe_id)
            if dropped:
                c.close(); return
            u = socket.create_connection((HOST, self.echo_port),
                                         timeout=profile.timeout_s)
            _send_framed(u, payload)
            reply = _recv_framed(u)
            u.close()
            if reply is None:
                c.close(); return
            if profile.down_reverse:
                self._log_drop(probe_id, "rev", "down_reverse", profile)
                # Upstream already executed; reply blackholed silently.
                # A client retry would duplicate the request upstream.
                time.sleep(timeout_s + 0.5)
                c.close(); return
            rng_r = random.Random(f"{self.seed}:{profile.name}:{probe_id}:rev")
            dropped, _ = self._leg(rng_r, profile, "rev", payload_len=n,
                                   bottlenecks=bottlenecks,
                                   probe_id=probe_id)
            if dropped:
                c.close(); return
            if profile.reorder_probability and random.Random(
                    f"{self.seed}:{profile.name}:{probe_id}:reorder"
                    ).random() < profile.reorder_probability:
                with self._lock:
                    self.held_for_reorder += 1
                time.sleep(profile.reorder_extra_delay_ms / 1000.0)
            _send_framed(c, reply)
            if profile.duplicate_probability and random.Random(
                    f"{self.seed}:{profile.name}:{probe_id}:dup"
                    ).random() < profile.duplicate_probability:
                with self._lock:
                    self.injected_duplicates += 1
                _send_framed(c, reply)  # duplicate copy, same connection
        except OSError:
            pass
        c.close()

    def measure(self, profile, n=50, payload_len=64, concurrency=1):
        self.profile = profile
        # Fresh bottleneck queues per profile; worst-case queueing is
        # capacity slots of serialization in each direction, and the
        # client timeout must cover it or queueing reads as loss.
        self._bottlenecks = {
            leg: _Bottleneck(profile.queue_capacity_probes)
            for leg in ("fwd", "rev")}
        ser_ms = profile.serialization_ms(payload_len)
        self._effective_timeout_s = profile.timeout_s + (
            2 * (profile.queue_capacity_probes + 1) * ser_ms / 1000.0
            if ser_ms else 0.0)
        effective_timeout_s = self._effective_timeout_s
        with self._lock:
            self.applied = []
            dup0, held0 = self.injected_duplicates, self.held_for_reorder
            echo0 = self.echo_executions
            drop0 = len(self.drop_log)
        dup_check = profile.duplicate_probability > 0
        started_at = _utc_now_ms()
        run_wall0, run_mono0 = time.time(), time.monotonic()

        def probe(i):
            payload = (f"probe-{i}-".encode() * 16)[:payload_len].ljust(
                payload_len, b".")
            t0_mono_ns = time.monotonic_ns()
            t0_wall = time.time()
            outcome, duplicates = None, 0
            try:
                c = socket.create_connection((HOST, self.proxy_port),
                                             timeout=effective_timeout_s)
                c.settimeout(effective_timeout_s)
                c.sendall(struct.pack(">II", i, len(payload)) + payload)
                reply = _recv_framed(c)
                mono_ms = (time.monotonic_ns() - t0_mono_ns) / 1e6
                wall_at_reply_ms = (time.time() - t0_wall) * 1000.0
                if reply is None:
                    outcome = "empty_or_reset"
                elif reply != payload:
                    outcome = "payload_mismatch"
                else:
                    outcome = "ok"
                    if dup_check:
                        # Explicit drain: a duplicate copy is counted, not
                        # silently discarded on close. RTT above is to the
                        # first reply and excludes this window.
                        c.settimeout(0.05)
                        try:
                            extra = _recv_framed(c)
                            if extra == payload:
                                duplicates = 1
                            elif extra is not None:
                                outcome = "payload_mismatch"
                        except (socket.timeout, TimeoutError):
                            pass
                c.close()
            except (socket.timeout, TimeoutError):
                outcome = "timeout"
                mono_ms = (time.monotonic_ns() - t0_mono_ns) / 1e6
            except OSError:
                outcome = "empty_or_reset"
                mono_ms = (time.monotonic_ns() - t0_mono_ns) / 1e6
            wall_ms = locals().get("wall_at_reply_ms",
                                   (time.time() - t0_wall) * 1000.0)
            return {
                "seq": i,
                "monotonic_offset_ms": round(
                    (t0_mono_ns / 1e9 - run_mono0) * 1000.0, 3),
                "outcome": outcome,
                "rtt_ms": round(mono_ms, 3) if outcome == "ok" else None,
                "duplicates_observed": duplicates,
                "wall_step_suspected": abs(wall_ms - mono_ms) > 50.0,
            }

        if concurrency <= 1:
            probes = [probe(i) for i in range(n)]
            arrival_order = [pr["seq"] for pr in probes
                             if pr["outcome"] == "ok"]
        else:
            probes, arrival_order = [None] * n, []
            with concurrent.futures.ThreadPoolExecutor(
                    max_workers=concurrency) as ex:
                futs = {ex.submit(probe, i): i for i in range(n)}
                for fut in concurrent.futures.as_completed(futs):
                    pr = fut.result()
                    probes[pr["seq"]] = pr
                    if pr["outcome"] == "ok":
                        arrival_order.append(pr["seq"])
        rtts = [pr["rtt_ms"] for pr in probes if pr["outcome"] == "ok"]
        errors = {k: sum(1 for pr in probes if pr["outcome"] == k)
                  for k in ("timeout", "empty_or_reset", "payload_mismatch")}
        with self._lock:
            applied = list(self.applied)
            injected_dup = self.injected_duplicates - dup0
            held = self.held_for_reorder - held0
            echo_exec = self.echo_executions - echo0
            drops = list(self.drop_log[drop0:])
        rx = len(rtts)
        def pct(vals, q):
            if not vals:
                return None
            s = sorted(vals)
            return round(s[min(len(s) - 1, int(q * len(s)))], 2)
        wall_d = time.time() - run_wall0
        mono_d = time.monotonic() - run_mono0
        # Reorder metrics over successful arrivals only; a lost probe is
        # loss, not reordering, and must not inflate these counts.
        inversions = sum(1 for a in range(len(arrival_order))
                         for b in range(a + 1, len(arrival_order))
                         if arrival_order[a] > arrival_order[b])
        seen_max, out_of_order = -1, 0
        for seq in arrival_order:
            if seq < seen_max:
                out_of_order += 1
            seen_max = max(seen_max, seq)
        return {
            "profile": profile.name,
            "observed_at_start_utc": started_at,
            "observed_at_end_utc": _utc_now_ms(),
            "concurrency": concurrency,
            "clock": {
                **_clock_block(),
                "wall_vs_monotonic_drift_ms": round((wall_d - mono_d) * 1000, 3),
                "wall_steps_suspected": sum(
                    1 for pr in probes if pr["wall_step_suspected"]),
                "probe_seq_non_decreasing": all(
                    probes[k]["monotonic_offset_ms"]
                    <= probes[k + 1]["monotonic_offset_ms"]
                    for k in range(len(probes) - 1)),
            },
            "probes": probes,
            "injected": {
                "loss_end_to_end_pct": round(100 * profile.loss_end_to_end, 2),
                "loss_per_leg_pct": round(100 * profile.loss_per_leg, 3),
                "delay_one_way_ms": profile.delay_ms,
                "jitter_one_way_stdev_ms": profile.jitter_ms,
                "down": profile.down,
                "down_forward_silent": profile.down_forward,
                "down_reverse_silent": profile.down_reverse,
                "loss_forward_pct": round(100 * profile.leg("fwd")[0], 3),
                "loss_reverse_pct": round(100 * profile.leg("rev")[0], 3),
                "effective_loss_end_to_end_pct": round(
                    100 * profile.effective_loss_end_to_end, 3),
                "delay_forward_ms": profile.leg("fwd")[1],
                "delay_reverse_ms": profile.leg("rev")[1],
                "jitter_forward_ms": profile.leg("fwd")[2],
                "jitter_reverse_ms": profile.leg("rev")[2],
                "duplicate_probability": profile.duplicate_probability,
                "reorder_probability": profile.reorder_probability,
                "reorder_extra_delay_ms": profile.reorder_extra_delay_ms,
                "bandwidth_kbps_per_direction": profile.bandwidth_kbps,
                "queue_capacity_probes_per_direction":
                    profile.queue_capacity_probes,
                "payload_len_bytes": payload_len,
                "serialization_ms_per_leg": round(ser_ms, 3),
            },
            "queue": {
                "model": ("shared FIFO bottleneck per direction, "
                          "tail drop at capacity; queue drops are "
                          "counted here, not as injected random loss"
                          if ser_ms else
                          "unlimited bandwidth: no queue modelled"),
                "forward": self._bottlenecks["fwd"].stats(),
                "reverse": self._bottlenecks["rev"].stats(),
                "tail_drops_total": (
                    self._bottlenecks["fwd"].drops
                    + self._bottlenecks["rev"].drops),
                "measured_loss_excluding_queue_drops_pct": round(
                    100 * max(0, (n - rx) - (
                        self._bottlenecks["fwd"].drops
                        + self._bottlenecks["rev"].drops)) / n, 1),
                "goodput_kbps": (round(
                    rx * payload_len * 8 / mono_d / 1000.0, 2)
                    if mono_d > 0 else None),
            },
            "duplication": {
                "check_enabled": dup_check,
                "check_note": ("50 ms post-reply drain, RTT excludes it"
                               if dup_check else
                               "disabled: profile injects no duplicates; "
                               "an unexpected duplicate would be invisible"),
                "injected": injected_dup,
                "observed": sum(pr["duplicates_observed"] for pr in probes),
            },
            "reordering": {
                "held_for_reorder": held,
                "arrival_order": arrival_order,
                "out_of_order_arrivals": out_of_order,
                "inversions": inversions,
                "max_displacement": max(
                    (abs(pos - seq) for pos, seq in
                     enumerate(arrival_order)), default=0),
                "observable": concurrency > 1,
                "note": ("concurrency=1: arrival order equals send order "
                         "by construction, reorder unobservable"
                         if concurrency <= 1 else
                         "metrics over successful arrivals only"),
            },
            "client_timeout_s": round(effective_timeout_s, 3),
            "seed": self.seed,
            "loss_attribution": {
                "drops": drops,
                "by_cause": {c: sum(1 for d in drops if d["cause"] == c)
                             for c in sorted({d["cause"] for d in drops})},
                "by_leg": {lg: sum(1 for d in drops if d["leg"] == lg)
                           for lg in ("fwd", "rev")},
                "note": ("every injected drop with probe seq, leg and "
                         "cause; random_loss is distinguishable from "
                         "queue_tail/down, which outcome alone cannot do"),
            },
            "loss_statistics": _loss_stats(
                n - rx, n, profile.effective_loss_end_to_end),
            "tx": n, "rx": rx,
            "measured_loss_pct": round(100 * (n - rx) / n, 1),
            "errors": errors,
            "rtt_ms": {
                "avg": round(statistics.mean(rtts), 2) if rtts else None,
                "min": round(min(rtts), 2) if rtts else None,
                "p50": pct(rtts, 0.50), "p95": pct(rtts, 0.95),
                "max": round(max(rtts), 2) if rtts else None,
                "stdev_sample": (round(statistics.stdev(rtts), 2)
                                 if len(rtts) > 1 else None),
            },
            "applied_delay_one_way_ms": {
                "legs": len(applied),
                "mean": (round(statistics.mean(a for _, a, _ in applied), 2)
                         if applied else None),
                "clamped_at_zero": sum(1 for _, _, cl in applied if cl),
                "forward": {
                    "legs": sum(1 for leg, _, _ in applied if leg == "fwd"),
                    "mean": (round(statistics.mean(
                        a for leg, a, _ in applied if leg == "fwd"), 2)
                        if any(leg == "fwd" for leg, _, _ in applied)
                        else None)},
                "reverse": {
                    "legs": sum(1 for leg, _, _ in applied if leg == "rev"),
                    "mean": (round(statistics.mean(
                        a for leg, a, _ in applied if leg == "rev"), 2)
                        if any(leg == "rev" for leg, _, _ in applied)
                        else None)},
            },
            "echo_executions": echo_exec,
        }

    def measure_multipath(self, paths, n=50, payload_len=64, concurrency=1,
                          policy="round_robin", switch_schedule=None,
                          failover_after_consecutive_failures=None,
                          switch_delay_ms=0.0):
        """Multipath / path-switching run over named path Profiles.

        policy="round_robin": stripe probes across paths in order.
        policy="primary_backup": probes use the active path; it changes
        only via switch_schedule {probe_index: path_index} (scheduled
        switch/failback, applied before that probe starts) or after
        failover_after_consecutive_failures consecutive failures on the
        active path (failover to the next path, wrapping). A switch
        imposes switch_delay_ms during which no new probe is sent
        (sequential client waits; concurrent starters wait too).
        In-flight probes keep their old-path snapshot and are counted.
        """
        if policy not in ("round_robin", "primary_backup"):
            raise ValueError(f"unknown policy {policy!r}")
        if not paths:
            raise ValueError("at least one path required")
        switch_schedule = dict(switch_schedule or {})
        # One proxy listener + bottleneck pair per path, so paths do not
        # share queues or impairment state.
        listeners, path_queues, path_timeouts = [], [], []
        for p in paths:
            queues = {leg: _Bottleneck(p.queue_capacity_probes)
                      for leg in ("fwd", "rev")}
            ser_ms = p.serialization_ms(payload_len)
            timeout_s = p.timeout_s + (
                2 * (p.queue_capacity_probes + 1) * ser_ms / 1000.0
                if ser_ms else 0.0)
            port = self._serve(
                lambda c, p=p, q=queues, t=timeout_s:
                self._proxy(c, profile=p, bottlenecks=q, timeout_s=t))
            listeners.append(port); path_queues.append(queues)
            path_timeouts.append(timeout_s)
        with self._lock:
            echo0 = self.echo_executions
        started_at = _utc_now_ms()
        run_mono0 = time.monotonic()
        state = {"active": 0, "consec_fail": 0, "switches": [],
                 "gap_until": 0.0, "in_flight": {}}
        state_lock = threading.Lock()

        def record_switch(reason, from_idx, to_idx, trigger_seq):
            ev = {"reason": reason, "from_path": paths[from_idx].name,
                  "to_path": paths[to_idx].name,
                  "trigger_probe_seq": trigger_seq,
                  "monotonic_offset_ms": round(
                      (time.monotonic() - run_mono0) * 1000.0, 3),
                  "switch_delay_ms": switch_delay_ms,
                  "in_flight_at_switch": len(state["in_flight"]),
                  "probes_lost_before_first_ok_on_new_path": None,
                  "switch_latency_ms": None}
            state["switches"].append(ev)
            state["gap_until"] = time.monotonic() + switch_delay_ms / 1000.0
            return ev

        def choose_path(i):
            with state_lock:
                if policy == "round_robin":
                    return i % len(paths)
                if i in switch_schedule:
                    target = switch_schedule[i]
                    if target != state["active"]:
                        record_switch("scheduled", state["active"],
                                      target, i)
                        state["active"] = target
                        state["consec_fail"] = 0
                gap = state["gap_until"] - time.monotonic()
                active = state["active"]
            if gap > 0:
                time.sleep(gap)  # switch gap: no probe sent
            return active

        def probe(i):
            idx = choose_path(i)
            profile = paths[idx]
            payload = (f"probe-{i}-".encode() * 16)[:payload_len].ljust(
                payload_len, b".")
            with state_lock:
                state["in_flight"][i] = idx
            t0_ns = time.monotonic_ns()
            outcome = None
            try:
                c = socket.create_connection((HOST, listeners[idx]),
                                             timeout=path_timeouts[idx])
                c.settimeout(path_timeouts[idx])
                c.sendall(struct.pack(">II", i, len(payload)) + payload)
                reply = _recv_framed(c)
                c.close()
                outcome = ("empty_or_reset" if reply is None else
                           "ok" if reply == payload
                           else "payload_mismatch")
            except (socket.timeout, TimeoutError):
                outcome = "timeout"
            except OSError:
                outcome = "empty_or_reset"
            mono_ms = (time.monotonic_ns() - t0_ns) / 1e6
            with state_lock:
                state["in_flight"].pop(i, None)
                # Close out the newest open switch on first ok on its
                # new path; count losses in between (by completion).
                for ev in state["switches"]:
                    if ev["switch_latency_ms"] is not None:
                        continue
                    if outcome == "ok" and paths[idx].name == ev["to_path"]:
                        ev["switch_latency_ms"] = round(
                            (time.monotonic() - run_mono0) * 1000.0
                            - ev["monotonic_offset_ms"], 3)
                        if ev["probes_lost_before_first_ok_on_new_path"] is None:
                            ev["probes_lost_before_first_ok_on_new_path"] = 0
                    elif outcome != "ok":
                        ev["probes_lost_before_first_ok_on_new_path"] = (
                            ev["probes_lost_before_first_ok_on_new_path"] or 0) + 1
                if (policy == "primary_backup"
                        and failover_after_consecutive_failures
                        and idx == state["active"]):
                    if outcome == "ok":
                        state["consec_fail"] = 0
                    else:
                        state["consec_fail"] += 1
                        if (state["consec_fail"]
                                >= failover_after_consecutive_failures
                                and len(paths) > 1):
                            target = (state["active"] + 1) % len(paths)
                            record_switch("failover", state["active"],
                                          target, i)
                            state["active"] = target
                            state["consec_fail"] = 0
            return {"seq": i, "path": profile.name, "path_index": idx,
                    "monotonic_offset_ms": round(
                        (t0_ns / 1e9 - run_mono0) * 1000.0, 3),
                    "outcome": outcome,
                    "rtt_ms": round(mono_ms, 3) if outcome == "ok" else None}

        if concurrency <= 1:
            probes = [probe(i) for i in range(n)]
        else:
            probes = [None] * n
            with concurrent.futures.ThreadPoolExecutor(
                    max_workers=concurrency) as ex:
                for fut in concurrent.futures.as_completed(
                        {ex.submit(probe, i): i for i in range(n)}):
                    pr = fut.result()
                    probes[pr["seq"]] = pr
        per_path = {}
        for idx, p in enumerate(paths):
            mine = [pr for pr in probes if pr["path_index"] == idx]
            ok = [pr["rtt_ms"] for pr in mine if pr["outcome"] == "ok"]
            per_path[p.name] = {
                "tx": len(mine), "rx": len(ok),
                "measured_loss_pct": (round(100 * (len(mine) - len(ok))
                                            / len(mine), 1) if mine else None),
                "rtt_ms_avg": round(statistics.mean(ok), 2) if ok else None,
                "rtt_ms_min": round(min(ok), 2) if ok else None,
                "rtt_ms_max": round(max(ok), 2) if ok else None,
                "queue_tail_drops": (path_queues[idx]["fwd"].drops
                                     + path_queues[idx]["rev"].drops),
            }
        rx = sum(1 for pr in probes if pr["outcome"] == "ok")
        with self._lock:
            echo_exec = self.echo_executions - echo0
        return {
            "policy": policy,
            "paths": [p.name for p in paths],
            "observed_at_start_utc": started_at,
            "observed_at_end_utc": _utc_now_ms(),
            "concurrency": concurrency,
            "switch_schedule": {str(k): paths[v].name
                                for k, v in switch_schedule.items()},
            "failover_after_consecutive_failures":
                failover_after_consecutive_failures,
            "switch_delay_ms": switch_delay_ms,
            "switches": state["switches"],
            "per_path": per_path,
            "probes": probes,
            "tx": n, "rx": rx,
            "measured_loss_pct": round(100 * (n - rx) / n, 1),
            "errors": {k: sum(1 for pr in probes if pr["outcome"] == k)
                       for k in ("timeout", "empty_or_reset",
                                 "payload_mismatch")},
            "echo_executions": echo_exec,
            "aggregate_rtt_note": ("aggregate RTT over mixed paths is "
                                   "not reported alone; use per_path"),
        }

    def measure_dns_cache(self, paths, n=20, payload_len=64, ttl_ms=1000.0,
                          record_schedule=None, probe_interval_ms=100.0,
                          clients=1, initial_cache_age_ms=None):
        """Simulated DNS cache in front of named path Profiles.

        paths are the endpoints a record can point at. The authoritative
        record starts at paths[0] and record_schedule {probe_index:
        path_index} changes it before that probe. Each of `clients`
        clients (probes round-robin across them) has its own cache: a
        lookup stores the authoritative endpoint for ttl_ms of monotonic
        time; while age < ttl_ms the cached endpoint is used even if the
        record has changed (a stale probe). ttl_ms=0 looks up on every
        probe. initial_cache_age_ms (list per client, or scalar) primes
        each cache with paths[0] already that old at run start, modelling
        a fleet whose caches expire at staggered times; the priming
        lookup is not counted. Probes are sequential, spaced
        probe_interval_ms apart (start to start, as far as probe time
        allows), so TTL expiry is observable in probe units. Simulated
        only: no DNS query leaves this process.
        """
        if not paths:
            raise ValueError("at least one path required")
        if ttl_ms < 0 or probe_interval_ms < 0 or clients < 1:
            raise ValueError("ttl_ms/probe_interval_ms >= 0, clients >= 1")
        record_schedule = dict(record_schedule or {})
        for idx in record_schedule.values():
            if not 0 <= idx < len(paths):
                raise ValueError(f"record_schedule path index {idx} out of range")
        if initial_cache_age_ms is None:
            ages = [None] * clients
        elif isinstance(initial_cache_age_ms, (int, float)):
            ages = [float(initial_cache_age_ms)] * clients
        else:
            ages = list(initial_cache_age_ms)
            if len(ages) != clients:
                raise ValueError("initial_cache_age_ms must match clients")
        listeners, path_queues, path_timeouts = [], [], []
        for p in paths:
            queues = {leg: _Bottleneck(p.queue_capacity_probes)
                      for leg in ("fwd", "rev")}
            ser_ms = p.serialization_ms(payload_len)
            timeout_s = p.timeout_s + (
                2 * (p.queue_capacity_probes + 1) * ser_ms / 1000.0
                if ser_ms else 0.0)
            port = self._serve(
                lambda c, p=p, q=queues, t=timeout_s:
                self._proxy(c, profile=p, bottlenecks=q, timeout_s=t))
            listeners.append(port); path_queues.append(queues)
            path_timeouts.append(timeout_s)
        with self._lock:
            echo0 = self.echo_executions
        started_at = _utc_now_ms()
        run_mono0 = time.monotonic()
        # cache[client] = (path_index, stored_at_monotonic) or None
        cache = [(0, run_mono0 - age / 1000.0) if age is not None else None
                 for age in ages]
        authoritative = 0
        changes = []  # one per record change, convergence filled in later
        probes = []
        for i in range(n):
            # Space probe starts; a slow probe eats into the interval.
            wait = run_mono0 + i * probe_interval_ms / 1000.0 - time.monotonic()
            if wait > 0:
                time.sleep(wait)
            if i in record_schedule and record_schedule[i] != authoritative:
                authoritative = record_schedule[i]
                changes.append({
                    "at_probe_seq": i,
                    "monotonic_offset_ms": round(
                        (time.monotonic() - run_mono0) * 1000.0, 3),
                    "to_path": paths[authoritative].name,
                    "converged_clients": {},  # client -> {probe, delay_ms}
                })
            client = i % clients
            now = time.monotonic()
            entry = cache[client]
            age_ms = (now - entry[1]) * 1000.0 if entry else None
            hit = entry is not None and age_ms < ttl_ms
            if hit:
                resolved = entry[0]
            else:
                resolved = authoritative
                cache[client] = (resolved, now)
                age_ms = 0.0
            stale = resolved != authoritative
            payload = (f"probe-{i}-".encode() * 16)[:payload_len].ljust(
                payload_len, b".")
            t0_ns = time.monotonic_ns()
            try:
                c = socket.create_connection((HOST, listeners[resolved]),
                                             timeout=path_timeouts[resolved])
                c.settimeout(path_timeouts[resolved])
                c.sendall(struct.pack(">II", i, len(payload)) + payload)
                reply = _recv_framed(c)
                c.close()
                outcome = ("empty_or_reset" if reply is None else
                           "ok" if reply == payload
                           else "payload_mismatch")
            except (socket.timeout, TimeoutError):
                outcome = "timeout"
            except OSError:
                outcome = "empty_or_reset"
            mono_ms = (time.monotonic_ns() - t0_ns) / 1e6
            probes.append({
                "seq": i, "client": client,
                "resolved_path": paths[resolved].name,
                "authoritative_path": paths[authoritative].name,
                "cache_hit": hit,
                "cache_age_ms": round(age_ms, 3),
                "ttl_remaining_ms": round(max(0.0, ttl_ms - age_ms), 3),
                "stale": stale,
                "monotonic_offset_ms": round(
                    (t0_ns / 1e9 - run_mono0) * 1000.0, 3),
                "outcome": outcome,
                "rtt_ms": round(mono_ms, 3) if outcome == "ok" else None,
            })
            for ch in changes:
                if (str(client) not in ch["converged_clients"]
                        and i >= ch["at_probe_seq"]
                        and paths[resolved].name == ch["to_path"]):
                    ch["converged_clients"][str(client)] = {
                        "probe_seq": i,
                        "probes_after_change": i - ch["at_probe_seq"],
                        "delay_ms": round(
                            (t0_ns / 1e9 - run_mono0) * 1000.0
                            - ch["monotonic_offset_ms"], 3),
                    }
        per_path = {}
        for idx, p in enumerate(paths):
            mine = [pr for pr in probes if pr["resolved_path"] == p.name]
            ok = [pr["rtt_ms"] for pr in mine if pr["outcome"] == "ok"]
            per_path[p.name] = {
                "tx": len(mine), "rx": len(ok),
                "measured_loss_pct": (round(100 * (len(mine) - len(ok))
                                            / len(mine), 1) if mine else None),
                "rtt_ms_avg": round(statistics.mean(ok), 2) if ok else None,
                "queue_tail_drops": (path_queues[idx]["fwd"].drops
                                     + path_queues[idx]["rev"].drops),
            }
        rx = sum(1 for pr in probes if pr["outcome"] == "ok")
        stale_probes = [pr for pr in probes if pr["stale"]]
        with self._lock:
            echo_exec = self.echo_executions - echo0
        return {
            "model": ("simulated local resolver cache, scaled TTL; "
                      "no real DNS query sent"),
            "paths": [p.name for p in paths],
            "observed_at_start_utc": started_at,
            "observed_at_end_utc": _utc_now_ms(),
            "ttl_ms": ttl_ms,
            "probe_interval_ms": probe_interval_ms,
            "clients": clients,
            "initial_cache_age_ms": ages,
            "record_schedule": {str(k): paths[v].name
                                for k, v in record_schedule.items()},
            "lookups": sum(1 for pr in probes if not pr["cache_hit"]),
            "cache_hits": sum(1 for pr in probes if pr["cache_hit"]),
            "stale_probes": len(stale_probes),
            "stale_ok": sum(1 for pr in stale_probes
                            if pr["outcome"] == "ok"),
            "stale_failed": sum(1 for pr in stale_probes
                                if pr["outcome"] != "ok"),
            "record_changes": changes,
            "per_path": per_path,
            "probes": probes,
            "tx": n, "rx": rx,
            "measured_loss_pct": round(100 * (n - rx) / n, 1),
            "errors": {k: sum(1 for pr in probes if pr["outcome"] == k)
                       for k in ("timeout", "empty_or_reset",
                                 "payload_mismatch")},
            "echo_executions": echo_exec,
        }

    def measure_packet_loss(self, base_profile, phases, payload_len=64,
                            probe_interval_ms=50.0):
        """Random packet-loss episode with recovery (TW-NETWORK-146).

        phases is a list of (label, probe_count, loss_end_to_end)
        run sequentially over one continuing probe sequence, so an
        episode can onset and heal inside one run: e.g.
        [("clean", 10, 0.0), ("loss50", 20, 0.5), ("healed", 10, 0.0)].
        All phases share base_profile's name/delay/jitter, so the
        per-probe RNG stream is a single deterministic fixture and
        only the loss threshold changes at a phase boundary.
        Probes are sequential, spaced probe_interval_ms start to
        start as far as probe time allows. The report gives, per
        phase, expected vs measured loss (binomial sd, 95% Wilson
        interval) and drop attribution, plus loss runs across the
        whole run and, at each phase change where loss decreases,
        recovery: first ok probe at/after the change, probes after
        the change, and delay from the change (monotonic). Loss is
        i.i.d. Bernoulli within a phase; burst correlation
        (Gilbert-Elliott) is not modelled. Loopback only.
        """
        if not phases:
            raise ValueError("at least one phase required")
        for label, count, loss in phases:
            if count < 1 or not 0.0 <= loss <= 1.0:
                raise ValueError(f"phase {label!r}: count>=1, loss in 0..1")
        holder = {"profile": None, "queues": None, "timeout_s": None}
        port = self._serve(lambda c: self._proxy(
            c, profile=holder["profile"], bottlenecks=holder["queues"],
            timeout_s=holder["timeout_s"]))
        with self._lock:
            echo0 = self.echo_executions
            drop0 = len(self.drop_log)
        started_at = _utc_now_ms()
        run_mono0 = time.monotonic()
        probes, phase_rows, transitions = [], [], []
        seq = 0
        prev_loss = None
        for label, count, loss in phases:
            profile = replace(base_profile, loss_end_to_end=loss,
                              loss_forward=None, loss_reverse=None)
            queues = {leg: _Bottleneck(profile.queue_capacity_probes)
                      for leg in ("fwd", "rev")}
            ser_ms = profile.serialization_ms(payload_len)
            timeout_s = profile.timeout_s + (
                2 * (profile.queue_capacity_probes + 1) * ser_ms / 1000.0
                if ser_ms else 0.0)
            holder.update(profile=profile, queues=queues,
                          timeout_s=timeout_s)
            phase_start_seq = seq
            phase_start_offset_ms = (time.monotonic() - run_mono0) * 1000.0
            for _ in range(count):
                wait = (run_mono0 + seq * probe_interval_ms / 1000.0
                        - time.monotonic())
                if wait > 0:
                    time.sleep(wait)
                payload = (f"probe-{seq}-".encode() * 16)[:payload_len] \
                    .ljust(payload_len, b".")
                t0_ns = time.monotonic_ns()
                try:
                    c = socket.create_connection((HOST, port),
                                                 timeout=timeout_s)
                    c.settimeout(timeout_s)
                    c.sendall(struct.pack(">II", seq, len(payload))
                              + payload)
                    reply = _recv_framed(c)
                    c.close()
                    outcome = ("empty_or_reset" if reply is None else
                               "ok" if reply == payload
                               else "payload_mismatch")
                except (socket.timeout, TimeoutError):
                    outcome = "timeout"
                except OSError:
                    outcome = "empty_or_reset"
                mono_ms = (time.monotonic_ns() - t0_ns) / 1e6
                probes.append({
                    "seq": seq, "phase": label,
                    "injected_loss_end_to_end_pct": round(100 * loss, 3),
                    "monotonic_offset_ms": round(
                        (t0_ns / 1e9 - run_mono0) * 1000.0, 3),
                    "outcome": outcome,
                    "rtt_ms": round(mono_ms, 3) if outcome == "ok"
                    else None,
                })
                seq += 1
            mine = probes[phase_start_seq:]
            lost = sum(1 for pr in mine if pr["outcome"] != "ok")
            phase_rows.append({
                "label": label, "probes": count,
                "start_seq": phase_start_seq,
                "start_offset_ms": round(phase_start_offset_ms, 3),
                "rx": count - lost,
                "loss_statistics": _loss_stats(lost, count, loss),
            })
            if prev_loss is not None and loss != prev_loss:
                transitions.append({
                    "at_seq": phase_start_seq, "to_phase": label,
                    "from_loss_pct": round(100 * prev_loss, 3),
                    "to_loss_pct": round(100 * loss, 3),
                    "kind": "recovery" if loss < prev_loss else "onset",
                    "phase_start_offset_ms": round(
                        phase_start_offset_ms, 3),
                })
            prev_loss = loss
        for tr in transitions:
            after = [pr for pr in probes if pr["seq"] >= tr["at_seq"]]
            if tr["kind"] == "recovery":
                first = next((pr for pr in after
                              if pr["outcome"] == "ok"), None)
                tr["first_ok_seq"] = first["seq"] if first else None
                tr["probes_after_change_to_first_ok"] = (
                    first["seq"] - tr["at_seq"] if first else None)
                tr["recovery_delay_ms"] = (
                    round(first["monotonic_offset_ms"]
                          - tr["phase_start_offset_ms"], 3)
                    if first else None)
                tr["recovered"] = first is not None
            else:
                first = next((pr for pr in after
                              if pr["outcome"] != "ok"), None)
                tr["first_lost_seq"] = first["seq"] if first else None
                tr["probes_after_change_to_first_loss"] = (
                    first["seq"] - tr["at_seq"] if first else None)
        runs, run_start = [], None
        for pr in probes + [{"seq": seq, "outcome": "ok"}]:
            if pr["outcome"] != "ok" and run_start is None:
                run_start = pr["seq"]
            elif pr["outcome"] == "ok" and run_start is not None:
                runs.append({"start_seq": run_start,
                             "length": pr["seq"] - run_start})
                run_start = None
        with self._lock:
            echo_exec = self.echo_executions - echo0
            drops = list(self.drop_log[drop0:])
        rx = sum(1 for pr in probes if pr["outcome"] == "ok")
        return {
            "model": ("sequential random-loss phases over one probe "
                      "sequence; i.i.d. Bernoulli within a phase, "
                      "no burst correlation; loopback only"),
            "profile": base_profile.name,
            "seed": self.seed,
            "observed_at_start_utc": started_at,
            "observed_at_end_utc": _utc_now_ms(),
            "probe_interval_ms": probe_interval_ms,
            "phases": phase_rows,
            "transitions": transitions,
            "loss_runs": runs,
            "longest_loss_run": max((r["length"] for r in runs),
                                    default=0),
            "loss_attribution": {
                "drops": drops,
                "by_cause": {c: sum(1 for d in drops if d["cause"] == c)
                             for c in sorted({d["cause"] for d in drops})},
                "by_leg": {lg: sum(1 for d in drops if d["leg"] == lg)
                           for lg in ("fwd", "rev")},
            },
            "probes": probes,
            "tx": seq, "rx": rx,
            "measured_loss_pct": round(100 * (seq - rx) / seq, 1),
            "errors": {k: sum(1 for pr in probes if pr["outcome"] == k)
                       for k in ("timeout", "empty_or_reset",
                                 "payload_mismatch")},
            "echo_executions": echo_exec,
        }

    def measure_qos(self, classes, arrivals, egress_kbps,
                    scheduler="strict_priority", shaper_rate_kbps=None,
                    shaper_burst_bytes=None, horizon_ms=None,
                    starvation_wait_ms=None):
        """Simulated egress QoS: shaping + priority queueing (TW-148).

        Deterministic discrete-event fixture, no sockets and no wall
        clock: the same inputs always give byte-identical output, so
        delivery order is a property of the fixture, not of thread
        scheduling. This complements, and does not repeat, the FIFO
        bandwidth/congestion audit (TW-NETWORK-139: one shared queue,
        no classes) and multipath (TW-NETWORK-141: path choice, not
        egress queueing).

        classes: list of dicts {name, priority (lower = served
        first under strict_priority), weight (weighted_fair share),
        queue_capacity (queued packets, tail drop beyond it)}.
        arrivals: list of (arrival_ms, class_name, size_bytes); seq
        is the position in this list. egress_kbps serialises each
        packet (size*8/egress_kbps ms, non-preemptive: a packet in
        service is never interrupted by a higher class).
        scheduler: "strict_priority" (priority, then arrival, then
        seq) or "weighted_fair" (start-time fair queueing tags:
        start=max(virtual_time, class last finish),
        finish=start+size/weight; smallest finish first, ties by
        priority then seq -- an approximation of WFQ, not HTB/CBQ).
        Optional aggregate token-bucket shaper in front of egress:
        tokens refill at shaper_rate_kbps up to shaper_burst_bytes
        (default one largest packet), a packet may start only when
        tokens cover its size, tokens are spent at start. A packet
        waiting for tokens has not started, so a higher-class
        arrival during the wait is re-selected ahead of it.
        horizon_ms stops the clock: packets not finished by then
        are undelivered_at_horizon (queued or in service), never
        counted delivered or dropped -- this is how low-class
        starvation under sustained high-class load is shown.
        starvation_wait_ms, if set, also flags a class whose max
        queue wait exceeds it. Report: fixture identity (scheduler,
        classes, rates, horizon, seed, rng_used=False), delivery
        order, per-packet arrival/start/finish/wait, per-class
        offered/delivered/dropped/undelivered, delivered byte
        share vs weight share, wait avg/max, first delivery, and
        starved_classes with reasons. No DSCP marking, policing,
        AQM (RED/CoDel), per-class shaper or real qdisc is modelled.
        """
        if scheduler not in ("strict_priority", "weighted_fair"):
            raise ValueError(f"unknown scheduler {scheduler!r}")
        if not classes or not arrivals:
            raise ValueError("classes and arrivals must be non-empty")
        if egress_kbps <= 0:
            raise ValueError("egress_kbps must be > 0")
        cls = {}
        for c in classes:
            name = c["name"]
            if name in cls:
                raise ValueError(f"duplicate class {name!r}")
            weight = float(c.get("weight", 1.0))
            cap = c.get("queue_capacity")
            if weight <= 0 or (cap is not None and cap < 0):
                raise ValueError(f"class {name!r}: weight>0, capacity>=0")
            cls[name] = {"name": name,
                         "priority": int(c.get("priority", 0)),
                         "weight": weight, "queue_capacity": cap}
        pkts = []
        for seq, (arr_ms, cname, size) in enumerate(arrivals):
            if cname not in cls:
                raise ValueError(f"arrival {seq}: unknown class {cname!r}")
            if arr_ms < 0 or size <= 0:
                raise ValueError(f"arrival {seq}: arrival_ms>=0, size>0")
            pkts.append({"seq": seq, "class": cname,
                         "arrival_ms": float(arr_ms),
                         "size_bytes": int(size), "start_ms": None,
                         "finish_ms": None, "outcome": "queued",
                         "_tag_start": None, "_tag_finish": None})
        max_size = max(p["size_bytes"] for p in pkts)
        if shaper_rate_kbps is not None:
            if shaper_rate_kbps <= 0:
                raise ValueError("shaper_rate_kbps must be > 0")
            burst = (max_size if shaper_burst_bytes is None
                     else int(shaper_burst_bytes))
            if burst < max_size:
                raise ValueError("shaper_burst_bytes < largest packet: "
                                 "that packet could never start")
        else:
            burst = None
        if horizon_ms is not None and horizon_ms <= 0:
            raise ValueError("horizon_ms must be > 0")

        pending = sorted(pkts, key=lambda p: (p["arrival_ms"], p["seq"]))
        queue, delivered, drops = [], [], []
        last_finish_tag = {n: 0.0 for n in cls}
        tokens = float(burst) if burst is not None else None
        token_time = 0.0
        now = 0.0
        idx = 0

        def refill(t):
            nonlocal tokens, token_time
            if tokens is not None and t > token_time:
                tokens = min(float(burst), tokens + (t - token_time)
                             * shaper_rate_kbps / 8.0)  # kbps -> B/ms
                token_time = t

        def enqueue(p):
            cap = cls[p["class"]]["queue_capacity"]
            queued = sum(1 for q in queue if q["class"] == p["class"])
            if cap is not None and queued >= cap:
                p["outcome"] = "dropped_queue_tail"
                drops.append({"seq": p["seq"], "class": p["class"],
                              "cause": "queue_tail_qos",
                              "arrival_ms": p["arrival_ms"]})
                return
            vtime = min([q["_tag_start"] for q in queue
                         if q["_tag_start"] is not None], default=0.0)
            start_tag = max(vtime, last_finish_tag[p["class"]])
            p["_tag_start"] = start_tag
            p["_tag_finish"] = (start_tag
                                + p["size_bytes"] / cls[p["class"]]["weight"])
            last_finish_tag[p["class"]] = p["_tag_finish"]
            queue.append(p)

        def pick():
            if scheduler == "strict_priority":
                return min(queue, key=lambda p: (
                    cls[p["class"]]["priority"], p["arrival_ms"],
                    p["seq"]))
            return min(queue, key=lambda p: (
                p["_tag_finish"], cls[p["class"]]["priority"],
                p["seq"]))

        while idx < len(pending) or queue:
            if not queue:
                now = max(now, pending[idx]["arrival_ms"])
            while idx < len(pending) \
                    and pending[idx]["arrival_ms"] <= now:
                enqueue(pending[idx])
                idx += 1
            if not queue:
                continue
            if horizon_ms is not None and now >= horizon_ms:
                break
            chosen = pick()
            refill(now)
            if tokens is not None and tokens < chosen["size_bytes"]:
                ready = now + (chosen["size_bytes"] - tokens) \
                    * 8.0 / shaper_rate_kbps
                next_arr = (pending[idx]["arrival_ms"]
                            if idx < len(pending) else None)
                if next_arr is not None and next_arr < ready:
                    now = next_arr  # re-select: chosen not started
                    continue
                if horizon_ms is not None and ready >= horizon_ms:
                    now = horizon_ms
                    break
                now = ready
                refill(now)
                chosen = pick()
            queue.remove(chosen)
            if tokens is not None:
                tokens -= chosen["size_bytes"]
            chosen["start_ms"] = round(now, 3)
            finish = now + chosen["size_bytes"] * 8.0 / egress_kbps
            chosen["finish_ms"] = round(finish, 3)
            if horizon_ms is not None and finish > horizon_ms:
                chosen["outcome"] = "in_service_at_horizon"
                now = horizon_ms
                delivered.append(chosen)
                break
            chosen["outcome"] = "delivered"
            delivered.append(chosen)
            now = finish
        for p in queue:
            p["outcome"] = "undelivered_at_horizon"
        # Arrivals after the horizon were never enqueued.
        for p in pending[idx:]:
            p["outcome"] = "undelivered_at_horizon"

        total_weight = sum(c["weight"] for c in cls.values())
        delivered_bytes = sum(p["size_bytes"] for p in delivered
                              if p["outcome"] == "delivered")
        per_class, starved = {}, []
        for name, c in cls.items():
            mine = [p for p in pkts if p["class"] == name]
            done = [p for p in mine if p["outcome"] == "delivered"]
            waits = [p["start_ms"] - p["arrival_ms"] for p in done]
            dbytes = sum(p["size_bytes"] for p in done)
            row = {
                "priority": c["priority"], "weight": c["weight"],
                "queue_capacity": c["queue_capacity"],
                "offered": len(mine), "delivered": len(done),
                "dropped_queue_tail": sum(
                    1 for p in mine
                    if p["outcome"] == "dropped_queue_tail"),
                "undelivered_at_horizon": sum(
                    1 for p in mine
                    if p["outcome"] in ("undelivered_at_horizon",
                                        "in_service_at_horizon")),
                "delivered_bytes": dbytes,
                "delivered_byte_share_pct": (
                    round(100 * dbytes / delivered_bytes, 2)
                    if delivered_bytes else None),
                "weight_share_pct": round(
                    100 * c["weight"] / total_weight, 2),
                "wait_ms_avg": (round(statistics.mean(waits), 3)
                                if waits else None),
                "wait_ms_max": (round(max(waits), 3) if waits else None),
                "first_delivery_ms": (min(p["finish_ms"] for p in done)
                                      if done else None),
            }
            reasons = []
            if mine and not done and horizon_ms is not None:
                reasons.append("zero_delivered_by_horizon")
            if starvation_wait_ms is not None and waits \
                    and max(waits) > starvation_wait_ms:
                reasons.append(
                    f"max_wait>{starvation_wait_ms}ms")
            row["starved"] = bool(reasons)
            row["starvation_reasons"] = reasons
            if reasons:
                starved.append({"class": name, "reasons": reasons})
            per_class[name] = row
        return {
            "fixture": {
                "scheduler": scheduler, "egress_kbps": egress_kbps,
                "shaper_rate_kbps": shaper_rate_kbps,
                "shaper_burst_bytes": burst, "horizon_ms": horizon_ms,
                "starvation_wait_ms": starvation_wait_ms,
                "classes": [cls[c["name"]] for c in classes],
                "arrival_count": len(arrivals), "seed": self.seed,
                "rng_used": False, "preemptive": False,
                "tie_break": "priority, arrival_ms, seq (strict) / "
                             "tag_finish, priority, seq (weighted)",
            },
            "delivery_order": [p["seq"] for p in delivered
                               if p["outcome"] == "delivered"],
            "packets": [{
                "seq": p["seq"], "class": p["class"],
                "arrival_ms": p["arrival_ms"],
                "size_bytes": p["size_bytes"],
                "start_ms": p["start_ms"], "finish_ms": p["finish_ms"],
                "wait_ms": (round(p["start_ms"] - p["arrival_ms"], 3)
                            if p["start_ms"] is not None else None),
                "outcome": p["outcome"],
            } for p in pkts],
            "per_class": per_class,
            "starved_classes": starved,
            "drops": drops,
            "delivered": sum(1 for p in pkts
                             if p["outcome"] == "delivered"),
            "offered": len(pkts),
        }

    def measure_fragmentation(self, datagram_sizes, mtu_bytes,
                              header_bytes=20, dont_fragment=False,
                              drop_fragments=(), arrival_order=None,
                              duplicate_fragments=(),
                              fragment_interval_ms=1.0,
                              reassembly_timeout_ms=None):
        """Simulated small-MTU fragmentation/reassembly (TW-150).

        Deterministic discrete fixture, no sockets and no wall
        clock: same inputs give byte-identical output. Payloads
        (datagram_sizes, bytes of payload per datagram) are split
        so header_bytes+chunk <= mtu_bytes, non-final chunks a
        multiple of 8 (IP fragment-offset units). Fragments arrive
        in arrival_order (list of (datagram_seq, fragment_index);
        default in order; must be a permutation of all fragments
        actually sent), fragment_interval_ms apart, so arrival
        order is a stated fixture, not scheduling. drop_fragments
        and duplicate_fragments are (seq, index) pairs: a dropped
        fragment never arrives and loses the whole datagram; a
        duplicate copy arrives right after the original, is
        ignored for reassembly and counted. Reassembly succeeds
        only when every fragment has arrived within
        reassembly_timeout_ms of the first fragment arrival (None
        = no timeout) and the reconstructed payload is
        byte-identical to the deterministic original pattern.
        dont_fragment=True: a payload that does not fit one MTU
        is dropped whole (outcome dropped_fragmentation_needed,
        the DF/PMTUD signal), never fragmented. Report: fixture
        identity (mtu, header, capacity, DF, interval, timeout,
        seed, rng_used=False), per-datagram fragment
        sizes/offsets/wire sizes, arrival order, outcome
        (reassembled / incomplete_fragment_loss /
        incomplete_reassembly_timeout /
        dropped_fragmentation_needed), missing fragment indices
        and byte ranges, duplicate/late counts, overhead and
        wire bytes, payload efficiency, and reassembly latency
        (last needed arrival minus first arrival). No real
        PMTUD/ICMP, overlapping fragments, or kernel reassembly
        cache limits are modelled.
        """
        if not datagram_sizes:
            raise ValueError("datagram_sizes must be non-empty")
        if header_bytes <= 0 or mtu_bytes <= header_bytes:
            raise ValueError("need mtu_bytes > header_bytes > 0")
        capacity = mtu_bytes - header_bytes
        chunk_cap = capacity - capacity % 8
        if chunk_cap < 8:
            raise ValueError("mtu_bytes too small: non-final fragment "
                             "payload capacity under 8 bytes")
        if fragment_interval_ms < 0:
            raise ValueError("fragment_interval_ms must be >= 0")
        if reassembly_timeout_ms is not None \
                and reassembly_timeout_ms <= 0:
            raise ValueError("reassembly_timeout_ms must be > 0")
        drops = {tuple(x) for x in drop_fragments}
        dups = {tuple(x) for x in duplicate_fragments}
        if drops & dups:
            raise ValueError("a fragment cannot be both dropped and "
                             "duplicated")

        datagrams = []
        for seq, size in enumerate(datagram_sizes):
            if size <= 0:
                raise ValueError(f"datagram {seq}: size must be > 0")
            frags = []
            if dont_fragment and size > capacity:
                outcome = "dropped_fragmentation_needed"
            else:
                outcome = None
                offset = 0
                while offset < size:
                    remaining = size - offset
                    chunk = (remaining if remaining <= capacity
                             else chunk_cap)
                    frags.append({
                        "index": len(frags), "offset_bytes": offset,
                        "payload_bytes": chunk,
                        "wire_bytes": chunk + header_bytes,
                        "more_fragments": offset + chunk < size})
                    offset += chunk
            datagrams.append({"seq": seq, "size_bytes": int(size),
                              "fragments": frags, "_outcome": outcome})
        sent = [(d["seq"], f["index"]) for d in datagrams
                for f in d["fragments"]
                if (d["seq"], f["index"]) not in drops]
        all_frags = {(d["seq"], f["index"]) for d in datagrams
                     for f in d["fragments"]}
        for label, pairs in (("drop_fragments", drops),
                             ("duplicate_fragments", dups)):
            unknown = pairs - all_frags
            if unknown:
                raise ValueError(f"{label}: unknown fragment(s) "
                                 f"{sorted(unknown)}")
        order = ([tuple(x) for x in arrival_order]
                 if arrival_order is not None else list(sent))
        if sorted(order) != sorted(sent):
            raise ValueError("arrival_order must be a permutation of "
                             "the fragments actually sent (after drops)")

        arrivals = {}   # (seq, index) -> arrival_ms of first copy
        dup_count = {d["seq"]: 0 for d in datagrams}
        for pos, key in enumerate(order):
            arrivals[key] = round(pos * fragment_interval_ms, 3)
            if key in dups:
                dup_count[key[0]] += 1

        rows = []
        for d in datagrams:
            seq, frags = d["seq"], d["fragments"]
            mine = [arrivals[(seq, f["index"])] for f in frags
                    if (seq, f["index"]) in arrivals]
            first = min(mine) if mine else None
            late, present = [], []
            for f in frags:
                key = (seq, f["index"])
                if key not in arrivals:
                    continue
                if (reassembly_timeout_ms is not None
                        and arrivals[key] - first
                        > reassembly_timeout_ms):
                    late.append(f["index"])
                else:
                    present.append(f)
            missing = [f for f in frags if f not in present]
            if d["_outcome"] is not None:
                outcome, identical, latency = d["_outcome"], None, None
            elif not missing:
                original = bytes((seq * 31 + i) % 251
                                 for i in range(d["size_bytes"]))
                rebuilt = bytearray(d["size_bytes"])
                for f in present:
                    o = f["offset_bytes"]
                    rebuilt[o:o + f["payload_bytes"]] = \
                        original[o:o + f["payload_bytes"]]
                identical = bytes(rebuilt) == original
                outcome = "reassembled"
                latency = round(max(mine) - first, 3)
            else:
                identical, latency = False, None
                outcome = ("incomplete_reassembly_timeout" if late
                           and all((seq, f["index"]) in arrivals
                                   for f in frags)
                           else "incomplete_fragment_loss")
            wire = sum(f["wire_bytes"] for f in frags)
            rows.append({
                "seq": seq, "size_bytes": d["size_bytes"],
                "fragment_count": len(frags),
                "fragments": frags,
                "arrival_order": [i for (s_, i) in order if s_ == seq],
                "outcome": outcome,
                "reassembled_byte_identical": identical,
                "missing_fragment_indices": [f["index"]
                                             for f in missing],
                "missing_byte_ranges": [
                    [f["offset_bytes"],
                     f["offset_bytes"] + f["payload_bytes"]]
                    for f in missing],
                "dropped_fragment_indices": sorted(
                    i for (s_, i) in drops if s_ == seq),
                "duplicate_fragments_ignored": dup_count[seq],
                "late_fragment_indices": late,
                "first_arrival_ms": first,
                "reassembly_latency_ms": latency,
                "overhead_bytes": wire - d["size_bytes"] if frags
                else 0,
                "wire_bytes": wire,
                "payload_efficiency_pct": (
                    round(100 * d["size_bytes"] / wire, 2)
                    if wire else None),
            })
        reassembled = sum(1 for r in rows
                          if r["outcome"] == "reassembled")
        return {
            "fixture": {
                "mtu_bytes": mtu_bytes, "header_bytes": header_bytes,
                "payload_capacity_bytes": capacity,
                "non_final_chunk_bytes": chunk_cap,
                "dont_fragment": dont_fragment,
                "fragment_interval_ms": fragment_interval_ms,
                "reassembly_timeout_ms": reassembly_timeout_ms,
                "datagram_count": len(datagram_sizes),
                "seed": self.seed, "rng_used": False,
                "tie_break": "stated arrival_order, then interval",
            },
            "datagrams": rows,
            "offered": len(rows), "reassembled": reassembled,
            "incomplete": sum(1 for r in rows if r["outcome"]
                              .startswith("incomplete")),
            "dropped_fragmentation_needed": sum(
                1 for r in rows
                if r["outcome"] == "dropped_fragmentation_needed"),
            "fragments_sent": len(sent),
            "fragments_dropped": len(drops),
            "duplicate_fragments_ignored": sum(dup_count.values()),
            "total_wire_bytes": sum(r["wire_bytes"] for r in rows),
            "total_payload_bytes": sum(r["size_bytes"] for r in rows),
        }

    def measure_jitter(self, n=100, base_delay_ms=20.0, jitter_ms=30.0,
                       distribution="gaussian", send_interval_ms=10.0,
                       correlation=0.0, spike_probability=0.0,
                       spike_extra_ms=0.0, label=None):
        """Variable-delay / jitter fixture (TW-NETWORK-152).

        Deterministic discrete fixture, no sockets and no wall
        clock: delivery_ms = send_ms + applied forward + applied
        reverse, arrival order is delivery order (ties by seq), so
        same inputs give byte-identical output -- unlike measure()
        under concurrency, where arrival order is a thread/sleep
        race even at a fixed seed. Per-probe RNG streams are keyed
        by (seed, leg, seq) only; `label` is recorded but never
        enters the RNG, so renaming a fixture cannot change its
        samples (measure() keys streams by profile name).
        Distributions (jitter_ms meaning per distribution):
        gaussian = base + N(0, jitter), clamped at zero and counted;
        uniform = base + U(-jitter, +jitter), clamped and counted;
        exponential = base + Exp(mean=jitter), extra delay only,
        never clamped; bimodal = base +/- jitter with p=1/2 each
        (two unequal paths), clamped and counted. correlation is
        an AR(1) coefficient rho on the gaussian innovations per
        leg (z_i = rho*z_{i-1} + sqrt(1-rho^2)*eps_i), so delay
        episodes persist instead of every probe being i.i.d.; it
        is gaussian-only. spike_probability/spike_extra_ms add a
        deterministic extra delay per leg (separate RNG stream),
        counted per leg. Report: fixture identity (all parameters,
        seed, rng_used=True, stream keying), per-probe send/raw/
        applied/clamped/spike per leg, RTT, delivery, arrival
        position and displacement, applied-delay distribution per
        leg (mean/stdev/min/p50/p95/max, clamps, spikes), RTT
        summary, packet-delay-variation (successive RTT difference
        in seq order), RFC 3550 interarrival jitter estimator,
        lag-1 autocorrelation of applied delay per leg and of RTT,
        ordering metrics (arrival order, out-of-order, inversions,
        max displacement), and a SHA-256 sample_hash over the
        canonical per-probe samples so two runs/fixtures compare
        exactly. No queueing, loss, retransmission or real link
        delay distribution is modelled; results are fixture
        properties, not measurements.
        """
        if distribution not in ("gaussian", "uniform", "exponential",
                                "bimodal"):
            raise ValueError(f"unknown distribution {distribution!r}")
        if n <= 0:
            raise ValueError("n must be > 0")
        if base_delay_ms < 0 or jitter_ms < 0 or send_interval_ms < 0:
            raise ValueError("base_delay_ms/jitter_ms/send_interval_ms "
                             "must be >= 0")
        if not -1.0 < correlation < 1.0:
            raise ValueError("correlation must be in (-1, 1)")
        if correlation and distribution != "gaussian":
            raise ValueError("correlation (AR(1)) is gaussian-only")
        if not 0.0 <= spike_probability <= 1.0 or spike_extra_ms < 0:
            raise ValueError("spike_probability in [0,1], "
                             "spike_extra_ms >= 0")
        if spike_probability and not spike_extra_ms:
            raise ValueError("spike_probability set but "
                             "spike_extra_ms is 0")

        def leg_samples(leg):
            rows, z = [], 0.0
            for i in range(n):
                rng = random.Random(f"{self.seed}:jitter:{leg}:{i}")
                if distribution == "gaussian":
                    eps = rng.gauss(0.0, 1.0)
                    z = (correlation * z
                         + math.sqrt(1.0 - correlation ** 2) * eps)
                    raw = base_delay_ms + jitter_ms * z
                elif distribution == "uniform":
                    raw = base_delay_ms + rng.uniform(-jitter_ms,
                                                      jitter_ms)
                elif distribution == "exponential":
                    raw = base_delay_ms + (rng.expovariate(
                        1.0 / jitter_ms) if jitter_ms else 0.0)
                else:  # bimodal
                    raw = base_delay_ms + (jitter_ms if rng.random() < 0.5
                                           else -jitter_ms)
                spike = bool(spike_probability and random.Random(
                    f"{self.seed}:jitter-spike:{leg}:{i}").random()
                    < spike_probability)
                if spike:
                    raw += spike_extra_ms
                rows.append({"raw_ms": round(raw, 3),
                             "applied_ms": round(max(0.0, raw), 3),
                             "clamped_at_zero": raw < 0,
                             "spike": spike})
            return rows

        fwd, rev = leg_samples("fwd"), leg_samples("rev")
        probes = []
        for i in range(n):
            rtt = round(fwd[i]["applied_ms"] + rev[i]["applied_ms"], 3)
            send = round(i * send_interval_ms, 3)
            probes.append({
                "seq": i, "send_ms": send,
                "forward": fwd[i], "reverse": rev[i],
                "rtt_ms": rtt,
                "delivery_ms": round(send + rtt, 3),
                "arrival_position": None, "displacement": None})
        arrival_order = [p["seq"] for p in sorted(
            probes, key=lambda p: (p["delivery_ms"], p["seq"]))]
        for pos, seq in enumerate(arrival_order):
            probes[seq]["arrival_position"] = pos
            probes[seq]["displacement"] = pos - seq
        inversions = sum(1 for a in range(n) for b in range(a + 1, n)
                         if arrival_order[a] > arrival_order[b])
        seen_max, out_of_order = -1, 0
        for seq in arrival_order:
            if seq < seen_max:
                out_of_order += 1
            seen_max = max(seen_max, seq)

        def pct(vals, q):
            s = sorted(vals)
            return round(s[min(len(s) - 1, int(q * len(s)))], 2)

        def stats(vals):
            return {
                "mean": round(statistics.mean(vals), 2),
                "stdev_sample": (round(statistics.stdev(vals), 2)
                                 if len(vals) > 1 else None),
                "min": round(min(vals), 2), "p50": pct(vals, 0.50),
                "p95": pct(vals, 0.95), "max": round(max(vals), 2)}

        def lag1(vals):
            if len(vals) < 3:
                return None
            m = statistics.mean(vals)
            den = sum((v - m) ** 2 for v in vals)
            if not den:
                return None
            return round(sum((vals[i] - m) * (vals[i - 1] - m)
                             for i in range(1, len(vals))) / den, 3)

        def leg_block(rows):
            vals = [r["applied_ms"] for r in rows]
            return {**stats(vals), "legs": len(vals),
                    "clamped_at_zero": sum(r["clamped_at_zero"]
                                           for r in rows),
                    "spikes": sum(r["spike"] for r in rows),
                    "lag1_autocorrelation": lag1(vals)}

        rtts = [p["rtt_ms"] for p in probes]
        pdv = [abs(rtts[i] - rtts[i - 1]) for i in range(1, n)]
        # RFC 3550 A.8 estimator over consecutive seq pairs:
        # D = (delivery_j - delivery_i) - (send_j - send_i).
        rfc_j = 0.0
        for i in range(1, n):
            d = ((probes[i]["delivery_ms"] - probes[i - 1]["delivery_ms"])
                 - (probes[i]["send_ms"] - probes[i - 1]["send_ms"]))
            rfc_j += (abs(d) - rfc_j) / 16.0
        canonical = json.dumps(
            [[p["seq"], p["forward"]["raw_ms"], p["forward"]["applied_ms"],
              p["reverse"]["raw_ms"], p["reverse"]["applied_ms"]]
             for p in probes], separators=(",", ":"))
        return {
            "fixture": {
                "label": label, "n": n,
                "base_delay_ms": base_delay_ms, "jitter_ms": jitter_ms,
                "distribution": distribution,
                "jitter_parameter_meaning": {
                    "gaussian": "one-way stdev, clamped at zero",
                    "uniform": "one-way half-width, clamped at zero",
                    "exponential": "mean extra one-way delay",
                    "bimodal": "one-way offset +/- jitter, p=1/2",
                }[distribution],
                "send_interval_ms": send_interval_ms,
                "correlation_rho": correlation,
                "spike_probability": spike_probability,
                "spike_extra_ms": spike_extra_ms,
                "seed": self.seed, "rng_used": True,
                "rng_stream_key": "seed:jitter:leg:seq "
                                  "(label excluded)",
                "tie_break": "delivery_ms, then seq",
                "model": "discrete fixture, no sockets/wall clock; "
                         "delivery = send + applied fwd + applied rev",
            },
            "probes": probes,
            "applied_delay_one_way_ms": {
                "forward": leg_block(fwd), "reverse": leg_block(rev)},
            "rtt_ms": stats(rtts),
            "packet_delay_variation_ms": {
                "definition": "abs successive RTT difference, seq order",
                "mean": round(statistics.mean(pdv), 2) if pdv else None,
                "max": round(max(pdv), 2) if pdv else None},
            "rfc3550_interarrival_jitter_ms": round(rfc_j, 2),
            "rtt_lag1_autocorrelation": lag1(rtts),
            "ordering": {
                "arrival_order": arrival_order,
                "out_of_order_arrivals": out_of_order,
                "inversions": inversions,
                "max_displacement": max(
                    (abs(p["displacement"]) for p in probes), default=0),
                "max_lateness_vs_nominal_ms": round(max(
                    p["delivery_ms"] - p["send_ms"]
                    - 2 * base_delay_ms for p in probes), 2)},
            "sample_hash_sha256": hashlib.sha256(
                canonical.encode()).hexdigest(),
        }

    def measure_flow_control(self, total_bytes=100000, mss_bytes=1000,
                             base_rtt_ms=100.0, link_kbps=None,
                             cwnd_bytes=10000, rwnd_bytes=None,
                             initial_cwnd_bytes=None,
                             zero_window_ms=0.0,
                             persist_interval_ms=200.0, label=None):
        """Flow-control / send-window fixture (TW-NETWORK-154).

        Deterministic discrete-event fixture, no sockets, no wall
        clock, no RNG: a sender may have at most
        min(cwnd, rwnd) bytes unacknowledged (the send-window
        cap); a segment is acked base_rtt_ms after it finishes
        serializing on the optional link, and each ack frees
        window and clocking-triggers further sends, so a window
        smaller than the bandwidth-delay product caps throughput
        at window/RTT no matter how fast the link is -- the
        regime measure() cannot express (its only in-flight
        control is the concurrency thread pool, with no byte
        window, no rwnd, no ack clocking and no in-flight
        accounting). rwnd_bytes=None means receiver window is
        not the limit; rwnd below cwnd makes the receiver the
        limiter. initial_cwnd_bytes < cwnd_bytes models
        slow-start growth: cwnd grows by one MSS per ack
        (doubling per RTT) up to the cwnd_bytes cap; without it
        cwnd is fixed. zero_window_ms > 0 models a receiver
        advertising a zero window at t=0 for that long: the
        sender stalls, sends a persist probe every
        persist_interval_ms, and only starts when the window
        opens to rwnd_bytes (or cwnd if rwnd is None). Report:
        fixture identity, per-segment send/ack/in-flight,
        max in-flight vs cap and cap violations (must be 0),
        completion time, throughput vs the analytic window/RTT
        cap and vs link rate, BDP and window-vs-BDP regime,
        limiting factor (cwnd/rwnd/link), stall and persist
        probes, ack-clocked vs initial sends, cwnd trace
        summary, and a SHA-256 sample hash. No loss,
        retransmission, AIMD/congestion avoidance, delayed
        ACK, Nagle, pacing or real TCP/QUIC window autotuning
        is modelled; results are fixture properties.
        """
        if total_bytes <= 0 or mss_bytes <= 0:
            raise ValueError("total_bytes/mss_bytes must be > 0")
        if base_rtt_ms <= 0:
            raise ValueError("base_rtt_ms must be > 0")
        if link_kbps is not None and link_kbps <= 0:
            raise ValueError("link_kbps must be > 0 or None")
        if cwnd_bytes < mss_bytes:
            raise ValueError("cwnd_bytes must be >= mss_bytes")
        if rwnd_bytes is not None and rwnd_bytes < mss_bytes:
            raise ValueError("rwnd_bytes must be >= mss_bytes or None "
                             "(use zero_window_ms for a zero window)")
        if initial_cwnd_bytes is not None and not (
                mss_bytes <= initial_cwnd_bytes <= cwnd_bytes):
            raise ValueError("initial_cwnd_bytes in "
                             "[mss_bytes, cwnd_bytes]")
        if zero_window_ms < 0 or persist_interval_ms <= 0:
            raise ValueError("zero_window_ms >= 0, "
                             "persist_interval_ms > 0")
        seg_sizes = []
        remaining = total_bytes
        while remaining > 0:
            seg_sizes.append(min(mss_bytes, remaining))
            remaining -= seg_sizes[-1]
        n_seg = len(seg_sizes)
        cwnd = initial_cwnd_bytes or cwnd_bytes
        rwnd = rwnd_bytes if rwnd_bytes is not None else cwnd_bytes
        segments = [None] * n_seg
        pending_acks = []  # (ack_ms, seq)
        in_flight = 0
        max_in_flight = 0
        cap_violations = 0
        next_seq = 0
        link_free_ms = 0.0
        ack_clocked_sends = 0
        initial_sends = 0
        cwnd_trace = [cwnd]
        t = 0.0
        stall_ms = float(zero_window_ms)
        persist_probes = (int(zero_window_ms // persist_interval_ms)
                          if zero_window_ms else 0)
        # Zero-window phase: nothing can be sent until it opens.
        t = float(zero_window_ms)
        window_open_ms = t

        def eff_window():
            return min(cwnd, rwnd)

        def try_send(now, clocked_by_ack):
            nonlocal next_seq, in_flight, max_in_flight
            nonlocal cap_violations, link_free_ms
            nonlocal ack_clocked_sends, initial_sends
            sent = 0
            while next_seq < n_seg:
                size = seg_sizes[next_seq]
                if in_flight + size > eff_window():
                    break
                start = max(now, link_free_ms)
                ser_ms = (size * 8.0 / link_kbps
                          if link_kbps else 0.0)
                finish = start + ser_ms
                link_free_ms = finish
                ack_ms = finish + base_rtt_ms
                in_flight += size
                if in_flight > eff_window():
                    cap_violations += 1
                max_in_flight = max(max_in_flight, in_flight)
                segments[next_seq] = {
                    "seq": next_seq, "bytes": size,
                    "send_ms": round(now, 3),
                    "tx_start_ms": round(start, 3),
                    "tx_finish_ms": round(finish, 3),
                    "ack_ms": round(ack_ms, 3),
                    "in_flight_after_send_bytes": in_flight,
                    "cwnd_bytes": cwnd,
                    "effective_window_bytes": eff_window(),
                    "clocked_by_ack": bool(clocked_by_ack)}
                pending_acks.append((ack_ms, next_seq))
                next_seq += 1
                sent += 1
                if clocked_by_ack:
                    ack_clocked_sends += 1
                else:
                    initial_sends += 1
            return sent

        try_send(t, clocked_by_ack=False)
        while pending_acks:
            pending_acks.sort()
            ack_ms, seq = pending_acks.pop(0)
            t = ack_ms
            in_flight -= seg_sizes[seq]
            if initial_cwnd_bytes is not None and cwnd < cwnd_bytes:
                cwnd = min(cwnd_bytes, cwnd + mss_bytes)
                cwnd_trace.append(cwnd)
            try_send(t, clocked_by_ack=True)
        completion_ms = t
        active_ms = completion_ms - window_open_ms
        throughput_kbps = (total_bytes * 8.0 / completion_ms
                           if completion_ms else None)
        steady_window = min(cwnd_bytes, rwnd)
        window_cap_kbps = steady_window * 8.0 / base_rtt_ms
        bdp_bytes = (link_kbps * base_rtt_ms / 8.0
                     if link_kbps else None)
        if link_kbps and steady_window >= bdp_bytes:
            limiting = "link"
        elif rwnd_bytes is not None and rwnd_bytes < cwnd_bytes:
            limiting = "rwnd"
        else:
            limiting = "cwnd"
        canonical = json.dumps(
            [[s["seq"], s["bytes"], s["send_ms"], s["ack_ms"],
              s["in_flight_after_send_bytes"]] for s in segments],
            separators=(",", ":"))
        return {
            "fixture": {
                "label": label, "total_bytes": total_bytes,
                "mss_bytes": mss_bytes, "segments": n_seg,
                "base_rtt_ms": base_rtt_ms, "link_kbps": link_kbps,
                "cwnd_bytes": cwnd_bytes, "rwnd_bytes": rwnd_bytes,
                "initial_cwnd_bytes": initial_cwnd_bytes,
                "zero_window_ms": zero_window_ms,
                "persist_interval_ms": persist_interval_ms,
                "seed": self.seed, "rng_used": False,
                "model": "discrete fixture, no sockets/wall clock; "
                         "in-flight <= min(cwnd,rwnd), ack = tx "
                         "finish + base_rtt, acks clock sends"},
            "segments": segments,
            "max_in_flight_bytes": max_in_flight,
            "steady_effective_window_bytes": steady_window,
            "window_cap_violations": cap_violations,
            "completion_ms": round(completion_ms, 3),
            "active_ms_after_window_open": round(active_ms, 3),
            "throughput_kbps": round(throughput_kbps, 2),
            "window_rtt_cap_kbps": round(window_cap_kbps, 2),
            "bdp_bytes": round(bdp_bytes, 1) if bdp_bytes else None,
            "window_vs_bdp": (
                round(steady_window / bdp_bytes, 3)
                if bdp_bytes else None),
            "link_utilisation_pct": (
                round(100.0 * throughput_kbps / link_kbps, 2)
                if link_kbps else None),
            "limiting_factor": limiting,
            "stall_ms": stall_ms,
            "persist_probes": persist_probes,
            "initial_sends": initial_sends,
            "ack_clocked_sends": ack_clocked_sends,
            "cwnd_start_bytes": cwnd_trace[0],
            "cwnd_final_bytes": cwnd_trace[-1],
            "cwnd_growth_steps": len(cwnd_trace) - 1,
            "sample_hash_sha256": hashlib.sha256(
                canonical.encode()).hexdigest(),
        }

    def measure_ecn_dscp(self, packets, hops, label=None):
        """ECN marking / DSCP rewrite fixture (TW-NETWORK-156).

        Deterministic discrete fixture, no sockets, no wall
        clock, no RNG: each packet carries an exact DSCP
        (6 bits, 0-63) and ECN codepoint (2 bits: 0 Not-ECT,
        1 ECT(1), 2 ECT(0), 3 CE); the DS byte is recorded
        exactly as (dscp << 2) | ecn at entry, after every
        hop and at exit. Each hop may rewrite DSCP by map
        (unmapped values preserved) or set it outright
        (dscp_set=0 models remarking/bleaching to best
        effort), trigger an AQM-style mark decision for
        packets whose queue_depth reaches
        ecn_mark_threshold (or ecn_mark_all), and/or clear
        ECN (ecn_clear, a bleaching fault). Marking follows
        the codepoint rules: ECT(0)/ECT(1) become CE, an
        already-CE packet stays CE, and a Not-ECT packet
        that would be marked is dropped instead
        (drop_not_ect_on_mark, default true; false passes it
        unmarked, recorded as such). DSCP rewriting never
        touches the ECN bits and vice versa, so the report
        separates the two. Per packet: initial/final marks,
        per-hop before/after DSCP/ECN/DS byte and actions,
        outcome (delivered/dropped, dropped_at_hop). Totals:
        CE marks, already-CE, Not-ECT drops/passes, ECN
        bleaching (non-zero ECN cleared, CE bleaching split
        out), DSCP rewrites, DSCP bleaching to zero,
        end-to-end unchanged counts, initial->final
        transition counts for delivered packets, and a
        SHA-256 sample hash (label excluded). No real AQM
        (CoDel/RED/PIE), queue, policer, tunnel encapsulation
        marking propagation or endpoint ECN response (ECE/CWR,
        window reduction) is modelled; marks here are fixture
        properties, not path measurements.
        """
        ecn_names = {0: "Not-ECT", 1: "ECT(1)", 2: "ECT(0)",
                     3: "CE"}
        ecn_by_name = {v: k for k, v in ecn_names.items()}

        def _int(value, what, lo, hi):
            if isinstance(value, bool) or not isinstance(value, int):
                raise ValueError(f"{what} must be an int")
            if not lo <= value <= hi:
                raise ValueError(f"{what} must be in [{lo}, {hi}]")
            return value

        if not packets:
            raise ValueError("packets must be non-empty")
        if not hops:
            raise ValueError("hops must be non-empty")
        norm_packets = []
        for i, pkt in enumerate(packets):
            if not isinstance(pkt, (tuple, list)) or len(pkt) not in (2, 3):
                raise ValueError(
                    f"packet {i} must be (dscp, ecn[, queue_depth])")
            dscp = _int(pkt[0], f"packet {i} dscp", 0, 63)
            ecn = pkt[1]
            if isinstance(ecn, str):
                if ecn not in ecn_by_name:
                    raise ValueError(f"packet {i} ecn name unknown")
                ecn = ecn_by_name[ecn]
            ecn = _int(ecn, f"packet {i} ecn", 0, 3)
            queue = pkt[2] if len(pkt) == 3 else 0
            if isinstance(queue, bool) or not isinstance(
                    queue, (int, float)) or queue < 0:
                raise ValueError(
                    f"packet {i} queue_depth must be >= 0")
            norm_packets.append((dscp, ecn, queue))
        hop_keys = {"name", "dscp_map", "dscp_set",
                    "ecn_mark_threshold", "ecn_mark_all",
                    "ecn_clear", "drop_not_ect_on_mark"}
        norm_hops = []
        seen_names = set()
        for i, hop in enumerate(hops):
            if not isinstance(hop, dict):
                raise ValueError(f"hop {i} must be a dict")
            unknown = set(hop) - hop_keys
            if unknown:
                raise ValueError(f"hop {i} unknown keys {unknown}")
            name = hop.get("name")
            if not isinstance(name, str) or not name:
                raise ValueError(f"hop {i} name must be non-empty")
            if name in seen_names:
                raise ValueError(f"hop name {name!r} duplicated")
            seen_names.add(name)
            dscp_map = hop.get("dscp_map")
            dscp_set = hop.get("dscp_set")
            if dscp_map is not None and dscp_set is not None:
                raise ValueError(
                    f"hop {name} dscp_map and dscp_set conflict")
            if dscp_map is not None:
                if not isinstance(dscp_map, dict) or not dscp_map:
                    raise ValueError(
                        f"hop {name} dscp_map must be non-empty dict")
                dscp_map = {
                    _int(k, f"hop {name} dscp_map key", 0, 63):
                    _int(v, f"hop {name} dscp_map value", 0, 63)
                    for k, v in dscp_map.items()}
            if dscp_set is not None:
                dscp_set = _int(dscp_set, f"hop {name} dscp_set",
                                0, 63)
            threshold = hop.get("ecn_mark_threshold")
            if threshold is not None and (
                    isinstance(threshold, bool) or not isinstance(
                        threshold, (int, float)) or threshold < 0):
                raise ValueError(
                    f"hop {name} ecn_mark_threshold must be >= 0")
            mark_all = bool(hop.get("ecn_mark_all", False))
            ecn_clear = bool(hop.get("ecn_clear", False))
            if ecn_clear and (mark_all or threshold is not None):
                raise ValueError(
                    f"hop {name} ecn_clear conflicts with marking")
            norm_hops.append({
                "name": name, "dscp_map": dscp_map,
                "dscp_set": dscp_set,
                "ecn_mark_threshold": threshold,
                "ecn_mark_all": mark_all, "ecn_clear": ecn_clear,
                "drop_not_ect_on_mark": bool(
                    hop.get("drop_not_ect_on_mark", True))})

        def mark(dscp, ecn):
            return {"dscp": dscp, "ecn": ecn,
                    "ecn_name": ecn_names[ecn],
                    "ds_byte": (dscp << 2) | ecn}

        totals = {"ce_marked": 0, "already_ce": 0,
                  "not_ect_dropped": 0,
                  "not_ect_passed_unmarked": 0,
                  "ecn_bleached": 0, "ce_bleached": 0,
                  "dscp_rewritten": 0, "dscp_bleached_to_zero": 0,
                  "dscp_preserved_hop_events": 0,
                  "ecn_preserved_hop_events": 0}
        records = []
        for seq, (dscp0, ecn0, queue) in enumerate(norm_packets):
            dscp, ecn = dscp0, ecn0
            hop_records = []
            outcome, dropped_at = "delivered", None
            for hop in norm_hops:
                before = mark(dscp, ecn)
                actions = []
                # DSCP rewrite: ECN bits untouched.
                new_dscp = dscp
                if hop["dscp_set"] is not None:
                    new_dscp = hop["dscp_set"]
                elif hop["dscp_map"] is not None:
                    new_dscp = hop["dscp_map"].get(dscp, dscp)
                if new_dscp != dscp:
                    actions.append("dscp_rewritten")
                    totals["dscp_rewritten"] += 1
                    if dscp != 0 and new_dscp == 0:
                        actions.append("dscp_bleached_to_zero")
                        totals["dscp_bleached_to_zero"] += 1
                    dscp = new_dscp
                else:
                    totals["dscp_preserved_hop_events"] += 1
                # ECN marking / bleaching: DSCP bits untouched.
                mark_triggered = hop["ecn_mark_all"] or (
                    hop["ecn_mark_threshold"] is not None
                    and queue >= hop["ecn_mark_threshold"])
                dropped_here = False
                if hop["ecn_clear"]:
                    if ecn != 0:
                        actions.append("ecn_bleached")
                        totals["ecn_bleached"] += 1
                        if ecn == 3:
                            actions.append("ce_bleached")
                            totals["ce_bleached"] += 1
                        ecn = 0
                    else:
                        totals["ecn_preserved_hop_events"] += 1
                elif mark_triggered:
                    if ecn in (1, 2):
                        ecn = 3
                        actions.append("ecn_ce_marked")
                        totals["ce_marked"] += 1
                    elif ecn == 3:
                        actions.append("already_ce_preserved")
                        totals["already_ce"] += 1
                        totals["ecn_preserved_hop_events"] += 1
                    elif hop["drop_not_ect_on_mark"]:
                        actions.append("dropped_not_ect_on_mark")
                        totals["not_ect_dropped"] += 1
                        dropped_here = True
                    else:
                        actions.append("not_ect_passed_unmarked")
                        totals["not_ect_passed_unmarked"] += 1
                        totals["ecn_preserved_hop_events"] += 1
                else:
                    totals["ecn_preserved_hop_events"] += 1
                hop_records.append({
                    "hop": hop["name"], "before": before,
                    "after": mark(dscp, ecn),
                    "mark_triggered": bool(mark_triggered),
                    "actions": actions})
                if dropped_here:
                    outcome, dropped_at = "dropped", hop["name"]
                    break
            records.append({
                "seq": seq, "queue_depth": queue,
                "initial": mark(dscp0, ecn0),
                "final": mark(dscp, ecn),
                "hops": hop_records, "outcome": outcome,
                "dropped_at_hop": dropped_at,
                "dscp_unchanged_end_to_end": dscp == dscp0,
                "ecn_unchanged_end_to_end": ecn == ecn0})
        delivered = [r for r in records
                     if r["outcome"] == "delivered"]
        transitions = {}
        for r in delivered:
            key = (f"dscp{r['initial']['dscp']}->"
                   f"{r['final']['dscp']} "
                   f"{r['initial']['ecn_name']}->"
                   f"{r['final']['ecn_name']}")
            transitions[key] = transitions.get(key, 0) + 1
        canonical = json.dumps(
            [[r["seq"], r["initial"]["ds_byte"],
              [h["after"]["ds_byte"] for h in r["hops"]],
              r["outcome"]] for r in records],
            separators=(",", ":"))
        return {
            "fixture": {
                "label": label, "packets": len(records),
                "hops": [{k: v for k, v in h.items()}
                         for h in norm_hops],
                "seed": self.seed, "rng_used": False,
                "model": "discrete fixture, no sockets/wall "
                         "clock; ds_byte=(dscp<<2)|ecn, ECT->CE "
                         "on mark, Not-ECT dropped on mark "
                         "unless passed unmarked, DSCP rewrite "
                         "and ECN marking touch disjoint bits"},
            "packets_detail": records,
            "offered": len(records),
            "delivered": len(delivered),
            "dropped": len(records) - len(delivered),
            "totals": totals,
            "packets_dscp_unchanged_end_to_end": sum(
                1 for r in delivered
                if r["dscp_unchanged_end_to_end"]),
            "packets_ecn_unchanged_end_to_end": sum(
                1 for r in delivered
                if r["ecn_unchanged_end_to_end"]),
            "transitions_delivered": transitions,
            "sample_hash_sha256": hashlib.sha256(
                canonical.encode()).hexdigest(),
        }

    def measure_corruption(self, payload_lens, corruptions=None,
                           label=None):
        """Packet corruption / CRC detection fixture (TW-NETWORK-158).

        Deterministic discrete fixture, no sockets, no wall clock,
        no RNG. Frame = 4-byte big-endian seq header + deterministic
        payload + 4-byte CRC-32 (zlib.crc32) over header+payload.
        corruptions maps seq -> {"flips": [(byte_offset, bit), ...],
        "fix_crc": bool}; offsets address the whole frame, so header
        (0-3), payload and CRC-trailer flips are all expressible.
        fix_crc recomputes the trailer after flipping (a downstream
        device re-checksumming damaged data). Receiver rule: CRC
        mismatch -> detected_corrupt_dropped, never delivered; CRC
        match but frame != original -> delivered_corrupt_undetected;
        otherwise delivered_ok (including cancelling flips, recorded
        as net_changed=False). No IP/TCP/UDP checksum, AEAD,
        retransmission or FEC behaviour is modelled.
        """
        corruptions = {} if corruptions is None else corruptions
        if not payload_lens:
            raise ValueError("payload_lens must be non-empty")
        if not isinstance(corruptions, dict):
            raise ValueError("corruptions must be a dict by seq")
        lens = []
        for i, n in enumerate(payload_lens):
            if isinstance(n, bool) or not isinstance(n, int) \
                    or not 0 <= n <= 65535:
                raise ValueError(f"payload_lens[{i}] must be int 0..65535")
            lens.append(n)
        norm = {}
        for seq, spec in corruptions.items():
            if isinstance(seq, bool) or not isinstance(seq, int) \
                    or not 0 <= seq < len(lens):
                raise ValueError(f"corruption seq {seq!r} out of range")
            if not isinstance(spec, dict) \
                    or set(spec) - {"flips", "fix_crc"}:
                raise ValueError(f"corruption {seq} must be a dict "
                                 "with flips/fix_crc only")
            flips = spec.get("flips", [])
            if not isinstance(flips, (list, tuple)):
                raise ValueError(f"corruption {seq} flips must be a list")
            frame_len = 4 + lens[seq] + 4
            norm_flips = []
            for j, flip in enumerate(flips):
                if not isinstance(flip, (list, tuple)) or len(flip) != 2:
                    raise ValueError(
                        f"corruption {seq} flip {j} must be (byte, bit)")
                byte, bit = flip
                if isinstance(byte, bool) or not isinstance(byte, int) \
                        or not 0 <= byte < frame_len:
                    raise ValueError(
                        f"corruption {seq} flip {j} byte out of frame")
                if isinstance(bit, bool) or not isinstance(bit, int) \
                        or not 0 <= bit <= 7:
                    raise ValueError(
                        f"corruption {seq} flip {j} bit must be 0..7")
                norm_flips.append((byte, bit))
            norm[seq] = {"flips": norm_flips,
                         "fix_crc": bool(spec.get("fix_crc", False))}
        records = []
        totals = {"flips_applied": 0, "flips_header": 0,
                  "flips_payload": 0, "flips_crc_field": 0,
                  "net_changed_bits": 0, "net_changed_bytes": 0,
                  "packets_with_flips": 0, "no_op_packets": 0,
                  "fix_crc_packets": 0}
        total_bits = 0
        for seq, plen in enumerate(lens):
            payload = bytes((seq * 31 + i) % 256 for i in range(plen))
            header = struct.pack(">I", seq)
            crc = zlib.crc32(header + payload) & 0xFFFFFFFF
            original = header + payload + struct.pack(">I", crc)
            frame = bytearray(original)
            spec = norm.get(seq, {"flips": [], "fix_crc": False})
            for byte, bit in spec["flips"]:
                frame[byte] ^= (1 << bit)
                totals["flips_applied"] += 1
                region = ("header" if byte < 4 else
                          "payload" if byte < 4 + plen else "crc_field")
                totals[f"flips_{region}"] += 1
            if spec["flips"]:
                totals["packets_with_flips"] += 1
            if spec["fix_crc"]:
                totals["fix_crc_packets"] += 1
                fixed = zlib.crc32(bytes(frame[:-4])) & 0xFFFFFFFF
                frame[-4:] = struct.pack(">I", fixed)
            received = bytes(frame)
            recv_crc = struct.unpack(">I", received[-4:])[0]
            computed = zlib.crc32(received[:-4]) & 0xFFFFFFFF
            crc_ok = recv_crc == computed
            changed_bits = sum(bin(a ^ b).count("1")
                               for a, b in zip(original, received))
            changed_bytes = sum(1 for a, b in zip(original, received)
                                if a != b)
            totals["net_changed_bits"] += changed_bits
            totals["net_changed_bytes"] += changed_bytes
            total_bits += len(original) * 8
            if spec["flips"] and received == original:
                totals["no_op_packets"] += 1
            if not crc_ok:
                outcome = "detected_corrupt_dropped"
            elif received != original:
                outcome = "delivered_corrupt_undetected"
            else:
                outcome = "delivered_ok"
            records.append({
                "seq": seq, "payload_len": plen,
                "frame_len": len(original),
                "flips": [list(f) for f in spec["flips"]],
                "fix_crc": spec["fix_crc"],
                "net_changed": received != original,
                "net_changed_bits": changed_bits,
                "net_changed_bytes": changed_bytes,
                "crc_ok_at_receiver": crc_ok,
                "outcome": outcome,
                "original_sha256": hashlib.sha256(original).hexdigest(),
                "received_sha256": hashlib.sha256(received).hexdigest()})
        outcomes = {}
        for r in records:
            outcomes[r["outcome"]] = outcomes.get(r["outcome"], 0) + 1
        canonical = json.dumps(
            [[r["seq"], r["flips"], r["fix_crc"], r["outcome"],
              r["net_changed_bits"]] for r in records],
            separators=(",", ":"))
        return {
            "fixture": {
                "label": label, "packets": len(records),
                "payload_lens": lens,
                "corruptions": {str(k): {"flips": [list(f) for f in
                                                   v["flips"]],
                                         "fix_crc": v["fix_crc"]}
                                for k, v in sorted(norm.items())},
                "seed": self.seed, "rng_used": False,
                "model": "discrete fixture, no sockets/wall clock; "
                         "frame=seq header+payload+CRC-32 trailer, "
                         "stated bit flips, CRC mismatch dropped, "
                         "fix_crc models re-checksummed corruption"},
            "packets_detail": records,
            "offered": len(records),
            "outcomes": outcomes,
            "delivered_ok": outcomes.get("delivered_ok", 0),
            "detected_corrupt_dropped": outcomes.get(
                "detected_corrupt_dropped", 0),
            "delivered_corrupt_undetected": outcomes.get(
                "delivered_corrupt_undetected", 0),
            "totals": totals,
            "total_frame_bits": total_bits,
            "net_bit_error_rate": (totals["net_changed_bits"] / total_bits
                                   if total_bits else None),
            "sample_hash_sha256": hashlib.sha256(
                canonical.encode()).hexdigest(),
        }

    def close(self):
        self.stop.set()
        time.sleep(0.3)


def main():
    h = Harness(seed=131)
    res = {"scope": "TCP loopback only (127.0.0.1); link-level simulation, "
                    "NOT ctunnel/panel/agent or Iran/abroad execution",
           "seed": 131}
    res["baseline"] = h.measure(Profile("baseline"))
    res["L1_loss_end_to_end"] = {
        f"{p}pct": h.measure(Profile(f"L1-{p}pct", loss_end_to_end=p / 100),
                             n=1000)
        for p in (1, 5, 10)}
    res["L2_delay"] = {
        f"{d}ms_oneway": h.measure(Profile(f"L2-{d}ms", delay_ms=d), n=30)
        for d in (25, 50, 100, 200)}
    res["L3_jitter"] = {
        f"{j}ms_on_20ms_base": h.measure(
            Profile(f"L3-{j}ms", delay_ms=20, jitter_ms=j), n=50)
        for j in (5, 15, 30, 60)}
    res["L4_combined"] = h.measure(
        Profile("L4-combined", loss_end_to_end=0.05, delay_ms=100,
                 jitter_ms=30), n=100)
    cuts = []
    for dur in (1, 2):
        during = h.measure(Profile(f"L5-cut-{dur}s", down=True), n=10)
        time.sleep(dur)
        after = h.measure(Profile(f"L5-after-{dur}s"), n=20)
        cuts.append({"cut_s": dur, "during": during, "after": after})
    res["L5_burst_cuts"] = cuts
    # Regression probes for the fixed gaps
    res["regression_pure_delay_600ms_no_loss"] = h.measure(
        Profile("regression-delay600", delay_ms=600), n=5)
    res["regression_large_payload_5000B"] = h.measure(
        Profile("regression-payload5000"), n=5, payload_len=5000)
    res["duplication_50pct"] = h.measure(
        Profile("dup-50pct", duplicate_probability=0.5),
        n=100, concurrency=10)
    res["reordering_50pct_hold150ms"] = h.measure(
        Profile("reorder-50pct", reorder_probability=0.5,
                reorder_extra_delay_ms=150),
        n=40, concurrency=20)
    res["combined_loss_dup_reorder"] = h.measure(
        Profile("combined-dup-reorder", loss_end_to_end=0.05, delay_ms=20,
                jitter_ms=10, duplicate_probability=0.3,
                reorder_probability=0.3, reorder_extra_delay_ms=150),
        n=100, concurrency=20)
    res["asymmetric_delay_fwd10_rev190"] = h.measure(
        Profile("asym-delay", delay_forward_ms=10, delay_reverse_ms=190),
        n=10)
    res["asymmetric_loss_rev20"] = h.measure(
        Profile("asym-loss-rev20", loss_forward=0.0, loss_reverse=0.20),
        n=200)
    res["one_way_down_forward_silent"] = h.measure(
        Profile("oneway-fwd-down", down_forward=True), n=5, concurrency=5)
    res["one_way_down_reverse_silent"] = h.measure(
        Profile("oneway-rev-down", down_reverse=True), n=5, concurrency=5)
    res["bandwidth_256kbps_payload8000_seq"] = h.measure(
        Profile("bw-256k", bandwidth_kbps=256), n=5, payload_len=8000)
    res["queue_congestion_256kbps_cap4_conc10"] = h.measure(
        Profile("queue-256k-cap4", bandwidth_kbps=256,
                queue_capacity_probes=4),
        n=10, payload_len=8000, concurrency=10)
    res["regression_concurrency100_baseline"] = h.measure(
        Profile("conc100-baseline"), n=100, concurrency=100)
    res["multipath_round_robin_fast10_slow100"] = h.measure_multipath(
        [Profile("path-fast", delay_ms=10),
         Profile("path-slow", delay_ms=100)], n=20)
    res["multipath_primary_down_failover_after3"] = h.measure_multipath(
        [Profile("path-primary-down", down=True),
         Profile("path-backup", delay_ms=20)], n=15,
        policy="primary_backup", failover_after_consecutive_failures=3,
        switch_delay_ms=200)
    res["multipath_scheduled_switch_and_failback"] = h.measure_multipath(
        [Profile("path-primary", delay_ms=20),
         Profile("path-backup-slow", delay_ms=80)], n=15,
        policy="primary_backup", switch_schedule={5: 1, 10: 0},
        switch_delay_ms=200)
    res["dns_cache_ttl1000_record_fixed_at_probe2_hub_down"] = \
        h.measure_dns_cache(
            [Profile("hub-down", down=True),
             Profile("hub-backup", delay_ms=20)],
            n=15, ttl_ms=1000, probe_interval_ms=100,
            record_schedule={2: 1})
    res["dns_cache_ttl0_record_fixed_at_probe2_hub_down"] = \
        h.measure_dns_cache(
            [Profile("hub-down", down=True),
             Profile("hub-backup", delay_ms=20)],
            n=10, ttl_ms=0, probe_interval_ms=100,
            record_schedule={2: 1})
    res["dns_cache_ttl1000_stale_ok_slow_hub_retired"] = \
        h.measure_dns_cache(
            [Profile("hub-slow", delay_ms=80),
             Profile("hub-fast", delay_ms=10)],
            n=15, ttl_ms=1000, probe_interval_ms=100,
            record_schedule={2: 1})
    res["dns_cache_fleet3_staggered_expiry"] = h.measure_dns_cache(
        [Profile("hub-down", down=True),
         Profile("hub-backup", delay_ms=20)],
        n=30, ttl_ms=1000, probe_interval_ms=100, clients=3,
        initial_cache_age_ms=[0, 400, 800], record_schedule={3: 1})
    res["packet_loss_episode_clean_loss50_healed"] = \
        h.measure_packet_loss(
            Profile("loss-episode", delay_ms=10),
            [("clean", 10, 0.0), ("loss50", 20, 0.5),
             ("healed", 10, 0.0)], probe_interval_ms=50)
    res["packet_loss_iid10_attribution"] = h.measure(
        Profile("loss10-attribution", loss_end_to_end=0.10), n=200)
    qos_classes = [{"name": "high", "priority": 0, "weight": 3},
                   {"name": "low", "priority": 1, "weight": 1}]
    qos_arrivals = [(0, "low", 1000), (1, "low", 1000),
                    (2, "high", 1000), (3, "high", 1000),
                    (4, "low", 1000)]
    res["qos_strict_priority_800kbps"] = h.measure_qos(
        qos_classes, qos_arrivals, egress_kbps=800)
    res["qos_weighted_fair_800kbps"] = h.measure_qos(
        qos_classes, qos_arrivals, egress_kbps=800,
        scheduler="weighted_fair")
    res["qos_shaper_800kbps_burst2000_egress8000"] = h.measure_qos(
        qos_classes, [(0, "low", 1000)] * 5, egress_kbps=8000,
        shaper_rate_kbps=800, shaper_burst_bytes=2000)
    res["fragmentation_mtu576_in_order"] = h.measure_fragmentation(
        [2000, 500], mtu_bytes=576)
    frag_order = [(0, i) for i in reversed(range(4))] + [(1, 0)]
    res["fragmentation_mtu576_reversed_arrival"] = \
        h.measure_fragmentation([2000, 500], mtu_bytes=576,
                                arrival_order=frag_order)
    res["fragmentation_mtu576_one_fragment_lost"] = \
        h.measure_fragmentation([2000, 500], mtu_bytes=576,
                                drop_fragments=[(0, 2)])
    res["fragmentation_df_mtu576_oversize_dropped"] = \
        h.measure_fragmentation([2000, 500], mtu_bytes=576,
                                dont_fragment=True)
    res["jitter_gaussian_20_30_interval10"] = h.measure_jitter(
        n=100, base_delay_ms=20, jitter_ms=30, send_interval_ms=10,
        label="jitter-gaussian")
    res["jitter_gaussian_correlated_rho09"] = h.measure_jitter(
        n=100, base_delay_ms=20, jitter_ms=30, send_interval_ms=10,
        correlation=0.9, label="jitter-correlated")
    res["jitter_exponential_mean30"] = h.measure_jitter(
        n=100, base_delay_ms=20, jitter_ms=30, send_interval_ms=10,
        distribution="exponential", label="jitter-exponential")
    res["jitter_bimodal_spike"] = h.measure_jitter(
        n=100, base_delay_ms=50, jitter_ms=40, send_interval_ms=10,
        distribution="bimodal", spike_probability=0.05,
        spike_extra_ms=200, label="jitter-bimodal-spike")
    res["flow_control_cwnd10k_rtt100"] = h.measure_flow_control(
        total_bytes=100000, mss_bytes=1000, base_rtt_ms=100,
        cwnd_bytes=10000, label="fc-cwnd10k")
    res["flow_control_rwnd10k_cwnd100k_rtt100"] = \
        h.measure_flow_control(
            total_bytes=100000, mss_bytes=1000, base_rtt_ms=100,
            cwnd_bytes=100000, rwnd_bytes=10000, label="fc-rwnd10k")
    res["flow_control_link800k_window100k_rtt100"] = \
        h.measure_flow_control(
            total_bytes=100000, mss_bytes=1000, base_rtt_ms=100,
            link_kbps=800, cwnd_bytes=100000, label="fc-link800k")
    res["flow_control_zero_window500ms"] = h.measure_flow_control(
        total_bytes=20000, mss_bytes=1000, base_rtt_ms=100,
        cwnd_bytes=10000, zero_window_ms=500,
        persist_interval_ms=200, label="fc-zero-window")
    res["ecn_dscp_preserved_no_mark"] = h.measure_ecn_dscp(
        [(46, "ECT(0)", 0), (34, "ECT(1)", 0), (0, "Not-ECT", 0)],
        [{"name": "preserve"}], label="ecn-dscp-preserve")
    res["ecn_mark_threshold10_dscp_rewrite"] = h.measure_ecn_dscp(
        [(46, "ECT(0)", 12), (34, "ECT(1)", 12),
         (0, "Not-ECT", 12), (46, "CE", 12),
         (46, "ECT(0)", 3)],
        [{"name": "aqm-remark", "dscp_map": {46: 0, 34: 26},
          "ecn_mark_threshold": 10}], label="ecn-mark-remark")
    res["dscp_bleached_ecn_cleared"] = h.measure_ecn_dscp(
        [(46, "CE", 0), (34, "ECT(0)", 0), (0, "Not-ECT", 0)],
        [{"name": "bleach", "dscp_set": 0, "ecn_clear": True}],
        label="dscp-ecn-bleach")
    res["ecn_ce_survives_dscp_clear_second_hop"] = \
        h.measure_ecn_dscp(
            [(46, "ECT(0)", 12)],
            [{"name": "aqm", "ecn_mark_threshold": 10},
             {"name": "remark-zero", "dscp_set": 0}],
            label="ce-survives-dscp-clear")
    res["corruption_clean_3x64B"] = h.measure_corruption(
        [64, 64, 64], label="corrupt-clean")
    res["corruption_payload_header_crc_flips"] = h.measure_corruption(
        [64, 64, 64, 64],
        {1: {"flips": [(10, 0)]}, 2: {"flips": [(0, 7)]},
         3: {"flips": [(71, 3)]}},
        label="corrupt-flips")
    res["corruption_fix_crc_undetected"] = h.measure_corruption(
        [64, 64], {1: {"flips": [(10, 0)], "fix_crc": True}},
        label="corrupt-fix-crc")
    res["corruption_cancelling_flips_noop"] = h.measure_corruption(
        [64], {0: {"flips": [(10, 0), (10, 0)]}},
        label="corrupt-cancel")
    h.close()
    print(json.dumps(res, indent=2))
    return res


if __name__ == "__main__":
    main()
