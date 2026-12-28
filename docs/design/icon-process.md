# Icon process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (icon presentation, naming,
size, stroke, alignment, accessible name, direction, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every glyph that sits beside, inside, or instead of words —
navigation and action icons, status and state glyphs, empty
and error marks, menu and toolbar icons, table row actions,
and icon-only controls — and how each icon is sized, aligned,
named, and mirrored. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts. This process governs icon layout in use; it
does not replace the merged iconography standard or any
pending contribution process.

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
| Icon presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared icon treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
an action or state means; UI/UX states how its glyph is laid
out and named. Neither may invent the other's half: an icon
never creates an action, status, or priority Backend did not
publish, and no meaning is derived from a glyph shape or a
local guess.

## 2. Icons on merged `dev` today

Icons ship in several dialects, not one family. A global rule
strokes every `svg` at 1.9 with round caps and joins
(`tokens.css:17`), and the sprite class `.i` sizes glyphs to
1.15em of the surrounding text with a -.2em baseline shift
(`tokens.css:19-20`), but only 13 sprite symbols exist
(`index.html:1434-1446`) and only 9 `<use>` references appear
across the ten panel files, while 330 inline `<svg>` elements
are pasted per surface. A second utility, `.iA`, fixes 15px
at stroke 1.85 (`base.css:32`). Section rules then resize the
same kind of glyph locally: square SVG sizes in CSS run from
9px to 34px, with 16px the most common, then 18, 14, and 22,
and 13, 15, 17, and 19px all in use, so one action can render
at four sizes in four sections with no declared reason.

Stroke drifts the same way. The declared 1.9 appears 60 times
in CSS, but stroke 2 appears 42 times, 1.8 appears 32 times,
and 1.7, 2.2, and 2.4 all appear on glyphs of similar size,
so optical weight is a per-surface accident. Some glyphs are
filled instead of stroked — kebab menus use `fill:
currentColor` with no stroke (`enterprise.css:1329`;
`topology.js:1482`) — and close controls are not glyphs at
all but the text character `×` in a shared 32px button
(`enterprise.css:76-82`; `index.html:3527`), so the same
dismiss action is a character in one dialog and a drawn path
in another. `forced-colors` appears nowhere in the ten panel
files, so a glyph whose colour carries state has no
system-colour survival story.

Naming is uneven. Most decorative glyphs are hidden with
`aria-hidden="true"` — 299 mentions across the ten files —
and many icon-only controls carry an accessible name beside
the hidden glyph, such as topology row actions
(`topology.js:1482`), agent kebabs (`meshtabs.js:1377`), and
the sidebar toggle (`index.html:1509`). But the recommended
star in benchmark is a glyph whose only name is a `title`
attribute (`app.js:10445`), so its meaning is hover-only,
and several names are baked in one language, such as
`aria-label="Edit ports"` (`app.js:1837`, `2319`). Icon-only
control boxes also disagree: the shared close button keeps
the 32px fine-pointer and 44px coarse floors
(`enterprise.css:76-82`), the mesh icon button is 38px and
34px under a breakpoint (`quantum-mesh.css:266`, `319-326`),
the ctunnel icon button is 34px and 44px coarse
(`enterprise.css:2603-2604`, `2628`), while the sidebar
toggle is 30px (`index.html:81`), under the 32px floor.

Direction is handled glyph by glyph. Fifteen `scaleX(-1)`
mirrors exist, each declared locally — the sidebar toggle
flips by pressed state and again by direction
(`enterprise.css:413-415`), a gateway icon flips only in RTL
(`enterprise.css:963`), and dial arrows flip by a `rev`
class (`enterprise.css:1054`) — with no recorded rule for
which glyphs are directional, which are not, and which must
never mirror. A new arrow therefore guesses, and a wrong
guess points the operator backwards in one language only.

## 3. The icon contract

- **An icon must earn its place.** A glyph is used only when
  it marks real, Backend-published content or a real action
  and a manager verdict records why words alone would show
  it worse: faster scanning, a repeated row action, a state
  that must be found at a glance. An icon never creates an
  action, status, severity, or priority Backend did not
  publish, never substitutes for a heading or label, and is
  never the only carrier of operational state. Inventing an
  icon dialect per section is forbidden.
- **One family, named variants, named sizes.** An icon is
  exactly one of: inline icon (glyph beside words, sized to
  the text); action icon (glyph inside a labelled control);
  icon-only control (glyph as the whole visible control);
  status glyph (state mark beside its word); empty or error
  mark (large glyph in a state block); or brand mark (logo
  or engine art, governed as identity, not as an action).
  Each variant has one class or utility, defined once, with
  its size from the declared scale 14/16/18/22px and its
  stroke stated in the same rule. A size or stroke outside
  the scale is a recorded exception, never a local literal
  copied from a neighbour.
- **One drawing system.** Glyphs come from one sprite or one
  shared definition on the 24 grid; pasting a fresh inline
  path per surface is forbidden once the family exists. The
  close glyph is one drawn glyph everywhere, not the `×`
  character in one dialog and a path in another. Filled
  glyphs are a named variant with a stated reason, not a
  silent departure from the stroke system.
