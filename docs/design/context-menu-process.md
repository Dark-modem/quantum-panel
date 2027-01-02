# Context menu process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (context-menu anatomy, trigger
and item naming, action grouping and order, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every menu that carries the actions of one object — a row, a
card, a node, or a surface — whether it opens from a kebab
button, an overflow control, a right-click, a long press, or
the keyboard: how its trigger is named, which actions it may
hold, how ineligible actions are stated, how it is travelled
by keyboard and touch, where it opens, and how it closes, in
FA/RTL and EN/LTR, both themes, forced-colors, narrow width,
and zoom. It changes no action, no eligibility rule, and no
endpoint, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[table](table-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[responsive layout](responsive-layout-standard.md),
[iconography](iconography-standard.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Menu anatomy, naming, grouping, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Menu component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Action meaning, eligibility, effect truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each menu action does — whether it is eligible for this
object, what it changes, whether it is destructive, and when
its effect lands. UI/UX states how that truth is presented:
which actions share the menu, in what order, under what name,
and how an ineligible action explains itself. Presentation
never invents an action, never hides an ineligible action
silently, and never lets a destructive action borrow the
silhouette of a harmless one. A design token is never a
credential token; server and credential-token matters stay
with DevOps.

## 2. Context-menu surfaces on merged `dev` today

No context-menu component ships, and no right-click menu
exists at all: `contextmenu` appears nowhere in the ten panel
files read, so the browser's own menu is the only right-click
surface and no object offers its actions there. What ships
instead is two kebab dialects that share a glyph and nothing
else. The topology row carries the panel's only
`role="menu"` (`topology.js:1482`): a trigger with
`aria-haspopup="menu"`, `aria-expanded`, and an `aria-label`,
opening View, Activate or Deactivate, and Delete as
`role="menuitem"` rows. The agents and tunnels rows carry a
second dialect (`meshtabs.js:1377`, `2851`): the same
three-dot button toggling a pop of icon buttons, with no
`aria-haspopup`, no `aria-expanded`, no `aria-controls`, and
no menu or menuitem role anywhere, so assistive technology is
told a button was pressed and nothing opened.

The two dialects also disagree about when a menu exists. Both
are narrow-width substitutes for inline actions: the topology
menu hides at 800px and wider on a fine pointer while inline
View, Edit, and Delete appear (`enterprise.css:1325`), and
the agents/tunnels kebab appears only at 760px and narrower
while its pop is `display:contents` — the same buttons inline
— above that width (`enterprise.css:2760-2764`). The action
set changes with the silhouette: the topology menu omits Edit,
which the inline row offers, and adds Activate/Deactivate,
which the inline row does not, so which actions an operator
can reach depends on viewport width and pointer type, stated
nowhere. Neither trigger names its object: the topology
trigger is labelled "Tunnel actions" on a topology row
(`topology.js:1482`) and the agents/tunnels trigger is a
generic "more actions", so a screen-reader operator tabbing a
table hears the same name on every row.

Eligibility is stated in the weakest channel each dialect has.
A managed topology's power and delete items are disabled with
the reason only in a hover `title` (`topology.js:1430-1436`,
`1482`), unreachable by touch and unannounced to assistive
technology; a topology with bound tunnels keeps Delete
enabled under a hover notice. The agents row keeps its delete
button permanently disabled with the no-removal reason in
`title` and `aria-label` (`meshtabs.js:2851` area), while the
tunnels row's delete is live — the same trash glyph meaning
"never", "not yet", and "now" in three rows. Inside the
agents/tunnels pop the items are icon-only buttons named by
hover `title` alone, so the opened menu is a column of glyphs
whose names exist only for a hovering pointer. No menu groups
its actions: the topology menu runs View, power, and the
danger Delete in one flat list with no separator, and no
`role="separator"` or named group appears in either dialect.

Keyboard travel is promised by one dialect and delivered by
neither. Opening the topology menu moves no focus into it,
and no arrow-key, Home, End, or type-ahead handling exists;
its items are ordinary Tab stops in a pop that Escape or an
outside click closes (`topology.js:3041-3062`, `3090-3091`),
with no stated focus return. The agents/tunnels pop has no
Escape handling of its own at all: it closes on the next
click anywhere (`meshtabs.js:3970-3990`), so a keyboard
operator who opens it must Tab through icon buttons whose
names are hover text. Geometry is local in the same way: the
topology kebab is a fixed 28px (`enterprise.css:1329-1330`),
below the declared 32px `--ctl-icon` and 44px `--ctl-touch`
floors (`tokens.css:77-78`), and its menu items declare
padding but no minimum height (`enterprise.css:1338-1339`);
the agents/tunnels actions do take the token size
(`enterprise.css:2742`) and the coarse-pointer token lift
(`base.css:195`). `forced-colors` appears nowhere in the ten
panel files read, so the open state, the danger item, and the
disabled reason are unproven with colour removed.

Real strengths exist locally and are kept. The topology menu
clamps its fixed pop inside the real containing block and
flips above the trigger when space runs out, in RTL as in LTR
(`topology.js:3048-3061`); opening one menu closes the others
and resets every `aria-expanded` (`topology.js:294-297`); a
background refresh refuses to repaint while a menu is open,
so the pop is never wiped under the operator's hand
(`topology.js:3130`); the agents pop likewise opens upward
near the table foot (`meshtabs.js:3980-3989`); and power and
delete route through a named confirmation before touching
live tunnels (`topology.js:298-317`). None of these is yet a
family contract the next menu inherits.

## 3. The context-menu contract

One context-menu family with named variants — row menu,
card or node menu, and surface overflow menu — built once and
consumed by every section. A menu declares its trigger, its
action set, and its grouping; it does not write its own
opening grammar. The `role="menu"` pattern is used only where
its full keyboard contract below is implemented; a pop that
cannot offer arrow travel is a named group of ordinary
controls, never a menu in name only. Right-click and long
press, if a manager verdict ever adds them, open the same
menu with the same actions as the visible trigger — a menu
reachable only by right-click or long press is forbidden,
because it is undiscoverable by keyboard and touch.

The trigger names its object and its state. Every trigger
carries `aria-haspopup="menu"`, a truthful `aria-expanded`,
and a name in words that states whose actions these are —
"actions for {name}", never a generic "more" repeated down a
table and never another object's noun. The trigger meets the
32px fine-pointer and 44px touch floors as its own hit area
at every width, and the same action set is reachable at every
width and pointer type: folding inline actions into the menu
at narrow width is a stated fold of the same set, never a
different set, and no action exists only inline or only in
the menu unless that difference is itself the published rule.

Actions are grouped by job and the grouping is stated. View
and inspect actions first, state-changing actions next, the
destructive group last behind a visible separator, in a fixed
published order that is the same in every section offering
the action. Every item is named in words with its object
where the object could be mistaken, in the single copy
system, with any glyph decorative beside the name; an
icon-only item named by hover `title` is not a menu item.
Toggle items state their checked state, submenu items state
`aria-haspopup` and `aria-expanded`, and a shortcut, where
one truly exists, is stated beside the item and works.

Eligibility is honest and discoverable without hover. An
action that exists for this object but is not eligible now
stays present and disabled with its reason stated in words
beside the item, reachable by touch and announced to
assistive technology; removal is reserved for actions that do
not exist for this operator or object at all, and the
difference is stated, never silent. Disabled, pending,
loading, and unknown are four different states with four
different words: an action whose eligibility has not loaded
is labelled unknown, never rendered disabled as if refused,
and a permanently unavailable action says so once, in words,
rather than posing as a live control in every row.

Keyboard travel is one pattern. Opening the menu moves focus
to the first eligible item; arrow keys move between items,
skipping disabled ones, Home and End reach the ends,
type-ahead reaches an item by its name, and Escape closes the
menu and returns focus to the trigger. Tab closes the menu
and moves on; it never strands focus inside a hidden pop.
Focus is visible in both themes and every accent preset, and
a background refresh never closes, reorders, or re-renders an
open menu under the operator's hand — where the underlying
object changes, the menu states the change or closes with
focus returned, never silently swaps its items.

Placement is stated and safe. The menu opens beside its
trigger, flips when space runs out, clamps inside the
viewport and its containing block, and never covers its own
trigger or the object it acts on where that can be avoided;
in FA/RTL it mirrors by logical direction, not by a second
hand-tuned offset. At narrow width and 200% zoom the menu
stays reachable whole, with no page sideways scroll at the
acceptance widths 1440, 1024, 768, and 375, and every item
keeps the 32px/44px floors as its own hit area.

Apply and consequence are explicit. A destructive or
traffic-moving item states that consequence in its
confirmation, with focus on Cancel, never on the danger
action, and the confirmation names the object. An action in
flight shows its pending state on itself or its trigger,
announced, and cannot be fired twice from a reopened menu; a
failed action is reported in the feedback grammar with the
object named, never by raw Backend text and never by the menu
simply vanishing. Tunnel start and stop appear in a menu only
where real Backend semantics exist, per D9; where they do not,
the item is absent, not decorative.

Geometry is one token treatment for trigger, pop, items,
separators, and disabled reasons in both themes and every
accent preset. State survives in forced-colors system colours
with words, not colour alone: open trigger, focused item,
checked item, disabled with reason, pending, and destructive
are each readable with colour removed.

## 4. States on the menu surface

The five states reach the menu honestly. Empty is an object
with no actions: no trigger is rendered, or the trigger opens
a menu that says in words that no actions are available and
why — never an empty pop. Loading reserves the trigger's
final geometry with eligibility labelled unknown, never a
menu whose items arrive one by one. Error keeps the trigger
in place with the failed action named and retry reachable.
A stale object behind the menu is labelled with its Backend
timestamp in the surface, and no stale threshold is invented;
the menu never presents yesterday's eligibility as current.
Partial outcomes — an action that applied to some targets
and was rejected for others — are labelled partial with the
failed targets named, never collapsed into a clean success.

## 5. What this process forbids

- A section-local menu beside the shared family, or
  `role="menu"` without its full keyboard contract.
- A menu reachable only by right-click or long press, with no
  visible trigger carrying the same actions.
- A trigger that does not name its object, or states
  `aria-expanded` untruthfully or not at all.
- An action set that changes silently with viewport width or
  pointer type.
- An icon-only item named only by a hover `title`.
- An ineligible action removed silently, or disabled with its
  reason only in a hover `title`.
- Destructive items flat beside view items with no separator,
  or confirmation focus on the danger action.
- Opening a menu without moving focus in, or closing it
  without returning focus to the trigger.
- A background refresh closing, reordering, or re-rendering an
  open menu under the operator's hand.
- A trigger or item below the 32px/44px floors.

## 6. Acceptance evidence

A context-menu change is accepted on evidence, not on one
click: every variant proving its trigger names its object and
states its expanded state against the Backend-published
action set, including the destructive group last behind its
separator; the same action set proven reachable at the
acceptance widths 1440, 1024, 768, and 375 and at 200% zoom,
on fine and coarse pointers; keyboard proof of focus moving
in on open, arrow travel skipping disabled items, Home, End,
type-ahead, Escape closing with focus returned, and Tab never
stranding focus; eligibility proof that ineligible items stay
present with reasons in words and pending actions cannot
double-fire; placement proof that the menu flips and clamps
in FA/RTL and EN/LTR without covering its trigger; both
themes, every accent preset, and forced-colors with every
state readable in words. Green CI alone is not acceptance,
and no tally moves without merged evidence re-measured on its
own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Trigger names, item names, and disabled reasons are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A menu inside that drawer keeps its items,
  order, and focus intact across open and close, and the drawer's
  own actions are not duplicated into a row menu with different
  names; until the drawer lands, the page drill-in is recorded
  debt, and this document claims no drawer exists. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A menu whose
  destructive confirmation focuses the danger action, or whose
  pending action nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk action is hung off a row menu and no menu item
  reorders a list by presentation judgement. D9 stands: tunnel
  start/stop only in row overflow and only with real Backend
  semantics, otherwise not shown. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no eligibility behind
  a menu is aged or refreshed from presentation judgement.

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
one number score. A context-menu change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one menu family with named variants,
C3 trigger names its object and states expanded,
C4 items named in words, grouped, destructive separated,
C5 one keyboard pattern with focus in and returned,
C6 eligibility and disabled reasons in words,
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
the only pass; the one-family, trigger, item, keyboard, and
eligibility checks are partial because no context-menu
component ships and no right-click menu exists — `contextmenu`
appears nowhere in the ten panel files read — while the row
actions live in two kebab dialects: the topology row's sole
`role="menu"` (`topology.js:1482`) with `aria-haspopup` and
`aria-expanded`, and the agents/tunnels pop
(`meshtabs.js:1377`, `2851`) with neither, both narrow-width
substitutes whose action sets change with the silhouette
(`enterprise.css:1325`, `2760-2764`), triggers that name no
object, icon-only items named by hover `title`, eligibility
reasons only in hover titles (`topology.js:1430-1436`), no
arrow travel or focus return in either dialect, and a fixed
28px topology kebab (`enterprise.css:1329-1330`) below the
32px/44px floors, while real strengths exist locally: the
topology menu clamps and flips inside its containing block in
RTL as in LTR (`topology.js:3048-3061`), opening one menu
closes the others (`topology.js:294-297`), a refresh refuses
to repaint under an open menu (`topology.js:3130`), and power
and delete confirm by name before touching live tunnels
(`topology.js:298-317`), while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CTX1 | Manager verdict adopting this context-menu process | Manager, UI/UX |
| CTX2 | One menu family: row, card/node, surface overflow | Frontend #1, QA |
| CTX3 | Published action set, eligibility, effect per menu | Backend, Frontend #1 |
| CTX4 | Trigger names its object, truthful expanded state | Frontend #1, UI/UX |
| CTX5 | Items in words, grouped, destructive separated | Frontend #1, UI/UX |
| CTX6 | Focus in on open, arrows, Home/End, focus returned | Frontend #2, QA |
| CTX7 | Same action set at every width and pointer type | Frontend #2, UI/UX |
| CTX8 | Disabled reasons in words, pending cannot double-fire | Frontend #2, QA |
| CTX9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CTX10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next row-action, card-action, node, or
overflow change so trigger naming, eligibility, and keyboard
semantics apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
