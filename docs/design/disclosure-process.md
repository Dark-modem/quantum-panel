# Disclosure process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (expanded-state presentation,
trigger and region naming, keyboard behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs who
owns expanded state and how that state is declared, changed,
preserved, restored, and announced wherever secondary content can
be shown or hidden. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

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
| Expanded-state presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared disclosure treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, required visibility, eligibility, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the hidden content means, whether it is required, who may see
it, and any threshold that changes it; UI/UX states whether it
may be collapsed and how its expanded state is presented.
Neither may invent the other's half: presentation never hides a
state Backend requires the operator to see, and no default is
derived from an invented age, severity, or freshness limit.

## 2. Expanded state on merged `dev` today

No disclosure component ships, and expanded state has several
owners. Native `<details>` is the largest grammar: 17 openings
across `index.html` (6), `app.js` (8), `mesh.js` (2), and
`meshtabs.js` (1), with 16 `<summary>` elements. It carries
health-check settings (`index.html:2243-2244`), advanced setup
(`index.html:2379`, `2397`, `2467`), specific-version install
(`index.html:3237-3238`), release notes (`index.html:3541-3542`,
generated at `app.js:5206`), Xray advanced settings whose state
is copied back into wizard state on toggle (`app.js:7339-7340`),
the benchmark selection summary, open by default except under a
700px viewport query (`app.js:9837-9838`), artifact and checker
error detail (`app.js:13712`, `14375`), missing and mismatch
lists (`app.js:14309`, `14333`), a generic error-details block
(`app.js:14423`), and tunnel technical detail
(`meshtabs.js:1687`), where the down state itself correctly
stays outside the collapse as a `role="alert"` banner
(`meshtabs.js:1683-1686`). The browser owns this state, but each
dialect styles its own marker and header: `.qs-adv` keeps the
native marker (`index.html:220-222`), `.upd-rel` hides it and
rotates an SVG chevron with RTL mirroring (`index.html:752-760`),
and other regions style text only, so one silhouette does not
tell the operator which default, persistence, or focus rule
governs it.

The second grammar is a script-owned button disclosure. The
agents-wizard help button is the strongest pattern in the panel:
a real button with `aria-controls` and `aria-expanded` toggling
a `hidden` region and closing its siblings
(`meshtabs.js:2403-2407`, `2637-2644`). It exists only in that
wizard. Elsewhere `aria-expanded` is borrowed by surfaces that
are not disclosures: 15 occurrences panel-wide include the bell
popover (`index.html:1546`, `app.js:12681`), the command-palette
combobox (`index.html:3519`), topology menus and dropdowns
(`topology.js:296`, `497`, `527`, `1482`, `3062`), and the mesh
user menu (`mesh.js:2087-2092`). The one persistent collapsible
region, the sidebar, uses neither grammar: it reports
`aria-pressed` with a swapped label (`index.html:1509`,
`app.js:9380-9399`) and persists in `localStorage`, so the same
operator gesture — show or hide a region — is announced three
different ways depending on where it happens.

Defaults and persistence are local decisions, not a contract.
Most native regions start closed because no `open` attribute is
written; the benchmark summary starts open except on a narrow
viewport; Xray advanced state survives re-render because the
wizard remembers it; sidebar state survives reload; wizard help
closes its siblings; and no surface states which rule it
follows. Nothing declares single-open versus multi-open for a
group, nothing moves or restores focus when a region containing
focus closes, no region is deep-linkable, collapsed content has
no find-in-page or print rule, and `forced-colors` appears
nowhere in the ten panel files, so marker, boundary, and
expanded state have no system-colour survival story. Required
content is sometimes protected by local care — the tunnel down
banner stays outside its collapse — but no rule forces a region
open when it contains a field error, and generic summaries
named only "Details" (`app.js:13712`, `14375`) hide what kind
of detail, and how much of it, is inside.

## 3. The disclosure contract

- **One family, named variants.** A disclosure is exactly one
  of: native `<details>`/`<summary>` for static or generated
  secondary content; one button pattern — real `<button>`,
  `aria-expanded`, `aria-controls` naming the region, `hidden`
  on the closed region — where script owns the state; or a
  named group of either form with a declared single-open or
  multi-open rule. Menus, popovers, comboboxes, tabs, and the
  detail drawer keep their own patterns and never borrow
  disclosure naming; a persistent shell region such as the
  sidebar is a named variant with the same expanded-state
  announcement, never `aria-pressed` for show/hide. Inventing
  a fourth grammar, a clickable heading, or a hover-open
  region is forbidden.
- **Expanded state has one owner per surface.** Every surface
  declares who owns the state — the native element, script
  state, persisted preference, or Backend-published
  eligibility — and exactly one writer changes it. The trigger,
  the region, and assistive technology read the same truth in
  the same action: `aria-expanded` or the native open state is
  updated when the region shows or hides, never in a later
  render, and a background refresh never closes a region the
  operator opened or opens one they closed.
- **The trigger names what is inside.** The summary or button
  label states the content, not the gesture: never "Show
  more", "Details", or an icon alone without an accessible
  name in FA and EN. A count, status, or error presence inside
  the region stays visible on the collapsed trigger, with its
  denominator named, so collapsing never hides that something
  needs attention. Unknown content is never summarised as
  zero, empty, or healthy.
- **Required content is never collapsed away.** Errors,
  validation messages, destructive-action consequences, the
  current state of an entity, and anything Backend marks
  required render outside the region or force it open; a
  region containing a field error opens on submit and focus
  moves to the first error. Collapsing is for secondary
  detail — advanced settings, raw technical text, history —
  and the proposal record names why the content is secondary.
  A secret is never placed behind a disclosure as its
  protection; masking and reveal follow their own process.
