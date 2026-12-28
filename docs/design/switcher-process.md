# Switcher process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (responsive-switch
presentation, naming, threshold, arrangement, content
parity, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that switches arrangement by available width
or capability — row to stack, columns to one column, table
to stacked blocks, sidebar to drawer, inline actions to
overflow, and script-chosen layout — and how the switch
point and both arrangements are declared. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Switcher presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared switcher treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how that
content rearranges. Neither may invent the other's half: a
narrow arrangement never drops, demotes, or reorders content
Backend did not publish, and no priority or eligibility rule
is derived from a switch point or a local guess.

## 2. Switching on merged `dev` today

No switcher component ships, and the word `switcher` itself
names tab routing, not layout (`meshtabs.js:795`, `882`).
Responsive switching is rebuilt per surface: 130 `@media`
rules across the ten panel files — 82 in `enterprise.css`,
22 in `index.html`, 11 in `quantum-mesh.css`, 10 injected
from `meshtabs.js`, 3 in `tokens.css`, and 2 in `base.css` —
of which 92 switch on width at 15 distinct thresholds:
480, 500, 560, 600, 640, 700, 760, 761, 768, 799, 800, 900,
1020, 1200, and 1240px. The merged responsive standard
declares switches at 640 and 1024, yet no width rule uses
1024, while 640 (18 rules), 760 (15), 799 (15), 700 (10),
and 900 (10) each govern different surfaces, so neighbouring
panels rearrange at different widths and no call site says
why its threshold differs. Container queries exist only as
15 mentions in `enterprise.css` and `index.html`, so most
switches read the viewport even when the surface lives in a
drawer, card, or split whose own width is what matters.

Script switches the same layout a second way. `matchMedia`
appears 14 times and `innerWidth` 4 times: a benchmark
disclosure starts open or closed at 700px in script
(`app.js:9836`), topology orientation flips at 799px in
script (`topology.js:596`), chart height halves at 640px
(`app.js:12482`), and a sidebar decision reads 1200px
(`app.js:8994`) — thresholds that duplicate CSS rules
without a shared declaration, so script and stylesheet can
disagree after either is edited. Capability switches are
scattered the same way: `prefers-reduced-motion` 25 times,
hover and pointer queries in several spellings, and
`prefers-color-scheme` in both boot and app code
(`index.html:32`, `4062`; `app.js:579`), while
`forced-colors` appears nowhere in the ten panel files.

What a switch does to content is equally local. Some
switches restack honestly — the error table becomes
labelled blocks at 640px (`enterprise.css:481-486`) and
tunnel actions stretch full-width at 900px
(`enterprise.css:1198`) — while others hide: the sidebar
toggle vanishes at 760px (`enterprise.css:445`), a topology
column is removed at 799px (`enterprise.css:1645`), and a
delete-modal hint disappears at 760px
(`enterprise.css:3121`), each without a words-level account
of where the hidden content went. Overflow switches invent
their own geometry too: agent actions collapse behind a
kebab at 760px with a locally built popover
(`enterprise.css:2764`), while other rows keep scrolling
sideways with hidden scrollbars, so the same operator task
is a menu in one section and an invisible scroll in another.

## 3. The switcher contract

- **A switch must earn its threshold.** Arrangement
  switches only for real, Backend-published content when a
  manager verdict records why the wide arrangement cannot
  show it at the narrow width. Switching never hides data,
  never creates priority or grouping Backend did not
  publish, and never substitutes for wrapping, truncation
  with the full value reachable, or a labelled scroll
  region. Inventing a threshold per section is forbidden.
- **One family, named variants, declared thresholds.** A
  switcher is exactly one of: stack switch (row becomes
  column); column switch (many columns become fewer);
  table switch (table becomes labelled blocks); shell
  switch (sidebar becomes drawer or bottom navigation);
  overflow switch (inline actions become a named menu); or
  capability switch (motion, hover, pointer, colour scheme,
  forced-colors). Each variant has one treatment, defined
  once, and every threshold comes from the declared switch
  scale in the responsive standard — a new threshold is a
  verdict-backed exception with its reason recorded, never
  a local literal.
- **Content parity across the switch.** Both arrangements
  show the same content, actions, and state in words; the
  narrow arrangement may restack, wrap, or move actions
  behind one named overflow control, but nothing is
  `display: none` without its content reachable another
  named way. Identity and status stay first, labels travel
  with their values in stacked tables in FA and EN, and
  unknown or stale state is named in words under D3/D12/Q1
  in both arrangements.
- **Order survives the switch.** Visual order, DOM order,
  tab order, and assistive-technology order agree in both
  arrangements and at the threshold itself; `order`,
  reverse directions, and script re-insertion never move
  content across the switch, and the fixed agent order
  under D4 is identical wide and narrow. Resizing across a
  threshold never loses focus, scroll position in the
  task, entered work, or an open disclosure's state.
- **Script and stylesheet share one declaration.** A
  layout decision is made in CSS or in script, never both
  with duplicated literals: script reads the same declared
  threshold the stylesheet uses, through one named helper
  or a CSS custom property, and a capability query has one
  spelling. A switch that only script can make still
  states its threshold, both arrangements, and its
  no-script fallback.
