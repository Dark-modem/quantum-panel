# Radius and border process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (radius and border standard, token verdict,
text, and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document defines how
a corner radius or border value is proposed, changed, verified in both
themes and forced-colors, and retired. It adds no token, changes no code,
and claims no section acceptance or sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility standard](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Radius/border name, value, purpose, theme and forced-colors verdict, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires `tokens.css` | QA |
| Token wiring, shared shells, pilot, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning of a state a border signals | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own radius or border change. Design tokens are
UI/UX-owned; credential and server tokens are DevOps-owned, and the two
meanings are never merged in one record. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task explicitly
expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- `internal/panel/tokens.css` defines one radius scale: `--ctl-r: 10px`
  for controls (line 80) and `--r-sm: 8px`, `--r-md: 12px`, `--r-lg: 16px`,
  `--r-xl: 20px` (lines 91-94). No border-width or border-style token
  family exists; width and style are written literally at each call site.
- Literal radii still ship beside the scale. `enterprise.css` alone carries
  356 `border-radius` declarations against 111 `var(--r-*)` references,
  including literal `10px`, `12px`, `8px`, `9px`, `3px`, `2px`, and `14px`
  values that duplicate or sit between scale steps; `index.html` adds 101
  declarations, `quantum-mesh.css` 30 with no `var(--r-*)` reference, and
  `meshtabs.js` 41 inline. Pill and circle forms ship as three spellings:
  `999px`, `99px`, and `50%`.
- Borders are overwhelmingly `1px solid` (237 occurrences in
  `enterprise.css`), with literal `2px`, `1.5px`, dashed, and dotted
  variants beside it and no named contract saying which width or style
  carries which meaning.
- `forced-colors` appears zero times in the panel files read. A boundary
  carried only by a soft border color, tint, or shadow is lost in that
  mode, and no system-color border or `Highlight` focus contract exists on
  merged `dev` today.

None of this is a rendering claim. No screenshot, device, or forced-colors
execution is claimed here; visual proof binds only through the frozen-seed
screenshot set and QA run records.

## 3. When a radius or border change may be proposed

A new radius step or border value is the last resort, not the first. The
proposal record proves all four points before any value lands:

1. **A named gap.** The exact surface whose corner or boundary no existing
   step serves is named, with the section where it fails. "Looks softer"
   is not a gap; radius encodes surface class, not taste per component.
2. **Existing steps cannot cover it.** `--ctl-r` and `--r-sm` through
   `--r-xl` were tried first and the failure is shown in FA and EN, dark
   and light. A value between steps resolves to the nearer step by surface
   purpose, not by number.
3. **Both themes and forced-colors are designed first.** Every proposal
   states its dark value, light value, and forced-colors behavior before
   review. A border whose meaning disappears in forced-colors is rejected,
   however good it looks in the default theme.
4. **Call-site denominator is declared.** Added or changed values state
   how many literal sites they replace, per file, so the literal count
   strictly decreases. No token is added silently beside the literals it
   was meant to retire.

Per-section radii, component-local corner values, and inline styles in JS
templates are not contribution sources. Every radius and border value is
defined once in `tokens.css` and referenced by `var()`.

## 4. Radius contract for changes

- **One scale:** control corners use `--ctl-r`; surface corners use
  `--r-sm` (chips, small wells), `--r-md` (cards, fields), `--r-lg`
  (panels, dialogs), and `--r-xl` (large shells) by surface class. No
  component re-declares a corner, and no section ships its own scale.
- **Purpose, not value:** a step is chosen by what the surface is, never
  by matching a literal number. Renaming a token is a breaking change with
  a declared call-site denominator; repurposing an existing name to a new
  meaning is forbidden.
- **Pill and circle are named forms:** one pill spelling and `50%` for true
  circles; `99px`/`999px`/`9999px` variants converge in migration, and a
  pill is never used to fake a large radius on a rectangle.
- **Nesting steps down:** an inner surface uses the same or a smaller step
  than its parent, reduced by the padding between them where the geometry
  demands it; an inner corner larger than its parent is a defect.
- **Logical corners mirror:** asymmetric corners use logical properties
  (`border-start-start-radius` and kin) so FA and EN mirror correctly;
  physical corner properties on a directional surface are rejected.

## 5. Border contract for changes

- **Width carries rank:** `1px` is the default boundary; a heavier width
  is reserved for focus, selection, or danger emphasis named in the
  record. Half-pixel and one-off widths (`1.5px`, `2.5px`) converge to the
  named widths in migration.
- **Style carries meaning:** solid is a real boundary; dashed means
  provisional, drop target, or not-yet-real, and is never decoration;
  dotted is not a third synonym. A style change is a meaning change and
  needs its own verdict.
- **Color is tokenized:** border color comes from a named token in both
  themes; a literal hex or `rgba()` border is migration debt. A border
  that identifies a control or state meets at least 3:1 against adjacent
  surfaces in both themes, proven per pair, never rounded up.
- **Border is never the only signal:** selection, error, and status also
  carry text, icon, or fill change. Removing the border must not remove
  the meaning.
- **Layout does not shift:** a state that adds a border reserves its width
  in the resting state, so hover, focus, and error never move content.

## 6. Theme and forced-colors contract

- Dark and light values land in the same change, with the contrast pair
  recorded for every border that identifies a control or state. A pair
  that cannot be proven is recorded unproven with owner and next step,
  never passed by rounding.
- In forced-colors, boundaries use system colors (`ButtonBorder`,
  `CanvasText`), focus uses `Highlight`, and no meaning rides on tint,
  shadow, or radius alone. `forced-color-adjust: none` needs a recorded
  verdict per surface, never a blanket rule.
- Print drops decorative borders and keeps structural ones in a
  print-safe color; radius never clips printed content.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created. `tuNoVitals` is
  added only with the approved #200 text, and the 29 dead keys are removed
  only after proving no consumption, with tests. Radius and border work
  never introduces a second copy path; a border never replaces the text
  state; 0 of 62 keys are wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end detail
  drawer for agent detail, with no separate detail page and dialog only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  Drawer corners and its inline-start border follow this process; the
  decision is not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No radius or border
  change waives either, a focus border never substitutes for correct
  initial focus, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand; a
  selection border never implies a bulk model. No stale threshold is
  invented under D3/D12/Q1; Backend owns that evidence, and a dashed or
  dimmed border never implies a freshness threshold.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 radius scale, one definition in
`tokens.css`; C3 literal sweep, one pill spelling; C4 border width/style
contract; C5 theme contrast pairs; C6 RTL logical corners; C7 forced-colors
and P0 gate; C8 screenshot evidence in both languages.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes everywhere
because it is shared; the radius scale is partial everywhere because the
scale exists but literal corners ship beside it in every section; the
literal sweep is partial because three pill spellings and inline JS radii
remain; the border contract is partial because width and style have no
named tokens; theme pairs are partial because border contrast is not
recorded per pair; RTL is partial because logical corners are not verified
per surface; forced-colors and the P0 gate fail everywhere, as does
screenshot evidence at **0/108**. No section acceptance, compliance, or
sign-off is claimed.

## 9. Queue RB1–RB10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| RB1 | Record the radius/border change template: gap, themes, denominator | UI/UX | Merged record used by the next token PR |
| RB2 | Name border width/style tokens in `tokens.css` | Frontend #1 | Token inventory on merged `dev` |
| RB3 | Literal radius sweep to the scale, per file | Frontend #1, Frontend #2 own sections | Declared denominator, grep proof per file |
| RB4 | Converge pill spellings to one named form | Frontend #1 | Grep proof on merged tree |
| RB5 | Inline JS radii out of templates into classes | Frontend #2, Frontend #1 shared | Zero inline `border-radius` in JS |
| RB6 | Border contrast pairs recorded, dark and light | UI/UX, QA verifies | Pair table with ratios, none rounded |
| RB7 | Logical-corner pass for directional surfaces | Frontend #2, UI/UX acceptance | FA/EN screenshot pairs |
| RB8 | Forced-colors layer: system-color borders, `Highlight` focus | Frontend #1 | Forced-colors run record, QA verified |
| RB9 | Close both P0 gates before any section acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| RB10 | Screenshot evidence FA/EN at the frozen seed, then sign-off review | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A radius step or border value is retired only with a recorded verdict, a
declared call-site denominator for every `var()` reference, scripted proof
of no remaining consumption on the merged tree, and its forced-colors
behavior removed or repointed in the same change. A retired value is never
left as a literal at its old call sites. No retirement duration is
invented; an unknown consumer blocks removal, and rollback is the exact
merge SHA.
