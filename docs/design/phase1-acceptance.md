# Quantum Panel — Phase 1 Design Acceptance

Status: normative for the Phase 1 dashboard skeleton. Companion:
[`design-standard.md`](./design-standard.md) (system rules) and
[`ui-audit.md`](./ui-audit.md) (evidence). Ownership: UI/UX owns final
design decisions, tokens, component states and visual acceptance;
Frontend #1 owns implementation. This document changes no code and no
token values; §1 is the exact basis for the later `tokens.css` change.

## 1. Sky-blue brand decision (final)

Current state in `internal/panel/tokens.css` (fork `dev`): one shared
accent `--accent-h:217; --accent-s:91%; --accent-l:60%`
(`#3c83f6`), `--ac-fill: var(--ac)`, `--ac-on:#ffffff`. That fill fails
white-text contrast (3.64:1, computed below), which is why a darker
fill exists ad hoc today. The brand hue moves 217 → **202 (sky blue /
آبی آسمانی)** and text accent and fill accent become separate
lightness steps, per theme:

| Token | Dark | Light |
|---|---|---|
| `--accent-h` | `202` | `202` |
| `--ac` (text, rings, selected border) | `hsl(202 90% 65%)` = `#55bbf6` | `hsl(202 88% 33%)` = `#0a689e` |
| `--ac-fill` (primary button, selected segment) | `hsl(202 88% 38%)` = `#0c78b6` | `hsl(202 88% 33%)` = `#0a689e` |
| `--ac-on` (text on fill) | `#ffffff` | `#ffffff` |
| `--ac-hover` (primary hover) | `color-mix(in srgb, var(--ac-fill) 88%, #000)` = `#0b6aa0` | `color-mix(in srgb, var(--ac-fill) 88%, #000)` = `#095c8b` |
| `--ac-soft` | unchanged formula: `color-mix(in srgb, var(--ac) 12%, transparent)` | same |

Implementation mapping for Frontend #1 (later, separate PR):
`--accent-h:202`; dark `--accent-s:90%; --accent-l:65%` and
`--ac-fill:hsl(202 88% 38%)`; light theme overrides
`--accent-s:88%; --accent-l:33%` and `--ac-fill:var(--ac)`;
`--ac-hover` darkens in **both** themes (today dark lightens, which
would drop white text below 4.5:1 with the new fill). Derived tints
(`--ac-soft`, `--ac-b30`, `--ac-b22`, `--ac-out70`) keep their
formulas. User accent presets (`data-acc`) may re-hue the accent, but
any preset fill carrying `--ac-on` text must still pass §1.1 ratios;
the sky-blue values above are the default brand.

### 1.1 Contrast evidence (computed, WCAG 2.x)

Method: Python script, sRGB relative luminance
(`L = 0.2126R + 0.7152G + 0.0722B` after linearization), ratio
`(L1+0.05)/(L2+0.05)`; `color-mix` evaluated as sRGB channel mixing.
Every ratio below is script output, rounded to 2 decimals. Surfaces
are the current token values (`--bg`, `--s1`, `--s2` per theme).

| Pair | Ratio | Verdict |
|---|---|---|
| Dark `--ac #55bbf6` on `--bg #09090b` | 9.31:1 | ≥4.5 ✓ |
| Dark `--ac` on `--s1 #121214` (card) | 8.75:1 | ≥4.5 ✓ |
| Dark `--ac` on `--s2 #18181b` (field) | 8.29:1 | ≥4.5 ✓ |
| Dark `--ac` on `--ac-soft` over `--s1` (`#1a262f`) | 7.21:1 | ≥4.5 ✓ |
| White `--ac-on` on dark `--ac-fill #0c78b6` | 4.80:1 | ≥4.5 ✓ |
| White on dark hover fill `#0b6aa0` | 5.86:1 | ≥4.5 ✓ |
| Light `--ac #0a689e` on `--s1 #ffffff` (card) | 6.02:1 | ≥4.5 ✓ |
| Light `--ac` on `--bg #f2f2f2` | 5.38:1 | ≥4.5 ✓ |
| Light `--ac` on `--ac-soft` over white (`#e2edf3`) | 5.06:1 | ≥4.5 ✓ |
| Light `--ac` on `--ac-soft` over `--bg` (`#d6e1e8`) | 4.53:1 | ≥4.5 ✓ |
| White `--ac-on` on light `--ac-fill #0a689e` | 6.02:1 | ≥4.5 ✓ |
| White on light hover fill `#095c8b` | 7.20:1 | ≥4.5 ✓ |
| Dark body `--tx #f4f4f5` on `--bg` / `--tx2 #e4e4e7` on `--s1` | 18.10:1 / 14.75:1 | ≥4.5 ✓ |
| Light body `--tx #18181b` on `--s1` / `--tx2 #27272a` on `--bg` | 17.72:1 / 13.30:1 | ≥4.5 ✓ |
| Baseline today: white on `hsl(217 91% 60%)` fill | 3.64:1 | fails ✗ (fixed by this decision) |

