# Divider process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (divider and separator
presentation, grouping meaning, orientation and label
wording, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that separates one group of content or actions
from another — horizontal rules, vertical separators, menu
and toolbar dividers, labelled dividers, and resizable
splitters — and how the grouping on either side is declared.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Divider presentation, grouping wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared divider treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Grouping meaning, eligibility, splitter value semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each group contains, whether a boundary is meaningful or
decorative, and what a splitter value means; UI/UX states how
the boundary, its label, and its orientation are presented.
Neither may invent the other's half: presentation never
regroups, renames, or reorders what Backend published, and no
grouping meaning is derived from a line, a gap, or a local
guess.

## 2. Dividers on merged `dev` today

No divider component ships. In the ten panel files, `divider`,
`<hr`, and `role="separator"` appear nowhere, and the only
`aria-orientation` in the panel belongs to the navigation
tablists (`index.html:1511`, `1577`), not to any separator.
The word "separator" itself appears once, in a stylesheet
comment (`enterprise.css:2225`). No labelled divider, menu
separator, or resizable splitter exists, so whether a
boundary is announced, decorative, or invisible to assistive
technology is decided locally by whichever surface drew it.

Separation instead lives in neighbouring dialects. Vertical
separators are bare spans in three heights — 34px between the
back button and the identity, 22px between Edit and Delete,
and 16px in the topology legend — all 1px in `--ln2` and all
`aria-hidden` where they render (`enterprise.css:2227-2228`,
`2395`; `index.html:1737`, `1742`; `topology.js:902`), and the
first two simply vanish on narrow screens
(`enterprise.css:2253-2254`), so the grouping they drew is
neither announced nor preserved at small widths. Horizontal
separation is borrowed from component borders: table rows,
modal head and foot, palette head and foot, list rows, and
section sub-blocks each draw their own 1px `--ln` or `--ln2`
line (`enterprise.css:30-36`, `71`, `74`, `377`, `393`, `649`,
`671`, `1227-1230`, `1276-1277`), with last-child removal
restated per dialect, so the same boundary is a row rule in
one section, a card edge in another, and absent in a third.

The remaining separators are glyphs. Breadcrumb levels are
split by a chevron span that flips in LTR
(`app.js:330-353`; `enterprise.css:1901`, `2860-2861`), chart
tooltips join values with a middle dot (`app.js:3387-3388`,
`3445`), the ctunnel notice joins facts with an `aria-hidden`
dot (`app.js:13334`; `enterprise.css:2651`), and the link
strip has its own separator colour (`index.html:148`). Dashed
and dotted lines mean something else again — empty states,
legend state, a stopped wire (`enterprise.css:146`, `330`,
`641-643`, `705`, `3147`) — so line style carries state in one
place and mere separation in another. The line tokens
themselves are faint alpha washes (`tokens.css:216-218`,
`249-251`), and `forced-colors` appears nowhere in the ten
panel files, so no separator has a system-colour survival
story and a boundary that exists only as a 1px alpha line can
disappear without any group label taking its place.

## 3. The divider contract

- **A divider must earn its place.** A divider is allowed
  only where two real groups exist, Backend publishes what
  each group contains, and a manager verdict records why
  spacing and headings alone would misrepresent the
  grouping. Operational state, alerts, and errors are never
  separated into invisibility: a divider never hides,
  demotes, or quarantines required state, and the groups on
  both sides stay readable in words. Inventing a divider
  dialect per section, or borrowing a card border, row rule,
  or glyph as one, is forbidden.
- **One family, named variants.** A divider is exactly one
  of: horizontal (between stacked groups); vertical (between
  inline groups); labelled (a line carrying a group name in
  words); menu/toolbar (between action groups); or splitter
  (a resizable boundary with a published value). Each
  variant keeps one thickness, colour token, spacing rule,
  and orientation rule across sections; a 34px topology span,
  a 22px action span, and a 16px legend span are one family
  or they are not dividers. Tab, menu, or button naming is
  never borrowed for a static divider.
- **Grouping is stated in words.** Where a boundary is
  meaningful, each side is named by a heading, group label,
  or accessible name, never by the line alone; where it is
  purely decorative, the divider is hidden from assistive
  technology so it announces nothing. A meaningful separator
  that is not a heading carries `role="separator"` with its
  orientation, and a labelled divider's label is real text
  in the single copy system, in FA and EN alike, with Latin
  technical names in `<bdi>` under Q4. Removing the line
  never removes the grouping.
- **Orientation and direction agree.** A vertical divider
  separates inline groups and a horizontal divider separates
  stacked groups in FA/RTL and EN/LTR alike; the boundary
  follows logical order, never physical left/right, and a
  breadcrumb or inline glyph separator mirrors by direction
  rule, not by a second hardcoded glyph. When a layout
  stacks at narrow widths, a vertical divider becomes
  horizontal, becomes a labelled boundary, or is removed
  with its grouping restated in words — it never silently
  vanishes while the groups it separated remain.
