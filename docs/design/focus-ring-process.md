# Focus ring process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (focus-indicator standard, contrast
acceptance, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how the focus indicator
— its token, geometry, contrast proof, and forced-colors behaviour —
enters, changes, or leaves the panel. It changes no value, implements
nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[modal and dialog](modal-dialog-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Focus ring standard, token, contrast and visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Ring implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, status meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Where focus lands is behaviour, not paint:
a visible ring on the wrong control is still a defect, and this
process never trades one for the other.

## 2. The focus ring on merged `dev` today

One global rule exists and is the right shape: `:focus-visible` draws a
2px solid outline in `--ent-focus` with a 2px offset (`base.css:92-95`),
inputs tighten the offset to 1px (`base.css:96-98`), and the comment
above it already records why an outline, not a shadow, carries focus:
high-contrast modes suppress shadows (`base.css:91`). `--ent-focus` is
defined once as `var(--ac)` (`tokens.css:475`), so the ring follows the
accent, including every `data-acc` preset and both themes.

Around that single rule, dialects ship. `enterprise.css` restates the
ring about fifteen times with offsets from -2px to 3px
(`enterprise.css:44`, `81`, `99`, `477`, `1279`, `1284`), some surfaces
ring in raw `--ac` instead of `--ent-focus` (`index.html:1004`,
`quantum-mesh.css:105`, `155`), the theme and language toggles ring in
the 70% mix `--ac-out70` (`index.html:1384`, `1398`), and one injected
rule falls back to `--info` (`meshtabs.js:539`). Text inputs use a
second grammar entirely: border colour plus a 3px 18% tint shadow on
plain `:focus` (`tokens.css:361-364`), which forced-colors would erase.
Two graph surfaces remove the outline and substitute an SVG stroke
(`enterprise.css:608`, `612`, `624`, `633`). `forced-colors` appears
nowhere in the panel stylesheets or scripts, so the layer that would
replace the ring colour with a system colour is missing, not optional.
No per-surface contrast record for the ring exists on merged `dev`:
the accent's text proof is not a ring proof against every adjacent
surface, tint, and preset.

## 3. The focus ring contract

- **One ring, one token.** Every keyboard-focusable surface shows the
  same indicator: 2px solid `--ent-focus`, offset declared per surface
  class (control, field, row, graph node) and never invented per
  component. Raw `--ac`, `--ac-out70`, and `--info` ring colours are
  migration debt; the token is the only ring colour a change may name.
- **Outline carries focus, never shadow alone.** A shadow, tint, or
  border-colour change may accompany the ring; none may replace it,
  because forced-colors and high-contrast modes suppress shadows and
  tints. Field focus keeps the outline grammar of every other control.
- **Visible against everything adjacent.** The ring is proven at least
  3:1 against the surface behind it and the control inside it, in
  light and dark, for the sky-blue default (hue 202) and every preset
  the change touches, including on soft tints, selected rows, and
  danger fills. A ring visible on the page but lost on a tint fails.
- **Never obscured, never clipped.** Scroll containers, sticky
  headers, drawers, and dialogs keep the full ring inside the visible
  area when focus arrives by keyboard; an offset that pushes the ring
  under a sticky bar or outside an `overflow: hidden` card is a
  defect in the container, fixed there, not by thinning the ring.
- **Focus-visible, honestly.** The ring appears for keyboard and
  assistive-technology navigation and does not flash on pointer use,
  but programmatic focus after a dialog, drawer, or route change is
  always visible: the user must be able to see where the panel put
  them. Removing the outline without a proven substitute is forbidden;
  the graph stroke substitute must meet the same 3:1 proof.
- **Forced-colors is a variant, not a patch.** In forced-colors mode
  the ring is a system colour (`Highlight`) at the same geometry,
  selection and status keep text and shape, and
  `forced-color-adjust: none` needs a named exception record per
  surface. The ring never depends on a shadow surviving.
- **Landing and return are part of the indicator.** Dialogs land on
  the safe action, drawers land on their heading or first control,
  and closing returns focus to the opener; a ring that is visible but
  lands on a danger button, or vanishes on close, fails acceptance
  however good its contrast is.

## 4. Proposal gate

Every focus-ring change is one record naming: the change class (token
value, geometry, surface class, substitute, or removal); old and new
value in both themes and every affected preset; the sections and
surfaces affected; the call-site denominator counted on merged `dev`
before the change, restated ring rules and literals included; every
adjacent-surface pair re-proven (section 5); forced-colors behaviour;
the executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
`--ent-focus` to a non-focus meaning is forbidden. No contrast
exception, geometry exception, or migration duration is invented
here; any exception needs a manager verdict with Frontend evidence. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Contrast and state proof, every surface

Proof is per pair, never per colour in isolation, in light and dark,
for the default palette and every preset the change touches.

- The ring meets at least 3:1 against each adjacent colour: the
  surface behind the control, the control's own fill, and any tint,
  selected, hover, or danger background it can sit on.
- Ring geometry is proven at 200% zoom and in compact density: the
  2px ring and its offset survive without overlapping neighbouring
  controls into ambiguity, and target size never drops below the
  32px fine-pointer or 44px touch floor to make room for it.
- Hover, active, selected, disabled, and focus states stay mutually
  distinguishable in both themes; focus is never carried by colour
  change alone, and a disabled control is never focusable-looking.
- Graph and canvas focus substitutes (stroke, halo, label) meet the
  same 3:1 proof against their canvas surface in both themes and
  repaint on theme change without stale colours.
- Forced-colors behaviour is stated in the record: ring, boundaries,
  and selection survive with system colours, and status keeps text
  plus shape.

A pair that cannot be computed because the surface is data-driven is
recorded as unproven with its owner and next step, never rounded up to
a pass. Green CI alone is never focus acceptance, and code reading
alone never passes a visual item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, restated rules included.
2. **Verdict** — the senior manager decides; UI/UX states the visual
   and contrast effect in both themes before the verdict, not after.
3. **Implement** — Frontend #1 changes the token or pilot surface in
   one pull request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Both themes, every
   affected preset, and forced-colors change together, never one
   variant now and the rest later.
4. **Verify** — QA tabs every named surface in both themes, checks
   landing and return in dialogs and the drawer, sticky and scroll
   clipping, zoom, and forced-colors; the denominator never silently
   shrinks, and a removed ring rule needs scripted proof of no
   consumption on the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual result in both themes; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken in
   both themes with focus shown, never carried over from the old ring.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Focus announcements and accessible
  names are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. The
  drawer lands and returns focus under section 3 like every surface.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No ring change waives either gate; a
  perfectly visible ring around the danger button is the P0 made
  easier to see, not fixed.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no timed focus state is defined by this process.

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
focus score. A ring change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one ring token and geometry, C3 adjacent-surface contrast proof
in both themes and presets, C4 forced-colors layer, C5 ring never
obscured or clipped, C6 landing and return behaviour, C7 P0 gate
closed, C8 screenshot evidence with focus shown.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | fail | partial | partial | fail | fail |
| agents | pass | partial | partial | fail | partial | partial | fail | fail |
| topologies | pass | partial | partial | fail | partial | partial | fail | fail |
| tunnels | pass | partial | partial | fail | partial | partial | fail | fail |
| cores | pass | partial | partial | fail | partial | partial | fail | fail |
| benchmark | pass | partial | partial | fail | partial | partial | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the only
pass; the single global rule is real but restated dialects, raw ring
colours, and the field shadow grammar keep C2 partial, no
adjacent-surface record exists for C3, and clipping and landing
behaviour are unproven per section, while the forced-colors layer,
both P0 gates, and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FOC1 | Manager verdict adopting this focus ring process | Manager, UI/UX |
| FOC2 | Retire restated ring rules into the one global rule and surface classes | Frontend #1, UI/UX |
| FOC3 | Replace raw `--ac`/`--ac-out70`/`--info` ring colours with `--ent-focus` | Frontend #1, Frontend #2 |
| FOC4 | Field focus on the outline grammar; shadow only as accompaniment | Frontend #1, UI/UX |
| FOC5 | Adjacent-surface pair proof, both themes and every preset | UI/UX, QA |
| FOC6 | Graph focus substitutes proven at 3:1 or restored to outline | Frontend #1, QA |
| FOC7 | Sticky, scroll, drawer, and dialog clipping checks per section | Frontend #2, QA |
| FOC8 | Forced-colors layer with system colours and `Highlight` focus | Frontend #1, QA |
| FOC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FOC10 | Produce the 108 screenshots with focus shown before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next ring token, geometry, or surface change so
contrast proof applies from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains last,
after a recount.