- **Alignment is declared, not nudged.** Inline icons align
  to the text baseline by the family rule; action icons sit
  in a fixed box with a declared gap to their label from the
  spacing scale; status glyphs align to the first line of
  their word. Per-surface margins, transforms, and baseline
  shifts that move one glyph off the family alignment are
  forbidden. At 200% zoom and in both languages, the glyph
  stays with its word and never wraps away from it alone.
- **The name is in words, announced once.** A decorative
  glyph beside words is hidden from assistive technology so
  the words are announced once. An icon-only control carries
  an accessible name in FA and EN naming the action and its
  object, from the one copy system, never from `title`
  alone and never baked in one language. A status glyph is
  always paired with its state word; removing every glyph
  loses no information, only scanning speed. Latin
  identifiers and numbers beside a glyph stay isolated in
  `<bdi>` under Q4.
- **Direction is recorded per glyph.** Every glyph is
  classified once as directional (mirrors in RTL),
  non-directional (never mirrors), or physical (points at a
  real-world direction and says so). Mirroring follows the
  classification by logical rule, never a per-surface
  `scaleX(-1)` guess. FA/RTL and EN/LTR render the same
  meaning; a glyph that points forwards in one language
  points forwards in the other.
- **Keyboard, touch, and motion agree.** With no pointer at
  all, every icon-only control is reachable in logical
  order with visible focus the glyph never clips, and a
  decorative glyph adds no tab stop or announcement of its
  own. Icon-only controls keep the 32px fine-pointer and
  44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`); the glyph inside may be smaller, the
  control may not. In forced-colors, glyphs survive in
  system colours and words; under reduced-motion, any glyph
  transition or spin stills without hiding state.

## 4. Proposal gate

Every icon change is one record naming: the change class
(add, re-variant, re-size, re-stroke, re-align, rename,
mirror, remove); why words alone cannot show the content as
well; the action or state as published by Backend, including
what the glyph means; the variant, size, and stroke; the
surfaces and sections affected; the icon and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; accessible name in FA and
EN; direction classification; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
a glyph to fake an action, state, or priority is forbidden.
No action, grouping, or eligibility is invented here; an
unproven icon stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Icon proof, every change

Proof is per surface, never per glyph in isolation, in FA
and EN, light and dark.

- Every icon actually takes effect at its declared variant,
  size, and stroke: the family rule applies at that call
  site, verified in the rendered layout, not assumed from
  the class name.
- Glyph and word stay together at 1440/1024/768/375 and
  200% zoom; no glyph wraps away from its label, overflows
  its box, or forces page horizontal scroll.
- Decorative glyphs are silent, icon-only controls announce
  their FA and EN name once, and no meaning lives in
  `title` alone or in one baked language.
- Removing every glyph loses no information; status reads
  from its word, and unknown or stale state is named in
  words under D3/D12/Q1.
- FA/RTL and EN/LTR mirror exactly the directional glyphs
  and no others; forwards means forwards in both languages.
- With no pointer at all, every icon-only control is
  reachable in logical order with visible, unclipped focus,
  and control boxes keep the 32/44 floors.
- In forced-colors, no state signal was secretly carried by
  glyph colour; under reduced-motion, glyph transitions
  still without hiding state.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never icon acceptance, and code reading alone never
passes an alignment, naming, or mirroring item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, size, stroke, and direction class before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared icon
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, size, name, and parity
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
  of 62 keys are wired today. Icon names follow the same
  rule; no accessible name is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Icons inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No icon change waives either gate; a destructive
  icon action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no glyph is labelled
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection icon pattern is introduced under D1.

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
one icon score. An icon change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and sizes only, C3 one
drawing system and stroke declared, C4 alignment and gap
declared, C5 direction recorded in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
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
the only pass; family and sizes, drawing system and stroke,
alignment, recorded direction, and keyboard/touch/RTL/
forced-colors are partial because only 13 sprite symbols and
9 `<use>` references serve 330 inline glyphs, square sizes
run 9px to 34px outside the declared scale, stroke 1.9, 2,
and 1.8 compete on similar glyphs, close is a text character
in one dialog and a path in another, a recommended star is
named by `title` alone, some names are baked in one language,
one icon-only control sits under the 32px floor, mirroring is
fifteen local guesses, and no forced-colors layer exists,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| ICP1 | Manager verdict adopting this icon process | Manager, UI/UX |
| ICP2 | One icon family, named variants and sizes; retire dialects | Frontend #1, UI/UX |
| ICP3 | One drawing system; stroke declared per variant | Frontend #1, Backend |
| ICP4 | Alignment and gap declared; glyph stays with its word | Frontend #1, QA |
| ICP5 | Accessible names in FA/EN; no title-only meaning | Frontend #2, Backend |
| ICP6 | Direction recorded per glyph; mirror by rule | Frontend #2, UI/UX |
| ICP7 | Icon-only controls keep 32/44 floors | Frontend #1, QA |
| ICP8 | Status glyphs paired with words, one copy system | UI/UX, Frontend #2 |
| ICP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ICP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next icon, icon-only control, status
glyph, or empty-state mark change so variant, size, stroke,
alignment, name, and direction apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
