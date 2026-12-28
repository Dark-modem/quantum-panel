# Menubar process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (menubar anatomy, menu grouping
and order, submenu behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs the
bar of top-level menus and the menus that drop from it — the
global command surface above a section, its named menus,
grouped items, submenus, checked and radio items, and
shortcuts — how those menus are grouped, ordered, named,
opened, travelled by keyboard, and closed, in FA/RTL and
EN/LTR, both themes, forced-colors, narrow width, and zoom.
It changes no action, no eligibility rule, and no endpoint,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Menubar anatomy, grouping, order, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Menubar component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Action meaning, eligibility, effect truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each menu action does — whether it is eligible, what it
changes, whether it is destructive, and when its effect lands.
UI/UX states how that truth is presented: which actions share a
menu, in what order, under what name, and which of them may
nest in a submenu. Presentation never invents an action, never
hides an ineligible action silently, and never buries a
destructive action in an unlabelled submenu. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Menubar surfaces on merged `dev` today

No menubar component ships, and no element claims the role:
`role="menubar"` appears zero times in the ten panel files
read. The jobs a menubar does are scattered across four
dialects that share no grammar. Primary navigation is a
vertical tablist, not a menu bar (`index.html:1511`), repeated
in a mobile drawer (`index.html:1575`) opened by a bare
hamburger glyph (`index.html:1534`). Global commands sit as a
flat topbar cluster `.acts` (`index.html:1539`) — language,
notifications, theme, search, refresh — with no named menu
above them. Row actions hide behind two different kebabs: the
topology kebab is the panel's only true menu, with
`aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, and
`role="menuitem"` items (`topology.js:1482`), while the agents
and tunnels kebab (`meshtabs.js:1377`, `2851`) is a plain
button with a hover title and an `aria-label` but no
`aria-haspopup`, no `aria-expanded`, and no menu role on what
it opens. The bell opens a labelled region, not a menu
(`index.html:1546`), and search opens a dialog
(`index.html:1570`). One job — a named set of commands behind
a top-level label — therefore has at least four silhouettes,
and nothing in the silhouette says which contract governs.

Grouping is by adjacency, not by statement. The topology menu
puts View, Activate or Deactivate, and the danger Delete in
one flat run (`topology.js:1482`) with no separator and no
named group, so a destructive item sits one arrow or Tab past
a power toggle. The topbar cluster mixes language, alerts,
theme, command search, and refresh with no group name at all
(`index.html:1539-1572`). No `role="separator"` appears
anywhere, and `menuitemcheckbox` and `menuitemradio` appear
zero times, so a checked or one-of-many command has no stated
grammar: toggles elsewhere announce pressed state on buttons,
never as menu items. Shortcuts are likewise local — the
palette advertises Ctrl K (`index.html:1570`) while menu items
state no accelerator at all.

Keyboard travel is Tab, everywhere. The one true menu closes
on Escape and on outside click (`topology.js:3090-3091`) and
clamps itself inside its containing block in RTL and LTR
(`topology.js:3055-3063`), which is real strength, but it
implements no arrow travel between items, no Home or End, no
type-ahead, and focus is never moved into the menu on open or
returned to the kebab on close. The agents/tunnels kebab
toggles a class (`meshtabs.js:3970-3986`) with no Escape
handler of its own, so the two kebabs disagree on how a menu
closes. No menubar pattern — one Tab stop for the bar, arrows
between top-level menus, down into items, sideways into
submenus — exists anywhere to inherit.

Geometry and state are local. Menu items are padding-sized
with no declared minimum height (`enterprise.css:1336`),
below the declared 32px `--ctl-icon` and 44px `--ctl-touch`
floors (`tokens.css:77-78`) on touch; the topology menu is
hidden outright at wide fine-pointer widths in favour of
inline actions (`enterprise.css:1317`), so the same commands
change silhouette by breakpoint with no stated rule. A
disabled menu item keeps its reason only in a hover `title`
(`topology.js:1482`). `forced-colors` appears nowhere in the
ten panel files read, so the open menu, the highlighted item,
the checked state, and the danger item are unproven with
colour removed.

Real strengths exist locally and are kept. The topology menu
names its trigger and itself in words, states expanded state,
closes on Escape and outside click, and positions honestly in
both directions (`topology.js:1482`, `3055-3063`,
`3090-3091`); the bell states `aria-expanded` and
`aria-controls` (`index.html:1546`); navigation is one
labelled tablist with roving tabindex (`index.html:1511`).
None of these is yet a family contract the next menu
inherits.

## 3. The menubar contract

One menubar family with named variants — global menubar
(named top-level menus over the whole panel), section menubar
(commands over one section), and row-action menu (the kebab
menu over one row) — built once and consumed by every
section. A menubar declares its menus, their order, and its
submenu rule; it does not write its own grouping grammar. The
`role="menubar"` pattern is used only where its full keyboard
contract below is implemented; a bar that cannot offer arrow
travel is a named group of ordinary buttons and menus, never
a menubar in name only. Navigation stays navigation: section
switching is the tablist's job, never a menu item pretending
to be a tab.

Menus are grouped by job and the grouping is stated. Session,
view, create, and destructive commands are separate named
menus or separated groups inside a menu, announced as groups
and separated visibly, with the destructive group last and
never adjacent to the primary action without its separator.
Order inside a menu is fixed and published — the same command
keeps the same menu and the same position in every section
that offers it — and top-level menus keep one published
order, destructive and session-ending menus last. An item
that is ineligible stays present and disabled with its reason
discoverable without hover; removal is reserved for commands
that do not exist for this operator at all, and the
difference is stated, never silent. Submenus nest one level
at most, are named for the group they hold, and never bury a
destructive or primary command where its name cannot be
scanned.

Every menu and item is named in words. A top-level menu name
states the job it holds, an item name states the action and
its object — "delete tunnel", not Delete alone where the
object is ambiguous — in the single copy system, with any
glyph decorative beside the name. Checked commands are
`menuitemcheckbox` and one-of-many commands are
`menuitemradio` with their state announced, never colour or
a tick alone. A stated shortcut is real, unique across the
bar, and shown beside its item; an item with no shortcut
shows none. Each top-level menu and item meets the 32px
fine-pointer and 44px touch floors as its own hit area at
every width, not only under a breakpoint.

Keyboard travel is one pattern. The menubar is one Tab stop;
arrow keys move between top-level menus in the stated
direction for FA/RTL and EN/LTR, Down or Enter opens a menu
and moves focus to its first item, arrows travel items, Home
and End reach the ends, type-ahead jumps by item name,
sideways arrows enter and leave a submenu, Escape closes one
level and returns focus to its trigger, and Tab closes the
bar and moves on. Opening one menu while another is open —
by arrow or hover — closes the first; hover never opens a
menu that keyboard focus is not in. Focus is visible in both
themes and every accent preset, survives re-render of the
surface below, and is never dropped when an item disables
itself or a menu closes under the operator's hand. A row
menu keeps the same item grammar; the two patterns never mix
inside one menu.

Overflow is a stated fold, never disappearance. When width
runs out, top-level menus fold into a named overflow menu in
a published priority order — secondary view menus first, the
primary create command and any destructive menu never — and
the overflow control states how many menus it holds. No menu
is hidden by breakpoint with no way to reach it; what changes
silhouette by width today, inline actions versus kebab, must
state that rule and keep every command reachable in both
forms. A folded menu keeps its name, its items, its disabled
reasons, and its confirmation grammar inside the overflow.

Apply and consequence are explicit. A menu item that restarts
a service, drops connections, kills a session, or moves
traffic states that consequence beside the item or in its
confirmation, with focus on Cancel, never on the danger
action. An item in flight shows its pending state on itself,
announced, and cannot be fired twice; a failed item keeps its
place in the menu with the failure stated inline or in the
feedback grammar, never by vanishing or by raw Backend text.
Background refresh never reorders menus, moves focus, or
changes an item's eligibility under the operator's hand
without stating the change.

Geometry is one token treatment for the bar, menus, groups,
separators, items, check marks, shortcuts, and the overflow
control in both themes and every accent preset, with no page
sideways scroll at the acceptance widths 1440, 1024, 768, and
375 or at 200% zoom. State survives in forced-colors system
colours with words, not colour alone: open menu, highlighted
item, checked and radio state, disabled with reason, pending,
and destructive are each readable with colour removed.

## 4. States on the menubar surface

The five states reach the menubar honestly. Empty is a surface
with nothing to act on: the bar stays, its items disabled
with the reason stated, and create — where the Backend offers
it — remains reachable. Loading reserves the bar's final
geometry with menus unavailable and labelled unknown, never
a bar that grows menus one by one. Error keeps the bar in
place with the failed item named and retry reachable. A
stale surface behind the bar is labelled with its Backend
timestamp beside the refresh item rather than dressed as
current, and no stale threshold is invented. Partial outcomes
— a menu where some items applied and others were rejected —
are labelled partial per item, never collapsed into a clean
success.

## 5. What this process forbids

- A section-local menubar beside the shared family, or
  `role="menubar"` without its full keyboard contract.
- Grouping by adjacency alone: no named menus or groups, no
  separators, destructive items flat beside view items.
- A menu trigger with no `aria-haspopup` or `aria-expanded`,
  or a menu with no menu role on what it opens.
- One Tab stop per top-level menu with no arrow travel, Home,
  End, or type-ahead, where the menubar pattern is claimed.
- A submenu deeper than one level, or a destructive or
  primary command buried inside a submenu.
- Checked or one-of-many commands shown by colour or tick
  alone, with no `menuitemcheckbox` or `menuitemradio` state.
- Overflow by silent disappearance, or a menu hidden by
  breakpoint with no overflow control.
- An ineligible item removed silently instead of disabled
  with its reason stated.
- A destructive or session-ending item with no stated
  consequence, or confirmation focus on the danger action.
- A background refresh reordering menus or moving focus, or
  Escape closing a menu without returning focus.

## 6. Acceptance evidence

A menubar change is accepted on evidence, not on one click:
every variant proving its named menus, groups, and published
order against the Backend-published command set, including
the destructive group last and separated; keyboard proof of
one Tab stop, arrow travel between menus and items in FA/RTL
and EN/LTR, Home and End, type-ahead, submenu entry and exit,
Escape returning focus, and focus surviving re-render and
disable; overflow proof at the acceptance widths and 200%
zoom that menus fold in the published priority, the overflow
control states its count, and no command becomes unreachable;
naming proof that every menu, item, checked and radio item,
and shortcut states its name and state in words in the single
copy system; eligibility proof that ineligible items stay
present with reasons and pending items cannot double-fire;
both themes, every accent preset, and forced-colors with
every state readable in words. Green CI alone is not
acceptance, and no tally moves without merged evidence
re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Menu names, item names, and overflow counts are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A menubar inside that drawer keeps its
  groups, order, and focus intact across open and close; until
  the drawer lands, the page drill-in is recorded debt, and this
  document claims no drawer exists. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A menubar whose
  destructive confirmation focuses the danger action, or whose
  pending action nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk action is hung off a menubar and no menu
  control reorders a list by presentation judgement. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no surface behind a menubar is aged or auto-refreshed from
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
one number score. A menubar change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one menubar family with named variants,
C3 menus and items grouped and ordered by statement,
C4 every menu and item named in words at the 32px/44px floors,
C5 one keyboard pattern with arrow travel and type-ahead,
C6 stated overflow fold and submenu rule, nothing unreachable,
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
overflow checks are partial because no menubar component ships
and `role="menubar"` appears zero times in the ten panel files
read — navigation is a vertical tablist (`index.html:1511`)
repeated in a drawer (`index.html:1575`), global commands are
a flat topbar cluster (`index.html:1539`), the topology kebab
is the only true menu with `aria-haspopup="menu"` and
`role="menuitem"` items (`topology.js:1482`) while the agents
and tunnels kebab has neither (`meshtabs.js:1377`, `2851`),
grouping is by adjacency with no separators and no
`menuitemcheckbox` or `menuitemradio` anywhere, keyboard
travel is Tab with Escape only on the topology menu
(`topology.js:3091`) and no arrow travel, Home, End, or
type-ahead, and the topology menu changes silhouette by
breakpoint (`enterprise.css:1317`), while real strengths exist
locally: the topology menu names itself, states expanded
state, closes on Escape and outside click, and positions
honestly in both directions (`topology.js:1482`, `3055-3063`),
and the bell states `aria-expanded` and `aria-controls`
(`index.html:1546`), while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| MBR1 | Manager verdict adopting this menubar process | Manager, UI/UX |
| MBR2 | One menubar family: global, section, row-action menu | Frontend #1, QA |
| MBR3 | Published command set, eligibility, effect per menu | Backend, Frontend #1 |
| MBR4 | Named menus and groups, separators, destructive last | Frontend #1, UI/UX |
| MBR5 | Every menu and item named in words at 32px/44px floors | Frontend #1, UI/UX |
| MBR6 | One Tab stop, arrow travel, Home, End, type-ahead | Frontend #2, QA |
| MBR7 | Stated overflow fold and one-level submenu rule | Frontend #2, UI/UX |
| MBR8 | Explicit consequence, pending state, no double-fire | Frontend #2, QA |
| MBR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MBR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next topbar, section head, row-action,
or command-surface change so grouping, order, and submenu
semantics apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
