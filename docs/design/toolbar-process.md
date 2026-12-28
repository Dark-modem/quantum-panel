# Toolbar process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (toolbar anatomy, action grouping
and order, overflow behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs the
row of actions and controls that sits above or beside a surface
— search, filters, refresh, create, and the destructive or
session actions grouped with them — how those actions are
grouped, ordered, named, reached by keyboard, and folded away
when width runs out, in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no action, no
eligibility rule, and no endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[iconography](iconography-standard.md),
[empty and error state](empty-error-state-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Toolbar anatomy, grouping, order, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Toolbar component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Action meaning, eligibility, effect truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each toolbar action does — whether it is eligible, what it
changes, whether it is destructive, and when its effect lands.
UI/UX states how that truth is presented: which actions share a
group, in what order, under what name, and which of them may
fold into overflow. Presentation never invents an action, never
hides an ineligible action silently, and never demotes a
destructive action into an unlabelled cluster. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Toolbar surfaces on merged `dev` today

No toolbar component ships. The word names three local rows and
one dead rule: the terminal bar is the panel's only
`role="toolbar"` (`index.html:3455`), the method-catalog row is
`.ctun-toolbar` (`app.js:13398-13408`), the topology list row
is styled `.topo-list-toolbar` (`enterprise.css:1253`) but no
markup uses that class — the shipped row is `.topo-list-tools`
(`index.html:1690`), re-declared five more times down the
stylesheet (`enterprise.css:1351`, `1662`, `1697`, `1758`,
`1770`). Every other action row goes by another name and
another grammar: the agents and tunnels search/filter bar
`.mtb-tcbar` (`meshtabs.js:1326`, `2822`), the cores row
`.eng-tools` (`index.html:2083`), the error-log row `.ent-tools`
(`index.html:2575`), and the global topbar cluster `.acts`
(`index.html:1540`) — so one job, a row of actions over a
surface, has at least seven silhouettes and nothing in the
silhouette says which contract governs.

Grouping is by adjacency, not by statement. The terminal bar
puts nine actions in one flat run — Connect, the tunnel menu,
font smaller and larger, Search, Copy, Clear, Fullscreen, and
the danger Kill (`index.html:3455-3464`) — with no separator, no
named group, and no `aria-orientation`, so session, view, and
destructive actions read as one undifferentiated strip and Kill
sits one Tab past Fullscreen. The catalog row mixes one search,
five filter selects, and a Clear filters command
(`app.js:13398-13408`) with no group name at all; the agents and
tunnels bars put search, four filter dropdowns, and a bare `×`
clear (`meshtabs.js:1346`, `2835`) in one row whose only name is
each control's own label. `role="group"` exists elsewhere in
the panel — nineteen times in `index.html` — but no toolbar row
uses it, and no `role="separator"` appears anywhere, so the
grouping an operator sees is never the grouping assistive
technology is told.

Keyboard travel is one Tab stop per control, everywhere. No
toolbar implements roving tabindex or arrow-key travel; the
panel's only roving pattern is the Matrix family radio group
(`app.js:1939`), which is not a toolbar. A keyboard operator
crossing the terminal bar pays nine stops, the catalog row
seven, the topbar six (`index.html:1540-1567`), and there is no
Home or End to reach either end, no stated direction for
FA/RTL versus EN/LTR, and no way to skip a row whose actions
are irrelevant to the task. The one labelled toolbar therefore
promises the toolbar pattern by role and delivers none of its
keyboard behaviour.

Overflow is wrapping or disappearance, never a stated fold.
Every row wraps (`enterprise.css:213`, `1253`, `2577`, `2842`),
so at narrow width actions reflow into an order nobody declared
and the primary action can land rows below the filters it
creates for; the topbar instead hides Search and Refresh
outright at small width (`index.html:1356`), removing two
actions with no overflow control to reach them by. The panel's
only overflow affordance, the row-action kebab
(`meshtabs.js:1377`, `2851`), belongs to table rows, not
toolbars, and no toolbar states which actions may fold, which
must stay visible, or where a folded destructive action would
live. Geometry is likewise local: terminal buttons are 32px
(`enterprise.css:214`), topology buttons 36px
(`enterprise.css:1256`), the catalog row reaches the 44px touch
floor only under 700px (`enterprise.css:2626`), and the
agents/tunnels clear is a 28px `×` named only by a hover
`title` (`enterprise.css:2852`; `meshtabs.js:1346`) — below the
declared 32px `--ctl-icon` and 44px `--ctl-touch` floors
(`tokens.css:77-78`). `forced-colors` appears nowhere in the
ten panel files read, so group boundaries, the active filter,
and the danger action are unproven with colour removed.

Real strengths exist locally and are kept. The terminal bar is
labelled in words (`index.html:3455`) and its icon actions carry
`aria-label`s (`index.html:3458-3463`); the catalog Clear
filters is a named command in words, not a glyph
(`app.js:13407`); the error-log row pairs its filter with a
polite live count (`index.html:2575`); the topbar bell states
`aria-expanded` and `aria-controls` (`index.html:1548`); and
the primary create action sits in the section head, apart from
the filter row, on topologies and tunnels alike
(`index.html:1682`; `meshtabs.js:1323`). None of these is yet a
family contract the next toolbar inherits.

## 3. The toolbar contract

One toolbar family with named variants — section toolbar
(search, filters, and the section's primary action), surface
toolbar (actions over one card, table, or session), and global
topbar cluster — built once and consumed by every section. A
toolbar declares its groups, their order, and its overflow
rule; it does not write its own grouping grammar. The
`role="toolbar"` pattern is used only where its full keyboard
contract below is implemented; a row that cannot offer arrow
travel is a named group of ordinary controls, never a toolbar
in name only.

Actions are grouped by job and the grouping is stated. Session,
view, filter, create, and destructive actions are separate
named groups, announced as groups and separated visibly, with
the destructive group last and never adjacent to the primary
action without its separator. Order inside a group is fixed and
published — primary create first in its group, refresh beside
the surface it refreshes, clear beside the filters it clears —
and the same action keeps the same position in every section
that offers it. Search leads its row, filters follow in
Backend-published order, and a count of what the row currently
shows sits with the row, stated in words. An action that is
ineligible stays present and disabled with its reason
discoverable without hover; removal is reserved for actions
that do not exist for this operator at all, and the difference
is stated, never silent.

Every action is named in words. Icon-only actions carry a name
that states the action and its object — "clear all filters",
not `×` with a hover title — in the single copy system, with
the glyph decorative beside the name. Toggle actions state
their pressed state, menu actions state `aria-haspopup` and
`aria-expanded`, and the active filter is readable in words,
not colour alone. Each control meets the 32px fine-pointer and
44px touch floors as its own hit area at every width, not only
under a breakpoint.

Keyboard travel is one pattern. A toolbar is one Tab stop;
arrow keys move between actions in the stated direction for
FA/RTL and EN/LTR, Home and End reach the ends, and Tab leaves
the row. Focus is visible in both themes and every accent
preset, survives re-render of the surface below, and is never
dropped when an action disables itself or folds into overflow
while focused. A row that is not a toolbar keeps ordinary Tab
order and says so by its group name; the two patterns never mix
inside one row.

Overflow is a stated fold, never disappearance. When width
runs out, actions fold into a named overflow control in a
published priority order — secondary view actions first, the
primary create and any destructive action never — and the
overflow control states how many actions it holds. Wrapping is
allowed only where the wrapped order is the declared order and
the primary action stays in the first row. No action is hidden
by breakpoint with no way to reach it; what the topbar hides
today, it must fold or keep. A folded action keeps its name,
its disabled reason, and its confirmation grammar inside the
overflow menu.

Apply and consequence are explicit. A toolbar action that
restarts a service, drops connections, kills a session, or
moves traffic states that consequence beside the action or in
its confirmation, with focus on Cancel, never on the danger
action. An action in flight shows its pending state on itself,
announced, and cannot be fired twice; a failed action keeps
its place in the row with the failure stated inline or in the
feedback grammar, never by vanishing or by raw Backend text.
Background refresh never reorders the row, moves focus, or
changes an action's eligibility under the operator's hand
without stating the change.

Geometry is one token treatment for groups, separators,
actions, counts, and the overflow control in both themes and
every accent preset, with no page sideways scroll at the
acceptance widths 1440, 1024, 768, and 375 or at 200% zoom.
State survives in forced-colors system colours with words, not
colour alone: active filter, pressed toggle, disabled with
reason, pending, and destructive are each readable with colour
removed.

## 4. States on the toolbar surface

The five states reach the toolbar honestly. Empty is a surface
with nothing to act on: the row stays, its actions disabled
with the reason stated, and create — where the Backend offers
it — remains reachable. Loading reserves the row's final
geometry with actions unavailable and labelled unknown, never
a row that grows actions one by one. Error keeps the row in
place with the failed action named and retry reachable. A
stale surface behind the row is labelled with its Backend
timestamp beside the refresh action rather than dressed as
current, and no stale threshold is invented. Partial outcomes
— a row where some actions applied and others were rejected —
are labelled partial per action, never collapsed into a clean
success.

## 5. What this process forbids

- A section-local toolbar beside the shared family, or
  `role="toolbar"` without its full keyboard contract.
- Grouping by adjacency alone: no named groups, no separators,
  destructive actions flat beside view actions.
- An icon-only action named only by a hover `title`, or a bare
  `×` as the clear command.
- One Tab stop per action across a long row with no arrow
  travel, Home, or End, where the toolbar pattern is claimed.
- Overflow by silent wrapping into an undeclared order, or an
  action hidden by breakpoint with no overflow control.
- The primary create or a destructive action folded into
  overflow, or a folded action losing its name or reason.
- An ineligible action removed silently instead of disabled
  with its reason stated.
- A destructive or session-ending action with no stated
  consequence, or confirmation focus on the danger action.
- A background refresh reordering the row or moving focus.

## 6. Acceptance evidence

A toolbar change is accepted on evidence, not on one click:
every variant proving its named groups and published order
against the Backend-published action set, including the
destructive group last and separated; keyboard proof of one
Tab stop, arrow travel in FA/RTL and EN/LTR, Home and End, and
focus surviving re-render, disable, and fold; overflow proof at
the acceptance widths and 200% zoom that actions fold in the
published priority, the overflow control states its count, and
no action becomes unreachable; naming proof that every
icon-only action, toggle, and menu states its name and state in
words in the single copy system; eligibility proof that
ineligible actions stay present with reasons and pending
actions cannot double-fire; both themes, every accent preset,
and forced-colors with every state readable in words. Green CI
alone is not acceptance, and no tally moves without merged
evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Group names, action names, and overflow counts are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A toolbar inside that drawer keeps its
  groups, order, and focus intact across open and close; until
  the drawer lands, the page drill-in is recorded debt, and this
  document claims no drawer exists. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A toolbar whose
  destructive confirmation focuses the danger action, or whose
  pending action nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk action is hung off a toolbar and no toolbar
  control reorders a list by presentation judgement. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no surface behind a toolbar is aged or auto-refreshed from
  presentation judgement.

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
one number score. A toolbar change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one toolbar family with named variants,
C3 actions grouped and ordered by statement,
C4 every action named in words at the 32px/44px floors,
C5 one keyboard pattern with arrow travel,
C6 stated overflow fold, nothing unreachable,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, grouping, naming, keyboard, and
overflow checks are partial because no toolbar component ships
and the action row has at least seven local silhouettes — the
panel's only `role="toolbar"` (`index.html:3455`) with nine
flat actions and no arrow travel, `.ctun-toolbar`
(`app.js:13398`), a dead `.topo-list-toolbar` rule
(`enterprise.css:1253`) beside the shipped `.topo-list-tools`
(`index.html:1690`), `.mtb-tcbar` (`meshtabs.js:1326`, `2822`),
`.eng-tools` (`index.html:2083`), `.ent-tools`
(`index.html:2575`), and the topbar `.acts` cluster
(`index.html:1540`) — grouping by adjacency with no named
groups or separators, one Tab stop per action everywhere,
overflow by wrapping or by hiding Search and Refresh outright
(`index.html:1356`), and a 28px clear named only by hover
(`enterprise.css:2852`), while real strengths exist locally:
the labelled terminal bar with named icon actions
(`index.html:3455-3463`), the catalog Clear filters in words
(`app.js:13407`), the error-log live count (`index.html:2575`),
and the primary create apart from the filter row
(`index.html:1682`), while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TBR1 | Manager verdict adopting this toolbar process | Manager, UI/UX |
| TBR2 | One toolbar family: section, surface, topbar cluster | Frontend #1, QA |
| TBR3 | Published action set, eligibility, effect per toolbar | Backend, Frontend #1 |
| TBR4 | Named groups, separators, destructive group last | Frontend #1, UI/UX |
| TBR5 | Every action named in words at the 32px/44px floors | Frontend #1, UI/UX |
| TBR6 | One Tab stop, arrow travel, Home and End | Frontend #2, QA |
| TBR7 | Stated overflow fold with published priority | Frontend #2, UI/UX |
| TBR8 | Explicit consequence, pending state, no double-fire | Frontend #2, QA |
| TBR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TBR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next section head, filter row, session
bar, or topbar change so grouping, order, and overflow
semantics apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
