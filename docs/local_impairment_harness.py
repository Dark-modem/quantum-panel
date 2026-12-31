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

TCP note: dropping a connection models a failed probe, not packet loss
with retransmission. UDP/netem behaviour is out of scope here.
"""
import datetime, json, math, random, shutil, socket, statistics, struct, threading, time
from dataclasses import dataclass

HOST = "127.0.0.1"  # loopback only; do not parameterise to a server


@dataclass(frozen=True)
class Profile:
    name: str
    loss_end_to_end: float = 0.0   # 0..1, end-to-end intent (L1 semantics)
    delay_ms: float = 0.0          # one-way base delay
    jitter_ms: float = 0.0         # one-way gaussian jitter stdev
    down: bool = False

    @property
    def loss_per_leg(self) -> float:
        return 1.0 - math.sqrt(1.0 - self.loss_end_to_end)

    @property
    def timeout_s(self) -> float:
        return 2.0 * (self.delay_ms + 5.0 * self.jitter_ms) / 1000.0 + 1.0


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


class Harness:
    def __init__(self, seed=131):
        self.seed = seed
        self.stop = threading.Event()
        self.profile = Profile("baseline")
        self.applied = []          # (leg, applied_delay_ms, clamped)
        self._lock = threading.Lock()
        self.echo_port = self._serve(self._echo)
        self.proxy_port = self._serve(self._proxy)

    def _serve(self, handler):
        s = socket.socket()
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        s.bind((HOST, 0)); s.listen(50); s.settimeout(0.2)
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
                _send_framed(c, d)
        except OSError:
            pass
        c.close()

    def _leg(self, rng, profile):
        """Return (dropped, applied_delay_ms) for one leg."""
        if profile.down or rng.random() < profile.loss_per_leg:
            return True, 0.0
        raw = profile.delay_ms + (rng.gauss(0, profile.jitter_ms)
                                  if profile.jitter_ms else 0.0)
        applied = max(0.0, raw)
        with self._lock:
            self.applied.append((applied, raw < 0))
        time.sleep(applied / 1000.0)
        return False, applied

    def _proxy(self, c):
        profile = self.profile  # immutable snapshot for this connection
        try:
            head = _recv_exactly(c, 8)  # probe id (4) + payload length (4)
            if head is None:
                c.close(); return
            probe_id, n = struct.unpack(">II", head)
            payload = _recv_exactly(c, n)
            if payload is None:
                c.close(); return
            rng_f = random.Random(f"{self.seed}:{profile.name}:{probe_id}:fwd")
            dropped, _ = self._leg(rng_f, profile)
            if dropped:
                c.close(); return
            u = socket.create_connection((HOST, self.echo_port),
                                         timeout=profile.timeout_s)
            _send_framed(u, payload)
            reply = _recv_framed(u)
            u.close()
            if reply is None:
                c.close(); return
            rng_r = random.Random(f"{self.seed}:{profile.name}:{probe_id}:rev")
            dropped, _ = self._leg(rng_r, profile)
            if dropped:
                c.close(); return
            _send_framed(c, reply)
        except OSError:
            pass
        c.close()

    def measure(self, profile, n=50, payload_len=64):
        self.profile = profile
        with self._lock:
            self.applied = []
        rtts, errors = [], {"timeout": 0, "empty_or_reset": 0,
                            "payload_mismatch": 0}
        probes = []
        started_at = _utc_now_ms()
        run_wall0, run_mono0 = time.time(), time.monotonic()
        for i in range(n):
            payload = (f"probe-{i}-".encode() * 16)[:payload_len].ljust(
                payload_len, b".")
            t0_mono_ns = time.monotonic_ns()
            t0_wall = time.time()
            outcome = None
            try:
                c = socket.create_connection((HOST, self.proxy_port),
                                             timeout=profile.timeout_s)
                c.settimeout(profile.timeout_s)
                c.sendall(struct.pack(">II", i, len(payload)) + payload)
                reply = _recv_framed(c)
                c.close()
                if reply is None:
                    outcome = "empty_or_reset"
                elif reply != payload:
                    outcome = "payload_mismatch"
                else:
                    outcome = "ok"
            except (socket.timeout, TimeoutError):
                outcome = "timeout"
            except OSError:
                outcome = "empty_or_reset"
            mono_ms = (time.monotonic_ns() - t0_mono_ns) / 1e6
            wall_ms = (time.time() - t0_wall) * 1000.0
            if outcome == "ok":
                rtts.append(mono_ms)
            else:
                errors[outcome] += 1
            probes.append({
                "seq": i,
                "monotonic_offset_ms": round(
                    (t0_mono_ns / 1e9 - run_mono0) * 1000.0, 3),
                "outcome": outcome,
                "rtt_ms": round(mono_ms, 3) if outcome == "ok" else None,
                "wall_step_suspected": abs(wall_ms - mono_ms) > 50.0,
            })
        with self._lock:
            applied = list(self.applied)
        rx = len(rtts)
        def pct(vals, q):
            if not vals:
                return None
            s = sorted(vals)
            return round(s[min(len(s) - 1, int(q * len(s)))], 2)
        wall_d = time.time() - run_wall0
        mono_d = time.monotonic() - run_mono0
        return {
            "profile": profile.name,
            "observed_at_start_utc": started_at,
            "observed_at_end_utc": _utc_now_ms(),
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
            },
            "client_timeout_s": round(profile.timeout_s, 3),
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
                "mean": (round(statistics.mean(a for a, _ in applied), 2)
                         if applied else None),
                "clamped_at_zero": sum(1 for _, cl in applied if cl),
            },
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
    h.close()
    print(json.dumps(res, indent=2))
    return res


if __name__ == "__main__":
    main()