Rules that follow: accent text is allowed on `--bg`, `--s1`, `--s2`
and `--ac-soft` in both themes; white text only on `--ac-fill` /
hover fill / `--*-fill`; no other surface may carry accent text
without re-running this computation.

## 2. Base component state matrix (dashboard skeleton)

Tokens per `design-standard.md` §2–§6. Heights: `--ctl-h` 36px
(44px coarse pointer), radius `--ctl-r` 10px controls / `--r-md` 12px
cards / `--r-lg` 16px modals, focus ring everywhere: 2px solid
`--ac`, offset 2px, `:focus-visible` only. Motion `--dur-fast` .15s
state, `--dur` .25s enter/exit, off under `prefers-reduced-motion`.
N/A = state does not exist for that component; do not invent it.

### 2.1 Button (`.quantum-btn` primary / secondary / ghost / danger)

| State | Spec |
|---|---|
| Normal | Primary: `--ac-fill` bg, `--ac-on` label 13px/600, padding `0 --ctl-px`, gap `--sp-2`, icon 16px. Secondary: `--s2` bg, `--ln2` border, `--tx2`. Ghost: transparent, `--tx2`. Danger: `--er-soft` bg, `--er` label. Label never wraps; one primary per card/dialog. |
| Hover | Primary: `--ac-hover` (§1). Secondary/ghost: `--s3` bg, label `--tx`. Danger: border `--er-b45`. No lift, no glow, no size change. |
| Focus | Focus ring (above); ring must be visible on `--bg`, `--s1` and `--ac-fill` neighbours. |
| Disabled | Opacity `--ctl-disabled-opacity` (.55), `cursor:not-allowed`, label still readable, `disabled` attribute (not aria-only), no hover change. Disabled primary keeps fill color (dimmed), never turns gray-blue. |
| Loading | Spinner 16px replaces icon, label text unchanged, button disabled, `aria-busy="true"`, width does not change. |
| Empty | N/A — a button always has a label or `aria-label` + icon. |
| Error | N/A as a button state; a failed action returns the button to normal and reports via field error / banner / toast (`design-standard.md` §6.4, §6.7), never by coloring the button red. |

Compact toolbar size is the only other size: 30px height, 12px label.
Icon-only: 32px box fine pointer / 44px coarse, `aria-label` required.

### 2.2 Table (`.ent-tbl` in `.ent-tbl-wrap`)

| State | Spec |
|---|---|
| Normal | Header 12px/500 `--mu`, text only, sentence case; cells 13px `--tx2`, padding 8/12px (compact density 4px vertical); row border `--ln`; numeric `.num` end-aligned tabular; mono/IP `.mono` + `dir="ltr"` + `<bdi>`. |
| Hover | Row bg `--s2` (dark) / `--s3` (light); row actions fully visible (never hover-only discovery on touch). |
| Focus | Wrap is `role="region"`, `aria-label`, `tabindex="0"` with focus ring; sortable header button shows `aria-sort` + direction glyph; row action buttons individually focusable in DOM order. |
| Disabled | N/A for the table; a disabled row action follows §2.1 disabled and keeps its tooltip/`aria-label`. |
| Loading | Skeleton rows (`.ent-skel`) matching column layout and row height; header stays; no `—` placeholders, no spinner replacing the whole table after first load. |
| Empty | `.ent-empty` inside the wrap: icon 22px, H4 title, one next-step sentence, primary CTA if an action exists. Filtered-empty is a different message with Clear filters. Header row hidden in empty state. |
| Error | `.ent-empty.ent-error`: title, plain cause, Retry (secondary) button. Stale rows are not shown as if current; if stale data is kept, a banner says so with its timestamp. |

