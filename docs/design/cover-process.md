# Cover process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (full-height cover
presentation, naming, principal/secondary placement,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every cover layout — a full-height region that places a
principal block with secondary content above and below it,
such as a login surface, an empty-state stage, a wizard
stage, or a full-height shell column — and how its height,
scrolling, and placement are declared. It changes no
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
| Cover presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared cover treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, principal-content semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists, which block is principal, and what any
status means; UI/UX states how that content is placed in
the full-height region. Neither may invent the other's
half: presentation never promotes, demotes, or hides
content Backend did not publish, and no importance or
eligibility rule is derived from vertical position, height,
or a local guess.

## 2. Covers on merged `dev` today

No cover component ships. Full-height placement is
re-declared per surface in competing viewport dialects:
`body` and `.app-layout` use `min-height:100dvh` and the
sidebar is sticky at `height:100dvh` (`index.html:68`,
`71`, `73`), a second sticky column repeats `100dvh`
(`index.html:984`), while the mesh shell still uses the
older unit — `.app` at `min-height:100vh` and `.side`
sticky at `height:100vh` (`quantum-mesh.css:9`, `16`) —
and `tokens.css:189` sets `body` to `100dvh` again. Which
unit a surface gets, and therefore how it behaves when
mobile browser chrome shows or hides, is a per-file
accident, declared nowhere as a cover rule.

The one true cover surface is the login stage: `#login`
is fixed, full-viewport, grid-centred, `min-height:100dvh`
with `overflow:hidden` (`index.html:665`), its kinetic
grid absolutely fills it (`index.html:667`), and the card
sits centred above. Nothing states what happens when the
card plus its error line exceeds a short viewport: hidden
overflow can clip the very action the stage exists for,
with no declared scroll region, no principal/secondary
order, and no short-height fallback. Neighbouring
full-height regions make the opposite choice — the
sidebar nav scrolls internally with contained overscroll
(`index.html:88`) — so one cover clips, another scrolls,
and neither behaviour is named.

Height caps elsewhere borrow viewport units ad hoc: the
modal caps at `calc(100dvh - 2 * var(--sp-4))` and scrolls
(`enterprise.css:64`), the palette caps at
`calc(100dvh - 24px)` on phones (`enterprise.css:397`),
and the terminal is `52dvh`/`56dvh` with literal minimums
(`enterprise.css:217`, `233`). Safe-area insets appear only
in the palette overlay and bell panel (`enterprise.css:396`,
`3276`), never on a cover, so a principal block can sit under a
notch or home indicator on one surface and be padded on
another. `forced-colors` appears nowhere in the ten panel
files, so a cover whose stage is carried by background,
shadow, or the kinetic grid has no system-colour survival
story, and no cover states its loading, empty, or error
geometry.

## 3. The cover contract

- **A cover must earn its height.** A region takes the
  full viewport height only where Backend publishes one
  principal block that deserves the stage — sign-in, a
  first-run or empty stage, a wizard stage — and a manager
  verdict records why a normal stacked page, card, or
  drawer would present it worse. Operational status,
  warnings, and errors are never cover-only and never
  pushed below the fold by centring: they remain reachable
  in a named surface, and a cover never hides required
  content to preserve its composition. Inventing a
  full-height dialect per section is forbidden.
- **One family, named variants.** A cover is exactly one
  of: stage cover (one centred principal block, secondary
  content above/below); shell cover (full-height column
  with pinned head/foot and a scrolling middle); split
  cover (principal beside secondary at full height); or
  capped cover (viewport-capped region such as a modal or
  palette that scrolls internally). Each variant is defined
  once, stating its height unit, scroll region, and
  short-height behaviour; a region that is not a named
  variant does not borrow cover styling.
- **One height unit, declared.** Covers use `100dvh` (with
  a stated fallback where needed) so mobile chrome showing
  or hiding does not resize the stage under the operator;
  legacy `100vh` shell rules are retired into the family.
  Minimum height is preferred over fixed height for stage
  covers: the region grows and the page scrolls before any
  principal content clips. `overflow:hidden` on a cover is
  forbidden unless a verdict proves nothing inside can
  exceed the shortest supported viewport at 200% zoom.
- **Principal first, in words and order.** The principal
  block is named by a heading or accessible name in FA and
  EN under the one copy system; secondary content above
  and below is identified as such, never mistaken for the
  principal action. Visual order, DOM order, and tab order
  agree: the first thing read is the first thing reached,
  centring never reorders focus, and Latin technical values
  inside FA text are isolated in `<bdi>` under Q4.
