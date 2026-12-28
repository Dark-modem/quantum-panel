# Quantum Panel — Design Documents Index and Handover Map

Owner of this index: Quantum UI Lead — UI/UX.
Baseline: `dev` at `4c782e9` (verified live 2026-12-28 after the #176, #177,
#184, #188, #193, #196, #198, #200 and #201 merges; 18 open PRs add a new
design doc, see §5).
`dev` moves fast; re-count from the live listing before trusting §1. This index is a map, not a new design
decision. Where documents overlap or disagree, the conflict is flagged in
§7 for the senior manager / UI/UX to resolve; nothing here silently
overrides an existing standard.

## 1. Snapshot and denominator

Counted from the live `docs/design/` listing on `dev` at `4c782e9`:

| Bucket | Count | Notes |
| --- | ---: | --- |
| Merged files in `docs/design/` | 45 | 44 design docs + this index (`README.md`, merged in #155) |
| Related merged doc outside the folder | 1 | [`../design-system-phase0.md`](../design-system-phase0.md), Frontend #1 proposal |
| Open PRs adding a new design doc | 18 | Re-audits #250, #251, #255, #256, #259, #260, #262, #263, #264, #266, #267, #268, #270, #272, visual delta 4 #269, screenshot seed spec #271, QA master acceptance #273 and fix queue 3 #274 (see §5) |
| Open PRs editing merged specs | 0 | The status-vocabulary wording pass #177 has merged |
| Total open related PRs | 18 | All base `dev`, none draft (this index-update PR #190 not counted) |
| Distinct files in `docs/design/` after all open PRs merge | 63 | 45 merged + 18 open new; plus the 1 related doc outside the folder |

Open documents are linked by PR, never as if the file were already merged.
After each open PR merges, its row must move from §5 to §4 and the counts
above must be updated in the same change or a follow-up index PR; this
snapshot goes stale on every merge.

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
  (94 shootable / 14 blocked of 108) → state copy → accessibility →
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
| Visual acceptance | [`screenshot-execution-pack.md`](screenshot-execution-pack.md) + [`screenshot-run-preparation.md`](screenshot-run-preparation.md) + `tests/ui_screenshots.py` | visual reviews (historical); real screenshots still 0/108, no sign-off |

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
| [`screenshot-run-preparation.md`](screenshot-run-preparation.md) | Queue (plan) | QA / DevOps Docker host, Frontend #1 blockers; 94 shootable / 14 blocked, taken 0/108 (merged #193) |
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

## 5. Open PRs at snapshot (18, plus this index update #190)

All base `dev`, non-draft, docs-only, one new file each. CI reruns on each
push and its result is reported on the PR, not frozen here. Mergeable state
is a snapshot, not a merge verdict; QA and the senior manager own that call.
Tallies are code-read evidence on merged `dev` only; open PRs earn no credit
in each other's counts. Real screenshots remain 0/108 and there is no visual
sign-off.

| PR | Adds | Headline tally | Execution owner after merge |
| --- | --- | --- | --- |
| [#250](https://github.com/Dark-modem/quantum-panel/pull/250) | `responsive-reaudit.md` | 10 pass / 34 partial / 4 fail of 48 | Frontend #1 / #2 (RQ1–RQ10), QA device checks |
| [#251](https://github.com/Dark-modem/quantum-panel/pull/251) | `form-validation-reaudit.md` | 0 / 25 / 23 of 48; FV 0 closed / 2 partial / 7 open of 9 | Frontend #1 / #2, Backend error mapping (FQ1–FQ12) |
| [#255](https://github.com/Dark-modem/quantum-panel/pull/255) | `table-reaudit.md` | 10 / 30 / 8 of 48 | Frontend #1 / #2 (TQ1–TQ8), QA |
| [#256](https://github.com/Dark-modem/quantum-panel/pull/256) | `chart-graph-reaudit.md` | 8 / 21 / 11 of 40 | Frontend #1 / #2 (CG1–CG8), QA |
| [#259](https://github.com/Dark-modem/quantum-panel/pull/259) | `navigation-reaudit.md` | 20 / 22 / 6 of 48; NAV 0 closed / 1 partial / 12 open of 13 | Frontend #1 / #2 (NQ1–NQ8), QA |
| [#260](https://github.com/Dark-modem/quantum-panel/pull/260) | `modal-dialog-reaudit.md` | 7 / 25 / 8 of 40; P0 `entConfirm` danger focus stands | Frontend #1 / #2 (MQ1–MQ9), QA |
| [#262](https://github.com/Dark-modem/quantum-panel/pull/262) | `loading-feedback-reaudit.md` | 1 / 29 / 18 of 48; P0 `setBtnLoading` shadow stands | Frontend #1 / #2, Backend (LF1–LF10), QA |
| [#263](https://github.com/Dark-modem/quantum-panel/pull/263) | `iconography-typography-reaudit.md` | 0 / 45 / 3 of 48 | Frontend #1 / #2 (ITQ1–ITQ10), QA |
| [#264](https://github.com/Dark-modem/quantum-panel/pull/264) | `status-badge-reaudit.md` | 2 / 39 / 7 of 48 | Frontend #1 / #2, Backend/QA (SB1–SB9) |
| [#266](https://github.com/Dark-modem/quantum-panel/pull/266) | `search-filter-reaudit.md` | 9 / 30 / 9 of 48; D1/D4 hold | Frontend #1 / #2 (SQ1–SQ10), QA |
| [#267](https://github.com/Dark-modem/quantum-panel/pull/267) | `motion-reaudit.md` | 0 / 45 / 3 of 48 | Frontend #1 / #2, QA |
| [#268](https://github.com/Dark-modem/quantum-panel/pull/268) | `component-contract-reaudit.md` | 0 / 44 / 28 of 72; both P0s stand | Frontend #1 / #2 (CC1–CC10), QA |
| [#269](https://github.com/Dark-modem/quantum-panel/pull/269) | `visual-review-delta-4.md` | Criteria 7 / 41 / 11 of 59, unchanged from delta 3 | QA, Frontend #1 / #2 |
| [#270](https://github.com/Dark-modem/quantum-panel/pull/270) | `accessibility-reaudit.md` | 0 / 43 / 5 of 48; A11Y 1 closed / 3 partial / 9 open of 13 | Frontend #1 / #2 (AQ1–AQ10), QA AT checks |
| [#271](https://github.com/Dark-modem/quantum-panel/pull/271) | `screenshot-seed-fixture-spec.md` | 108 denominator: 94 shootable / 14 blocked / 0 taken | QA / DevOps / Frontend #1 / Backend |
| [#272](https://github.com/Dark-modem/quantum-panel/pull/272) | `state-copy-reaudit.md` | 1 / 38 / 9 of 48; SC9 manager verdict recorded: one copy system, #77 62 keys sole source | Frontend #1 / #2, UI/UX text + acceptance |
| [#273](https://github.com/Dark-modem/quantum-panel/pull/273) | `qa-master-acceptance.md` | 8 gates; 297 named items; both P0s block all gates | QA, Frontend #1 / #2, Backend, DevOps |
| [#274](https://github.com/Dark-modem/quantum-panel/pull/274) | `frontend-fix-queue-3.md` | 131 source items deduped to 26 (W01–W26); queue 2 denominator 54 superseded, not double-counted | Frontend #1 (16) / #2 (5) / shared (4) / QA-UI/UX (1) |

Merged since the previous snapshot of this index: #176 (fix queue 2,
denominator 54), #177 (status-vocabulary wording in the four section
specs), #184 (RTL/theme review), #188 (dashboard spec with Q1–Q6
verdicts), #193 (screenshot run preparation), #196 (visual delta 3),
#198 (keyboard/focus audit), #200 (dashboard FA/EN copy pack) and #201
(frontend pilot acceptance). Their rows now live in §4 (except #177, which
edited merged specs) and their task branches were deleted after the merges
were verified, each deletion confirmed by a 404 read-back.

Suggested dependency order (for the manager's verdict, not decided here):
the 18 open docs are independent of each other and are most useful merged
before the Frontend migrations they queue; delta 4 #269 is the latest
status snapshot and fix queue 3 #274 preferably after the re-audits. This index (#190) should merge last, or be updated again
after the re-audits merge, otherwise §1 and §5 go stale immediately.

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
  contract. The phase-0 map's baseline (`ed54b43`) predates `dev` `4c782e9`.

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
9. **Screenshot pack vs reality.** The pack plans 108 shots,
   `tests/ui_screenshots.py` implements the capture, and run preparation
   merged (#193: 94 shootable / 14 blocked), but zero real screenshots have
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

## 8. Handover checklist

- [ ] Manager verdict + QA check on the 18 open PRs in §5
      (#250, #251, #255, #256, #259, #260, #262, #263, #264, #266, #267,
      #268, #269, #270, #271, #272, #273, #274); merge order per §5
      dependency note, this index last. No PR merges on green CI alone.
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
