# Phase 1 Network evidence index for QA rulings (TW-NETWORK-34)

- Author: Network & Lab Engineer, network/lab testing.
- Checked 2026-12-30 (Tehran) via GitHub API: base `dev` `16b5fcd` for all
  rows; every pull request below is open and mergeable, base `dev`, never
  `main`; 0 reviews on PR #853 and PR #856 at check time. Green CI alone is
  not merge readiness; a separate QA ruling is required, and merging is by
  the CEO's Muse, not the manager.
- **Denominator: 6 Network outputs** = the six documents in PR #853 (2),
  PR #854 (1), and PR #855 (3) that await the QA ruling. This definition is
  stated explicitly so QA can correct it if a different six was intended.
- **Counts: ready for QA ruling 6/6; merge-ready before that ruling 0/6;
  not ready for merge 6/6.** No output is reported "done" without evidence;
  every row links its PR, head commit, and evidence.
- QA task mapping: TW-QA-18 is the ruling evidenced in Network records for
  PR #853/#854/#855. No TW-QA-19 mapping for these six outputs was found in
  the Network records available for this index, so no row is assigned to
  TW-QA-19 by guesswork; the mapping gap owner is the senior manager/QA.
  PR #856 (phase 2 acceptance, head `f9fd64f`, CI `build-vet-test` in
  progress at check time, plus the TW-NETWORK-33 local lab document) sits
  outside this denominator of 6 and is the natural TW-QA-19 candidate if
  the manager confirms that assignment.
- `not_executed` scenarios are counted separately and never as passed:
  tunnel matrix S1-S11 `not_executed` 11/11 as real tunnel scenarios;
  phase 2 A1-A15 + L1-L5 `not_executed` 20/20. Local simulation executed
  9/9 mandatory cases as simulation only (TW-NETWORK-33, PR #856 comment
  `8213456405`); simulation is not a real tunnel test.

| # | Output | PR / head / evidence | QA ruling task | Ready / not ready | Remaining gap and owner |
|---|---|---|---|---|---|
| 1 | Test-server tunnel test matrix S1-S11 (`docs/test-server-tunnel-test-matrix.md`) | PR #853, head `9e36eda`, CI build-vet-test/govulncheck/ui-smoke success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | S1-S11 `not_executed` 11/11: Iran test server, real topology, execution permission, and missing runbook inputs. Owners: DevOps (server), senior manager (permission), Network & Lab Engineer (run) |
| 2 | Test-server tunnel runbook (`docs/test-server-tunnel-runbook.md`) | PR #853, head `9e36eda`, CI success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | Procedure-complete 6/11, blocked 5/11 (S2, S5, S6, S9, S11 inputs). Owners: panel/agent owner and senior manager for the named inputs |
| 3 | Status-contract gap reconciliation / implementation handover (`docs/status-contract-implementation-handover.md`) | PR #854, head `769d14b`, CI success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | Backend rows: 1 closed (scoped), 2 partially closed, 4 open; contract still not implemented in panel/agent code. Owners: Backend #1 and Backend #2 per row |
| 4 | Phase 2 agent connection test matrix A1-A15 + L1-L5 (`docs/phase2-agent-connection-test-matrix.md`) | PR #855, head `4fc9e22`, CI success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | A1-A15 + L1-L5 `not_executed` 20/20; entry gates G1-G5 not evidenced, phase 1 not closed by ruling. Owners: senior manager (G1/G2), DevOps, Backend |
| 5 | Phase 2 agent connection lab checklist (`docs/phase2-agent-connection-lab-checklist.md`) | PR #855, head `4fc9e22`, CI success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | Checklist prepared only; execution waits for gates, permission, and deployed-commit manifest. Owners: DevOps (environment/manifest), senior manager (permission) |
| 6 | Phase 2 limited execution package (`docs/phase2-agent-connection-limited-execution-package.md`) | PR #855, head `4fc9e22`, CI success, mergeable | TW-QA-18 | Ready for QA ruling; not merge-ready | Waves 0-5 prepared, executed 0/20; no simulation or server execution substituted. Owners: QA (ruling), senior manager (execution permission) |

Suggested QA/merge order remains #854 > #853 > #855, after the QA ruling.
Phase 1 as a whole is still 53/56 (official screenshots 0/109, visual
confirmation, and the Iran test server remain); this index does not close
phase 1 and does not claim any scenario execution beyond the separately
labelled local simulation in TW-NETWORK-33.