- **Short, narrow, and zoomed viewports are declared.**
  Every cover states its behaviour at 1440/1024/768/375,
  at short heights, and at 200% zoom: what scrolls, what
  pins, and what restacks. The principal action stays
  reachable without horizontal page scroll, controls keep
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`), safe-area insets pad every edge a
  notch or home indicator can reach, and secondary content
  yields before the principal block clips or shrinks.
- **Keyboard, touch, and direction agree.** With no
  pointer at all, every interactive element is reachable
  in logical order with visible focus the stage never
  clips; the cover container adds no tab stop of its own.
  FA/RTL and EN/LTR mirror placement by logical properties
  only, and a pinned head or foot never covers focused
  content when the on-screen keyboard opens.
- **No secret cargo.** A cover carries no status, severity,
  freshness, or importance meaning in its height, centring,
  background, or shadow alone; content states its own state
  in words, unknown or stale content is named under
  D3/D12/Q1, and in forced-colors the principal block and
  every state survive in system colours. Loading, empty,
  and error states keep the declared geometry and state
  themselves in words; the stage never presents a previous
  block as current.

## 4. Proposal gate

Every cover change is one record naming: the change class
(add, re-variant, re-height, re-scroll, restyle, remove); why a
stacked page, card, or drawer cannot present the
content; the principal block as published by Backend,
including what its importance actually means; the variant; the surfaces
and sections affected; the cover and call-site denominator
counted on merged `dev` before the change, script-injected
rows included; height unit and scroll region;
principal/secondary placement; short-height, restack, or
scroll behaviour with its cue and keyboard path; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a cover to hide required
content, fake importance, or carry state is forbidden. No
importance or eligibility is invented here; an unproven
cover stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Cover proof, every change

Proof is per surface, never per cover in isolation, in FA
and EN, light and dark.

- The principal block is announced by name, secondary
  content is identified, and removing background, shadow,
  and centring loses no information.
- With no pointer at all, every interactive element is
  reachable in logical order, focus is visible and
  unclipped, and the cover adds no tab stop.
- At 1440/1024/768/375, short heights, and 200% zoom, the
  declared scroll or restack happens, the principal action
  stays reachable, controls keep the 32/44 floors, safe
  areas are padded, and no page horizontal scroll or
  clipped principal content appears.
- FA/RTL and EN/LTR keep visual, DOM, and tab order in
  agreement, and isolated Latin values stay with their
  labels.
- Every height resolves to the declared `dvh` rule; no
  legacy `100vh` cover and no unproven `overflow:hidden`
  stage remains on the surface.
- In forced-colors, the principal block and item states
  survive in system colours; under reduced-motion, any
  stage entrance stills without moving content.
- Loading, empty, and error states keep the declared
  geometry and state themselves in words; nothing jumps,
  vanishes, or is replaced by a previous block presented as
  current.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never cover acceptance, and code reading alone
never passes a height or direction item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected rows included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, height unit, and scroll effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared cover
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, height, and scroll change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across heights/widths and both directions;
   the denominator never silently shrinks, and a removed
   dialect needs scripted proof of no consumption on the
   merged tree, including dynamically built references, plus
   tests.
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
  of 62 keys are wired today. Cover principal names and
  labels follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Covers inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No cover change waives either gate; a
  destructive action inside a cover still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is promoted,
  staged, or labelled fresh, stale, online, or offline from
  an invented age, no cover reorders agents against D4,
  and no bulk-selection pattern is introduced under D1.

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
one cover score. A cover change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 principal block
named in words, C4 one declared height unit, C5 short-height
scroll declared and principal reachable, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, principal naming, height unit,
short-height scroll, and keyboard/touch/RTL/forced-colors
are partial because no cover component ships and full-height
placement is re-declared per surface in `100dvh` and legacy
`100vh` dialects, the login stage clips with hidden overflow
and no declared short-height fallback while neighbouring
columns scroll internally, safe-area padding is inconsistent,
and no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CVR1 | Manager verdict adopting this cover process | Manager, UI/UX |
| CVR2 | One cover family; retire legacy `100vh` shells | Frontend #1, UI/UX |
| CVR3 | Principal block named in words on every cover | Frontend #2, Backend |
| CVR4 | One declared `dvh` height unit with fallback | Frontend #1, Backend |
| CVR5 | Short-height scroll declared; no clipping stage | Frontend #1, QA |
| CVR6 | Logical order in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| CVR7 | Safe-area padding on every cover edge | Frontend #1, QA |
| CVR8 | Cover names and labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CVR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CVR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next login stage, empty-state stage,
wizard stage, or full-height shell change so variant, height
unit, and short-height scroll apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
