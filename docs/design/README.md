# Design docs index

> **TW-UIUX-15 correction (2027-01-02, UI/UX Lead, UI/UX) — supersedes
> the dated counts below where they conflict.** Official screenshots:
> QA accepted **23/109** (TW-QA-151, run 52890204999: taken 91 =
> accepted 23 + rejected 68, failed 7, blocked 11); dashboard 4/18,
> five sections 19/91; **no visual sign-off**. Criteria stay
> **7 pass / 41 partial / 11 fail of 59**; criteria 3.6.1/4.6.1 remain
> fail until seed/Frontend owners land and a full-109 rerun is
> QA-accepted (map: #271 §13, A 8 / B 41 / C 10 = 59). SC9: `state.*`
> 69 defined in `STATE_COPY` with FA mapping and single resolver
> `stateCopy()` (TW-UIUX-10, live `dev` `7196200`), per-surface wiring
> QA verification still required; `badge.*` 15 exact FA/EN now in #271
> §14.1.3, wiring 0/15; `form.*` 16 exact FA/EN merged, wiring 0/16;
> Frontend-dependent items F-1–F-7 with owners in #271 §14.2. This
> index still merges last after fresh recount, full green CI and
> QA/manager verdict; green CI alone is not merge-ready.

> **TW-UIUX-07 final visual verdict (2026-12-30, UI/UX Lead, UI/UX): REJECTED / no sign-off.**
> QA acceptance of a complete official 109 count has not been recorded;
> latest official evidence remains taken=73, failed=9, blocked=15,
> loading missing=12 (73+9+15+12=109), runner 52657351164 and rerun
> 52675226694 both completed/failure. Phase 1 therefore cannot be
> visually closed on this evidence. Rejected/incomplete owners:
> failed 9 + loading missing 12 = DevOps/QA runner completion and QA
> verdict (exact list in #271 §9); blocked 15 = Frontend #1
> (dashboard G3/G4, agents A1/DD1 drawer item 109, topologies T1/T4,
> tunnels U4, cores C4, benchmark B1); Iran test-server verification =
> DevOps/QA. UI/UX acceptance remains conditional on real complete
> screenshots + QA verdict. This index merges last; green CI alone is
> not merge-ready.

> **TW-UIUX-05 visual recount (2026-12-30, UI/UX Lead, UI/UX):**
> Fresh merged `dev` `16b5fcd`; denominator **59** from merged
> `docs/design/visual-review-delta-4.md` (#269) recounted at
> **7 pass / 41 partial / 11 fail** — no criterion moved. Official
> screenshots remain incomplete: taken=73, failed=9, blocked=15,
> loading missing=12 of 109 (run 52657351164 completed/failure);
> rerun 52675226694 also completed/failure (agents/tunnels
> error-extra), so screenshot-set criteria stay fail and **no visual
> sign-off** is claimed. Fresh code still shows both P0s
> (`entConfirm` danger focus `app.js:260`; shadowed `setBtnLoading`
> `app.js:117` vs `app.js:1542`), `.mtb-modal` (`meshtabs.js:529`),
> 0 `data-label` in `meshtabs.js`, legacy `#tunnelsListCard`
> (`index.html:1770`), graph overflow (`enterprise.css:1381`,
> `topology.js:905`), benchmark 620px (`enterprise.css:480`) and
> 0 UI refs to `data_state`/`unmeasured`.
>
> | Fail | Owner | Priority |
> |---|---|---|
> | 3.6.1 dashboard screenshot set | DevOps/QA execution; UI/UX acceptance | P0 |
> | 4.6.1 five-section screenshot set | DevOps/QA execution; Frontend #1 blocked shots; UI/UX acceptance | P0 |
> | 4.1.3 agents single modal + validation | Frontend #1 shared modal; Frontend #2 agents adoption | P0 |
> | 4.3.2 tunnels single modal/form | Frontend #1 shared modal; Frontend #2 tunnels adoption | P0 |
> | 4.5.3 benchmark four-state results | Backend semantics; Frontend #1/#2 rendering; QA verify | P0 |
> | 4.1.2 agents filter bar + pager | Frontend #2 adoption; Frontend #1 shared shell | P1 |
> | 4.1.6 agents stacked data-label | Frontend #2 adoption | P1 |
> | 4.2.2 topologies graph contract | Frontend #1/#2; QA verify | P1 |
> | 4.3.1 tunnels table + badge ≥12px | Frontend #2 adoption; Frontend #1 shared table | P1 |
> | 4.3.6 tunnels stacked, single surface | Frontend #2 adoption | P1 |
> | 4.5.6 benchmark stacked ≤640 | Frontend #1/#2; QA verify | P1 |
>
> This index still merges last after fresh recount, full green CI and
> QA/manager verdict; green CI alone is not merge-ready.

> **TW-UIUX-04 exact 109 report (2026-12-30, UI/UX Lead, UI/UX):**
> DevOps runner https://github.com/Dark-modem/quantum-panel/actions/runs/52657351164
> completed/failure with **taken=73, failed=9, blocked=15, loading
> missing=12; 73+9+15+12=109**. Latest rerun
> https://github.com/Dark-modem/quantum-panel/actions/runs/52675226694 also
> completed/failure (agents and tunnels error-extra shards failed; loading
> artifacts present), but no accessible aggregate count supersedes the
> official count above. Blocked 15, owner Frontend #1: dashboard error x2
> (G3), chart-empty + chart-error (G4); agents wizard + delete-confirm (A1),
> agent-detail-drawer item 109 (DD1); topologies error x2 (T4),
> graph-selected (T1); tunnels disabled-reason (U4); cores installing +
> checker-fail (C4); benchmark results + summary (B1). Failed/missing
> runner completion owner DevOps/QA; visual acceptance owner UI/UX only on
> real screenshots. **No visual sign-off is claimed.** #281 onboarding and
> this index await QA verdict; this index merges last after fresh recount,
> full green CI and QA/manager verdict; green CI alone is not merge-ready.

# Quantum Panel — Design Documents Index and Handover Map

Owner of this index: Quantum UI Lead — UI/UX.
Baseline: `dev` at `f662e58` (verified live 2026-12-28 after the manual
merge of #45, the Playwright UI-smoke CI job; that merge changed only
`.github/workflows/ci.yml`, `tests/ui_smoke.py` and `tests/ui_smoke_ci.sh`,
no design doc). `dev` moves fast; re-count from the live listing before
trusting §1. This index is a map, not a new design decision. Where
documents overlap or disagree, the conflict is flagged in §7 for the senior
manager / UI/UX to resolve; nothing here silently overrides an existing
standard.

## 1. Snapshot and denominator

Counted from the live `docs/design/` tree on `dev` at `f662e58` and the
live open-PR listing at the same snapshot:

| Bucket | Count | Notes |
| --- | ---: | --- |
| Merged files in `docs/design/` | 45 | 44 design docs + this index (`README.md`, merged in #155) |
| Related merged doc outside the folder | 1 | [`../design-system-phase0.md`](../design-system-phase0.md), Frontend #1 proposal |
| Open PRs adding a new design doc | 266 | Every PR in §5.1, one new `docs/design/` file each, no duplicate path |
| Open PRs editing merged specs | 2 | #309 (agents spec) and #310 (open decisions), both recording the DD1 drawer verdict |
| Total open related PRs | 268 | All base `dev`, none draft (this index-update PR #190 not counted) |
| Distinct files in `docs/design/` after all open PRs merge | 311 | 45 merged + 266 open new; plus the 1 related doc outside the folder = 312 |

Open documents are linked by PR, never as if the file were already merged.
After each open PR merges, its row must move from §5 to §4 and the counts
above must be updated in the same change or a follow-up index PR; this
snapshot goes stale on every merge and on every newly opened design PR.
Compatibility with `f662e58`: #45 touched no `docs/design/` file, so no
open design PR conflicts with it by file; at this snapshot every open
design PR below read MERGEABLE against `dev` (clean or unstable/CI-pending
is a CI state, not a merge verdict). No rebase is needed for file
conflict; whether a doc's evidence must be refreshed for the UI-smoke job
is a QA/manager verdict per PR, never green CI alone. Real screenshots
remain 0/109 (94 shootable / 15 blocked) and there is no visual sign-off;
the merged UI smoke is not the screenshot pack.

Execution-owner shorthand used below:

- **Frontend #1** — design-system implementation, shared shells/primitives,
  dashboard and agents pilot.
- **Frontend #2** — section adoption for topologies, tunnels, cores,
  benchmark.
- **QA** — verification only: screenshots, device/AT checks, acceptance.
- **Backend** — semantics and evidence the UI cannot invent (pending
  transitions, freshness limits, start/stop, uninstall, error payloads).
- **UI/UX** — design-standard decisions and visual acceptance (six sections:
  dashboard, agents, topologies, tunnels, cores, benchmark).

## 2. Reading order

New joiner (any role), in order:

1. [`design-standard.md`](design-standard.md) — phase-0 foundation and
   vocabulary (historical where a phase-2 standard refines it, see §6).
2. [`phase1-acceptance.md`](phase1-acceptance.md) — sky-blue brand decision,
   state matrix, six-section checklists.
3. Decisions: [`phase1-p0-decisions.md`](phase1-p0-decisions.md) →
   [`phase1-p1-decisions.md`](phase1-p1-decisions.md) →
   [`phase1-p2-decisions.md`](phase1-p2-decisions.md) →
   [`open-design-decisions.md`](open-design-decisions.md) (D1–D12).
4. The topic standard for your task (§3), then the section spec for your
   section (§4).
5. [`frontend-fix-queue-2.md`](frontend-fix-queue-2.md) for known defects
   (denominator 54), then
   [`visual-review-delta-3.md`](visual-review-delta-3.md) for their latest
   merged status (criteria 7 pass / 41 partial / 11 fail of 59).

By role:

- **Frontend #1:** component inventory → typography/spacing → iconography →
  accessibility → responsive → motion → table → form/validation → chart/graph;
  then the shell standards (navigation, modal, loading, search/filter,
  empty/error, feedback/toast, status/badge — all merged).
- **Frontend #2:** your section spec first (topologies / tunnels /
  cores+benchmark), then table, form/validation, responsive, state copy.
  All four specs carry the D1–D12 alignment (#150 and #151 merged) and the
  status-vocabulary wording pass (#177 merged).
- **QA:** screenshot execution pack → screenshot run preparation
  (94 shootable / 15 blocked of 109) → state copy → accessibility →
  keyboard/focus audit → visual-review delta 3 (latest merged status) →
  fix queue 2 → frontend pilot acceptance.
- **Backend:** open design decisions (D2, D3, D9, D11, D12 evidence) →
  tunnels spec → cores/benchmark spec → form/validation (error mapping).

## 3. Source of truth per topic

| Topic | Read first | Supporting / older |
| --- | --- | --- |
| Brand colour, tokens | `phase1-acceptance.md` + `internal/panel/tokens.css` in code | `design-standard.md` |
| Typography, spacing | [`typography-spacing-standard.md`](typography-spacing-standard.md) | `design-standard.md` |
| Icons | [`iconography-standard.md`](iconography-standard.md) | component inventory |
| Accessibility | [`accessibility-standard.md`](accessibility-standard.md) | every topic standard's a11y section |
| Responsive layout | [`responsive-layout-standard.md`](responsive-layout-standard.md) | section specs |
| Motion | [`motion-standard.md`](motion-standard.md) | [`loading-skeleton-standard.md`](loading-skeleton-standard.md) |
| Components (map) | [`component-inventory.md`](component-inventory.md) | topic standard for detail |
| Tables | [`table-standard.md`](table-standard.md) | component inventory |
| Forms, validation | [`form-validation-standard.md`](form-validation-standard.md) | [`feedback-toast-standard.md`](feedback-toast-standard.md) |
| Charts, topology graph | [`chart-graph-standard.md`](chart-graph-standard.md) | topologies spec, P0 decisions |
| Modal / dialog | [`modal-dialog-standard.md`](modal-dialog-standard.md) | P0 decisions, component inventory |
| Navigation shell | [`navigation-shell-standard.md`](navigation-shell-standard.md) | responsive standard |
| Feedback / toast | [`feedback-toast-standard.md`](feedback-toast-standard.md) | form/validation, state copy |
| Status / badge | [`status-badge-standard.md`](status-badge-standard.md) | section specs (wording pass #177 merged) |
| Loading / skeleton | [`loading-skeleton-standard.md`](loading-skeleton-standard.md) | motion standard |
| Search / filter / toolbar | [`search-filter-toolbar-standard.md`](search-filter-toolbar-standard.md) | table standard, section specs |
| Empty / error states | [`empty-error-state-standard.md`](empty-error-state-standard.md) + [`state-copy-fa-en.md`](state-copy-fa-en.md) | section specs |
| State wording FA/EN | [`state-copy-fa-en.md`](state-copy-fa-en.md) | [`empty-error-state-standard.md`](empty-error-state-standard.md) |
| Agents | [`agents-design-spec.md`](agents-design-spec.md) (D1–D12 aligned, #150 merged) | P0/P1/P2 decisions |
| Topologies | [`topologies-design-spec.md`](topologies-design-spec.md) (D1–D12 aligned, #150 merged) | chart/graph standard |
| Tunnels | [`tunnels-design-spec.md`](tunnels-design-spec.md) (D1–D12 aligned, #151 merged) | P0 decisions |
| Cores, benchmark | [`cores-benchmark-design-spec.md`](cores-benchmark-design-spec.md) (D1–D12 aligned, #151 merged) | P0 decisions |
| Dashboard | [`dashboard-spec.md`](dashboard-spec.md) (merged #188, Q1–Q6 verdicts recorded) | gap review, [`i18n-copy-pack-dashboard.md`](i18n-copy-pack-dashboard.md), phase-1 acceptance |
| Open decisions D1–D12 | [`open-design-decisions.md`](open-design-decisions.md) | alignments #150 and #151 merged |
| Known defects / queue | [`frontend-fix-queue-2.md`](frontend-fix-queue-2.md) (merged #176, denominator 54) + delta 3 | [`frontend-fix-queue.md`](frontend-fix-queue.md), [`visual-review-delta-3.md`](visual-review-delta-3.md) (latest merged status) |
| RTL / theme review | [`six-section-rtl-theme-review.md`](six-section-rtl-theme-review.md) (merged #184, 12/35/1 of 48) | responsive, state copy, status/badge |
| Visual acceptance | [`screenshot-execution-pack.md`](screenshot-execution-pack.md) + [`screenshot-run-preparation.md`](screenshot-run-preparation.md) + `tests/ui_screenshots.py` | visual reviews (historical); real screenshots still 0/109, no sign-off |

## 4. Merged documents on `dev` (44 + this index)

Class: **Standard** = normative contract; **Spec** = section contract;
**Decision** = recorded verdict; **Historical** = evidence at a point in
time, superseded as noted in §6; **Queue/Copy** = working list or wording.

| Document | Class | Execution owner |
| --- | --- | --- |
| [`accessibility-standard.md`](accessibility-standard.md) | Standard | Frontend #1 primitives, #2 adoption, QA AT verification |
| [`agents-design-spec.md`](agents-design-spec.md) | Spec | Frontend #1 (D1–D12 alignment #150 merged) |
| [`chart-graph-standard.md`](chart-graph-standard.md) | Standard | Frontend #1 dashboard charts, #2 topology graph |
| [`component-inventory.md`](component-inventory.md) | Standard (map) | Frontend #1 shells, #2 adoption |
| [`cores-benchmark-design-spec.md`](cores-benchmark-design-spec.md) | Spec | Frontend #2, Backend semantics (alignment #151 merged) |
| [`dashboard-gap-review.md`](dashboard-gap-review.md) | Historical | Frontend #1 |
| [`dashboard-spec.md`](dashboard-spec.md) | Spec | Frontend #1, Backend evidence (merged #188; Q1–Q6 verdicts, acceptance A1–A24 none passed yet) |
| [`dashboard-visual-review.md`](dashboard-visual-review.md) | Historical | Frontend #1, QA |
| [`design-standard.md`](design-standard.md) | Standard (phase 0) | Frontend #1 / #2 |
| [`empty-error-state-standard.md`](empty-error-state-standard.md) | Standard | Frontend #1 state shells, #2 adoption |
| [`feedback-toast-standard.md`](feedback-toast-standard.md) | Standard | Frontend #1 toast shell, #2 adoption (merged #135) |
| [`form-validation-standard.md`](form-validation-standard.md) | Standard | Frontend #1 pilot (agents), #2 adoption, Backend error mapping |
| [`frontend-fix-queue.md`](frontend-fix-queue.md) | Queue | Frontend #1 (19 items), #2 (9 items), QA verification |
| [`frontend-fix-queue-2.md`](frontend-fix-queue-2.md) | Queue | Frontend #1 (32), #2 (14), shared (8); denominator 54 (merged #176) |
| [`frontend-pilot-acceptance.md`](frontend-pilot-acceptance.md) | Queue (acceptance) | Frontend #1 pilot, #2 adoption, QA verification; 0/48 pass at publication (merged #201) |
| [`i18n-copy-pack-dashboard.md`](i18n-copy-pack-dashboard.md) | Copy | Frontend #1 dashboard labels FA/EN (merged #200) |
| [`iconography-standard.md`](iconography-standard.md) | Standard | Frontend #1 sprite, #2 usage |
| [`keyboard-focus-audit.md`](keyboard-focus-audit.md) | Historical (audit) | Frontend #1 (P0 `entConfirm` danger focus), #2 adoption, QA keyboard/AT (merged #198; 11/32/5 of 48) |
| [`loading-skeleton-standard.md`](loading-skeleton-standard.md) | Standard | Frontend #1 primitives, #2 adoption |
| [`modal-dialog-standard.md`](modal-dialog-standard.md) | Standard | Frontend #1 shell/danger-confirm, #2 adoption |
| [`motion-standard.md`](motion-standard.md) | Standard | Frontend #1 primitives, #2 adoption |
| [`navigation-shell-standard.md`](navigation-shell-standard.md) | Standard | Frontend #1 shell, #2 section routes |
| [`open-design-decisions.md`](open-design-decisions.md) | Decision (D1–D12) | UI/UX / manager verdicts, Backend evidence |
| [`phase1-acceptance.md`](phase1-acceptance.md) | Decision | Frontend #1 tokens, QA acceptance |
| [`phase1-p0-decisions.md`](phase1-p0-decisions.md) | Decision | Frontend #1 / #2 by section |
| [`phase1-p1-decisions.md`](phase1-p1-decisions.md) | Decision | Frontend #1 / #2 by section |
| [`phase1-p2-decisions.md`](phase1-p2-decisions.md) | Decision | Frontend #1 / #2 by section |
| [`responsive-layout-standard.md`](responsive-layout-standard.md) | Standard | Frontend #1 shell, #2 sections, QA device checks |
| [`screenshot-execution-pack.md`](screenshot-execution-pack.md) | Queue (plan) | QA execution, Frontend fixes |
| [`screenshot-run-preparation.md`](screenshot-run-preparation.md) | Queue (plan) | QA / DevOps Docker host, Frontend #1 blockers; 94 shootable / 15 blocked, taken 0/109 (merged #193) |
| [`search-filter-toolbar-standard.md`](search-filter-toolbar-standard.md) | Standard | Frontend #1 toolbar shell, #2 adoption |
| [`sections-gap-review.md`](sections-gap-review.md) | Historical | Frontend #1 agents, #2 other sections |
| [`sections-visual-review.md`](sections-visual-review.md) | Historical | Frontend #1 / #2, QA |
| [`six-section-rtl-theme-review.md`](six-section-rtl-theme-review.md) | Historical (review) | Frontend #1 / #2 by item R1–R18 (merged #184; 12 pass / 35 partial / 1 fail of 48) |
| [`state-copy-fa-en.md`](state-copy-fa-en.md) | Copy | Frontend #1 / #2 i18n, QA FA/EN check |
| [`status-badge-standard.md`](status-badge-standard.md) | Standard | Frontend #1 badge shell, #2 adoption (merged #139) |
| [`table-standard.md`](table-standard.md) | Standard | Frontend #1 shell + agents pilot, #2 adoption |
| [`topologies-design-spec.md`](topologies-design-spec.md) | Spec | Frontend #2, Backend layout/pending (alignment #150 merged) |
| [`tunnels-design-spec.md`](tunnels-design-spec.md) | Spec | Frontend #2, Backend start/stop/freshness (alignment #151 merged) |
| [`typography-spacing-standard.md`](typography-spacing-standard.md) | Standard | Frontend #1 tokens, #2 adoption |
| [`ui-audit.md`](ui-audit.md) | Historical (phase 0) | — evidence only |
| [`visual-review-delta-2.md`](visual-review-delta-2.md) | Historical (status, superseded by delta 3) | QA, Frontend #1 / #2 |
| [`visual-review-delta-3.md`](visual-review-delta-3.md) | Historical (latest merged status) | QA, Frontend #1 / #2 (merged #196; criteria 7/41/11 of 59, queue 2 closed / 14 partial / 12 open of 28) |
| [`visual-review-delta.md`](visual-review-delta.md) | Historical (status, superseded by delta 2) | QA, Frontend #1 / #2 |

This index itself, `README.md`, merged in #155, is the 45th file in the
folder and is not a design standard.

Related, outside this folder:
[`../design-system-phase0.md`](../design-system-phase0.md) — Frontend #1
phase-0 map and shared-component proposal (baseline `ed54b43`, proposal
only). It overlaps the component inventory; see §7.

## 5. Open PRs at snapshot (268, plus this index update #190)

All base `dev`, non-draft, docs-only. The 266 PRs in §5.1 each add exactly
one new file; §5.2 edits merged specs. CI reruns on each push and its
result is reported on the PR, not frozen here. Mergeable state is a
snapshot, not a merge verdict; QA and the senior manager own that call,
and every merge needs a QA verdict for that PR, never green CI alone.
Tallies inside each doc are code-read evidence on merged `dev` only; open
PRs earn no credit in each other's counts. Suggested order is the
manager's recorded order first — #250 → #251 → #255 → #256 → #259 → #260
→ #264, then #262 → #263 → #266 → #270 → #272 → #271 → #269 → #273, then
#267 → #268, then #274 — with every later PR placed by a fresh manager
verdict, and this index (#190) last, after a recount, full green CI and a
fresh QA/manager verdict.

### 5.1 New design docs (266)

| PR | Adds |
| --- | --- |
| [#250](https://github.com/Dark-modem/quantum-panel/pull/250) | `responsive-reaudit.md` |
| [#251](https://github.com/Dark-modem/quantum-panel/pull/251) | `form-validation-reaudit.md` |
| [#255](https://github.com/Dark-modem/quantum-panel/pull/255) | `table-reaudit.md` |
| [#256](https://github.com/Dark-modem/quantum-panel/pull/256) | `chart-graph-reaudit.md` |
| [#259](https://github.com/Dark-modem/quantum-panel/pull/259) | `navigation-reaudit.md` |
| [#260](https://github.com/Dark-modem/quantum-panel/pull/260) | `modal-dialog-reaudit.md` |
| [#262](https://github.com/Dark-modem/quantum-panel/pull/262) | `loading-feedback-reaudit.md` |
| [#263](https://github.com/Dark-modem/quantum-panel/pull/263) | `iconography-typography-reaudit.md` |
| [#264](https://github.com/Dark-modem/quantum-panel/pull/264) | `status-badge-reaudit.md` |
| [#266](https://github.com/Dark-modem/quantum-panel/pull/266) | `search-filter-reaudit.md` |
| [#267](https://github.com/Dark-modem/quantum-panel/pull/267) | `motion-reaudit.md` |
| [#268](https://github.com/Dark-modem/quantum-panel/pull/268) | `component-contract-reaudit.md` |
| [#269](https://github.com/Dark-modem/quantum-panel/pull/269) | `visual-review-delta-4.md` |
| [#270](https://github.com/Dark-modem/quantum-panel/pull/270) | `accessibility-reaudit.md` |
| [#271](https://github.com/Dark-modem/quantum-panel/pull/271) | `screenshot-seed-fixture-spec.md` |
| [#272](https://github.com/Dark-modem/quantum-panel/pull/272) | `state-copy-reaudit.md` |
| [#273](https://github.com/Dark-modem/quantum-panel/pull/273) | `qa-master-acceptance.md` |
| [#274](https://github.com/Dark-modem/quantum-panel/pull/274) | `frontend-fix-queue-3.md` |
| [#275](https://github.com/Dark-modem/quantum-panel/pull/275) | `design-token-reaudit.md` |
| [#276](https://github.com/Dark-modem/quantum-panel/pull/276) | `section-spec-alignment-reaudit.md` |
| [#278](https://github.com/Dark-modem/quantum-panel/pull/278) | `error-recovery-ux.md` |
| [#279](https://github.com/Dark-modem/quantum-panel/pull/279) | `data-visualization-accessibility.md` |
| [#280](https://github.com/Dark-modem/quantum-panel/pull/280) | `permission-role-ux.md` |
| [#281](https://github.com/Dark-modem/quantum-panel/pull/281) | `onboarding-first-run-ux.md` |
| [#283](https://github.com/Dark-modem/quantum-panel/pull/283) | `settings-preferences-ux.md` |
| [#284](https://github.com/Dark-modem/quantum-panel/pull/284) | `audit-log-activity-ux.md` |
| [#285](https://github.com/Dark-modem/quantum-panel/pull/285) | `notification-center-ux.md` |
| [#286](https://github.com/Dark-modem/quantum-panel/pull/286) | `command-palette-shortcuts-ux.md` |
| [#287](https://github.com/Dark-modem/quantum-panel/pull/287) | `import-export-backup-ux.md` |
| [#288](https://github.com/Dark-modem/quantum-panel/pull/288) | `help-documentation-ux.md` |
| [#289](https://github.com/Dark-modem/quantum-panel/pull/289) | `terminal-console-ux.md` |
| [#290](https://github.com/Dark-modem/quantum-panel/pull/290) | `realtime-live-update-ux.md` |
| [#291](https://github.com/Dark-modem/quantum-panel/pull/291) | `mobile-touch-gesture-ux.md` |
| [#292](https://github.com/Dark-modem/quantum-panel/pull/292) | `print-export-report-ux.md` |
| [#293](https://github.com/Dark-modem/quantum-panel/pull/293) | `date-time-number-format-ux.md` |
| [#294](https://github.com/Dark-modem/quantum-panel/pull/294) | `long-operation-progress-ux.md` |
| [#295](https://github.com/Dark-modem/quantum-panel/pull/295) | `confirmation-destructive-ux.md` |
| [#296](https://github.com/Dark-modem/quantum-panel/pull/296) | `copy-clipboard-share-ux.md` |
| [#297](https://github.com/Dark-modem/quantum-panel/pull/297) | `validation-copy-fa-en.md` |
| [#299](https://github.com/Dark-modem/quantum-panel/pull/299) | `data-table-interaction-ux.md` |
| [#300](https://github.com/Dark-modem/quantum-panel/pull/300) | `deep-link-url-state-ux.md` |
| [#301](https://github.com/Dark-modem/quantum-panel/pull/301) | `first-load-performance-ux.md` |
| [#303](https://github.com/Dark-modem/quantum-panel/pull/303) | `bulk-selection-readiness-ux.md` |
| [#304](https://github.com/Dark-modem/quantum-panel/pull/304) | `search-relevance-ux.md` |
| [#305](https://github.com/Dark-modem/quantum-panel/pull/305) | `detail-drawer-dialog-ux.md` |
| [#306](https://github.com/Dark-modem/quantum-panel/pull/306) | `wizard-flow-ux.md` |
| [#307](https://github.com/Dark-modem/quantum-panel/pull/307) | `accessibility-acceptance-scripts.md` |
| [#308](https://github.com/Dark-modem/quantum-panel/pull/308) | `visual-regression-baseline-ux.md` |
| [#311](https://github.com/Dark-modem/quantum-panel/pull/311) | `design-debt-register.md` |
| [#312](https://github.com/Dark-modem/quantum-panel/pull/312) | `frontend-handoff-checklist.md` |
| [#313](https://github.com/Dark-modem/quantum-panel/pull/313) | `qa-evidence-record-template.md` |
| [#314](https://github.com/Dark-modem/quantum-panel/pull/314) | `release-readiness-ux-gate.md` |
| [#318](https://github.com/Dark-modem/quantum-panel/pull/318) | `ux-metrics-dashboard.md` |
| [#319](https://github.com/Dark-modem/quantum-panel/pull/319) | `design-review-cadence.md` |
| [#320](https://github.com/Dark-modem/quantum-panel/pull/320) | `design-decision-log.md` |
| [#321](https://github.com/Dark-modem/quantum-panel/pull/321) | `ux-risk-register.md` |
| [#322](https://github.com/Dark-modem/quantum-panel/pull/322) | `accessibility-statement-draft.md` |
| [#323](https://github.com/Dark-modem/quantum-panel/pull/323) | `ux-glossary-fa-en.md` |
| [#324](https://github.com/Dark-modem/quantum-panel/pull/324) | `content-style-guide.md` |
| [#325](https://github.com/Dark-modem/quantum-panel/pull/325) | `ux-research-plan.md` |
| [#326](https://github.com/Dark-modem/quantum-panel/pull/326) | `heuristic-evaluation-plan.md` |
| [#327](https://github.com/Dark-modem/quantum-panel/pull/327) | `design-qa-triage.md` |
| [#328](https://github.com/Dark-modem/quantum-panel/pull/328) | `component-deprecation.md` |
| [#329](https://github.com/Dark-modem/quantum-panel/pull/329) | `design-system-governance.md` |
| [#330](https://github.com/Dark-modem/quantum-panel/pull/330) | `token-change-process.md` |
| [#331](https://github.com/Dark-modem/quantum-panel/pull/331) | `icon-contribution-process.md` |
| [#332](https://github.com/Dark-modem/quantum-panel/pull/332) | `illustration-asset-process.md` |
| [#333](https://github.com/Dark-modem/quantum-panel/pull/333) | `font-loading-process.md` |
| [#334](https://github.com/Dark-modem/quantum-panel/pull/334) | `motion-token-process.md` |
| [#335](https://github.com/Dark-modem/quantum-panel/pull/335) | `elevation-shadow-process.md` |
| [#337](https://github.com/Dark-modem/quantum-panel/pull/337) | `spacing-layout-process.md` |
| [#338](https://github.com/Dark-modem/quantum-panel/pull/338) | `radius-border-process.md` |
| [#339](https://github.com/Dark-modem/quantum-panel/pull/339) | `grid-container-process.md` |
| [#340](https://github.com/Dark-modem/quantum-panel/pull/340) | `breakpoint-process.md` |
| [#343](https://github.com/Dark-modem/quantum-panel/pull/343) | `color-palette-process.md` |
| [#344](https://github.com/Dark-modem/quantum-panel/pull/344) | `typography-scale-process.md` |
| [#345](https://github.com/Dark-modem/quantum-panel/pull/345) | `accent-preset-process.md` |
| [#346](https://github.com/Dark-modem/quantum-panel/pull/346) | `theme-variant-process.md` |
| [#347](https://github.com/Dark-modem/quantum-panel/pull/347) | `focus-ring-process.md` |
| [#348](https://github.com/Dark-modem/quantum-panel/pull/348) | `cursor-pointer-process.md` |
| [#349](https://github.com/Dark-modem/quantum-panel/pull/349) | `text-truncation-process.md` |
| [#350](https://github.com/Dark-modem/quantum-panel/pull/350) | `scrollbar-overflow-process.md` |
| [#351](https://github.com/Dark-modem/quantum-panel/pull/351) | `selection-highlight-process.md` |
| [#352](https://github.com/Dark-modem/quantum-panel/pull/352) | `link-affordance-process.md` |
| [#353](https://github.com/Dark-modem/quantum-panel/pull/353) | `input-control-process.md` |
| [#354](https://github.com/Dark-modem/quantum-panel/pull/354) | `button-hierarchy-process.md` |
| [#355](https://github.com/Dark-modem/quantum-panel/pull/355) | `list-row-process.md` |
| [#356](https://github.com/Dark-modem/quantum-panel/pull/356) | `card-layout-process.md` |
| [#358](https://github.com/Dark-modem/quantum-panel/pull/358) | `accordion-disclosure-process.md` |
| [#359](https://github.com/Dark-modem/quantum-panel/pull/359) | `tab-panel-process.md` |
| [#360](https://github.com/Dark-modem/quantum-panel/pull/360) | `menu-popover-process.md` |
| [#361](https://github.com/Dark-modem/quantum-panel/pull/361) | `tooltip-process.md` |
| [#364](https://github.com/Dark-modem/quantum-panel/pull/364) | `progress-meter-process.md` |
| [#365](https://github.com/Dark-modem/quantum-panel/pull/365) | `badge-chip-process.md` |
| [#366](https://github.com/Dark-modem/quantum-panel/pull/366) | `slider-range-process.md` |
| [#367](https://github.com/Dark-modem/quantum-panel/pull/367) | `switch-toggle-process.md` |
| [#368](https://github.com/Dark-modem/quantum-panel/pull/368) | `combobox-autocomplete-process.md` |
| [#369](https://github.com/Dark-modem/quantum-panel/pull/369) | `segmented-control-process.md` |
| [#370](https://github.com/Dark-modem/quantum-panel/pull/370) | `pagination-process.md` |
| [#371](https://github.com/Dark-modem/quantum-panel/pull/371) | `breadcrumb-process.md` |
| [#373](https://github.com/Dark-modem/quantum-panel/pull/373) | `skeleton-placeholder-process.md` |
| [#374](https://github.com/Dark-modem/quantum-panel/pull/374) | `empty-illustration-process.md` |
| [#376](https://github.com/Dark-modem/quantum-panel/pull/376) | `toast-banner-process.md` |
| [#377](https://github.com/Dark-modem/quantum-panel/pull/377) | `inline-alert-process.md` |
| [#378](https://github.com/Dark-modem/quantum-panel/pull/378) | `drawer-sheet-process.md` |
| [#379](https://github.com/Dark-modem/quantum-panel/pull/379) | `dialog-sheet-process.md` |
| [#380](https://github.com/Dark-modem/quantum-panel/pull/380) | `table-density-process.md` |
| [#382](https://github.com/Dark-modem/quantum-panel/pull/382) | `column-chooser-process.md` |
| [#383](https://github.com/Dark-modem/quantum-panel/pull/383) | `filter-chip-process.md` |
| [#384](https://github.com/Dark-modem/quantum-panel/pull/384) | `saved-view-process.md` |
| [#385](https://github.com/Dark-modem/quantum-panel/pull/385) | `tree-view-process.md` |
| [#386](https://github.com/Dark-modem/quantum-panel/pull/386) | `graph-node-process.md` |
| [#387](https://github.com/Dark-modem/quantum-panel/pull/387) | `map-legend-process.md` |
| [#388](https://github.com/Dark-modem/quantum-panel/pull/388) | `chart-axis-process.md` |
| [#391](https://github.com/Dark-modem/quantum-panel/pull/391) | `sparkline-process.md` |
| [#392](https://github.com/Dark-modem/quantum-panel/pull/392) | `kpi-tile-process.md` |
| [#393](https://github.com/Dark-modem/quantum-panel/pull/393) | `heatmap-process.md` |
| [#394](https://github.com/Dark-modem/quantum-panel/pull/394) | `donut-gauge-process.md` |
| [#395](https://github.com/Dark-modem/quantum-panel/pull/395) | `status-timeline-process.md` |
| [#396](https://github.com/Dark-modem/quantum-panel/pull/396) | `activity-feed-process.md` |
| [#398](https://github.com/Dark-modem/quantum-panel/pull/398) | `code-block-process.md` |
| [#399](https://github.com/Dark-modem/quantum-panel/pull/399) | `log-viewer-process.md` |
| [#400](https://github.com/Dark-modem/quantum-panel/pull/400) | `diff-viewer-process.md` |
| [#401](https://github.com/Dark-modem/quantum-panel/pull/401) | `json-viewer-process.md` |
| [#402](https://github.com/Dark-modem/quantum-panel/pull/402) | `qr-code-process.md` |
| [#403](https://github.com/Dark-modem/quantum-panel/pull/403) | `file-upload-process.md` |
| [#404](https://github.com/Dark-modem/quantum-panel/pull/404) | `date-picker-process.md` |
| [#405](https://github.com/Dark-modem/quantum-panel/pull/405) | `file-download-process.md` |
| [#408](https://github.com/Dark-modem/quantum-panel/pull/408) | `time-picker-process.md` |
| [#409](https://github.com/Dark-modem/quantum-panel/pull/409) | `number-input-process.md` |
| [#410](https://github.com/Dark-modem/quantum-panel/pull/410) | `textarea-process.md` |
| [#411](https://github.com/Dark-modem/quantum-panel/pull/411) | `text-input-process.md` |
| [#412](https://github.com/Dark-modem/quantum-panel/pull/412) | `password-input-process.md` |
| [#413](https://github.com/Dark-modem/quantum-panel/pull/413) | `otp-input-process.md` |
| [#414](https://github.com/Dark-modem/quantum-panel/pull/414) | `checkbox-process.md` |
| [#415](https://github.com/Dark-modem/quantum-panel/pull/415) | `radio-group-process.md` |
| [#416](https://github.com/Dark-modem/quantum-panel/pull/416) | `select-process.md` |
| [#417](https://github.com/Dark-modem/quantum-panel/pull/417) | `search-input-process.md` |
| [#419](https://github.com/Dark-modem/quantum-panel/pull/419) | `range-input-process.md` |
| [#420](https://github.com/Dark-modem/quantum-panel/pull/420) | `tag-input-process.md` |
| [#421](https://github.com/Dark-modem/quantum-panel/pull/421) | `color-input-process.md` |
| [#422](https://github.com/Dark-modem/quantum-panel/pull/422) | `multi-select-process.md` |
| [#423](https://github.com/Dark-modem/quantum-panel/pull/423) | `stepper-input-process.md` |
| [#424](https://github.com/Dark-modem/quantum-panel/pull/424) | `listbox-process.md` |
| [#425](https://github.com/Dark-modem/quantum-panel/pull/425) | `toolbar-process.md` |
| [#426](https://github.com/Dark-modem/quantum-panel/pull/426) | `menubar-process.md` |
| [#429](https://github.com/Dark-modem/quantum-panel/pull/429) | `context-menu-process.md` |
| [#430](https://github.com/Dark-modem/quantum-panel/pull/430) | `tabs-process.md` |
| [#431](https://github.com/Dark-modem/quantum-panel/pull/431) | `disclosure-process.md` |
| [#433](https://github.com/Dark-modem/quantum-panel/pull/433) | `grid-process.md` |
| [#435](https://github.com/Dark-modem/quantum-panel/pull/435) | `feed-process.md` |
| [#438](https://github.com/Dark-modem/quantum-panel/pull/438) | `carousel-process.md` |
| [#439](https://github.com/Dark-modem/quantum-panel/pull/439) | `rating-process.md` |
| [#440](https://github.com/Dark-modem/quantum-panel/pull/440) | `stepper-process.md` |
| [#442](https://github.com/Dark-modem/quantum-panel/pull/442) | `avatar-process.md` |
| [#444](https://github.com/Dark-modem/quantum-panel/pull/444) | `spacer-process.md` |
| [#445](https://github.com/Dark-modem/quantum-panel/pull/445) | `divider-process.md` |
| [#446](https://github.com/Dark-modem/quantum-panel/pull/446) | `cluster-process.md` |
| [#447](https://github.com/Dark-modem/quantum-panel/pull/447) | `stack-process.md` |
| [#448](https://github.com/Dark-modem/quantum-panel/pull/448) | `cover-process.md` |
| [#449](https://github.com/Dark-modem/quantum-panel/pull/449) | `center-process.md` |
| [#452](https://github.com/Dark-modem/quantum-panel/pull/452) | `switcher-process.md` |
| [#453](https://github.com/Dark-modem/quantum-panel/pull/453) | `sidebar-process.md` |
| [#454](https://github.com/Dark-modem/quantum-panel/pull/454) | `reel-process.md` |
| [#455](https://github.com/Dark-modem/quantum-panel/pull/455) | `frame-process.md` |
| [#456](https://github.com/Dark-modem/quantum-panel/pull/456) | `imposter-process.md` |
| [#457](https://github.com/Dark-modem/quantum-panel/pull/457) | `icon-process.md` |
| [#458](https://github.com/Dark-modem/quantum-panel/pull/458) | `prose-process.md` |
| [#459](https://github.com/Dark-modem/quantum-panel/pull/459) | `measure-process.md` |
| [#462](https://github.com/Dark-modem/quantum-panel/pull/462) | `list-process.md` |
| [#463](https://github.com/Dark-modem/quantum-panel/pull/463) | `heading-process.md` |
| [#464](https://github.com/Dark-modem/quantum-panel/pull/464) | `figure-process.md` |
| [#465](https://github.com/Dark-modem/quantum-panel/pull/465) | `quote-process.md` |
| [#466](https://github.com/Dark-modem/quantum-panel/pull/466) | `caption-process.md` |
| [#467](https://github.com/Dark-modem/quantum-panel/pull/467) | `callout-process.md` |
| [#468](https://github.com/Dark-modem/quantum-panel/pull/468) | `hint-process.md` |
| [#469](https://github.com/Dark-modem/quantum-panel/pull/469) | `footnote-process.md` |
| [#470](https://github.com/Dark-modem/quantum-panel/pull/470) | `label-process.md` |
| [#471](https://github.com/Dark-modem/quantum-panel/pull/471) | `legend-process.md` |
| [#474](https://github.com/Dark-modem/quantum-panel/pull/474) | `value-process.md` |
| [#475](https://github.com/Dark-modem/quantum-panel/pull/475) | `unit-process.md` |
| [#476](https://github.com/Dark-modem/quantum-panel/pull/476) | `delta-process.md` |
| [#477](https://github.com/Dark-modem/quantum-panel/pull/477) | `timestamp-process.md` |
| [#478](https://github.com/Dark-modem/quantum-panel/pull/478) | `duration-process.md` |
| [#479](https://github.com/Dark-modem/quantum-panel/pull/479) | `percent-process.md` |
| [#480](https://github.com/Dark-modem/quantum-panel/pull/480) | `count-process.md` |
| [#481](https://github.com/Dark-modem/quantum-panel/pull/481) | `identifier-process.md` |
| [#482](https://github.com/Dark-modem/quantum-panel/pull/482) | `address-process.md` |
| [#483](https://github.com/Dark-modem/quantum-panel/pull/483) | `endpoint-process.md` |
| [#486](https://github.com/Dark-modem/quantum-panel/pull/486) | `version-process.md` |
| [#487](https://github.com/Dark-modem/quantum-panel/pull/487) | `protocol-process.md` |
| [#488](https://github.com/Dark-modem/quantum-panel/pull/488) | `mode-process.md` |
| [#489](https://github.com/Dark-modem/quantum-panel/pull/489) | `transport-process.md` |
| [#490](https://github.com/Dark-modem/quantum-panel/pull/490) | `strategy-process.md` |
| [#491](https://github.com/Dark-modem/quantum-panel/pull/491) | `profile-process.md` |
| [#492](https://github.com/Dark-modem/quantum-panel/pull/492) | `preset-process.md` |
| [#493](https://github.com/Dark-modem/quantum-panel/pull/493) | `policy-process.md` |
| [#494](https://github.com/Dark-modem/quantum-panel/pull/494) | `default-process.md` |
| [#495](https://github.com/Dark-modem/quantum-panel/pull/495) | `rule-process.md` |
| [#498](https://github.com/Dark-modem/quantum-panel/pull/498) | `threshold-process.md` |
| [#499](https://github.com/Dark-modem/quantum-panel/pull/499) | `limit-process.md` |
| [#500](https://github.com/Dark-modem/quantum-panel/pull/500) | `quota-process.md` |
| [#501](https://github.com/Dark-modem/quantum-panel/pull/501) | `capacity-process.md` |
| [#502](https://github.com/Dark-modem/quantum-panel/pull/502) | `reset-process.md` |
| [#503](https://github.com/Dark-modem/quantum-panel/pull/503) | `pool-process.md` |
| [#504](https://github.com/Dark-modem/quantum-panel/pull/504) | `schedule-process.md` |
| [#505](https://github.com/Dark-modem/quantum-panel/pull/505) | `queue-process.md` |
| [#506](https://github.com/Dark-modem/quantum-panel/pull/506) | `retry-process.md` |
| [#507](https://github.com/Dark-modem/quantum-panel/pull/507) | `backlog-process.md` |
| [#510](https://github.com/Dark-modem/quantum-panel/pull/510) | `timeout-process.md` |
| [#511](https://github.com/Dark-modem/quantum-panel/pull/511) | `buffer-process.md` |
| [#512](https://github.com/Dark-modem/quantum-panel/pull/512) | `latency-process.md` |
| [#513](https://github.com/Dark-modem/quantum-panel/pull/513) | `throughput-process.md` |
| [#514](https://github.com/Dark-modem/quantum-panel/pull/514) | `jitter-process.md` |
| [#515](https://github.com/Dark-modem/quantum-panel/pull/515) | `loss-process.md` |
| [#516](https://github.com/Dark-modem/quantum-panel/pull/516) | `congestion-process.md` |
| [#517](https://github.com/Dark-modem/quantum-panel/pull/517) | `failover-process.md` |
| [#518](https://github.com/Dark-modem/quantum-panel/pull/518) | `redundancy-process.md` |
| [#519](https://github.com/Dark-modem/quantum-panel/pull/519) | `pacing-process.md` |
| [#520](https://github.com/Dark-modem/quantum-panel/pull/520) | `standby-process.md` |
| [#521](https://github.com/Dark-modem/quantum-panel/pull/521) | `draining-process.md` |
| [#522](https://github.com/Dark-modem/quantum-panel/pull/522) | `health-process.md` |
| [#523](https://github.com/Dark-modem/quantum-panel/pull/523) | `shaping-process.md` |
| [#524](https://github.com/Dark-modem/quantum-panel/pull/524) | `probe-process.md` |
| [#527](https://github.com/Dark-modem/quantum-panel/pull/527) | `watchdog-process.md` |
| [#528](https://github.com/Dark-modem/quantum-panel/pull/528) | `fairness-process.md` |
| [#529](https://github.com/Dark-modem/quantum-panel/pull/529) | `measurement-process.md` |
| [#530](https://github.com/Dark-modem/quantum-panel/pull/530) | `heartbeat-process.md` |
| [#531](https://github.com/Dark-modem/quantum-panel/pull/531) | `observation-process.md` |
| [#532](https://github.com/Dark-modem/quantum-panel/pull/532) | `keepalive-process.md` |
| [#533](https://github.com/Dark-modem/quantum-panel/pull/533) | `session-process.md` |
| [#534](https://github.com/Dark-modem/quantum-panel/pull/534) | `inference-process.md` |
| [#535](https://github.com/Dark-modem/quantum-panel/pull/535) | `freshness-process.md` |
| [#536](https://github.com/Dark-modem/quantum-panel/pull/536) | `connection-process.md` |
| [#537](https://github.com/Dark-modem/quantum-panel/pull/537) | `expiry-process.md` |
| [#538](https://github.com/Dark-modem/quantum-panel/pull/538) | `prediction-process.md` |
| [#539](https://github.com/Dark-modem/quantum-panel/pull/539) | `transfer-process.md` |
| [#540](https://github.com/Dark-modem/quantum-panel/pull/540) | `estimate-process.md` |
| [#541](https://github.com/Dark-modem/quantum-panel/pull/541) | `renewal-process.md` |
| [#542](https://github.com/Dark-modem/quantum-panel/pull/542) | `delivery-process.md` |
| [#543](https://github.com/Dark-modem/quantum-panel/pull/543) | `approximation-process.md` |
| [#546](https://github.com/Dark-modem/quantum-panel/pull/546) | `rotation-process.md` |
| [#547](https://github.com/Dark-modem/quantum-panel/pull/547) | `receipt-process.md` |
| [#548](https://github.com/Dark-modem/quantum-panel/pull/548) | `rounding-process.md` |
| [#549](https://github.com/Dark-modem/quantum-panel/pull/549) | `acknowledgement-process.md` |
| [#550](https://github.com/Dark-modem/quantum-panel/pull/550) | `revocation-process.md` |
| [#551](https://github.com/Dark-modem/quantum-panel/pull/551) | `precision-process.md` |
| [#552](https://github.com/Dark-modem/quantum-panel/pull/552) | `consent-process.md` |
| [#553](https://github.com/Dark-modem/quantum-panel/pull/553) | `invalidation-process.md` |
| [#554](https://github.com/Dark-modem/quantum-panel/pull/554) | `accuracy-process.md` |
| [#555](https://github.com/Dark-modem/quantum-panel/pull/555) | `withdrawal-process.md` |
| [#556](https://github.com/Dark-modem/quantum-panel/pull/556) | `supersession-process.md` |
| [#557](https://github.com/Dark-modem/quantum-panel/pull/557) | `tolerance-process.md` |
| [#558](https://github.com/Dark-modem/quantum-panel/pull/558) | `optout-process.md` |
| [#559](https://github.com/Dark-modem/quantum-panel/pull/559) | `predecessor-process.md` |
| [#560](https://github.com/Dark-modem/quantum-panel/pull/560) | `hysteresis-process.md` |
| [#561](https://github.com/Dark-modem/quantum-panel/pull/561) | `participation-process.md` |
| [#562](https://github.com/Dark-modem/quantum-panel/pull/562) | `successor-process.md` |
| [#563](https://github.com/Dark-modem/quantum-panel/pull/563) | `deadband-process.md` |
| [#564](https://github.com/Dark-modem/quantum-panel/pull/564) | `enrolment-process.md` |
| [#565](https://github.com/Dark-modem/quantum-panel/pull/565) | `candidate-process.md` |
| [#566](https://github.com/Dark-modem/quantum-panel/pull/566) | `cooldown-process.md` |
| [#567](https://github.com/Dark-modem/quantum-panel/pull/567) | `membership-process.md` |
| [#568](https://github.com/Dark-modem/quantum-panel/pull/568) | `eligibility-process.md` |
| [#569](https://github.com/Dark-modem/quantum-panel/pull/569) | `backoff-process.md` |
| [#570](https://github.com/Dark-modem/quantum-panel/pull/570) | `roster-process.md` |

### 5.2 Edits to merged specs (2)

| PR | Edits |
| --- | --- |
| [#309](https://github.com/Dark-modem/quantum-panel/pull/309) | `agents-design-spec.md` (DD1 drawer verdict) |
| [#310](https://github.com/Dark-modem/quantum-panel/pull/310) | `open-design-decisions.md` (DD1 amends D5) |

Merged since the previous snapshot of this index: #45 (DevOps Playwright
UI-smoke CI, manual merge, `dev` `f662e58`; its head branch
`feat/devops-ci-ui-smoke` already reads 404). No design doc merged since
the `4c782e9` snapshot, so §4 is unchanged at 44 docs + this index.

## 6. Superseded and historical chain

- **Phase-0 audit** ([`ui-audit.md`](ui-audit.md)) → phase-1 gap reviews
  ([`dashboard-gap-review.md`](dashboard-gap-review.md),
  [`sections-gap-review.md`](sections-gap-review.md)) → P0/P1/P2 decisions →
  [`frontend-fix-queue.md`](frontend-fix-queue.md). The audit and gap reviews
  are evidence; do not implement from them directly.
- **Visual reviews** ([`dashboard-visual-review.md`](dashboard-visual-review.md),
  [`sections-visual-review.md`](sections-visual-review.md), code-read only,
  zero screenshots) → [`visual-review-delta.md`](visual-review-delta.md) →
  [`visual-review-delta-2.md`](visual-review-delta-2.md) (merged, #152) →
  [`visual-review-delta-3.md`](visual-review-delta-3.md) (merged, #196;
  criteria 7/41/11 of 59). Delta 4 is open PR #269 and reports no criterion
  movement. Only the latest delta describes current status; none of them is
  visual sign-off.
- [`design-standard.md`](design-standard.md) (phase 0) is refined topic by
  topic by the phase-2 standards in §3; where they differ in detail, the
  topic standard is the one to implement from, and the difference is
  flagged in §7 rather than resolved here.
- Section-spec "open items" that D1–D12 decided are superseded by
  [`open-design-decisions.md`](open-design-decisions.md) plus the alignment
  PRs: agents/topologies aligned by merged #150, tunnels and
  cores/benchmark by merged #151. Status wording in the specs was aligned
  to the merged status/badge standard by merged #177.
- [`../design-system-phase0.md`](../design-system-phase0.md) is a proposal
  map; [`component-inventory.md`](component-inventory.md) is the later
  contract. The phase-0 map's baseline (`ed54b43`) predates `dev` `f662e58`.

## 7. Conflicts and overlaps flagged (no new decision)

1. **D1–D12 vs merged specs.** Resolved by events: #150 and #151 merged,
   so all four section specs on `dev` carry the verdicts. No manager
   verdict is recorded here beyond those merges.
2. **Component inventory vs topic standards.** The inventory's modal, table,
   form, filter, badge, and pager sections predate the dedicated standards
   (modal, table, form/validation, search/filter and status/badge now
   merged). Detail-level differences are possible; §3 points to the topic
   standard, manager to confirm precedence — still awaiting verdict.
3. **State wording overlap.** Resolved by manager verdict on SC9
   (2026-12-28, recorded in open PR #272): only one copy system; the #77
   `state.*` keys and their exact FA/EN text are the sole source of state
   wording, with no parallel system, synonym key or new hardcoded text.
   Implementation (Frontend #1 / #2 by section) is still pending.
4. **Status naming.** Resolved by events: the status/badge standard merged
   (#139) and the spec wording pass merged (#177), so the four section specs
   on `dev` carry the aligned vocabulary.
5. **Search/filter vs table and specs.** The toolbar standard (merged,
   #148) overlaps the table standard's pager/filter rules and each spec's
   filter section.
6. **Navigation vs responsive.** The navigation shell (merged, #132) and
   the responsive standard both define sidebar/breakpoint behaviour; check
   the 640/1024 switches agree.
7. **Loading vs motion.** Skeleton/pulse timing appears in both the motion
   standard and the loading standard (both merged).
8. **Fix-queue counts.** Resolved by events: fix queue 2 merged (#176,
   denominator 54 = 26 carried unresolved + 28 new Q01–Q28) and delta 3
   merged (#196) is the latest merged status. The original queue remains
   historical evidence.
9. **Screenshot pack vs reality.** The pack plans 109 shots (incl. the defined agent-detail drawer shot, blocked until Frontend #1 implements DD1),
   `tests/ui_screenshots.py` implements the capture, and run preparation
   merged (#193: 94 shootable / 15 blocked of 109), but zero real screenshots have
   been taken (no Docker host run yet). No visual sign-off exists; QA /
   DevOps own the first real run.
10. **Dashboard spec.** Resolved by events: the dashboard spec merged
    (#188) with Q1–Q6 verdicts recorded; the gap review and visual reviews
    remain historical evidence. Acceptance A1–A24 has no passed item yet.
11. **Phase-0 map location.** `docs/design-system-phase0.md` sits outside
    `docs/design/`; moving it would break existing links, so it is indexed
    here instead. Manager to decide if it should move.
12. **Brand tokens.** `phase1-acceptance.md` records the sky-blue decision;
    `internal/panel/tokens.css` is what actually ships. If they ever
    diverge, code wins for rendering and the doc must be corrected.

13. **DD1 / D5 amendment.** Manager verdict: D5 is amended to an
    inline-end detail drawer (dialog only for confirmation/limited form);
    recording is open in #305/#309/#310, drawer shell and agent-detail
    connection are Frontend #1, text/acceptance UI/UX, QA verifies. It is
    a decision, not an implementation claim; merged docs that still say
    dialog-only are stale on this point until aligned.
14. **SC9 state copy.** One copy system only: the approved
    `state.*` keys are the sole source, `tuNoVitals` only with the
    #200 text (text owned by UI/UX; Frontend #1/#2 execute in their
    own sections, QA verifies), 29 dead keys removed only after
    proof of no consumption + tests; recorded in open #272.
    Disposition 2026-12-29: the 15 badge keys sit in the same single
    copy registry under a separate `badge.*` namespace (never
    `state.*`), and the 7 shared keys were approved into the same
    registry the same day, so the explicit denominator is
    **62 → 69 `state.*` keys, 0/69 wired** at last audit, plus
    `tuNoVitals`; no hardcoded substitute, no pass until real
    wiring + QA verification.

## 8. Handover checklist

- [ ] Manager verdict + QA check on each open PR in §5 (268), in the
      recorded manager order for #250–#274 and a fresh verdict/place for
      every later PR; this index (#190) last, after recount, full green
      CI and a fresh QA/manager verdict. No PR merges on green CI alone.
- [ ] After each merge, update §1 counts and move the row from §5 to §4.
- [ ] Frontend #1: shared shells first (modal, navigation, table, toolbar,
      badge, toast, loading, empty/error), then dashboard/agents pilot.
- [ ] Frontend #2: adopt shells in topologies, tunnels, cores, benchmark;
      do not fork shared components.
- [ ] Backend: supply D2/D3/D9/D11/D12 semantics and evidence (pending
      transition, freshness limits, start/stop, uninstall, health cadence).
- [ ] QA: first real screenshot run (pinned Playwright container), device
      and assistive-technology checks; visual sign-off only after fixes +
      real screenshots.
- [ ] Resolve or explicitly accept each §7 flag; record the outcome in the
      owning document, not only here.
