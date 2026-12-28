# Quantum Panel — Open Design Decisions (Phase 2)

Status: **decided 2026-12-28 by the senior manager.** This
document collects every explicit open item from the four
phase-2 section specs —
[`agents-design-spec.md`](./agents-design-spec.md) §9 (PR #83),
[`topologies-design-spec.md`](./topologies-design-spec.md) §10
(PR #84), [`tunnels-design-spec.md`](./tunnels-design-spec.md)
§9 (PR #89), and
[`cores-benchmark-design-spec.md`](./cores-benchmark-design-spec.md)
§13 (PR #93). Those PRs were open and unmerged when this list
was authored, on upstream `dev` `f44a535`; the file links
resolve once they merge, in whatever order the senior manager
sets. Each item below keeps its options, UI/UX recommendation,
implementation impact, and decision owner for the record, and
now carries the senior manager's verdict. All twelve verdicts
adopt the UI/UX recommendation; where a verdict names a value
that still needs Backend/QA evidence (D3, D12) or Backend
semantics (D9, D11), no value or behaviour is invented here —
implementation waits for that evidence. The owning spec
sections are updated when those specs merge or in a follow-up;
until then this document is the decision record and the specs'
"until decided" lines are superseded by the verdicts below.

Count: 17 open items across the four specs, deduplicated to
12 below — bulk actions (D1), pending threshold (D2), and
benchmark freshness (D3) each recur in several specs and are
decided once, then applied everywhere they appear.

## D1. Bulk actions (agents, tunnels, cores/benchmark)

**Verdict (2026-12-28, senior manager): (a) — no bulk actions in phase 2.**

Sources: agents §9.1 (#83), tunnels §9 (#89),
cores-benchmark §13 (#93). Multi-select delete/restart
(agents), delete/weight (tunnels), install/update several
cores or run all benchmark methods (cores/benchmark). No
decision in #60/#63/#66 and no fix-queue item in #75;
cores §2 explicitly forbids install-all until decided, in
line with the ctunnel-first, one-by-one addition rule.

- Options: (a) no bulk actions in phase 2; (b) bulk delete
  only, with one danger confirmation listing the selection;
  (c) full bulk set per section, including install/run-all.
- Recommendation: (a) for phase 2, revisit after sign-off.
  Reason: selection state, partial-failure reporting, and
  per-row disabled reasons (U4) multiply every state in #77
  across three sections before the single-row flows are even
  screenshot-verified; install-all also contradicts the
  incremental-core rule.
- Implementation impact: (a) zero new UI; (b) checkbox
  column, selection bar, bulk confirm modal, partial-failure
  copy in FA/EN; (c) additionally batch API semantics,
  progress aggregation, and a new pending model — Backend
  work, not UI-only.
- Owner: senior manager (scope), then UI/UX for the pattern
  if approved.

## D2. Pending threshold (agents, topologies, cores/benchmark)

**Verdict (2026-12-28, senior manager): (c) — Backend owns the pending transition; no UI threshold.**

Sources: agents §9.4 (#83), topologies §10.3 (#84),
cores-benchmark §13 (#93). How long provisioning (agents),
link probing (topologies), or a core install / benchmark run
stays "pending" before the UI escalates to error, degraded,
or a stuck warning. All three specs currently show pending
until the API reports otherwise.

- Options: (a) one shared threshold for all three;
  (b) per-surface thresholds (provisioning, probing,
  install/run); (c) no UI threshold — backend owns the
  transition and the UI only renders API state.
- Recommendation: (c), with (b) values defined backend-side
  if the API needs them. Reason: the three operations have
  unrelated durations, and a UI-side timer would contradict
  the API state the moment they disagree; the #77 pending
  copy already covers the waiting state honestly.
- Implementation impact: (c) none in UI beyond rendering the
  reported state; (a)/(b) in UI means timers, clock-skew
  handling, and error copy that may fire on healthy slow
  operations.
- Owner: senior manager with Backend; UI/UX only renders the
  outcome.

## D3. Benchmark result freshness (tunnels, cores/benchmark)

**Verdict (2026-12-28, senior manager): (c) — visible "stale" style instead of suppression; the exact age limit comes only from Backend/QA evidence (no invented value), and the run timestamp is required in the payload.**

Sources: tunnels §9 (#89), cores-benchmark §13 (#93). How
old a benchmark run may be before the tunnels suggestion
chip (§4.1 of #89) is suppressed and a measured row stops
feeding the recommendation. Until decided, the chip always
shows run age and never auto-applies.

- Options: (a) fixed age limit (e.g. 24 h / 7 d), chip
  suppressed past it; (b) no limit, age always shown, user
  judges; (c) age limit plus a visible "stale" style instead
  of suppression.
- Recommendation: (c) with a manager-set limit. Reason: a
  stale-but-visible suggestion with its age is more honest
  than silent disappearance, and matches the four-state
  benchmark model (#60) where unmeasured is shown, not
  hidden.
- Implementation impact: (a)/(c) need the run timestamp in
  the tunnels payload (may already exist — Backend to
  confirm) and one stale style + copy key; (b) zero.
- Owner: senior manager (limit value), UI/UX (stale style).

## D4. Sortable columns (agents)

**Verdict (2026-12-28, senior manager): (a) — fixed default order, no sortable columns.**

Source: agents §9.2 (#83). Acceptance §4.1 does not require
sorting; the spec fixes default order (status, then name)
and pre-writes the `aria-sort` rules if sorting is added.

- Options: (a) no sorting, fixed default order; (b) sortable
  name/status/last-seen only; (c) all columns sortable.
- Recommendation: (a) for phase 2. Reason: pager + filter +
  search already cover finding an agent; sorting adds
  server/client ordering ambiguity to every screenshot state
  for marginal gain at expected fleet sizes.
- Implementation impact: (b)/(c) need a defined sort API or
  full-list client sort, `aria-sort` wiring, and RTL arrow
  mirroring; (a) none.
- Owner: senior manager; default order confirmation is
  UI/UX's either way.

## D5. Agent detail surface (agents) — amended by DD1

**Verdict (2026-12-28, senior manager, DD1 option B): D5 is
formally amended from dialog-only to an inline-end detail
drawer for agent detail; no separate agent detail page.**
Dialogs remain only for confirmation and bounded forms.
This is a decision, not an implementation claim: the shipped
page drill-in does not yet conform.

Source: agents §9.3 (#83), detail drawer/dialog UX (#305),
agents spec alignment (#309). The drawer preserves list
context with pinned header/footer, focus entry, layered
Escape, and return of focus to the opening row control.

- Superseded: the earlier D5(a) dialog-only verdict of
  2026-12-28. Its intent — no separate page, one surface —
  is preserved; the surface is now the drawer, not a dialog.
- Options considered at DD1: (A) literal dialog-only;
  (B) inline-end drawer, amending D5; (C) keep the page,
  amending D5. Option B was approved.
- Implementation impact: one drawer shell on the unified
  modal tokens; agent detail connects to it; the page
  drill-in is removed once the drawer ships.
- Ownership: Frontend #1 owns both the drawer shell and
  the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections.

## D6. Graph layout algorithm (topologies)

**Verdict (2026-12-28, senior manager): (a) — force-directed layout; any node cap is set from a large-topology fixture, not assumed.**

Source: topologies §10.1 (#84). Force-directed vs layered
layout and node-overlap rules at high member counts; no
decision in #60/#63. The spec's fixed heights (240/200/180)
and token colours stand either way.

- Options: (a) force-directed with collision spacing;
  (b) layered by role/tier; (c) force-directed up to a node
  cap, then clustered/aggregated nodes.
- Recommendation: (a) with a large-topology fixture deciding
  the cap question before any large-graph acceptance claim.
  Reason: mesh topologies have no natural tiers, so layered
  layout would invent hierarchy the data does not have.
- Implementation impact: layout engine choice is Frontend
  #2 work; (c) additionally needs aggregation UI and
  drill-in interaction design from UI/UX.
- Owner: senior manager, on a joint UI/UX + Frontend #2
  proposal with fixture evidence.

## D7. Inline link-weight editing (topologies)

**Verdict (2026-12-28, senior manager): (a) — link weights edited in the wizard only.**

Source: topologies §10.2 (#84). Weights are read-only in
detail (§4) and edited in the wizard (§5); inline editing
from detail is undecided.

- Options: (a) wizard-only as specified; (b) inline edit in
  the detail member/link list; (c) inline edit on the graph
  edge itself.
- Recommendation: (a) for phase 2. Reason: weight changes
  affect routing; keeping them inside the wizard keeps the
  review/confirm step, and (c) is a keyboard-accessibility
  problem the graph spec (§9 of #84) does not yet solve.
- Implementation impact: (b) inline field + validation (A4
  pattern) + save/pending states per row; (c) graph
  interaction rework; (a) none.
- Owner: senior manager.

## D8. Topology templates/presets (topologies)

**Verdict (2026-12-28, senior manager): (a) — no topology templates/presets.**

Source: topologies §10 item 4 (#84). No fix-queue item and no
decision; out of phase-2 scope until decided.

- Options: (a) no templates in phase 2; (b) a small fixed
  preset set in the create wizard; (c) user-saved templates
  from existing topologies.
- Recommendation: (a). Reason: presets are product content,
  not design pattern; inventing them in UI/UX would smuggle
  in routing opinions nobody approved.
- Implementation impact: (b) preset definitions (product/
  Backend) plus wizard step UI; (c) storage, naming, and
  lifecycle UI; (a) none.
- Owner: senior manager with product; UI/UX designs the
  picker only if approved.

## D9. Tunnel start/stop row actions (tunnels)

**Verdict (2026-12-28, senior manager): (b) — start/stop only in the row overflow menu, and only if real Backend semantics exist; otherwise the actions are not shown at all.**

Source: tunnels §9 (#89). Not in the P0 nine-column action
set (#60 decision 3). If added, they join §4.3 of #89
(overflow rule, U4 disabled reason).

- Options: (a) no start/stop in UI; (b) start/stop in the
  row overflow menu; (c) a visible toggle in the status
  column.
- Recommendation: (b), if Backend semantics exist. Reason:
  lifecycle control belongs next to the tunnel it controls,
  but a visible toggle (c) invites accidental stops; the
  overflow menu plus danger confirmation matches delete.
- Implementation impact: Backend API semantics first
  (idempotency, pending state, error copy); UI then reuses
  §4.3 patterns. Without the API decision, UI work is
  blocked, not merely undesigned.
- Owner: senior manager with Backend; UI/UX after semantics
  are fixed.

## D10. Traffic window choice (tunnels)

**Verdict (2026-12-28, senior manager): (a) — fixed 7d/30d traffic windows.**

Source: tunnels §9 (#89). 7d/30d columns are fixed by P0
decision 3 (#60); a user-selectable window is out of scope
in the spec.

- Options: (a) fixed 7d/30d as decided; (b) selectable
  window replacing both columns; (c) selectable window in
  addition, columns unchanged.
- Recommendation: (a). Reason: two fixed windows are
  comparable across screenshots, exports, and support
  conversations; a selector makes every traffic number
  context-dependent for little operational gain.
- Implementation impact: (b)/(c) need parameterised traffic
  API, persisted preference, and column-header state in
  FA/EN; (a) none.
- Owner: senior manager (reopens a P0 decision, so not a
  UI/UX-only call).

## D11. Uninstall core (cores)

**Verdict (2026-12-28, senior manager): (b) — uninstall for non-ctunnel cores only, with danger confirmation, after Backend removal semantics are clear; ctunnel is excluded.**

Source: cores-benchmark §13 (#93). Whether uninstall is
offered at all, and its confirmation copy; §5 of #93 only
fixes styling if it exists. ctunnel-first ordering and
one-by-one addition stand either way.

- Options: (a) no uninstall in UI; (b) uninstall for
  non-ctunnel cores with danger confirmation; (c) uninstall
  for all cores including ctunnel.
- Recommendation: (b). Reason: removing an unused core is
  legitimate housekeeping, but ctunnel is the bootstrap
  core the whole section is ordered around; offering its
  removal invites bricking the panel's own connectivity.
- Implementation impact: Backend removal semantics and
  dependency checks (tunnels using the core) first; UI adds
  one danger-confirm flow and FA/EN copy. (c) additionally
  needs a recovery story nobody has specified.
- Owner: senior manager with product/Backend.

## D12. Health-check cadence and staleness (cores)

**Verdict (2026-12-28, senior manager): (b) — fixed health-check cadence with a visible stale style; cadence/threshold values come from Backend evidence.**

Source: cores-benchmark §13 (#93). Cadence and staleness
threshold for the §2 health line in #93; the four-state
status mapping (C2) stands either way.

- Options: (a) fixed cadence, health line shows last-check
  age; (b) fixed cadence plus a stale style past a
  threshold; (c) on-demand check only, no background cadence.
- Recommendation: (b). Reason: same honesty principle as
  D3 — show the age and mark staleness rather than silently
  presenting old health as current.
- Implementation impact: cadence is Backend/scheduler work;
  UI needs the last-check timestamp in the payload and one
  stale style + copy key, shared with D3 if both approved.
- Owner: senior manager with Backend (values), UI/UX
  (presentation).

## Decision log

| ID | Verdict | Date | Decided by | Specs updated |
|---|---|---|---|---|
| D1 | (a) no bulk actions in phase 2 | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D2 | (c) Backend owns pending transition, no UI threshold | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D3 | (c) stale style, limit from Backend/QA evidence | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D4 | (a) fixed order, no sorting | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D5 | amended by DD1 (option B): inline-end detail drawer, no separate page; dialog only for confirmation/bounded forms | 2026-12-28 | senior manager | #305 detail drawer UX, #309 agents spec; this PR aligns this log |
| D6 | (a) force-directed, cap via large-topology fixture | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D7 | (a) wizard-only weight editing | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D8 | (a) no topology templates | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D9 | (b) start/stop in overflow only if Backend semantics exist | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D10 | (a) fixed 7d/30d windows | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D11 | (b) uninstall non-ctunnel cores only, danger confirmation | 2026-12-28 | senior manager | pending — on spec merge or follow-up |
| D12 | (b) fixed cadence + stale style, values from Backend evidence | 2026-12-28 | senior manager | pending — on spec merge or follow-up |

The owning spec sections (#83, #84, #89, #93) still carry
their "until decided" wording because those PRs are unmerged;
they are updated when they merge or in a follow-up PR, so
this list and the specs never disagree once landed. Until
then, the verdicts above govern and the recommendations are
superseded by them. D5 was later amended by DD1 (option B,
inline-end drawer) as recorded in §D5 and the log above;
the evidence conditions in D3, D9, D11, and D12 stand.