Pending cell (value still loading) = skeleton bar in that cell; zero
renders `0`; missing renders dim `—`. Three different states.

### 2.3 KPI card

| State | Spec |
|---|---|
| Normal | `--s1` bg, 1px `--ln`, radius `--r-md`, padding `--sp-4`; eyebrow label 12px `--mu`; value H2/H3 `--tx` tabular; sub-caption 12px `--dim`; optional icon chip 18px; delta/status as badge (dot + label), never color alone. |
| Hover | N/A unless the whole card is a link/button; then border `--ac-b30` and the card is one focusable element with an accessible name. Non-interactive cards do not react to hover. |
| Focus | Only interactive cards: focus ring around the card. |
| Disabled | N/A — an unavailable metric is empty/error, not a disabled card. |
| Loading | Skeleton bars for value and sub-caption at final text height; label may render immediately; card height identical to loaded state (no layout shift). |
| Empty | Value slot shows dim `—` plus sub-caption saying why (e.g. “No tunnel active yet”); never `0` for unmeasured. |
| Error | Value slot shows `--er` icon 16px + short cause in `--tx2`, Retry icon-button if refetch exists; card shell and label unchanged. |

### 2.4 Modal (`.ent-modal-ov` + `.ent-modal`)

| State | Spec |
|---|---|
| Normal | Width 520px (640px multi-field/wizard modifier), radius `--r-lg`, `--s1` bg, overlay `--ent-modal-bg`; header H4 + close icon-button (`aria-label`); body padding `--sp-4`, gap `--sp-3`; footer end-aligned ghost Cancel then primary confirm; max-height `calc(100dvh - 2*--sp-4)`, body scrolls, header/footer fixed. |
| Hover | Close button `--s3` bg; footer buttons per §2.1. Overlay hover does nothing. |
| Focus | `role="dialog"`, `aria-modal="true"`, labelled by title; focus enters first field (or title if none), trapped, returns to invoker on close; Esc closes unless unsaved destructive input. |
| Disabled | Confirm disabled only with an inline reason next to it; Cancel never disabled except while a submit is in flight. |
| Loading | Submit button loading state (§2.1); fields disabled during submit; modal does not close until the result is known. |
| Empty | N/A — a modal with no content is not opened; empty result sets use §2.2/§6.7 pattern inside the body. |
| Error | Field errors inline (§2.5); submit failure = error banner at top of body + fields re-enabled, entered values preserved. |

### 2.5 Form (field = label + control + hint/error)

| State | Spec |
|---|---|
| Normal | Label 12px/600 `--tx2` above; input/select height `--ctl-h`, radius `--ctl-r`, `--field` bg, 1px `--ln` border, 13px `--tx2` text; hint 12px `--dim` below (help only). Required marked in label text. Checkbox/radio 18px, `accent-color:var(--ac-fill)`, row ≥44px coarse. |
| Hover | Border `--ln2`; no bg change. |
| Focus | Border `--ac` + ring `0 0 0 3px color-mix(in srgb, var(--ac) 18%, transparent)`; label color unchanged. |
| Disabled | `--s2`/`--s3` bg per theme, text `--dim`, `cursor:not-allowed`, label `--mu`; value remains readable and is not submitted as empty-by-accident (use `readonly` when the value must submit). |
| Loading | Control keeps value, spinner 16px at inline-end, `aria-busy`; select options loading shows skeleton rows in the dropdown, not an empty list. |
| Empty | Placeholder `--dim`, example format only (never the label repeated); empty optional field is valid unless marked required. |
| Error | Border `--er`, message 12px `--er` under field, `aria-invalid="true"`, `aria-describedby` → message; hint replaced by error (not stacked); first error field receives focus on submit. |

### 2.6 Filter (search + dropdowns + clear, one shared pattern)

