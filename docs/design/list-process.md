# List process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (list presentation, naming,
list variants, marker and numbering behaviour, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that presents a collection as items in a
sequence — unordered and ordered lists, definition lists,
step and event lists, stat and result collections, and the
row collections that behave as lists without list semantics
— and how membership, order, and count are declared. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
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
| List presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared list treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Membership, order, eligibility, count and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
items exist, in what order, and what membership means; UI/UX
states how that sequence is presented. Neither may invent the
other's half: a list never promotes, groups, reorders, or
drops items Backend did not publish, and no eligibility or
priority rule is derived from position, a marker, or a local
guess.

## 2. Lists on merged `dev` today

No list component ships, and collections are presented per
surface in competing dialects. Semantic list markup is rare
across the ten panel files: `<ul>` appears 4 times, `<ol>`
7 times, `<li>` 40 times, and `<dl>` twice, while row-class
collections appear about 114 times and `<table>` 47 times,
so most sequences an operator scans — agent, tunnel, core,
and result rows — are div or table collections whose list
nature, membership, and count are carried by proximity and
styling alone. Where real lists exist they are local: wizard
steps (`app.js:7206`, `enterprise.css:1078`), run steps
(`app.js:7155`), swap steps (`app.js:6552`), update steps
(`index.html:3186`), cluster events (`index.html:2286`,
`app.js:12089`), and missing/mismatch items inside disclosure
(`app.js:14309`, `14333`).

Markers and numbering are removed or reinvented per surface.
Every `list-style` declaration in the panel files is
`list-style: none` (8 declarations, including
`enterprise.css:523`, `670`, `872`, `1078`, `1127` and
`index.html:738`), so no native bullet or number survives;
ordered meaning is rebuilt with local CSS counters in disc
badges (`.xr-wiz-nav li::before`, `enterprise.css:1079-1080`;
`.upd-steps li::before`, `index.html:739-740`) or not shown
at all, and a step list, an event list, and a plain
collection can look identical while meaning different
things. Definition lists are equally local: a review list
(`app.js:7536`) and a script-built key/value list
(`app.js:11781`) with no shared term/value contract.

The ARIA dialect disagrees with the semantic one. A benchmark
step collection is a `role="list"` div whose items are
buttons carrying `role="listitem"` (`app.js:9814`, `9820`),
topology stats are a `role="list"` div of `role="listitem"`
divs (`index.html:1685-1688`), and selectable collections use
`role="listbox"` with `role="option"` instead
(`index.html:3521`, `topology.js:498`), so "list" can mean a
sequence, a set of statistics, or a picker depending on the
section. `aria-setsize` and `aria-posinset` appear nowhere,
so no long or partial collection states an item's position
or the denominator in words, and an empty list ships as an
empty `<ul>` with no named empty state beside it
(`index.html:2286`). `forced-colors` appears nowhere in the
panel files, so a marker, disc, or selected row whose state
is carried by colour has no system-colour survival story.

## 3. The list contract

- **A list must earn its sequence.** Items are presented as a
  list only when they are real, Backend-published items and a
  manager verdict records why a sequence shows them better
  than a table, grid, card set, or prose: steps to follow,
  events in time, members of one set, terms and values. A
  list never creates membership, order, grouping, or
  importance Backend did not publish, never reorders the
  fixed agent order under D4, and never substitutes for a
  heading, label, or empty state. Inventing a row dialect per
  section is forbidden.
- **One family, named variants, declared semantics.** A
  collection is exactly one of: unordered list (membership
  without order); ordered list (position is meaning, stated
  in words); step list (position plus current/done/blocked
  state in words); event list (time-ordered entries with
  named level); definition list (term and value pairs); or
  selectable list (a picker, governed as listbox, never
  dressed as a plain list). Each variant has one class or
  utility, defined once, uses native list semantics where
  the variant is a list, and states its marker or numbering
  rule in the same declaration.
- **Membership, count, and position are stated in words.**
  Every list is named by a heading or accessible name, its
  item count or denominator is reachable in words ("3 of 12"
  where a subset is shown), and position is never carried by
  a disc, bullet, or colour alone. Partial, filtered, or
  truncated collections say what is hidden and offer a named
  path to the whole; unknown, loading, and failed membership
  are named states, never an empty list, a zero count, or the
  previous items presented as current.
- **Order is Backend truth, presented once.** Visual order,
  DOM order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; numbering follows the declared
  direction, Latin identifiers and numbers stay isolated in
  `<bdi>` under Q4, and no CSS `order`, counter, or marker
  silently re-sequences what the operator reads. Sorting is
  introduced only where Backend publishes sortable semantics;
  the fixed agent order under D4 is never re-sorted by a list.
