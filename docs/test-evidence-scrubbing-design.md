# Test evidence collection and scrubbing design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- No password, token, key, login code, or user data ever appears in evidence, chat, pull requests, or logs.

## What evidence is collected

- Result record in the approved template: run/scenario IDs, status or `not_executed` with reason, method, direction, environment, pinned versions, impairment profile, full metrics with `null` for unmeasured values, status sequence with `observed_at` and `failure_cause`, clock-sync state, and scrubbed notes.
- Tool versions (iperf3, tc/netem) and lab topology description without production routes.
- Cleanup verification: impairment rules, test processes, and namespaces/containers removed and verified absent.

## Scrubbing rules before anything is shared

| Data | Rule |
|---|---|
| IP addresses | Masked by default until the manager decides otherwise; lab-internal labels A/B/observer preferred |
| Secrets | Passwords, tokens, keys, login codes, and signing material are never collected; if one appears in a log, the log is quarantined, the secret is rotated by its owner, and only a scrubbed summary is shared |
| User data | No real user traffic or payload in the lab; evidence contains test-generated data only |
| Host identity | Hostnames and paths that reveal production layout are replaced with lab labels |
| Command lines | Shared only after removing any credential, address, or secret argument |

Scrubbing is verified by a second read of the exact artifact to be shared, plus a search for credential-like patterns and unmasked addresses. A failed check blocks sharing until fixed.

## Retention, proposed

- Scrubbed result records: kept with the project documentation for audit.
- Raw lab logs: kept only until the result record is verified, then deleted under rule 10 cleanup, unless the manager orders retention for a failure investigation.
- Quarantined logs containing a secret: deleted after rotation is confirmed by the secret owner; the deletion is recorded without recording the secret.

## Acceptance criteria

- Every shared artifact passes the scrubbing check with zero unmasked addresses, secrets, or user data.
- Every result record is complete in the approved template or explicitly `not_executed` with a reason.
- Cleanup and retention actions are recorded with what was deleted and when, never with the deleted secret content.

## Dependency

Depends on the failure-cause taxonomy map, clock-sync design, execution runbook, and approved result template. Execution requires separate manager permission and the readiness checklist.
