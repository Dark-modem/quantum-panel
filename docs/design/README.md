# Quantum Panel — Design Documents Index and Handover Map

Owner of this index: Quantum UI Lead — UI/UX.
Baseline: `dev` at `4208e0c` (updated after the #135, #139, #151 and
#155 merges; #176, #177, #184 and #188 are open, see §5). This index is a map, not a new design
decision. Where documents overlap or disagree, the conflict is flagged in
§7 for the senior manager / UI/UX to resolve; nothing here silently
overrides an existing standard.

## 1. Snapshot and denominator

Counted from the live `docs/design/` listing on `dev` at `4208e0c`:

| Bucket | Count | Notes |
| --- | ---: | --- |
| Merged files in `docs/design/` | 37 | 36 design docs + this index (`README.md`, merged in #155) |
| Related merged doc outside the folder | 1 | [`../design-system-phase0.md`](../design-system-phase0.md), Frontend #1 proposal |
| Open PRs adding a new design doc | 3 | #176 (fix queue 2), #184 (RTL/theme review), #188 (dashboard spec) |
| Open PRs editing merged specs | 1 | #177 (status-vocabulary wording in the four section specs) |
| Total open related PRs | 4 | #176, #177, #184, #188; all base `dev`, none draft (this index-update PR not counted) |
| Distinct files in `docs/design/` after all open PRs merge | 40 | 37 merged + 3 open new; plus the 1 related doc outside the folder |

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
  empty/error, feedback/toast, status/badge — all merged).
- **Frontend #2:** your section spec first (topologies / tunnels /
  cores+benchmark), then table, form/validation, responsive, state copy.
  All four specs carry the D1–D12 alignment (#150 and #151 merged); the
  status-vocabulary wording pass #177 is still open.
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
| Forms, validation | [`form-validation-standard.md`](form-validation-standard.md) | [`feedback-toast-standard.md`](feedback-toast-standard.md) |
| Charts, topology graph | [`chart-graph-standard.md`](chart-graph-standard.md) | topologies spec, P0 decisions |
| Modal / dialog | [`modal-dialog-standard.md`](modal-dialog-standard.md) | P0 decisions, component inventory |
| Navigation shell | [`navigation-shell-standard.md`](navigation-shell-standard.md) | responsive standard |
| Feedback / toast | [`feedback-toast-standard.md`](feedback-toast-standard.md) | form/validation, state copy |
| Status / badge | [`status-badge-standard.md`](status-badge-standard.md) | section specs (wording pass #177 open) |
| Loading / skeleton | [`loading-skeleton-standard.md`](loading-skeleton-standard.md) | motion standard |
| Search / filter / toolbar | [`search-filter-toolbar-standard.md`](search-filter-toolbar-standard.md) | table standard, section specs |
| Empty / error states | [`empty-error-state-standard.md`](empty-error-state-standard.md) + [`state-copy-fa-en.md`](state-copy-fa-en.md) | section specs |
| State wording FA/EN | [`state-copy-fa-en.md`](state-copy-fa-en.md) | [`empty-error-state-standard.md`](empty-error-state-standard.md) |
| Agents | [`agents-design-spec.md`](agents-design-spec.md) (D1–D12 aligned, #150 merged) | P0/P1/P2 decisions |
| Topologies | [`topologies-design-spec.md`](topologies-design-spec.md) (D1–D12 aligned, #150 merged) | chart/graph standard |
| Tunnels | [`tunnels-design-spec.md`](tunnels-design-spec.md) (D1–D12 aligned, #151 merged) | P0 decisions |
| Cores, benchmark | [`cores-benchmark-design-spec.md`](cores-benchmark-design-spec.md) (D1–D12 aligned, #151 merged) | P0 decisions |
| Dashboard | gap review + fix queue + visual delta (single spec in open PR #188) | phase-1 acceptance |
| Open decisions D1–D12 | [`open-design-decisions.md`](open-design-decisions.md) | alignments #150 and #151 merged |
| Known defects / queue | [`frontend-fix-queue.md`](frontend-fix-queue.md) + delta 2 (fresh queue 2 in open PR #176) | [`visual-review-delta-2.md`](visual-review-delta-2.md) (latest merged status) |
| RTL / theme review | six-section review in open PR #184 | responsive, state copy, status/badge |
| Visual acceptance | [`screenshot-execution-pack.md`](screenshot-execution-pack.md) + `tests/ui_screenshots.py` | visual reviews (historical) |

## 4. Merged documents on `dev` (36 + this index)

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
| [`dashboard-visual-review.md`](dashboard-visual-review.md) | Historical | Frontend #1, QA |
| [`design-standard.md`](design-standard.md) | Standard (phase 0) | Frontend #1 / #2 |
| [`empty-error-state-standard.md`](empty-error-state-standard.md) | Standard | Frontend #1 state shells, #2 adoption |
| [`feedback-toast-standard.md`](feedback-toast-standard.md) | Standard | Frontend #1 toast shell, #2 adoption (merged #135) |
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
| [`status-badge-standard.md`](status-badge-standard.md) | Standard | Frontend #1 badge shell, #2 adoption (merged #139) |
| [`table-standard.md`](table-standard.md) | Standard | Frontend #1 shell + agents pilot, #2 adoption |
| [`topologies-design-spec.md`](topologies-design-spec.md) | Spec | Frontend #2, Backend layout/pending (alignment #150 merged) |
| [`tunnels-design-spec.md`](tunnels-design-spec.md) | Spec | Frontend #2, Backend start/stop/freshness (alignment #151 merged) |
| [`typography-spacing-standard.md`](typography-spacing-standard.md) | Standard | Frontend #1 tokens, #2 adoption |
| [`ui-audit.md`](ui-audit.md) | Historical (phase 0) | — evidence only |
| [`visual-review-delta-2.md`](visual-review-delta-2.md) | Historical (latest status) | QA, Frontend #1 / #2 |
| [`visual-review-delta.md`](visual-review-delta.md) | Historical (status, superseded by delta 2) | QA, Frontend #1 / #2 |

This index itself, `README.md`, merged in #155, is the 37th file in the
folder and is not a design standard.

Related, outside this folder:
[`../design-system-phase0.md`](../design-system-phase0.md) — Frontend #1
phase-0 map and shared-component proposal (baseline `ed54b43`, proposal
only). It overlaps the component inventory; see §7.

## 5. Open PRs at snapshot (4)

All base `dev` at `4208e0c`, non-draft, docs-only. CI reruns on each push
and its result is reported on the PR, not frozen here. Mergeable state is
a snapshot, not a merge verdict; QA and the senior manager own that call.

| PR | Adds / edits | Execution owner after merge |
| --- | --- | --- |
| [#176](https://github.com/Dark-modem/quantum-panel/pull/176) | `frontend-fix-queue-2.md` (new, 55 items) | Frontend #1 / #2 by item, QA verification |
| [#177](https://github.com/Dark-modem/quantum-panel/pull/177) | status-vocabulary wording in the four section specs | Frontend #1 / #2 i18n wording |
| [#184](https://github.com/Dark-modem/quantum-panel/pull/184) | `six-section-rtl-theme-review.md` (new, R1–R18) | Frontend #1 / #2 by item |
| [#188](https://github.com/Dark-modem/quantum-panel/pull/188) | `dashboard-spec.md` (new, pending) | Frontend #1, Backend evidence for open questions |

Merged since the previous snapshot of this index: #135 (feedback/toast),
#139 (status/badge), #151 (tunnels + cores/benchmark D1–D12 alignment) and
#155 (this index); their rows now live in §4 and their task branches were
deleted after the merges were verified. The dashboard spec #188 is
pending, not merged; dashboard truth on `dev` is still the gap review,
fix queue and visual delta until it merges.

Suggested dependency order (for the manager's verdict, not decided here):
#177 after #139 (already merged, so no blocker); #176 and #184 before the
Frontend fix waves they queue; #188 independent of the other three. This
index should be updated again after each of them merges, otherwise §5
goes stale immediately.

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
  PRs: agents/topologies aligned by merged #150, tunnels and
  cores/benchmark by merged #151. Status wording in the specs is being
  aligned to the merged status/badge standard by open PR #177.
- [`../design-system-phase0.md`](../design-system-phase0.md) is a proposal
  map; [`component-inventory.md`](component-inventory.md) is the later
  contract. The phase-0 map's baseline (`ed54b43`) predates `dev` `4208e0c`.

## 7. Conflicts and overlaps flagged (no new decision)

1. **D1–D12 vs merged specs.** Resolved by events: #150 and #151 merged,
   so all four section specs on `dev` carry the verdicts. No manager
   verdict is recorded here beyond those merges.
2. **Component inventory vs topic standards.** The inventory's modal, table,
   form, filter, badge, and pager sections predate the dedicated standards
   (modal, table, form/validation, search/filter and status/badge now
   merged). Detail-level differences are possible; §3 points to the topic
   standard, manager to confirm precedence — still awaiting verdict.
3. **State wording overlap.** `state-copy-fa-en.md`, empty/error, loading
   and feedback/toast standards (all merged) touch state text and
   presentation. Key ownership still needs one pass; awaiting verdict.
4. **Status naming.** The status/badge standard merged (#139); the spec
   wording pass is open PR #177. Resolved by events only once #177 merges.
5. **Search/filter vs table and specs.** The toolbar standard (merged,
   #148) overlaps the table standard's pager/filter rules and each spec's
   filter section.
6. **Navigation vs responsive.** The navigation shell (merged, #132) and
   the responsive standard both define sidebar/breakpoint behaviour; check
   the 640/1024 switches agree.
7. **Loading vs motion.** Skeleton/pulse timing appears in both the motion
   standard and the loading standard (both merged).
8. **Fix-queue counts are stale.** The merged queue predates the phase-2
   standards; read it through delta 2. The fresh queue 2 (55 items) is
   open PR #176, not yet the merged queue.
9. **Screenshot pack vs reality.** The pack plans 108 shots and
   `tests/ui_screenshots.py` implements the capture, but zero real
   screenshots have been taken (no Docker host run yet). No visual sign-off
   exists; QA owns the first real run.
10. **Dashboard has no single spec on `dev`.** The dashboard spec is open
    PR #188 (pending); until it merges, dashboard truth is split across
    the gap review, fix queue, visual delta, and phase-1 acceptance.
11. **Phase-0 map location.** `docs/design-system-phase0.md` sits outside
    `docs/design/`; moving it would break existing links, so it is indexed
    here instead. Manager to decide if it should move.
12. **Brand tokens.** `phase1-acceptance.md` records the sky-blue decision;
    `internal/panel/tokens.css` is what actually ships. If they ever
    diverge, code wins for rendering and the doc must be corrected.

## 8. Handover checklist

- [ ] Manager verdict + QA check on the 4 open PRs in §5 (#176, #177,
      #184, #188); merge order per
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