- **Empty is a named state, not an absence.** A list with no
  items shows the approved empty text for its variant, why it
  is empty where Backend publishes the reason, and the next
  action where one exists; a filtered-to-zero list says the
  filter caused it and offers clearing it. State text follows
  the single copy system in section 7; no label is baked into
  markup in one language only.
- **Items keep their identity and actions.** Each item names
  what it is in words, state and freshness are stated beside
  the item and never by marker or colour alone, and item
  actions are real controls keeping the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`). A non-interactive item takes no tab
  stop; a selectable item declares selection in words and
  `aria-selected`, never by row tint alone. Bulk selection is
  not introduced under D1.
- **Long lists stay reachable and honest.** A list that
  scrolls sits in a labelled region reachable by keyboard,
  focus is never clipped or lost when items are added,
  removed, or re-rendered, and the current item's removal
  returns focus to a named neighbour or the list heading.
  Windowing or virtualisation, if ever adopted, declares the
  full denominator and position in words; it never presents
  a window as the whole set.
- **Keyboard, touch, and motion agree.** With no pointer at
  all, every action in a list is reachable in logical order
  with visible focus; the list container adds no tab stop or
  announcement of its own unless it is the declared scroll
  region. In forced-colors, markers, numbering, selection,
  and state survive in system colours and words; under
  reduced-motion, item entry or reorder transitions still
  without moving content.

## 4. Proposal gate

Every list change is one record naming: the change class
(add, re-variant, re-order, re-marker, re-count, restyle,
remove); why a table, grid, card set, or prose cannot show
the items as well; the membership, order, and count semantics
as published by Backend, including what position means; the
variant and its marker or numbering rule; the surfaces and
sections affected; the list and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; count, position, and empty-state wording in FA and
EN; long-list, scroll, and focus behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a list
to fake membership, hide required items, or carry state is
forbidden. No membership, order, or eligibility is invented
here; an unproven sequence stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. List proof, every change

Proof is per surface, never per list in isolation, in FA and
EN, light and dark.

- Every list actually takes effect with its declared variant
  and semantics: native list markup or the declared role is
  present at that call site, verified in the rendered layout,
  not assumed from the class name.
- Membership, count or denominator, and position read in
  words; a subset states what is hidden with a named path to
  the whole, and empty, loading, and failed states are named,
  never an empty list or stale items.
- Visual, DOM, tab, and assistive order agree in both
  directions; numbering and markers follow the declared rule
  and no item is silently re-sequenced.
- At 1440/1024/768/375 and 200% zoom, no item, action, or
  count is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Item state and freshness read from words beside the item;
  removing markers and colour loses no information.
- Focus survives add, remove, and re-render; a scrolling list
  is a labelled region reachable by keyboard to both ends.
- In forced-colors, no state signal was secretly carried by
  marker, disc, tint, or colour; under reduced-motion, list
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never list acceptance, and code reading alone never
passes an order, count, or empty-state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, semantics, and marker rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared list
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, count, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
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
  of 62 keys are wired today. List state and empty text follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Lists inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No list change waives either gate; a destructive
  item action still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no item is labelled fresh,
  stale, online, or offline from an invented age, and no
  bulk-selection list pattern is introduced under D1.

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
one list score. A list change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
membership, count, and position in words, C4 empty, loading,
and failed states named, C5 order and direction logical in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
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
the only pass; family and semantics, membership and count,
named states, order and direction, and
keyboard/touch/RTL/forced-colors are partial because
collections are rebuilt per surface as semantic lists, ARIA
list divs, listboxes, tables, and bare row collections,
native markers are removed everywhere and numbering is
rebuilt with local counters, no collection states position or
denominator in words, an empty list ships with no named empty
state, and no forced-colors layer exists, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LST1 | Manager verdict adopting this list process | Manager, UI/UX |
| LST2 | One list family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LST3 | Membership, count, and position in words, FA and EN | Frontend #1, Backend |
| LST4 | Marker and numbering rule declared per variant | Frontend #1, QA |
| LST5 | Empty, loading, and failed list states named | Frontend #2, Backend |
| LST6 | Order parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LST7 | Long-list scroll region and focus survival | Frontend #1, QA |
| LST8 | List state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LST9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LST10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next step list, event list, stat
collection, definition list, or row collection change so
variant, semantics, count, and empty state apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
