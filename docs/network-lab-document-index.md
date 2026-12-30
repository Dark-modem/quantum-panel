# Network lab document index

- Author: Quantum Network Lab, network testing / lab.
- Status: **documentation only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Purpose: one reading order for all network-lab documents, with dependency and status, so the set stays navigable as it grows.

## Reading order

| # | Document | Depends on | Status |
|---|---|---|---|
| 1 | `docs/ctunnel-test-matrix-and-lab-plan.md` | — | Merged to `dev` (phase zero) |
| 2 | `docs/network-lab-status-data-contract.md` | 1 | Merged to `dev` |
| 3 | `docs/outage-packet-loss-scenarios.md` | 1, 2 | Merged to `dev` |
| 4 | `docs/tunnel-benchmark-test-preparation.md` | 1, 2 | Merged to `dev` |
| 5 | `docs/local-simulation-preparation.md` | 3, 4 | Merged to `dev` |
| 6 | `docs/scenario-thresholds-and-result-template.md` | 2, 3, 4 | Merged to `dev` |
| 7 | `docs/local-simulation-scripts-and-templates.md` | 5, 6 | Merged to `dev` |
| 8 | `docs/local-simulation-readiness-checklist.md` | 6, 7 | Merged to `dev` |
| 9 | `docs/local-simulation-execution-runbook.md` | 8 | Open pull request, awaiting QA ruling |
| 10 | `docs/next-phase-scenario-design.md` | 9 | Open pull request, awaiting QA ruling |
| 11 | `docs/ctunnel-coverage-gap-map.md` | 9, 10 | Open pull request, awaiting QA ruling |
| 12 | `docs/automated-test-specifications.md` | 11 | Open pull request, awaiting QA ruling |
| 13 | `docs/benchmark-score-explanation.md` | 4, 6, 12 | Open pull request, awaiting QA ruling |
| 14 | `docs/failure-cause-taxonomy-map.md` | 2, 12 | Open pull request, awaiting QA ruling |
| 15 | `docs/staleness-thresholds-map.md` | 2, 6, 14 | Open pull request, awaiting QA ruling |
| 16 | `docs/resource-usage-measurement-design.md` | 13 | Open pull request, awaiting QA ruling |
| 17 | `docs/session-survival-test-design.md` | 9, 12, 14 | Open pull request, awaiting QA ruling |
| 18 | `docs/clock-sync-timestamp-design.md` | 15, 17 | Open pull request, awaiting QA ruling |
| 19 | `docs/test-evidence-scrubbing-design.md` | 14, 18 | Open pull request, awaiting QA ruling |
| 20 | `docs/lab-emergency-stop-rollback-design.md` | 8, 9, 19 | Open pull request, awaiting QA ruling |
| 21 | This index | 1–20 | This pull request |

## How to use the set

- New reader: read 1–8 for the approved foundation, then 9 for the execution plan, then the design documents 10–20 as needed.
- Before any execution window: 8 (readiness), 9 (runbook), 18 (clock sync), 19 (evidence scrubbing), and 20 (emergency stop) are mandatory reading.
- Approved values live in document 6; proposals awaiting manager decision are marked as proposals inside their own documents and are never treated as measured facts.
- Statuses above are updated when pull requests merge; until then, open documents are proposals under review, not approved policy.

## Dependency

Depends on all documents listed above. No code, installation, or execution is part of this index.
