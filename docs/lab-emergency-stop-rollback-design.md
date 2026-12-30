# Lab emergency stop and rollback design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Applies to the isolated local-simulation lab: endpoints A and B plus observer, no production route, credential, secret, or real user traffic.

## Stop conditions

Stop the run immediately and report to the manager when any of these is observed:

- Traffic, a route, or a firewall change could affect anything outside A, B, and the observer.
- Host resource exhaustion threatens the lab host or anything sharing it.
- A secret, credential, or real user data appears in lab traffic or logs.
- Cleanup from a previous case cannot be verified.
- The same step fails three times.
- Clock synchronization is lost, so timing evidence would be invalid.

## Emergency stop order

1. Stop test traffic generators first, so no new load enters the lab.
2. Remove all impairment rules (loss, delay, jitter, link cut) and verify removal.
3. Stop tunnel/core test processes on A and B.
4. Remove lab namespaces/containers and lab-only routes/firewall rules.
5. Verify absence: no impairment rule, test process, namespace/container, or lab route remains.
6. Record the stop reason, time, and verification result in the result record; the scenario stays `not_executed` or failed with reason, never passed.

## Rollback

- Rollback returns the lab host to its pre-run state: original routes, firewall rules, and process set, verified against the pre-run record taken in the readiness checklist.
- If any element cannot be restored or verified, the host stays out of further test use and the manager is informed immediately with the exact unverified element.
- Evidence is scrubbed before sharing under the evidence-scrubbing design; a quarantined log with a secret follows that design's rotation and deletion rule.

## Acceptance criteria

- A dry-run stop without impairment proves the stop order and verification steps before any real impairment run.
- Every stop records condition, order followed, verification outcome, and remaining unverified elements, if any.
- No effect outside the lab is claimed without the verification evidence above.

## Dependency

Depends on the readiness checklist, execution runbook, evidence-scrubbing design, and clock-sync design documents. Execution requires separate manager permission.