| State | Spec |
|---|---|
| Normal | Search input per §2.5 with 16px search icon; dropdown button = secondary button + chevron 14px + count badge when active; Clear = ghost button, visible only when ≥1 filter active. Bar wraps, gap `--sp-2`. |
| Hover | Per §2.1 secondary/ghost; dropdown option row bg `--s3`. |
| Focus | Buttons/inputs per §2.1/§2.5; dropdown is listbox pattern: `aria-expanded`, arrow keys move, Enter selects, Esc closes and refocuses the button. |
| Disabled | A filter with no options yet is disabled with reason in tooltip/`aria-describedby`; search never disabled while data exists. |
| Loading | Dropdown shows skeleton option rows; applying a filter keeps current results visible with table loading state (§2.2), never blanks the page. |
| Empty | No options: dropdown body = empty pattern, 12px `--dim` “No options”, no fake selectable row. Filtered result empty: §2.2 filtered-empty with Clear filters. |
| Error | Options failed to load: dropdown body = error text + Retry; current selection and results stay untouched. |

## 3. Visual acceptance criteria — dashboard skeleton

Checklist for manager/QA final review. Each item passes or fails as
written; “looks fine” is not a pass. Test at 1440px, 1024px, 768px
and 375px widths, both themes, Persian (RTL) and English (LTR).

### 3.1 Layout

- [ ] Content max width `--ent-w-page` (1180px), sidebar
  `--ent-w-sidebar` (232px); page padding `--sp-4` (≥1024px),
  `--sp-3` below. No horizontal scroll at any test width.
- [ ] All gaps/paddings are spacing tokens (§4 of standard):
  card gap `--sp-4`, card padding `--sp-4`, header-to-body `--sp-3`.
  No 6/10/14px values in new CSS (inspect computed styles).
- [ ] One H1 per screen (24px), card titles H4 (14px); nothing below
  12px anywhere, including badges, captions and chart labels.
- [ ] KPI row: 4 cards ≥1024px, 2×2 at 768px, 1 column at 375px;
  equal heights within a row; value baseline aligned across cards.
- [ ] Chart card spans the content width under the KPI row; chart
  area min-height 240px desktop / 180px at 375px; axis labels 12px
  `--mu`; series colors from tokens (`--sc1` = accent, `--sc2`),
  legend uses dot + label, never color alone.

### 3.2 KPI cards and chart area

- [ ] KPI anatomy per §2.3 in every card; tabular numerals (digits do
  not jitter when values update); unit shown once, in sub-caption or
  after value, consistently.
- [ ] Status/delta shown as badge with dot + text label; `--gold`
  appears only for premium tier, `--sc` only for second series.
- [ ] Chart empty (no data in range): empty pattern inside chart
  area with range-aware message; axes/grid do not render fake zeros.
- [ ] Chart loading: skeleton block at final chart height; KPI cards
  skeleton independently (one slow widget never blanks the page).

### 3.3 Empty / error / loading states

- [ ] First load: skeletons match final layout (KPI heights, chart
  height, table rows); no `—` placeholders, no layout shift >0 when
  data lands (compare screenshots before/after).
- [ ] Empty dashboard (fresh install): each widget shows its empty
  state with next step + CTA where an action exists; nothing is red.
- [ ] Error (API down): per-widget error with Retry; page shell,
  sidebar and other widgets remain usable; error text is plain cause,
  no raw status codes in the title.
- [ ] Zero vs empty vs pending are visually distinct (§2.2, §2.3).
- [ ] Loading buttons/spinners follow §2.1; no full-page spinner
  after first paint.

### 3.4 Persian RTL + English

- [ ] `dir=rtl` mirrors layout via logical properties only: sidebar
  side, card action alignment, table numeric alignment, modal footer
  order, filter bar order. No hard-coded left/right in new CSS.
- [ ] Directional icons (back/next/chevrons) mirror; non-directional
  icons (search, settings, bolt) do not.
- [ ] Numbers, IPs, ports, keys and rates render LTR inside `<bdi>`
  with tabular numerals in both languages; Persian text uses
  Vazirmatn, no fallback-font flash after load.
- [ ] Every icon-only control has an accessible name in the active
  language; button labels keep one name across button → dialog →
  confirmation → toast in each language.
- [ ] Long Persian and English labels truncate with ellipsis in KPI
  labels and table cells; controls never wrap to two lines or
  overflow their card at 375px.

