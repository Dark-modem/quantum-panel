# Accordion and disclosure process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (disclosure anatomy, keyboard and
state presentation, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
disclosure, accordion group, or collapsible region enters, changes,
or leaves the panel. It changes no region, implements nothing,
waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Disclosure anatomy, keyboard/state presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Disclosure implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content semantics, required/error meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what content means and
whether it is required; UI/UX states whether and how it may be
collapsed. Neither may invent the other's half: a disclosure never
hides a state, error, or threshold Backend requires the operator to
see, and no collapsed default is chosen from an invented age or
severity.

## 2. Disclosure behaviour on merged `dev` today

Disclosure ships, but no accordion does: the words `accordion` and
`disclosure` appear nowhere in the eight panel files, while three
grammars run side by side. Native `<details>` is the largest: 15
openings across `index.html` (6), `app.js` (8), and `meshtabs.js`
(1) with 14 `<summary>` elements, covering advanced setup
(`details.qs-adv`, `index.html:2379`, `2397`, `2467`), release
notes (`index.html:3541`, generated per release at `app.js:5206`),
Xray advanced settings with state kept across re-render
(`app.js:7339-7340`), the benchmark selection summary, open by
default except under a 700px viewport query (`app.js:9837`), error
detail (`app.js:13712`, `14375`), missing/mismatch lists
(`app.js:14309`, `14333`), and tunnel technical detail
(`meshtabs.js:1687`), where the down state itself correctly stays
outside the collapse as a `role="alert"` banner
(`meshtabs.js:1683-1686`). Each dialect styles its own marker:
`.qs-adv` keeps the native marker (`index.html:220-222`), `.pbw-sum`
and `.chk-missing` hide it and draw a CSS triangle or `▸`/`▾`
glyph (`enterprise.css:2460-2464`, `2661-2664`), `.upd-rel` rotates
an SVG chevron and mirrors it in RTL (`index.html:752-760`),
`.xr-adv` and `.eng-error` style text only (`enterprise.css:1108-1112`,
`2050-2051`), and summary heights run from 24px
(`enterprise.css:2661`) to the coarse-pointer 44px floor that
`summary` does join (`base.css:191-193`). The second grammar is a
button disclosure: the agents-wizard help button is the strongest
pattern in the panel, a real button with `aria-controls` and
`aria-expanded` toggling a `hidden` region and closing siblings
(`meshtabs.js:2403-2407`, `2639-2644`), but it exists only in that
wizard. The third grammar borrows disclosure state for non-disclosure
surfaces: `aria-expanded` appears 13 times panel-wide, mostly on
the bell popover (`index.html:1546`, `app.js:12681`), the command
palette combobox (`index.html:3519`), and topology menus and
dropdowns (`topology.js:296`, `497`, `527`), while the sidebar
collapse — the one persistent collapsible region — uses
`aria-pressed` with a swapped label instead (`index.html:1509`,
`app.js:9380-9399`) and persists in `localStorage`. No group
contract exists: nothing declares single-open versus multi-open,
nothing moves focus on open or close, no region is deep-linkable,
collapsed content has no find-in-page or print rule, and
`forced-colors` appears nowhere in the eight panel files, so
marker, boundary, and open state have no system-colour survival
story.

## 3. The accordion and disclosure contract

- **One pattern, two named forms.** A disclosure is either native
  `<details>`/`<summary>` for static or generated content, or one
  button pattern — real `<button>`, `aria-expanded`, `aria-controls`
  naming the region, `hidden` on the closed region — where script
  owns the state. An accordion is a named group of disclosures with
  a declared single-open or multi-open rule; inventing a third
  grammar, a clickable heading, or a hover-open region is forbidden.
  Menus, popovers, and comboboxes keep their own patterns and never
  borrow disclosure naming.
- **The header names what is inside.** The summary or button label
  states the content, not the gesture: never "Show more", "Details",
  or an icon alone without an accessible name in FA and EN. A count,
  status, or error badge inside the header stays visible while
  collapsed, so collapsing never hides that something needs
  attention.
- **State is announced, not just drawn.** Open state reaches
  assistive technology through the native element or
  `aria-expanded`, updated in the same action that shows or hides
  the region; the chevron or marker reinforces and never carries
  state alone, rotates on the inline axis so RTL mirrors correctly,
  and survives forced-colors in system colours.
- **Keyboard is complete and predictable.** The header is one tab
  stop, Enter and Space toggle, focus stays on the header across
  toggle and re-render, and closing a region that contains focus
  returns focus to its header, never to the document body. In an
  accordion group, arrow-key movement between headers is optional
  enhancement, never a replacement for tab order, and Home/End are
  declared if arrows ship.