- **Defaults and persistence are declared.** Every disclosure
  declares its initial state and why, whether state survives
  re-render, navigation, and reload, and where it is stored.
  Viewport-dependent defaults, like the benchmark summary
  closing under 700px, are declared per surface, never
  silent. A stored value that is unknown, stale, or
  ineligible resolves to the declared default with the
  resolution stated, never to a region that claims a state
  nobody chose. No default is computed from an invented age
  or severity threshold.
- **Keyboard and focus are complete.** The trigger is one tab
  stop, Enter and Space toggle, focus stays on the trigger
  across toggle and re-render, and closing a region that
  contains focus returns focus to its trigger, never to the
  document body. In a group, arrow-key movement between
  triggers is optional enhancement, never a replacement for
  tab order, and Home/End are declared if arrows ship. Focus
  is visible and distinct from expanded state in both themes.
- **Collapsed means absent, honestly.** Closed content is
  removed from tab order and the accessibility tree by the
  native element or `hidden`, never by opacity, height, or
  off-screen position alone. Print expands disclosures or
  prints their triggers with an explicit collapsed marker;
  find-in-page behaviour is declared, not assumed. Content
  that is unavailable, ineligible, or failed to load is a
  named state in words, distinct from collapsed, empty, and
  loading.
- **Geometry, language, and motion hold.** Triggers meet the
  32px fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`) with the whole trigger as the target;
  the marker reinforces state and never carries it alone,
  mirrors on the inline axis in FA/RTL, and survives
  forced-colors in system colours and words. Open/close
  motion uses the motion tokens, stills under reduced-motion
  without removing state, and never animates to a guessed
  height that clips content. Opening a region never causes
  page horizontal scroll or hides neighbouring data at
  1440/1024/768/375 or 200% zoom.

## 4. Proposal gate

Every disclosure change is one record naming: the change class
(add, re-variant, regroup, re-default, re-persist, restyle,
remove); the content and its Backend-stated semantics,
including why it is secondary and what must stay visible while
collapsed; the variant and group rule; who owns expanded state
and the single writer that changes it; the surfaces and
sections affected; the call-site denominator counted on merged
`dev` before the change, script-built regions included;
initial state, persistence, re-render, and stale-value
behaviour; trigger label and accessible name in FA and EN, with
count/status shown while collapsed; keyboard behaviour and
focus return; print and find-in-page behaviour; the executing
and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
a disclosure to hide required content is forbidden. No state,
age, or threshold is invented here; an unproven disclosure
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Expanded-state proof, every change

Proof is per surface, never per region in isolation, in FA and
EN, light and dark.

- With no pointer at all, every trigger is reachable in
  logical order, named for its content, and toggleable with
  Enter and Space; expanded state is announced in the same
  action, focus survives toggle and re-render, and closing a
  focused region returns focus to its trigger.
- Collapsed triggers still show count, status, and error
  presence with denominators; a submit with an error inside
  a closed region opens it and moves focus to the first
  error; required state is never reachable only by expanding.
- Closed content is absent from tab order and the
  accessibility tree; open content is fully reachable,
  including nested actions; unavailable and failed content
  reads as its named state, not as collapsed or empty.
- Initial state, persistence across re-render, navigation,
  and reload, viewport-dependent defaults, and stale stored
  values match the declared record; a background refresh
  never reverses the operator's expanded state.
- At 1440/1024/768/375 and 200% zoom, triggers meet the
  32/44 floors, opening causes no page horizontal scroll or
  hidden data, and the marker mirrors correctly in RTL.
- In forced-colors, boundary, marker, focus, and expanded
  state survive in system colours and words; under
  reduced-motion, open/close motion stills without removing
  meaning; print follows the declared rule.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never disclosure acceptance, and code reading alone
never passes a keyboard or expanded-state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected regions included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, state owner, and persistence effect before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared disclosure
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, state ownership, and
   announcement change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across re-render and reload, and with
   errors inside closed regions; the denominator never
   silently shrinks, and a removed dialect needs scripted
   proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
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
  of 62 keys are wired today. Trigger labels, collapsed
  status text, and empty/error text inside regions are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A disclosure inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No disclosure change waives either gate; a
  destructive action inside a region still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no region is collapsed or
  expanded from an invented age, and no bulk-selection
  disclosure pattern is introduced under D1.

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
one disclosure score. A disclosure change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 expanded-state
owner and single writer declared, C4 required/error content
never collapsed away, C5 defaults and persistence declared,
C6 keyboard, focus, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, state ownership, required-content,
defaults/persistence, and keyboard/focus/RTL/forced-colors are
partial because native `<details>` dialects, one wizard-only
button disclosure, borrowed `aria-expanded` surfaces, and an
`aria-pressed` sidebar ship together with undeclared defaults
and persistence, no group or focus-return contract, generic
"Details" triggers, and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DSC1 | Manager verdict adopting this disclosure process | Manager, UI/UX |
| DSC2 | One disclosure family; retire local marker dialects | Frontend #1, UI/UX |
| DSC3 | Expanded-state owner and single writer declared per surface | Frontend #1, Backend |
| DSC4 | Group rule declared; sidebar announces expanded state | Frontend #1, QA |
| DSC5 | Required/error content never collapsed; error opens region | Frontend #2, Backend |
| DSC6 | Defaults, persistence, and stale-value resolution declared | Frontend #2, QA |
| DSC7 | Keyboard complete; focus return and announcement proven | Frontend #1, QA |
| DSC8 | Disclosure copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| DSC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DSC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next disclosure, collapsible region, or
expanded-state change so state ownership, defaults, and focus
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
