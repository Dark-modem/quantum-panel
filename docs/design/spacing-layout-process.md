# Spacing and layout process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (spacing scale, grid, density verdict,
RTL layout, text, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document defines how a spacing value, layout region, or density mode
is proposed, verified in FA/EN, and retired. It adds no token, changes no
code, and claims no section acceptance or sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The typography
and spacing standard owns the scale; this document is the change path that
feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Spacing scale, grid, density verdict, RTL layout, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires tokens and pilot | QA |
| Token wiring, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning or completeness of data a layout region presents | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own spacing change. Design tokens (`--sp-*`)
are UI/UX-owned; credential and server tokens are DevOps-owned, and the
two meanings are never merged in one record. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- The spacing scale is eight tokens on a 4px grid in
  `internal/panel/tokens.css:66-73`: `--sp-1` 4px, `--sp-2` 8px,
  `--sp-3` 12px, `--sp-4` 16px, `--sp-5` 20px, `--sp-6` 24px,
  `--sp-8` 32px, and `--sp-12` 48px. There is no `--sp-7` or other
  intermediate step; a value between steps is off-scale, not a new token
  by default.
- Control geometry is tokenised beside it: `--ctl-h: 36px`,
  `--ctl-icon: 32px`, and `--ctl-touch: 44px` at `tokens.css:76-78`.
- Adoption is real but uneven: `var(--sp-…)` appears 294 times in
  `enterprise.css`, 11 in `index.html`, and 6 in `base.css`, while literal
  `padding`, `margin`, and `gap` declarations still ship beside the
  tokens in every stylesheet read.
- Density today is one table inset, not a layout mode:
  `--ent-tbl-py: var(--sp-2)` and `--ent-tbl-px: var(--sp-3)` at
  `tokens.css:468-469`, and compact density changes only the vertical
  cell inset to `--sp-1` (`tokens.css:484`), with the merged comment
  that density changes cell insets, not the size of a button in a row.
- Logical properties carry RTL: `enterprise.css` uses `margin-inline`
  51 times, `padding-inline` 24, and `inset-inline` 44, with zero
  physical `margin-left/right` or `padding-left/right`; `base.css` is
  likewise physical-free, while `index.html` still carries 2 physical
  declarations.
- Responsive behaviour is spread across many breakpoints: 82 `@media`
  rules in `enterprise.css`, 22 in `index.html`, and 2 in `base.css`,
  with no single declared layout-region contract tying them together.

None of this is a rendering claim. No spacing value, breakpoint, or
density step beyond the merged values above is invented here; a new one
binds only after a recorded verdict with rendered evidence in FA and EN.

## 3. When a spacing or layout change may be proposed

A new token or region is the last resort, not the first. The proposal
record proves all four points before anything lands:

1. **A named surface and relationship.** The exact component, section,
   and neighbour relationship the eight steps cannot express is named.
   "More air" is not a gap.
2. **Existing steps tried first.** The nearest `--sp-*` steps above and
   below were rendered in FA and EN and shown to break the relationship;
   a preference seen in one language never justifies a step the other
   language also pays for.
3. **Density and target impact declared.** The record states what the
   change does in compact density and proves no interactive target falls
   below the 32px fine-pointer floor or the 44px touch token.
4. **Call-site denominator declared.** Literal spacing values the change
   migrates are counted before migration, and the count only shrinks;
   no literal is added silently beside a new token.

Per-section spacing values, negative margins used as layout, and
fixed pixel widths that clip FA text are not contribution sources.
Every spacing value is a token in `tokens.css`, defined once.

## 4. Grid and layout contract

- **One grid:** insets, gaps, and region padding use the eight `--sp-*`
  steps only. Hairlines, borders, and icon strokes are not spacing and
  keep their own contracts; everything else that separates two surfaces
  is on the grid.
- **Regions, not margins:** layout space belongs to the region that owns
  it — page, card, toolbar, table, drawer, dialog — declared as padding
  or gap on that region. A child reaching outside its region with margin
  to fix a parent's spacing is a defect.
- **No data hidden by layout:** a narrower region reflows, stacks, or
  scrolls internally; it never drops a column, row, or action to fit.
  Horizontal page scroll is a failure at every acceptance width.
- **Reserved geometry:** loading and empty states occupy the region the
  loaded content will occupy, so arrival of data does not move controls
  under the pointer or shift focus.