### 3.5 Responsive and interaction

- [ ] Breakpoints: ≥1024px full layout; 768–1023px KPI 2×2, sidebar
  collapses per existing shell behavior; ≤640px body text 15px
  (token rule), single column, toolbars wrap, table uses stacked
  card mode with `data-label` on every cell.
- [ ] Touch targets ≥44px on coarse pointers (buttons, icon buttons,
  checkbox rows, table row actions); fine-pointer icon buttons 32px.
- [ ] Keyboard: full tab order logical in RTL and LTR; focus ring
  (§2) visible on every interactive element; modal trap/restore and
  dropdown listbox behavior per §2.4/§2.6; Esc closes modal/dropdown.
- [ ] Contrast: text ≥4.5:1, large text/icons ≥3:1 in both themes;
  accent pairs match §1.1 once tokens land; status text passes on
  its own tint.
- [ ] `prefers-reduced-motion`: no enter/hover animation;
  `prefers-reduced-transparency` / `prefers-contrast`: glass topbar
  falls back to solid `--s1`.
- [ ] No hex, font-size, radius or spacing literals in new component
  CSS/JS outside `tokens.css` (grep check; flag artwork exempt).

### 3.6 Sign-off

- [ ] Screenshots attached to the implementation PR: dashboard at
  1440px and 375px × dark/light × FA/EN (8 shots), plus empty,
  error and loading states in one theme/language.
- [ ] Any checklist item that cannot pass is listed in the PR with
  reason and follow-up task; silent skips fail acceptance.

## 4. Visual acceptance criteria — remaining five sections

Same rules as §3: each item passes or fails as written; test at
1440px, 1024px, 768px and 375px, both themes, Persian (RTL) and
English (LTR). Shared specs are not repeated here: brand/contrast
per §1/§1.1, component states per §2, RTL rules per §3.4,
responsive/interaction rules per §3.5. A section passes only when
its checklist below **and** §3.4/§3.5 pass on that section. No
section-local component (`.mtb-*`, `.eng-*`, `.pbw-*`, `.topo-*`
duplicates) may ship without a shared equivalent in §2.

### 4.1 Agents

Purpose/layout: one list surface (search/filter/pager/table/detail)
built from §2.2/§2.6; the two "Add agent" flows (audit §2.3) become
one §2.4 modal/wizard with one name in each language.

- [ ] Table is `.ent-tbl` in `.ent-tbl-wrap` (§2.2) with no
  `.mtb-*` overrides; row height, header and numeric alignment
  match §2.2 exactly; status shown as badge with dot + text label,
  never color alone; row actions are §2.1 buttons (32px fine
  pointer, ≥44px coarse), each icon-only action named in the
  active language.
- [ ] Filter bar follows §2.6 (search + dropdowns + clear, one
  pattern, no `.mtb-cdd` dialect); pager uses §2.1 ghost buttons,
  current page marked with `--ac` text/border (§1), disabled
  prev/next at the ends are visibly disabled and unfocusable.
- [ ] Add/edit/delete use the single §2.4 modal and §2.5 form
  (label + control + hint/error); validation is inline per §2.5,
  never toast-only; submit shows §2.1 loading state and cannot be
  double-submitted; destructive confirm uses danger variant with
  the agent name in the dialog.
- [ ] Empty: no agents yet → empty pattern with "Add agent" CTA;
  filtered-empty → §2.2 filtered-empty with Clear filters; the two
  are visually distinct. Error: list load failure → per-card error
  with Retry, filter bar and shell stay usable. Loading: skeleton
  rows at final row height, no layout shift when data lands.
- [ ] RTL/English: §3.4 holds — table numeric columns, filter order
  and modal footer mirror via logical properties; agent names, IPs
  and tokens render LTR in `<bdi>` with tabular numerals; long
  names truncate with ellipsis, never overflow at 375px.
- [ ] Responsive: ≥1024px full table; ≤640px stacked card mode with
  `data-label` on every cell (§3.5), filter bar wraps, primary CTA
  stays reachable without horizontal scroll at 375px.

### 4.2 Topologies