- **Style never carries meaning alone.** Solid, dashed, and
  dotted dividers keep one declared meaning each across
  sections; a dashed line that means empty, stopped, or
  optional in one surface never means mere separation in
  another. Colour, thickness, and alpha are never the only
  signal that a boundary exists or that one side is
  disabled, dangerous, or secondary — that state is stated
  in words beside the group. A divider beside a destructive
  action group does not make the action safe, named, or
  confirmed.
- **Splitters are real controls.** A resizable splitter is
  focusable, named for the panes it resizes, states its
  value and limits in words, moves by keyboard in declared
  steps, and meets the 32px fine-pointer and 44px touch
  floors (`tokens.css:77-78`, `base.css:191-194`) even where
  the visible line is 1px. Dragging never hides required
  data, never traps focus, and never changes a value Backend
  did not publish; a static divider takes no tab stop, fires
  nothing, and never looks draggable.
- **Keyboard, touch, and zoom agree.** With no pointer at
  all, every splitter is reachable in logical order and
  operable without dragging; static dividers add no focus
  stop and no announcement beyond their declared grouping.
  Geometry holds at 1440/1024/768/375 and 200% zoom with no
  page horizontal scroll, no neighbouring data hidden, and
  no group boundary lost when lines wrap, stack, or are
  removed. Boundary, label, and focus survive forced-colors
  in system colours and words; under reduced-motion, any
  divider or splitter transition stills without removing
  the boundary signal.

## 4. Proposal gate

Every divider change is one record naming: the change class
(add, re-variant, re-label, re-orient, restyle, remove); why
spacing and headings alone would misrepresent the grouping;
the grouping semantics and eligibility as published by
Backend, including what a splitter value actually changes;
the variant; the surfaces and sections affected; the divider
and call-site denominator counted on merged `dev` before the
change, script-built separators and border-borrowed
boundaries included; grouping wording and orientation rule;
keyboard, touch, and direction behaviour; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
a divider to hide required state, or implying a grouping
Backend did not publish, is forbidden. No grouping meaning is
invented here; an unproven divider stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Divider proof, every change

Proof is per surface, never per divider in isolation, in FA
and EN, light and dark.

- With no pointer at all, every splitter is reachable in
  logical order, named for its panes, and operable by
  keyboard; static dividers take no focus and announce only
  their declared grouping.
- Each meaningful boundary names both sides in words or by
  heading; decorative dividers announce nothing; labelled
  dividers read their label once, in the single copy system.
- At narrow widths and 200% zoom, vertical dividers convert,
  label, or restate their grouping in words; no boundary
  silently vanishes while its groups remain, and no page
  horizontal scroll or neighbouring-data hiding appears.
- Solid, dashed, and dotted styles keep their one declared
  meaning; colour removal loses no boundary, group, or
  state, and a divider never substitutes for a destructive
  action's name or confirmation.
- Splitters state value and limits in words, meet the 32/44
  floors, and never hide required data at either extreme;
  static dividers never look draggable or pressable.
- In forced-colors, boundary, label, and focus survive in
  system colours and words; under reduced-motion, any
  transition stills without removing the boundary signal.
- FA/RTL and EN/LTR place groups, dividers, and labels in
  the same logical order, with inline glyph separators
  mirroring by rule.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never divider acceptance, and code reading alone
never passes a grouping or splitter item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected separators included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, grouping wording, and orientation effect
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared divider
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, grouping wording,
   and orientation change together, never the surface now
   and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across stacking, zoom, and
   splitter extremes; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Divider labels, group names,
  and splitter value wording are copy and follow the same
  rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A divider inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No divider change waives either gate; a
  destructive action beside a divider still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no group is labelled fresh,
  stale, or current from an invented age, and no
  bulk-selection divider pattern is introduced under D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one divider score. A divider change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 grouping stated in
words, C4 orientation and stacking rule declared, C5 line
style meaning and splitter behaviour named, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, grouping in words, orientation and
stacking, style meaning, and keyboard/touch/RTL/forced-colors
are partial because no divider ships while separation lives
in vertical-span, border-borrowed, and glyph dialects that
disagree on height, announcement, and narrow-width survival,
line style carries state in one place and separation in
another, and no forced-colors layer exists, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DVR1 | Manager verdict adopting this divider process | Manager, UI/UX |
| DVR2 | One divider family; retire local separator dialects | Frontend #1, UI/UX |
| DVR3 | Grouping in words; decorative dividers hidden once | Frontend #1, Backend |
| DVR4 | Orientation and stacking rule; no silent vanishing | Frontend #1, QA |
| DVR5 | Line-style meaning declared once across sections | Frontend #2, UI/UX |
| DVR6 | Labelled dividers in FA and EN under one copy system | UI/UX, Frontend #2 |
| DVR7 | Splitters are named, keyboard-operable real controls | Frontend #1, QA |
| DVR8 | Divider copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| DVR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DVR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next divider, separator, labelled
boundary, menu rule, or splitter change so grouping,
orientation, and style meaning apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
