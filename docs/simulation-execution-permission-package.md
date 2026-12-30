# Local simulation execution permission package

- Author: Quantum Network Lab, network testing / lab.
- Status: **preparation package only. This document does not request installation or execution by itself, and nothing was installed or executed.** Every scenario remains `not_executed` until the manager gives separate permission and a real run happens.

## Readiness summary

- Phase-one foundation merged to `dev`: status/data contract, outage/packet-loss scenarios, tunnel/benchmark preparation, local-simulation preparation, thresholds/result template, scripts/templates, and readiness checklist.
- Execution runbook, coverage gap map, automated test specifications, and design documents are prepared as small pull requests to `dev` in the manager's merge order.
- Approved defaults: L1–L5 impairment steps, degraded/down thresholds, 60-second backup-switch target, 120-second failback stability, 15 percent benchmark tolerance, three repetitions, stale 30 seconds for status and 120 seconds for benchmark summaries. All recalibrate after a real Iran/abroad baseline.

## Exact access that execution would need

| Item | Access | Boundary |
|---|---|---|
| Lab host | Network admin on the isolated lab host only, for namespaces/veth and tc/netem | No production host, route, or firewall |
| iperf3 | Client and server on lab endpoints A/B, one test port inside the lab | Official ESnet source or distribution official repository; version recorded |
| tc/netem | Official iproute2 package and kernel netem support | Lab link only; impairment removed and verified after each case |
| Panel/agent/ctunnel | Pinned versions/commits in the lab | No production credential, secret, or real user traffic |

No other access is needed. No password, token, key, or login code appears in evidence, chat, pull requests, or logs.

## The nine mandatory cases, schedule, and output

| # | Case | Optimistic | Likely | Output |
|---|---|---|---|---|
| 1 | L1 stepped packet loss | 30 min | 60 min | Result record per step, degraded evidence |
| 2 | L2 added delay | 30 min | 60 min | RTT/jitter/status record per step |
| 3 | L3 jitter | 30 min | 60 min | Degraded-threshold evidence |
| 4 | L4 combined bad path | 20 min | 45 min | Status and failure-cause record |
| 5 | L5 recovery | 20 min | 45 min | Recovery-time record |
| 6 | Primary outage and backup switch | 30 min | 60 min | Switch-time record against 60 s target |
| 7 | Failback | 30 min | 60 min | Stability evidence against 120 s rule |
| 8 | Overall recovery and cleanup | 20 min | 45 min | Baseline return and cleanup verification |
| 9 | Benchmark repeatability, three repetitions | 45 min | 90 min | Winner/variance and 15 percent tolerance record |

Total after the lab is ready: optimistic 4 hours 15 minutes, likely 8 hours 45 minutes. Start time depends on manager permission.

## Risks, stop, and rollback

- Risks: lab instability, clock offset invalidating timing, resource exhaustion, and default thresholds needing recalibration after a real baseline.
- Stop conditions and order follow the emergency-stop design: stop traffic generators, remove impairment and verify, stop test processes, remove namespaces/containers and lab routes, verify absence, record reason and outcome.
- Rollback returns the lab host to its pre-run state verified against the readiness record; any unverified element keeps the host out of further test use and is reported immediately.
- Evidence is scrubbed before sharing: masked IPs by default, no secret or user data, quarantined-log rule for any secret appearance.

## Decision needed from the manager, later

Separate permission for tool installation and for simulation execution, plus approval of the proposed clock-offset limits and benchmark score weights if they are to be used. Until then, preparation continues and nothing runs.