Purpose/layout: list table + detail header + graph/map + tunnel
sub-list + creation wizard (audit §3); hero numbers use the shared
KPI/stat component (§2.3), wizard steps use the shared
selectable-card pattern.

- [ ] List is `.ent-tbl` (§2.2), not a section dialect; hero stats
  match §2.3 anatomy (label, tabular value, sub-caption), equal
  heights in a row; detail header has one H1 (24px), status badge
  with dot + text, and §2.1 actions; flag artwork is the only
  hex-literal exemption (§3.5 grep check).
- [ ] Graph/map area: min-height 240px desktop / 180px at 375px
  (same as chart area, §3.1); node/link colors from tokens
  (`--sc1`/`--sc2`, status tokens), selected node ring uses `--ac`
  (§1); legend is dot + label, never color alone; graph controls
  are §2.1 buttons with accessible names.
- [ ] Wizard: one stepper pattern (step dots/labels from tokens,
  current step `--ac`, completed step check + label); selectable
  cards show selected state by border + check + `aria-pressed`/
  radio semantics, not color alone; Next is disabled until the
  step is valid, with the reason visible as §2.5 hint/error text;
  Back/Next labels identical across steps in each language.
- [ ] Empty: no topologies → empty pattern with create CTA; detail
  with no tunnels → empty pattern inside the sub-list card, header
  and stats still render. Error: list/detail/graph load failure →
  per-card error with Retry, other cards stay usable; a failed
  graph never blanks the page. Loading: skeleton table rows, stat
  cards and graph block at final heights, no layout shift.
- [ ] RTL/English: §3.4 holds — detail header actions, wizard step
  order and footer mirror; topology names, node addresses and
  rates render LTR in `<bdi>`; directional icons mirror, flag and
  graph artwork do not.
- [ ] Responsive: ≥1024px list + detail side by side per shell;
  768px stats 2×2; ≤640px single column, table stacked with
  `data-label`, wizard cards 1 column, graph keeps 180px min-height
  with no horizontal scroll at 375px.

### 4.3 Tunnels

Purpose/layout: exactly one tunnels list — the table surface; the
legacy div list inside the topology tab (audit §3) is retired or
aligned in implementation, never a second dialect. One row-action
pattern, one detail header.

- [ ] Table is `.ent-tbl` (§2.2) with no `.mtb-tun-tbl` overrides;
  status (active/stopped/error) is badge dot + text from the shared
  status mapping; weight/rate/port cells are tabular numerals,
  right-aligned in LTR and mirrored in RTL per §3.4; row actions
  are §2.1 buttons (32px / ≥44px coarse) with names in the active
  language; no `.mtb-act` dialect remains.
- [ ] Create/edit/weight/delete use the single §2.4 modal and §2.5
  form; selectable options (core/method) use the shared
  selectable-card with border + check + pressed/radio semantics;
  submit loading per §2.1, no double-submit; delete confirm names
  the tunnel and uses the danger variant.
- [ ] Disabled state: actions unavailable for a tunnel's state
  (e.g. stop on a stopped tunnel) are disabled with the reason in
  a tooltip/hint, not silently hidden or clickable-but-no-op.
- [ ] Empty: no tunnels → empty pattern with create CTA;
  filtered-empty → §2.2 filtered-empty with Clear filters. Error:
  list load failure → per-card error with Retry; a failed action
  (start/stop/delete) shows inline error and the row returns to its
  prior state, never a stuck spinner. Loading: skeleton rows at
  final height; per-row action spinner does not shift row layout.
- [ ] RTL/English: §3.4 holds — numeric alignment mirrors (no
  `[dir=rtl]` special-case hacks), filter order and modal footer
  mirror; tunnel names, endpoints, ports and keys render LTR in
  `<bdi>`; long names truncate with ellipsis at 375px.
- [ ] Responsive: ≥1024px full table; ≤640px stacked card mode with
  `data-label` on every cell, status badge and primary action
  visible without expanding; no horizontal scroll at 375px.

### 4.4 Cores

Purpose/layout: card grid + artifact store + methods checker as one
section on shared components (audit §3): shared card, §2.1 buttons,
`.ent-skel`/`.ent-empty` states, status only via badge variants.

