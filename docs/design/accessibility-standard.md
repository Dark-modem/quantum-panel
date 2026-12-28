# Accessibility standard — six sections (phase 2)

Status: design standard for `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, `benchmark`. It extends
[design-standard.md](design-standard.md),
[iconography-standard.md](iconography-standard.md) and
[typography-spacing-standard.md](typography-spacing-standard.md)
with a measured audit and the final measurable rules (the
iconography and typography links resolve once PR #97 and PR #102
merge). It does not
change code and claims no conformance level: §2 states what was
measured in source, §3–§9 state the standard, and §10 lists what
only real assistive-technology testing can settle.

Evidence base: `dev` at `f44a535`, read fresh through the GitHub
connector. Counts come from a scripted scan of eight files in
`internal/panel/` (`index.html`, `app.js`, `meshtabs.js`,
`topology.js`, `tokens.css`, `base.css`, `enterprise.css`,
`quantum-mesh.css`); `mesh.html`, `mesh.js`, `tunnel_overview.js`
and `design-system.html` were not scanned, so counts are a floor,
not a census. Line numbers are that revision's. Contrast ratios
were computed from token values with the WCAG relative-luminance
formula; `color-mix()` results are computed in sRGB as the browser
resolves them. Nothing here was tested with a screen reader, a
keyboard-only pass over the running panel, or a zoom/reflow pass —
see §10.

## 1. Target

The bar is WCAG 2.2 AA for the six sections, in FA (RTL) and EN,
at 1440/1024/768/375, in both themes and every accent preset.
"Target" is deliberate: this document is the yardstick, not a
conformance claim. A section may claim AA only after the §10
checks pass on the running build and the screenshot pack (#71)
shows the focus and state shots.

## 2. Audit on dev

### 2.1 What already works

| Area | Evidence |
|---|---|
| Text contrast, both themes | Every content token ≥4.5:1 on `--bg`/`--s1`/`--s2`: dark `--faint` is the floor at 5.05:1 on `--s2` (`tokens.css` dark block); light `--faint` 4.77:1 on `--bg`, 5.34:1 on white |
| Status text | Dark `--ok` 8.21:1, `--wr` 9.76:1, `--er` 6.76:1, `--info` 8.73:1 on `--s1`; white on `--ok-fill` 5.48:1, `--er-fill` 6.47:1, `--wr-fill` 4.92:1, `--info-fill` 5.93:1 |
| Accent presets | All six presets plus default pass both ways: accent as text on `--s1` 4.72–8.36:1 dark, on white 4.81–6.18:1 light; label on fill ≥4.92:1 (`enterprise.css:241-261`, values recomputed, comment claims verified) |
| Focus ring | One global `:focus-visible` ring, 2px `var(--tx2)` + 2px offset (`base.css:95-102`); 51 `focus-visible` rules total, no `outline:none` without a replacement except §2.2 |
| Landmarks & tabs | `<main>`, labelled `<nav role="tablist">` ×2, `<aside>` drawer (`index.html:1563-1647`); 18 `role="tab"`, 20 `role="tabpanel"` |
| Dialogs | 21 `role="dialog"` in `index.html`, all 21 with `aria-modal`; 28 dialogs total across sources |
| Live regions | 21 `aria-live` (18 `polite` in `index.html`, 1 `off`), 20 `role="status"`, 17 `role="alert"` |
| Names | 212 `aria-label`, 301 `aria-hidden` (decorative svg), 251 `<label>`, 180 `for=` |
| Graph nodes | Topology nodes/edges are focusable `role="button"` with `aria-label` name + state (`topology.js:709`, `topology.js:811`); graph svg `role="img"` labelled (`topology.js:859`) |
| Motion | 24 `prefers-reduced-motion` references; blanket guard `base.css:111` |
| Language | `lang`/`dir` set on `<html>` and switched with locale (`index.html:49-50`, `app.js:1284`) |
| Decorative canvas | The one `<canvas>` is `aria-hidden` artwork (`index.html:1516`) |

### 2.2 Gaps measured in source

| # | Gap | Evidence |
|---|---|---|
| A11Y-1 | No skip link; keyboard users tab through sidebar + topbar on every section switch | 0 skip-link matches in all eight files |
| A11Y-2 | Focus removed on graph nodes/edges: `.cl-n`/`.cl-e` set `outline:none` with no `:focus-visible` replacement in that block, so the global ring is suppressed exactly where §9 of the topologies spec needs it | `enterprise.css:596`, `enterprise.css:612` |
| A11Y-3 | Search inputs remove outline on `:focus` and rely on border colour alone (1px, colour-only change) | `enterprise.css:1960`, `enterprise.css:2560`, `enterprise.css:2562` |
| A11Y-4 | Touch targets below 32px in section chrome: topology inline/kebab buttons 28×28, topology action buttons 30px high, chips 26px, range input `min-height:24px`; visual delta already flagged the 30px range segment | `enterprise.css:1284`, `enterprise.css:1289`, `enterprise.css:1315`, `enterprise.css:1643`, `enterprise.css:648` |
| A11Y-5 | Checkbox/radio hit area 18×18 with no enlarged label target guaranteed | `tokens.css:20` |
| A11Y-6 | Table headers mostly unscoped: 145 `<th>` across sources, only 7 `scope=` (all `index.html`); JS-built tables (app.js 75 `<th>`, meshtabs.js 52) have none | scan counts §2 |
| A11Y-7 | Label association incomplete: of 143 inputs with `id` in `index.html`, 39 have no matching `label[for]` (some may be wrapped or `aria-label`led — 12 inputs carry `aria-label`); 80 inputs carry `placeholder`, which must never be the only name | scan counts §2 |
| A11Y-8 | Error wiring is CSS-only: `input[aria-invalid="true"]` styled (`quantum-mesh.css:157`) but zero `aria-invalid` set in HTML/JS and only 4 `aria-describedby` (all `index.html`); `setFieldError` has no call site (visual delta) | scan counts §2 |
| A11Y-9 | `aria-busy` appears once in all sources; pending states (#77) are visual-only almost everywhere; the new `setBtnLoading` is shadowed so its aria path never runs (visual delta) | `app.js` ×1 |
| A11Y-10 | Heading structure thin: 2 `<h1>` and 5 `<h2>` in static HTML for six sections; section titles are largely styled divs, so heading navigation finds almost nothing | scan counts §2 |
| A11Y-11 | No `forced-colors` support anywhere; borders/shadows that carry state vanish in Windows High Contrast | 0 matches |
| A11Y-12 | `title=` used 113 times, including as the only name on some icon buttons; title is not an accessible name on touch or keyboard | scan counts §2; iconography §8 |
| A11Y-13 | Positive-tabindex risk is absent (13 `tabindex="0"`, 17 `tabindex="-1"`, none positive) — keep it that way; listed so regressions are caught | scan counts §2 |

## 3. Contrast standard

1. Normal text ≥4.5:1, large text (≥24px, or ≥18.66px bold)
   ≥3:1, UI component boundaries and state indicators ≥3:1
   against adjacent colours — computed from token values, both
   themes, every accent preset, before merge. The §2.1 table is
   the current passing baseline; no token change may drop a pair
   below it without a recomputed table in the same PR.
2. Colour is never the only signal: status always pairs colour
   with icon + text label (#77 copy); selected/current always
   pairs fill with weight, underline or `aria-current`/`aria-selected`.
3. Disabled text is exempt from 4.5:1 by WCAG but not from
   legibility here: disabled labels stay ≥3:1 and the disabled
   reason (U4) is readable text, never colour-only.
4. Focus ring ≥3:1 against every surface it can land on; the
   current `--tx2` ring passes on `--bg`/`--s1`/`--s2` in both
   themes and is the standard ring (§4).

Acceptance: a contrast table for any changed token pair in the
PR description; zero text pairs below 4.5:1 in the six sections.

## 4. Focus and keyboard standard

1. One ring everywhere: `:focus-visible` 2px solid `var(--tx2)`,
   offset 2px (`base.css:95`). No component may set
   `outline:none` on a focusable element without an equal or
   stronger `:focus-visible` replacement in the same rule block —
   fixes A11Y-2/A11Y-3.
2. Skip link first in DOM: "Skip to content" / «رفتن به محتوا»,
   visible on focus, targets `<main>` — fixes A11Y-1.
3. Every action reachable and operable by keyboard alone, in
   visual order, in RTL and LTR; no positive `tabindex`, ever
   (A11Y-13). Roving tabindex only inside tablist, menu, listbox
   and the topology graph, per their ARIA patterns.
4. Dialogs (unified modal, #60): focus moves in on open, is
   trapped while open, `Esc` closes, focus returns to the
   invoker; `role="dialog"`, `aria-modal="true"`,
   `aria-labelledby` the title. The 21 static dialogs already
   carry the attributes; behaviour is §10-verified, not assumed.
5. Menus/popovers: `aria-haspopup`, `aria-expanded` kept in sync
   (only 8 `aria-expanded` today — every disclosure must have
   one), arrow-key navigation, `Esc` closes and refocuses.
6. No keyboard trap outside a modal; no focus loss to `<body>`
   after delete/refresh — focus lands on the nearest surviving
   control or the section heading (`tabindex="-1"`).

Acceptance: keyboard-only walk of each section completes every
task in the section spec; focus visible in every screenshot-pack
state shot that contains a focused control.

## 5. Touch and pointer standard

1. Minimum target 32×32 CSS px for every control in the six
   sections (the design-standard floor the 30px range segment
   already violates); primary actions and row actions on touch
   layouts (≤768) ≥40px high. Fixes A11Y-4: topology inline
   buttons, kebab, chips and range input grow or gain padding
   hit area without changing glyph size (iconography §3).
2. Checkbox/radio: the label is part of the target; combined
   hit area ≥32px high (A11Y-5).
3. Hover-only affordances are forbidden: anything revealed on
   hover (row actions, tooltips carrying the only name) is also
   reachable by focus and by tap. `title=` is supplementary
   only, never the name (A11Y-12).
4. Drag interactions (graph pan, sliders) always have a
   non-drag equivalent: buttons or keyboard (§8).

Acceptance: measured target sizes in the fixing PR; zero
controls below 32px in the six sections at 375.

## 6. Names, roles and structure standard

1. Every control has an accessible name in the active language:
   visible text first, `aria-label` (FA/EN per iconography §6)
   for icon-only, `label[for]`/`aria-labelledby` for fields.
   `placeholder` is never the name (A11Y-7). Name contains the
   visible label text where one exists (label-in-name).
2. Native elements first: `<button>`, `<a href>`, `<input>`,
   `<select>`, `<table>`. `role="button"` on a non-button (4
   today, graph nodes/edges) only where no native element fits,
   with Enter **and** Space handling.
3. One `<h1>` per section view (the section title), `<h2>` for
   card/region titles, no skipped levels, headings are text not
   styled divs (A11Y-10). Landmarks: one `<main>`, labelled
   `<nav>`, complementary regions labelled.
4. Tables: `<th scope="col">` on every column header, row
   header where the first cell names the row; stacked-card mode
   (≤640) keeps `data-label` **and** the header association for
   AT (visually-hidden header row or `aria-label` per cell) —
   fixes A11Y-6.
5. Tabs follow the tablist pattern end to end: `aria-selected`,
   `aria-controls`, arrow keys move, activation on focus or
   Enter consistently in both navs.
6. Decorative svg/canvas `aria-hidden="true"` and
   `focusable="false"`; informative svg `role="img"` + name
   (iconography §6).

Acceptance: accessibility-tree snapshot per section shows named
controls, one h1, scoped headers; zero unnamed buttons/inputs.

## 7. Forms, errors and status announcement

1. Every field: persistent visible label, `aria-describedby`
   for hint and error text, `aria-invalid="true"` while invalid,
   error text from #77 keys, announced on submit via
   `role="alert"` summary plus inline messages — wiring
   `setFieldError` is part of this (A11Y-8). Validation pattern
   is A4 (#66); this section adds only the AT wiring.
2. Status changes announce politely: one `aria-live="polite"`
   region per section for toasts/results, `role="alert"` only
   for errors that block the task. No live region re-announces
   on re-render; text is set once per event.
3. Pending: the pending control or region carries
   `aria-busy="true"` and its label switches to the #77 pending
   copy; completion announces through the live region (A11Y-9).
   The shadowed `setBtnLoading` (visual delta) is fixed or
   removed so exactly one implementation runs.
4. Disabled actions expose their reason as text (U4), reachable
   by keyboard and AT — a disabled button that cannot be focused
   must have its reason in adjacent text, not only `title=`.
5. Required fields marked in text, not colour/asterisk alone;
   autocomplete attributes on identity fields where applicable.

Acceptance: submit-with-errors, pending and success flows in
each section announce exactly once, in FA and EN.

## 8. Graph and chart standard

1. Topology graph keeps the topologies-spec §9 contract:
   focusable nodes/edges with name + state, arrow-key pan,
   `+`/`-` zoom, `0` fit, Enter selects, `aria-live` announces
   selection, and a visually-hidden text summary (member count,
   link states) equivalent to the picture. The A11Y-2 focus
   suppression is removed so the focused node/edge is visible.
2. Charts (dashboard, benchmark): every chart has a text
   equivalent — data table or summary sentence with the same
   numbers — reachable without hover; series distinguished by
   label/pattern as well as colour; benchmark four-state model
   (#60) is text, never colour-only, and unmeasured is announced
   as unmeasured, not zero.
3. Rings/gauges: `role="img"` with value in the name, or
   `role="meter"` where the value updates; decorative rings
   `aria-hidden`.

Acceptance: graph task (find a named node, read its state)
completable by keyboard + AT announcement alone; every chart
number available as text.

## 9. Language, RTL, zoom and preferences

1. `lang` and `dir` on `<html>` always match the UI language
   (already true, §2.1); inline language switches (names, IPs,
   units) wrapped in `<bdi>`/`dir="ltr"` spans so AT pronounces
   and orders them correctly (typography §6).
2. Accessible names, live-region text and error copy exist in
   FA and EN with the same keys (#77); no English-only
   `aria-label` remains in FA mode.
3. Reflow: no loss of content or function at 320 CSS px width
   or 200% zoom; no two-dimensional scrolling except tables
   that stack instead (≤640 card mode) and the graph, which
   pans by design with keyboard equivalents.
4. `prefers-reduced-motion`: non-essential animation off
   (blanket guard exists, `base.css:111`); loading spinners may
   remain but must not flash >3 times/second anywhere.
5. `forced-colors`: state-bearing borders/outlines use
   `CanvasText`/`Highlight` system colours under
   `@media (forced-colors: active)`; `forced-color-adjust:none`
   only on the accent swatches themselves (A11Y-11).

Acceptance: FA and EN passes at 375 and 200% zoom with no
clipped names; forced-colors screenshot per section.

## 10. Unknowns — needs real testing, not assumed

None of the following is claimed by this document; each needs
the named test on the running build, owned by QA with UI/UX
reviewing results:

- Screen-reader passes (NVDA/JAWS + VoiceOver) over all six
  sections in FA and EN, including live-region behaviour,
  dialog focus trap/return, tablist and menu patterns.
- Keyboard-only task completion per section spec, including
  graph pan/zoom/select and wizard flows.
- Focus visibility on every surface (accent fills, graph,
  stacked cards) in both themes — source rules suggest it
  passes; only rendered shots prove it.
- 200% zoom / 320px reflow and text-spacing overrides.
- Windows High Contrast (forced-colors) rendering after §9.5.
- Whether the 39 inputs without `label[for]` (A11Y-7) are in
  fact named by wrapping/`aria-label` in the rendered DOM.
- Touch target measurement on device for row actions at 375.

Until these pass, the honest status is: contrast and source
structure measured; operability and AT behaviour unverified.

## 11. Section mapping and fix owners

Ownership follows the fix queue (#75): Frontend #1 owns shared
components/design system, Frontend #2 owns section skeletons;
UI/UX owns this standard and acceptance. Where a fix needs a
shared pattern first, the dependency is named.

| Section | Main gaps | Owner |
|---|---|---|
| dashboard | A11Y-10 headings, chart text equivalents §8.2, skip link A11Y-1 (shell) | Frontend #1 (shell/charts), UI/UX acceptance |
| agents | A11Y-6 table scope, A11Y-7 labels, A11Y-8 error wiring, A11Y-9 pending | Frontend #2, after shared field/error pattern from Frontend #1 |
| topologies | A11Y-2 graph focus, A11Y-4 28px row actions, §8.1 summary | Frontend #2 |
| tunnels | A11Y-6 table scope, A11Y-12 title-only names, disabled-reason text §7.4 | Frontend #2, shared table from Frontend #1 |
| cores | A11Y-5 checkbox targets, A11Y-9 install pending, status announcement §7.2 | Frontend #2 |
| benchmark | §8.2 four-state text, A11Y-4 range segment 30px, pending §7.3 | Frontend #1 |
| all / shell | A11Y-1 skip link, A11Y-3 search focus, A11Y-11 forced-colors, §6.5 tabs | Frontend #1 |

## 12. Migration order

1. Shell: skip link, search-focus replacement, forced-colors
   block (Frontend #1).
2. Shared patterns: field label/error wiring, pending
   `aria-busy`, scoped table header, 32px target floor in
   shared buttons/chips (Frontend #1).
3. Graph focus ring + text summary; topology row-action size
   (Frontend #2).
4. Section passes: headings, names, table scope, chart text
   (Frontend #2 per §11).
5. §10 verification passes; only then any AA claim, recorded
   in the visual sign-off.

Acceptance for this standard as a whole: §3–§9 acceptance lines
met per section, §10 tests run with results recorded, and zero
A11Y-1…A11Y-12 gaps open. A11Y-13 is a regression guard, checked
by grep in review.
