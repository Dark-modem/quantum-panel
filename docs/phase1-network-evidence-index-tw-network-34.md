# Phase 1 Network evidence index for QA rulings (TW-NETWORK-34, final update TW-NETWORK-37)

- Author: Network & Lab Engineer, network/lab testing.
- Final update TW-NETWORK-37, re-checked live 2026-12-30 ~11:29 Tehran via
  GitHub API, incorporating TW-NETWORK-35 and TW-NETWORK-36 (see final
  section below). Base `dev` `16b5fcdb07cc` for all rows; PR #853, #854,
  #855 and #856 are all open, not merged, mergeable, not draft, base `dev`,
  never `main`; 0 reviews on each; CI `build-vet-test`, `govulncheck` and
  `ui-smoke` completed/success on every current head. Green CI alone is
  not merge readiness; a separate QA ruling is required, and merging is by
  the CEO's Muse, not the manager. No server execution is claimed anywhere
  in this index.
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
  PR #856 (phase 2 acceptance, head `15db88a` before this TW-NETWORK-37
  index update, CI success at final re-check, plus the TW-NETWORK-33 local
  lab document and this index) sits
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

## Final update TW-NETWORK-37: TW-NETWORK-35 and TW-NETWORK-36 incorporated

- **Denominator unchanged: 6 Network outputs; ready for QA ruling 6/6;
  merge-ready before that ruling 0/6; not ready for merge 6/6.** Suggested
  QA/merge order remains #854 > #853 > #855, only after the QA ruling.
  Phase 1 as a whole remains 53/56 as stated by the manager; this index
  does not close phase 1.
- **TW-NETWORK-35 branch cleanup** (evidence: PR #856 comment
  `8213957901`): denominator 32 role branches live re-checked; **deleted
  in that task 0/32; kept present 4/32** (the open PR heads #853 `9e36eda`,
  #854 `769d14b`, #855 `4fc9e22`, #856 `15db88a`, which must not be
  deleted); **already absent 28/32** (27 merged + 1 closed key-check).
  Cleanup of the 4 kept branches happens only after their merge, under
  rules 9-10; owner: Network & Lab Engineer, after QA ruling and merge by
  the CEO's Muse. No branch was deleted by TW-NETWORK-37 either.
- **TW-NETWORK-36 ready-to-run Iran tunnel-matrix package** (evidence:
  PR #856 comment `8214028863`): preparation only, **no connection to and
  no execution on the Iran server**; pre-execution gates 1-10 including
  TW-DEVOPS-07, TW-QA-21 and explicit manager permission, exact order
  S1 > S2 > S3 > S5 > S6 > S7 > S8 > S9 > S11 > S4 > S10, inputs and
  expected outputs, stop/rollback criteria and evidence template.
  **Executed 0/11; `not_executed` 11/11**, each row with reason and owner
  in that package (gates 2-3 not evidenced for every row; row-specific
  owners: Core/panel-agent owner for S2/S5/S6 inputs, Backend/QA for the
  jitter definition before S3/S4, senior manager for S9 restart and S11
  negative-check permission). In the wider 31-row plan: executed 0/31,
  `not_executed` 31/31 (S1-S11 + A1-A15 + L1-L5).
- `not_executed` stays explicit and is never counted as passed: S1-S11
  11/11 and A1-A15 + L1-L5 20/20 as real scenarios, for the reasons and
  owners in the table above and the TW-NETWORK-36 package. The only
  execution evidenced is the TW-NETWORK-33 local simulation (9/9 mandatory
  simulation cases + baseline, PR #856 comment `8213456405`), labelled
  simulation only; it is not a real tunnel or server test, and its
  throughput-spread (47.5% > 15%) and jitter-definition findings remain
  open for recalibration after a real baseline (owners: Backend/QA and
  Network & Lab Engineer).
- Tests for TW-NETWORK-37: documentation/index only, no code change;
  verification was the live GitHub re-check of PR #853-#856 state, heads,
  mergeability, CI, reviews, `dev` head and the TW-NETWORK-34/35/36
  evidence comments. No simulation or server test was run for this task.