- **Container before viewport.** A surface inside a card,
  drawer, split, or dialog switches on its container width
  where the platform allows, so the same component behaves
  identically wherever it is placed; viewport switching is
  reserved for the shell and page measure. The declared
  acceptance widths 1440/1024/768/375 and 200% zoom are
  proven for every switch, with no page horizontal scroll
  and no data hidden at any width.
- **Direction and capability agree.** FA/RTL and EN/LTR
  switch at the same thresholds to mirrored arrangements
  by logical properties; Latin identifiers and numbers stay
  isolated in `<bdi>` under Q4 in both arrangements.
  Hover-only affordances gain a touch and keyboard path
  under the capability switch, actions keep the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`) in both arrangements, and
  forced-colors and reduced-motion are declared variants,
  not afterthoughts.
- **Keyboard, touch, and motion agree.** With no pointer
  at all, every action in both arrangements is reachable
  in logical order with visible focus the switch never
  clips, the overflow control is a real named button
  stating what it contains, and the switcher container
  adds no tab stop or announcement of its own. A switch
  transition stills under reduced-motion without moving
  content, and crossing a threshold announces nothing —
  arrangement is layout, not a state change.

## 4. Proposal gate

Every switcher change is one record naming: the change
class (add, re-threshold, re-variant, restack, overflow,
capability, remove); why the current arrangement cannot
show the content at the narrow width; the content and
priority as published by Backend, including what the narrow
arrangement must keep; the variant and threshold, with the
exception reason when it leaves the declared scale; the
surfaces and sections affected; the switch and call-site
denominator counted on merged `dev` before the change,
script literals and injected styles included; content
parity and order behaviour across the threshold; container
or viewport basis; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a switch to hide required
content, fake priority, or carry state is forbidden. No
priority, grouping, or eligibility is invented here; an
unproven switch stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Switcher proof, every change

Proof is per surface, never per switch in isolation, in FA
and EN, light and dark.

- Both arrangements actually take effect at the declared
  threshold, verified in the rendered layout just above
  and just below it, not assumed from the rule text.
- At 1440/1024/768/375 and 200% zoom, content parity
  holds, no data or action is hidden, actions keep the
  32/44 floors, and no page horizontal scroll appears.
- Visual, DOM, tab, and assistive-technology order agree
  in both arrangements; resizing across the threshold
  keeps focus, entered work, and disclosure state.
- Script and stylesheet read one declared threshold;
  editing it in one place moves both, proven by test.
- Container-basis surfaces switch identically in card,
  drawer, and page placements; shell switches are the
  only viewport-basis exceptions.
- FA/RTL and EN/LTR switch at the same threshold to
  mirrored arrangements; labels travel with values.
- With no pointer at all, every action in both
  arrangements is reachable in logical order with visible,
  unclipped focus, including behind the overflow control.
- In forced-colors, no state signal was secretly carried
  by the wide arrangement alone; under reduced-motion,
  switch transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never switcher acceptance, and code reading alone
never passes a parity or threshold item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, threshold, and parity rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared switcher
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, threshold, parity, and
   script declaration change together, never the surface now
   and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across thresholds and both directions;
   the denominator never silently shrinks, and a removed
   threshold needs scripted proof of no consumption on the
   merged tree, including dynamically built references,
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
  of 62 keys are wired today. Labels that travel across a
  switch follow the same rule; no label is baked into markup
  in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Content inside that
  drawer switches on the drawer container under this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No switcher change waives either gate; a narrow
  destructive action still confirms with focus on Cancel, and
  a busy action still announces busy in both arrangements.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is switched,
  hidden, or labelled fresh, stale, online, or offline from
  an invented age or width, and no bulk-selection switcher
  pattern is introduced under D1.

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
one switcher score. A switcher change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and declared thresholds
only, C3 content parity across the switch, C4 order and state
survive the threshold, C5 script and stylesheet share one
declaration, C6 keyboard, touch, RTL, and forced-colors, C7
P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and thresholds, content parity, order
survival, shared script declaration, and keyboard/touch/RTL/
forced-colors are partial because 92 width rules switch at 15
undeclared thresholds, some switches hide content without a
named path back, script duplicates CSS thresholds as literals,
most surfaces read the viewport instead of their container,
and no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RSW1 | Manager verdict adopting this switcher process | Manager, UI/UX |
| RSW2 | One switcher family, named variants, declared scale | Frontend #1, UI/UX |
| RSW3 | Retire undeclared thresholds or record exceptions | Frontend #1, Backend |
| RSW4 | Content parity: nothing hidden without a named path | Frontend #1, QA |
| RSW5 | Order, focus, and state survive every threshold | Frontend #2, QA |
| RSW6 | Script and stylesheet share one threshold declaration | Frontend #1, Frontend #2 |
| RSW7 | Container basis for card, drawer, and dialog surfaces | Frontend #2, UI/UX |
| RSW8 | Switch labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RSW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RSW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next restack, column collapse, table
switch, shell switch, or overflow menu change so variant,
threshold, and parity apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