- **Required content is never collapsed away.** Errors, validation
  messages, destructive-action consequences, the current state of
  an entity, and anything Backend marks required render outside or
  force the region open; a region containing a field error opens on
  submit and focus moves to the first error. Collapsing is for
  secondary detail — advanced settings, raw technical text, history
  — and the proposal record names why the content is secondary.
- **Defaults and persistence are declared.** Every disclosure
  declares its initial state and why, whether state survives
  re-render, navigation, and reload, and where it is stored.
  Viewport-dependent defaults, like the benchmark summary closing
  under 700px, are declared per surface, never silent. A region the
  operator opened is never closed by a background refresh.
- **Collapsed means absent, honestly.** Closed content is removed
  from tab order and the accessibility tree by the native element
  or `hidden`, never by opacity, height, or off-screen position
  alone. Print expands disclosures or prints their headers with an
  explicit collapsed marker; find-in-page behaviour is declared,
  not assumed.
- **Motion, touch, and geometry keep meaning.** Open/close motion
  uses the motion tokens, stills under reduced-motion without
  removing state, and never animates to a guessed height that clips
  content. Headers meet the 32px fine-pointer and 44px touch
  floors, the whole header is the target, and opening a region
  never causes page horizontal scroll or hides neighbouring data
  at 1440/1024/768/375 or 200% zoom.

## 4. Proposal gate

Every disclosure change is one record naming: the change class
(add, re-form, regroup, re-default, restyle, remove); the content
and its Backend-stated semantics, including why it is secondary and
what must stay visible while collapsed; the form (native or button)
and group rule (single-open, multi-open, or standalone); the
surfaces and sections affected; the call-site denominator counted
on merged `dev` before the change, script-built regions included;
initial state, persistence, and re-render behaviour; header label
and accessible name in FA and EN, with count/status shown while
collapsed; keyboard behaviour and focus return; print and
find-in-page behaviour; the executing and accepting owners; the
single denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a disclosure to hide required
content is forbidden. No state, age, or threshold is invented here;
an unproven disclosure stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Keyboard and state proof, every change

Proof is per surface, never per region in isolation, in FA and EN,
light and dark.

- With no pointer at all, every header is reachable in logical
  order, named, and toggleable with Enter and Space; open state is
  announced, focus survives toggle and re-render, and closing a
  focused region returns focus to its header.
- Collapsed headers still show count, status, and error presence;
  a submit with an error inside a closed region opens it and moves
  focus to the first error.
- Closed content is absent from tab order and the accessibility
  tree; open content is fully reachable, including nested actions.
- Initial state, persistence across re-render and reload, and any
  viewport-dependent default match the declared record; a
  background refresh never closes an operator-opened region.
- At 1440/1024/768/375 and 200% zoom, headers meet target floors,
  opening causes no page horizontal scroll or hidden data, and
  the marker mirrors correctly in RTL.
- In forced-colors, boundary, marker, and open state survive in
  system colours; under reduced-motion, open/close motion stills
  without removing meaning; print follows the declared rule.

A surface that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never disclosure acceptance, and code reading alone never passes a
keyboard or state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   anatomy, keyboard, and state effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared disclosure
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Form, group rule, and state announcement change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across re-render and reload, and with errors
   inside closed regions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Disclosure headers, collapsed status text, and empty/error text
  inside regions are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A disclosure inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No disclosure change
  waives either gate; a destructive action inside a region still
  confirms with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no region is collapsed or expanded from
  an invented age, and no bulk-selection accordion pattern is
  introduced under D1.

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

Unlike denominators are never added, averaged, or turned into one
disclosure score. A disclosure change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one pattern with two named forms only, C3 keyboard complete and
state announced, C4 required/error content never collapsed away,
C5 defaults and persistence declared, C6 RTL, forced-colors,
motion, and touch floors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; pattern, keyboard/state, required-content, defaults,
and RTL/forced-colors/motion/touch are partial because native
`<details>` dialects, one wizard-only button disclosure, and
borrowed `aria-expanded` surfaces ship together with no group
contract, no focus rule, undeclared defaults and persistence, and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| ACD1 | Manager verdict adopting this accordion/disclosure process | Manager, UI/UX |
| ACD2 | One disclosure pattern; retire local marker dialects | Frontend #1, UI/UX |
| ACD3 | Accordion group rule declared per group | Frontend #1, QA |
| ACD4 | Keyboard complete; state announced; focus return proven | Frontend #1, QA |
| ACD5 | Required/error content never collapsed; error opens region | Frontend #2, Backend |
| ACD6 | Defaults and persistence declared; refresh never closes | Frontend #2, QA |
| ACD7 | Forced-colors system-colour layer; RTL marker mirroring | Frontend #1, QA |
| ACD8 | Disclosure copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| ACD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next disclosure, accordion group, or collapsible
region change so keyboard and state meaning apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