- **Zoom and text scaling:** layout survives 200% zoom and longer FA/EN
  strings by wrapping or stacking; truncation of a name or value always
  keeps the full text reachable, never only in a `title`.

## 5. Density contract

- **Density is padding, not targets:** compact density may reduce cell
  and region insets by one `--sp-*` step; it never reduces a control
  below `--ctl-icon` 32px on fine pointers or `--ctl-touch` 44px on
  coarse pointers, exactly as the merged table rule already states.
- **One density meaning:** today compact means table cell inset only.
  Extending density to cards, toolbars, or forms is a verdict with a
  declared denominator per surface, never a silent reuse of the same
  switch with a wider effect.
- **Density is a device preference,** labelled with its scope, applied
  without reload, and never changes which data or actions exist — only
  how much space surrounds them.
- **Comfortable is the default proof:** every surface is accepted in
  comfortable density first; compact is proven additionally, never
  instead.

## 6. RTL layout contract

- **Logical properties only:** `margin-inline`, `padding-inline`,
  `inset-inline`, and `border-inline` carry every directional spacing;
  physical left/right spacing is migration debt with a declared
  denominator, starting from the 2 declarations in `index.html`.
- **Inline axis mirrors, block axis does not:** reading-order layout,
  drawer placement at the inline end, and back/forward affordances
  mirror between FA and EN; vertical rhythm, chart time axes, and data
  flow direction never mirror.
- **Technical values stay isolated:** Latin identifiers, addresses, and
  numbers inside FA layout sit in `<bdi>` so spacing around them does
  not reorder; the layout proof includes the longest real value, not a
  placeholder.
- **Both languages, same grid:** FA and EN use the same `--sp-*` steps;
  a language-specific spacing value needs a verdict naming the script
  metric that forces it.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  `tuNoVitals` is added only with the approved #200 text, and the 29
  dead keys are removed only after proving no consumption, with tests.
  Layout work never introduces a second copy path; 0 of 62 keys are
  wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end
  detail drawer for agent detail, with no separate detail page and
  dialog only for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only in
  its own sections. This is a decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No spacing change
  waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 eight-step grid adoption, no
off-scale value; C3 density meaning declared per surface; C4 logical
properties only, RTL proof; C5 responsive regions, no hidden data, target
floor kept; C6 literal-spacing migration denominator; C7 P0 gate closed;
C8 screenshot evidence in both languages and themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes
everywhere because it is shared; grid adoption is partial because token
use is real while literals ship beside it; density is partial because
compact means one table inset with no declared wider meaning; RTL is
partial because logical properties dominate while 2 physical
declarations remain; responsive regions are partial because breakpoints
work without one region contract; migration is partial because no
denominator is declared; the P0 gate fails everywhere; screenshot
evidence fails everywhere at **0/108**. No section acceptance,
compliance, or sign-off is claimed.

## 9. Queue LAY1–LAY10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| LAY1 | Record the spacing change template: surface, steps tried, denominator | UI/UX | Merged record used by the next spacing PR |
| LAY2 | Declare the literal-spacing call-site denominator per file | Frontend #1, Frontend #2 own sections | Counted inventory on merged `dev` |
| LAY3 | Migrate literal insets and gaps to the eight steps, section by section | Frontend #1, Frontend #2 own sections | Denominator only shrinks, QA verified |
| LAY4 | Verdict the density meaning beyond table cells, or keep it table-only | UI/UX verdict, Frontend #1 | Recorded verdict with per-surface denominator |
| LAY5 | Remove the 2 physical spacing declarations in `index.html` | Frontend #1 | Logical-property grep proof, FA/EN render |
| LAY6 | One layout-region contract tying the breakpoint spread together | Frontend #1, UI/UX acceptance | Region table plus acceptance-width record |
| LAY7 | Target-floor audit in compact density, 32px fine and 44px touch | QA, UI/UX | Measured target record per section |
| LAY8 | Reserved-geometry check for loading and empty regions | Frontend #2 own sections, QA | No-shift record at the frozen seed |
| LAY9 | Close both P0 gates before any section layout acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| LAY10 | Screenshot evidence FA/EN, dark/light, at the frozen seed | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A spacing step or density mode is retired only with a recorded verdict, a
declared call-site denominator for every token and literal that
referenced it, scripted proof of no remaining consumption on the merged
tree, and a named replacement step for every surface that used it. A
surface that loses its step keeps its region relationship, never a silent
collapse. No retirement duration is invented; an unknown consumer blocks
removal, and rollback is the exact merge SHA.
