# Failure-cause taxonomy mapping

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Evidence basis: status/data contract proposals, repository mapping on 2026-12-26, and deep read on 2026-12-27. Current agent/panel code must be rechecked on fresh `dev` before implementation.

## Proposed taxonomy and data source

| Failure cause | Status it explains | Expected data source | Safe display | Evidence / gap |
|---|---|---|---|---|
| `link_down` | `down` | Agent probe/traffic failure for 30 s | Cause label and `observed_at` only | Balancer/failover lab exists; ctunnel-specific proof missing |
| `packet_loss` | `degraded` or `down` | Measured loss at or above approved thresholds | Loss percent and threshold | Benchmark records loss; threshold transition unproven |
| `high_latency` | `degraded` | RTT at or above 2x baseline sustained 30 s | RTT and baseline | RTT metrics exist; baseline comparison unproven |
| `high_jitter` | `degraded` | Jitter at or above 30 ms sustained 30 s | Jitter value | Jitter metrics exist; threshold transition unproven |
| `core_not_running` | `down` | Agent core process state | Core name and state, no command line or secret | ctunnel ensure/driver tests cover start failures partly |
| `core_install_failed` | `down` | Agent ensure/install result | Failure label only, no key or path secret | Ensure test covers failure without signing key |
| `backup_unavailable` | `down` or `degraded` | Topology/backup health | Backup state label | No named ctunnel backup scenario found; real gap |
| `backup_degraded` | `degraded` | Backup path impairment metrics | Degraded label with metrics | No named scenario found; real gap |
| `stale_data` | Any, visibly stale | `observed_at` older than `stale_after_s` | Stale marker and age | Contract proposes 30 s status and 120 s benchmark summary |
| `unknown` | `degraded` or `down` | No source proves a narrower cause | Unknown label, never a guessed cause | Required fallback; guessing is forbidden |

## Causes without a proven data source or safe display

- `backup_unavailable` and `backup_degraded`: no named ctunnel backup-tunnel scenario or result was found in the mapped repositories, so neither the data source nor the display is proven.
- `high_latency` baseline comparison: RTT is measured, but a stored baseline and the 2x rule were not proven in code.
- Any cause that would need raw command lines, credentials, keys, tokens, full IP addresses, or production routes must never reach the browser; display only the cause label, status, metrics, and `observed_at`. IP display stays masked by default until the manager decides otherwise.

## Contract rules

- Pages use only the shared status vocabulary; no local status strings.
- Unmeasured metrics are `null` with a reason, never `0`.
- Every status carries `observed_at` and `source`; stale data is visibly stale.
- `unknown` is honest; a narrower cause requires evidence.

## Dependency

Depends on the merged status/data contract, thresholds, coverage gap map, and automated test specifications. Implementation and execution require separate manager permission.