- [ ] Engine cards use the shared card shell (padding `--sp-4`,
  gap `--sp-4`, §3.1); card title 14px, nothing below 12px; engine
  state badge maps exactly four states — active / installed /
  stopped / not-installed — each dot + text label from the shared
  status mapping, distinguishable without color; filter chips use
  the §2.6 pattern with selected chip `--ac` border/text (§1).
- [ ] Card actions are §2.1 variants only (primary for the main
  action, secondary/ghost for Details/Manage); no `.eng-act`
  dialect; install/update shows §2.1 loading with progress text,
  and the button is disabled while running (no double-install);
  unavailable actions for a state are disabled with a visible
  reason, not hidden.
- [ ] Artifact store and methods checker sub-lists use §2.2 table
  or shared list rows (same header/row metrics), not table-like
  divs; checker results show pass/fail as badge dot + text, with
  the failing check named in plain language, no raw codes in the
  title (§3.3 rule).
- [ ] Empty: no cores/artifacts → empty pattern with next step +
  CTA where an action exists; checker not run yet → empty pattern
  with Run CTA, distinct from "all checks passed". Error: load or
  install failure → per-card error with Retry, other cards stay
  usable, failed install returns the card to its prior state.
  Loading: `.ent-skel` card skeletons at final card height, grid
  does not reflow when data lands.
- [ ] RTL/English: §3.4 holds — card action alignment and chip row
  mirror via logical properties; version strings, sizes and hashes
  render LTR in `<bdi>` with tabular numerals; long engine names
  truncate with ellipsis, controls never wrap at 375px.
- [ ] Responsive: card grid 3 columns ≥1024px, 2 at 768px, 1 at
  375px, equal heights within a row; artifact/checker tables use
  stacked card mode with `data-label` ≤640px; no horizontal scroll
  at any test width.

### 4.5 Benchmark

Purpose/layout: multi-step wizard (stepper, selectable cards,
summary, consent/cleanup copy) + history/results tables on shared
patterns (audit §3); no `.pbw-*` duplicates of shared components.

- [ ] Stepper matches §4.2 wizard rules (current step `--ac`,
  completed check + label, one pattern for both wizards);
  selectable cards (pair/method) show selected by border + check +
  `aria-pressed`/radio semantics; Next disabled until valid with
  the reason as visible §2.5 hint/error; summary step restates
  choices with the same labels used in earlier steps, per language.
- [ ] Running state: progress uses token colors (`--ac` fill on
  `--s2` track), percentage is tabular numerals ≥12px, current
  phase named in text (not spinner-only); cancel is a §2.1
  secondary/danger button, disabled only while cancellation is in
  flight; consent/cleanup copy is body text ≥12px `--mu`, never
  below 12px fine print.
- [ ] Results table is `.ent-tbl` (§2.2); every row has an explicit
  state — measured (tabular value + unit), unmeasured, pending, or
  error — with badge dot + text for non-measured rows; "unmeasured
  is not ranked" holds visually: unmeasured rows show no rank and
  no fake zero; best result marked by badge + label, not color
  alone.
- [ ] Empty: no history → empty pattern with run CTA, history card
  does not render as a blank shell; results before first run show
  the empty pattern, not an empty table. Error: run failure or
  poll error → inline error with Retry/re-run, partial results
  already measured stay visible and labeled partial. Loading:
  skeleton results rows / progress block at final height, no
  layout shift when results land.
- [ ] RTL/English: §3.4 holds — stepper order, card grid and footer
  mirror; rates, latencies and pair names render LTR in `<bdi>`
  with tabular numerals; long labels truncate with ellipsis in
  cards and table cells at 375px.
- [ ] Responsive: ≥1024px wizard cards in grid, results full table;
  ≤640px cards 1 column, results stacked with `data-label` (no
  horizontal scroll — the current scroll behavior fails), summary
  and consent copy wrap without overflow at 375px.

### 4.6 Sign-off (all five sections)

- [ ] Screenshots attached to each implementation PR: the section
  at 1440px and 375px × dark/light × FA/EN (8 shots), plus empty,
  error and loading states in one theme/language (same rule as
  §3.6).
- [ ] Any checklist item that cannot pass is listed in the PR with
  reason and follow-up task; silent skips fail acceptance (§3.6).
