# Quantum Panel — Design Documents Index and Handover Map

Owner of this index: Quantum UI Lead — UI/UX.
Baseline: `dev` at `0114166` (updated after the #122, #132, #146,
#148, #150, #152 and #154 merges). This index is a map, not a new design
decision. Where documents overlap or disagree, the conflict is flagged in
§7 for the senior manager / UI/UX to resolve; nothing here silently
overrides an existing standard.

## 1. Snapshot and denominator

Counted from the `dev` tree at `0114166` (recursive tree, not truncated):

| Bucket | Count | Notes |
| --- | ---: | --- |
| Merged files in `docs/design/` | 34 | All `.md`; no `README.md` existed before this index |
| Related merged doc outside the folder | 1 | [`../design-system-phase0.md`](../design-system-phase0.md), Frontend #1 proposal |
| Open PRs adding a new design doc | 2 | #135, #139 (this index, #155, not counted here) |
| Open PRs editing merged specs | 1 | #151 (D1–D12 alignment, tunnels + cores/benchmark) |
| Total open related PRs | 4 | #135, #139, #151 and this index #155; all base `dev`, none draft |
| Distinct design docs after all open PRs + this index merge | 37 | 34 merged + 2 open new + this README |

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
5. [`frontend-fix-queue.md`](frontend-fix-queue.md) for known defects, then
   [`visual-review-delta-2.md`](visual-review-delta-2.md) for their latest
   merged status.

By role:

- **Frontend #1:** component inventory → typography/spacing → iconography →
  accessibility → responsive → motion → table → form/validation → chart/graph;
  then the shell standards (navigation, modal, loading, search/filter,
  empty/error — merged; feedback #135 and status/badge #139 — open).
- **Frontend #2:** your section spec first (topologies / tunnels /
  cores+benchmark), then table, form/validation, responsive, state copy,
  and, for tunnels/cores, the D1–D12 alignment PR #151 (agents/topologies
  alignment already merged in #150).
- **QA:** screenshot execution pack → state copy → accessibility →
  visual-review delta 2 (latest merged status) → fix queue.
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
| Forms, validation | [`form-validation-standard.md`](form-validation-standard.md) | feedback standard (#135, open) |
| Charts, topology graph | [`chart-graph-standard.md`](chart-graph-standard.md) | topologies spec, P0 decisions |
| Modal / dialog | [`modal-dialog-standard.md`](modal-dialog-standard.md) | P0 decisions, component inventory |
| Navigation shell | [`navigation-shell-standard.md`](navigation-shell-standard.md) | responsive standard |
| Feedback / toast | PR #135 (open) | form/validation |
| Status / badge | PR #139 (open) | section specs |
| Loading / skeleton | [`loading-skeleton-standard.md`](loading-skeleton-standard.md) | motion standard |
| Search / filter / toolbar | [`search-filter-toolbar-standard.md`](search-filter-toolbar-standard.md) | table standard, section specs |
| Empty / error states | [`empty-error-state-standard.md`](empty-error-state-standard.md) + [`state-copy-fa-en.md`](state-copy-fa-en.md) | section specs |
| State wording FA/EN | [`state-copy-fa-en.md`](state-copy-fa-en.md) | [`empty-error-state-standard.md`](empty-error-state-standard.md) |
| Agents | [`agents-design-spec.md`](agents-design-spec.md) (D1–D12 aligned, #150 merged) | P0/P1/P2 decisions |
| Topologies | [`topologies-design-spec.md`](topologies-design-spec.md) (D1–D12 aligned, #150 merged) | chart/graph standard |
| Tunnels | [`tunnels-design-spec.md`](tunnels-design-spec.md) (+ #151) | P0 decisions |
| Cores, benchmark | [`cores-benchmark-design-spec.md`](cores-benchmark-design-spec.md) (+ #151) | P0 decisions |
| Dashboard | gap review + fix queue + visual delta (no single spec) | phase-1 acceptance |
| Open decisions D1–D12 | [`open-design-decisions.md`](open-design-decisions.md) | alignment #150 merged, #151 open |
| Known defects / queue | [`frontend-fix-queue.md`](frontend-fix-queue.md) | [`visual-review-delta-2.md`](visual-review-delta-2.md) (latest) |
| Visual acceptance | [`screenshot-execution-pack.md`](screenshot-execution-pack.md) + `tests/ui_screenshots.py` | visual reviews (historical) |

## 4. Merged documents on `dev` (34)

Class: **Standard** = normative contract; **Spec** = section contract;
**Decision** = recorded verdict; **Historical** = evidence at a point in
time, superseded as noted in §6; **Queue/Copy** = working list or wording.

| Document | Class | Execution owner |
| --- | --- | --- |
| [`accessibility-standard.md`](accessibility-standard.md) | Standard | Frontend #1 primitives, #2 adoption, QA AT verification |
| [`agents-design-spec.md`](agents-design-spec.md) | Spec | Frontend #1 (D1–D12 alignment #150 merged) |
| [`chart-graph-standard.md`](chart-graph-standard.md) | Standard | Frontend #1 dashboard charts, #2 topology graph |
| [`component-inventory.md`](component-inventory.md) | Standard (map) | Frontend #1 shells, #2 adoption |
| [`cores-benchmark-design-spec.md`](cores-benchmark-design-spec.md) | Spec | Frontend #2, Backend semantics (alignment #151 open) |
| [`dashboard-gap-review.md`](dashboard-gap-review.md) | Historical | Frontend #1 |
| [`dashboard-visual-review.md`](dashboard-visual-review.md) | Historical | Frontend #1, QA |
| [`design-standard.md`](design-standard.md) | Standard (phase 0) | Frontend #1 / #2 |
| [`empty-error-state-standard.md`](empty-error-state-standard.md) | Standard | Frontend #1 state shells, #2 adoption |
| [`form-validation-standard.md`](form-validation-standard.md) | Standard | Frontend #1 pilot (agents), #2 adoption, Backend error mapping |
| [`frontend-fix-queue.md`](frontend-fix-queue.md) | Queue | Frontend #1 (19 items), #2 (9 items), QA verification |
| [`iconography-standard.md`](iconography-standard.md) | Standard | Frontend #1 sprite, #2 usage |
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
| [`search-filter-toolbar-standard.md`](search-filter-toolbar-standard.md) | Standard | Frontend #1 toolbar shell, #2 adoption |
| [`sections-gap-review.md`](sections-gap-review.md) | Historical | Frontend #1 agents, #2 other sections |
| [`sections-visual-review.md`](sections-visual-review.md) | Historical | Frontend #1 / #2, QA |
| [`state-copy-fa-en.md`](state-copy-fa-en.md) | Copy | Frontend #1 / #2 i18n, QA FA/EN check |
| [`table-standard.md`](table-standard.md) | Standard | Frontend #1 shell + agents pilot, #2 adoption |
| [`topologies-design-spec.md`](topologies-design-spec.md) | Spec | Frontend #2, Backend layout/pending (alignment #150 merged) |
| [`tunnels-design-spec.md`](tunnels-design-spec.md) | Spec | Frontend #2, Backend start/stop/freshness (alignment #151 open) |
| [`typography-spacing-standard.md`](typography-spacing-standard.md) | Standard | Frontend #1 tokens, #2 adoption |
| [`ui-audit.md`](ui-audit.md) | Historical (phase 0) | — evidence only |
| [`visual-review-delta-2.md`](visual-review-delta-2.md) | Historical (latest status) | QA, Frontend #1 / #2 |
| [`visual-review-delta.md`](visual-review-delta.md) | Historical (status, superseded by delta 2) | QA, Frontend #1 / #2 |

Related, outside this folder:
[`../design-system-phase0.md`](../design-system-phase0.md) — Frontend #1
phase-0 map and shared-component proposal (baseline `ed54b43`, proposal
only). It overlaps the component inventory; see §7.

## 5. Open PRs at snapshot (4)

All base `dev` at `0114166`, non-draft, docs-only, rebased onto that
baseline; CI reruns on each push and its result is reported on the PR, not
frozen here. Mergeable state is a snapshot, not a merge verdict; QA and the
senior manager own that call.

| PR | Adds / edits | Execution owner after merge |
| --- | --- | --- |
| [#135](https://github.com/Dark-modem/quantum-panel/pull/135) | `feedback-toast-standard.md` (new) | Frontend #1 toast shell, #2 adoption |
| [#139](https://github.com/Dark-modem/quantum-panel/pull/139) | `status-badge-standard.md` (new) | Frontend #1 badge shell, #2 adoption |
| [#151](https://github.com/Dark-modem/quantum-panel/pull/151) | edits tunnels + cores/benchmark specs (D1–D12) | Frontend #2, Backend evidence |
| [#155](https://github.com/Dark-modem/quantum-panel/pull/155) | this index, `README.md` (new) | UI/UX (index upkeep) |

Merged since the previous snapshot of this index: #122 (modal), #132
(navigation), #146 (loading), #148 (search/filter), #150 (agents +
topologies D1–D12 alignment), #152 (visual-review delta 2) and #154
(empty/error); their rows now live in §4.

Suggested dependency order (for the manager's verdict, not decided here):
#151 before implementing from the tunnels and cores/benchmark specs,
because the merged spec text still carries pre-verdict open items (agents
and topologies were aligned by merged #150); #135 and #139 are independent
docs and can merge in any order. This index should merge last or be
updated after the others, otherwise §5 goes stale immediately.

## 6. Superseded and historical chain

- **Phase-0 audit** ([`ui-audit.md`](ui-audit.md)) → phase-1 gap reviews
  ([`dashboard-gap-review.md`](dashboard-gap-review.md),
  [`sections-gap-review.md`](sections-gap-review.md)) → P0/P1/P2 decisions →
  [`frontend-fix-queue.md`](frontend-fix-queue.md). The audit and gap reviews
  are evidence; do not implement from them directly.
- **Visual reviews** ([`dashboard-visual-review.md`](dashboard-visual-review.md),
  [`sections-visual-review.md`](sections-visual-review.md), code-read only,
  zero screenshots) → [`visual-review-delta.md`](visual-review-delta.md) →
  [`visual-review-delta-2.md`](visual-review-delta-2.md) (merged, #152).
  Only the latest delta describes current status; none of them is visual
  sign-off.
- [`design-standard.md`](design-standard.md) (phase 0) is refined topic by
  topic by the phase-2 standards in §3; where they differ in detail, the
  topic standard is the one to implement from, and the difference is
  flagged in §7 rather than resolved here.
- Section-spec "open items" that D1–D12 decided are superseded by
  [`open-design-decisions.md`](open-design-decisions.md) plus the alignment
  PRs: agents/topologies aligned by merged #150; tunnels and
  cores/benchmark still show the old wording until #151 merges.
- [`../design-system-phase0.md`](../design-system-phase0.md) is a proposal
  map; [`component-inventory.md`](component-inventory.md) is the later
  contract. The phase-0 map's baseline (`ed54b43`) predates `dev` `0114166`.

## 7. Conflicts and overlaps flagged (no new decision)

1. **D1–D12 vs merged specs.** Partly resolved: #150 merged, so the agents
   and topologies specs on `dev` carry the verdicts. The tunnels and
   cores/benchmark specs still contain pre-verdict open items until #151
   merges; implementers must read the decisions doc alongside those two
   specs until then.
2. **Component inventory vs topic standards.** The inventory's modal, table,
   form, filter, badge, and pager sections predate the dedicated standards
   (modal, table, form/validation and search/filter now merged; badge #139
   open). Detail-level differences are possible; §3 points to the topic
   standard, manager to confirm precedence.
3. **State wording overlap.** `state-copy-fa-en.md`, empty/error and
   loading standards (merged) vs feedback/toast (#135, open) all touch state
   text and presentation. Key ownership needs one pass after #135 merges.
4. **Status naming.** Section specs name statuses inline; the status/badge
   standard (#139, open) defines the shared set. Specs may need a wording
   pass after #139 merges.
5. **Search/filter vs table and specs.** The toolbar standard (merged,
   #148) overlaps the table standard's pager/filter rules and each spec's
   filter section.
6. **Navigation vs responsive.** The navigation shell (merged, #132) and
   the responsive standard both define sidebar/breakpoint behaviour; check
   the 640/1024 switches agree.
7. **Loading vs motion.** Skeleton/pulse timing appears in both the motion
   standard and the loading standard (both merged).
8. **Fix-queue counts are stale.** The queue predates the phase-2 standards
   and both deltas; its item status must be read through delta 2 (merged),
   and phase-2 gaps are not yet queued.
9. **Screenshot pack vs reality.** The pack plans 108 shots and
   `tests/ui_screenshots.py` implements the capture, but zero real
   screenshots have been taken (no Docker host run yet). No visual sign-off
   exists; QA owns the first real run.
10. **Dashboard has no single spec.** Dashboard truth is split across the
    gap review, fix queue, visual delta, and phase-1 acceptance. Flagged
    for a future dashboard spec if the manager wants one.
11. **Phase-0 map location.** `docs/design-system-phase0.md` sits outside
    `docs/design/`; moving it would break existing links, so it is indexed
    here instead. Manager to decide if it should move.
12. **Brand tokens.** `phase1-acceptance.md` records the sky-blue decision;
    `internal/panel/tokens.css` is what actually ships. If they ever
    diverge, code wins for rendering and the doc must be corrected.

## 8. Handover checklist

- [ ] Manager verdict + QA check on the 4 open PRs in §5; merge order per
      §5 dependency note.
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
