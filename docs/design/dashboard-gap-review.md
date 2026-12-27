# Quantum Panel — Dashboard Gap Review (Phase 1)

Comparison of the current dashboard on `dev` against
[`phase1-acceptance.md`](./phase1-acceptance.md) (checklist §3, state
matrix §2, sky-blue decision §1). Docs only; no code or token change
in this PR. Ownership: UI/UX owns this gap list and final visual
acceptance; Frontend #1 owns implementation.

## Method and evidence base

- Audited `internal/panel/index.html` (dashboard section
  `index.html:1589-1675`, inline CSS), `internal/panel/app.js`
  (dashboard render + JS-injected dashboard CSS at `app.js:12105`
  and `app.js:12586-12776`, chart at `app.js:13124-13259`),
  `enterprise.css`, `base.css`, `tokens.css` by targeted grep with
  file:line references; no file was read end to end.
- The five audited files are byte-identical between the local clone
  and upstream `dev` at `63538ec` (git blob SHA compared per file:
  `index.html`, `app.js`, `enterprise.css`, `base.css`,
  `tokens.css` all match), so line refs hold on current `dev`.
- Current dashboard anatomy: 4 KPI cards (CPU/RAM/Disk/health,
  `index.html:1591-1610`), traffic totals (`index.html:1611-1624`),
  agents/tunnels/connections summaries (`index.html:1625-1651`),
  full-width traffic chart card (`index.html:1652-1674`).
- Priority: **P0** blocks Phase 1 acceptance, **P1** must fix in the
  skeleton implementation, **P2** polish/consistency. Each gap:
  checklist ref → current evidence → required change → acceptance
  test. "Satisfied" items are listed at the end; absence from the
  gap list is not a pass for unlisted items.

## P0 — blocks acceptance

### G1. Sky-blue token decision not landed; white-on-fill fails contrast

- Checklist: §1, §1.1, §3.5 contrast.
- Evidence: `--accent-h:217; --accent-s:91%; --accent-l:60%` and
  `--ac-fill: var(--ac)` (`tokens.css:122-128`); dark
  `--ac-hover` lightens (`tokens.css:215`), light darkens
  (`tokens.css:247`). White on the current fill is 3.64:1
  (phase1-acceptance §1.1 baseline), below 4.5:1. Primary button
  and selected segment use this fill (`tokens.css:288-296`,
  `index.html:412`).
- Required (Frontend #1, separate tokens PR): apply §1 mapping
  exactly — hue 202, separate `--ac`/`--ac-fill` lightness per
  theme, `--ac-hover` darkens in both themes; keep derived tint
  formulas; re-check `data-acc` presets against §1.1.
- Acceptance: computed ratios match §1.1 table (script output in
  PR); screenshot primary button + selected segment, dark/light.

### G2. First-load skeleton never activates; `—` placeholders shown

- Checklist: §3.3 first load, §2.3 KPI loading, §3.2 chart loading.
- Evidence: `.dash-loading` skeleton CSS exists
  (`enterprise.css:486-493`) but nothing adds the class — only two
  removals (`app.js:2450`, `app.js:3150`); dashboard markup ships
  `—` in every value slot (`index.html:1593-1650`). The skeleton
  selectors also target `.kpi-val`/`.hero-val`/`.kpi-sub`, while
  current cards use `.mc-val`, `.dkpi-val`, `.hc-val`, `.donut-c`
  (`index.html:1598-1650`), so even if activated most values would
  not skeletonize. Chart has no loading block: `#mtrChart` starts
  empty (`index.html:1664`) and `loadMtr` renders only on success
  or the empty block on error (`app.js:13219-13231`).
- Required: add loading state on first paint per widget (KPI value
  + sub-caption bars at final height, chart skeleton at final
  height, independent per widget); remove all `—` first-paint
  placeholders; keep zero/empty/pending distinct (§2.2/§2.3).
- Acceptance: throttled first load screenshots at 1440/375px;
  no `—`, no layout shift when data lands (§3.6 shots).

### G3. API error is silent: stale or `—` values, no per-widget Retry

- Checklist: §3.3 error, §2.3 KPI error, §3.3 zero/empty/pending.
- Evidence: `refreshDash` catch only reports and keeps old values
  (`app.js:3519`); `refresh` catch renders `stateError` only into
  `#peerCards`, not the dashboard (`app.js:2448-2453`). No
  dashboard widget renders `.ent-empty.ent-error` or a Retry
  button; fresh-install empty widgets likewise show `—` with no
  next step or CTA (`index.html:1593-1650`).
- Required: per-widget error state (§2.3: `--er` icon + plain
  cause + Retry where refetch exists), stale data labelled with
  timestamp if kept, empty state with next step + CTA where an
  action exists; shell/sidebar/other widgets stay usable.
- Acceptance: API-down and fresh-install screenshots (§3.6);
  Retry re-runs only that widget's loader.

### G4. Chart empty and chart error are the same bare `—`

- Checklist: §3.2 chart empty, §3.3 error.
- Evidence: no-points and fetch-failure both render
  `<div class="ent-empty ent-empty-sm"><b>—</b></div>`
  (`app.js:13137`, `app.js:13230`) — no range-aware message, no
  cause, no Retry, and the block collapses the chart area (no
  min-height on `.mtr-chart`, `index.html:253`).
- Required: empty pattern inside chart area with range-aware
  message (24H/7D/30D), error pattern with plain cause + Retry,
  both at final chart height; no fake-zero axes.
- Acceptance: empty-range and API-down chart screenshots in one
  theme/language; height identical to loaded chart.

## P1 — fix in skeleton implementation

### G5. Shell widths, page padding, card gap/radius/padding off-spec

- Checklist: §3.1 layout.
- Evidence: sidebar `248px` + physical `border-right`
  (`index.html:72`) vs `--ent-w-sidebar` 232px
  (`tokens.css:444`); `.page` has no max-width and padding
  `20px 24px 72px` (`index.html:155`) vs `--ent-w-page` 1180px
  (`tokens.css:445`, used only by `.ent-page`,
  `enterprise.css:8`) and `--sp-4`/`--sp-3` padding; grid gap
  `12px` (`index.html:235`) vs card gap `--sp-4`; card radius
  `--r-lg` 16px + padding `18px` (`index.html:156-157`), summary
  cards `11px 14px` (`app.js:12112`) vs `--r-md` 12px + `--sp-4`.
- Required: adopt token widths/padding/gap/radius, or record a
  deliberate skeleton exception in phase1-acceptance before QA.
- Acceptance: computed styles at 1440/1024/768/375px match §3.1;
  no horizontal scroll.

### G6. KPI breakpoints are container-based and miss checklist widths

- Checklist: §3.1 KPI row, §3.5 breakpoints.
- Evidence: cards `span 3` of 12 (`app.js:12111-12112`), `span 6`
  under container 1100px, full width under container 700px
  (`app.js:12775-12776`). With the 248px sidebar + page padding,
  a 1024px viewport leaves ~728px container → 2×2, not 4 across;
  768px leaves ~472px → 1 column, not 2×2. Value sizes also vary
  per card (20/26/32/34px: `app.js:12115-12116`, `app.js:12591`,
  `app.js:12626`), so value baselines do not align across the row.
- Required: retune container breakpoints (or sidebar/page widths
  per G5) so 1440/1024/768/375px produce 4 / 4 / 2×2 / 1; one KPI
  value size step per §2.3 (H2/H3) with aligned baselines.
- Acceptance: §3.6 screenshots at the four widths, both themes.

### G7. Chart series colors are hex literals, not series tokens

- Checklist: §3.1 chart series, §3.5 no hex outside tokens.css.
- Evidence: `SERIES` hard-codes `#38bdf8`/`#a66bfa`
  (`app.js:13125-13130`); dashboard palette hexes at
  `app.js:12726`; `--sc1`/`--sc2` tokens exist but are unused by
  the chart (`tokens.css:160-161`). Axis labels fill `--tx`
  (`enterprise.css:1900`) vs spec `--mu`; chart height is fixed
  260px in JS (`app.js:13138`) with no 180px mobile step.
- Required: series from `--sc1`/`--sc2` (read token values at
  render or use CSS classes), axis `--mu` 12px, min-height
  240px desktop / 180px at 375px.
- Acceptance: grep shows no series hex in `app.js`; 375px chart
  screenshot; legend dot + label retained (`index.html:1665-1670`
  already does this).

### G8. Dashboard CSS lives in JS strings with literal values

- Checklist: §3.5 no literals in new component CSS/JS, §3.1
  spacing tokens.
- Evidence: ~200 dashboard rules are injected from `app.js`
  (`app.js:12105-12120`, `app.js:12586-12776`) with literal
  font sizes (12.5/13/14/15/20/26/32/34px), spacing (6/10/11/14px
  gaps and paddings, e.g. `app.js:12111-12112`, `app.js:12632`),
  radii (12/14/16/99px) and hex palette (`app.js:12726`).
- Required: move dashboard component CSS into the stylesheet
  layer on tokens (`--sp-*`, `--fs-*`, `--r-*`); JS keeps state,
  not presentation. No 6/10/14px values in the moved CSS.
- Acceptance: grep check per §3.5 passes for dashboard files;
  computed styles unchanged except tokenized values.

### G9. Button disabled/loading states missing; extra sizes exist

- Checklist: §2.1 button matrix.
- Evidence: no `.quantum-btn:disabled` rule and no `aria-busy`
  button pattern in `tokens.css`/`base.css`/`enterprise.css`
  (grep: only hover `:not(:disabled)` guards,
  `tokens.css:294-326`); sizes beyond 36/30px exist:
  `.u-btn-28` (`base.css:180`), `.u-btn-xs` padding-only
  (`base.css:154`), `.u-btn-input-h` 38px (`base.css:155`).
  Ghost label is `--mu` (`tokens.css:322`) vs spec `--tx2`;
  danger hover changes bg (`tokens.css:316-318`) vs spec border
  `--er-b45`.
- Required: disabled = opacity `--ctl-disabled-opacity` +
  `cursor:not-allowed` + no hover change; loading = 16px spinner
  replaces icon, label unchanged, `aria-busy`, fixed width;
  retire or map 28/xs/38px sizes to 36/30px.
- Acceptance: state-matrix screenshot row (normal/hover/focus/
  disabled/loading) dark + light; grep for retired size classes
  in dashboard markup.

### G10. Table header/number alignment off-spec (shared component)

- Checklist: §2.2 table matrix (dashboard skeleton reuses it).
- Evidence: header is 700 weight, uppercase, letter-spaced
  (`enterprise.css:25-30`) vs spec 12px/500 sentence case;
  numeric cells `text-align:right` physical
  (`enterprise.css:39`) vs end-aligned logical; row hover
  `--sunk` (`enterprise.css:36`) vs `--s2` dark / `--s3` light.
  Sortable header `aria-sort` + glyph exists
  (`enterprise.css:468-472`) and stacked card mode with
  `data-label` exists (`enterprise.css:476-482`).
- Required: header per §2.2, `text-align:end`, theme-correct
  hover; wrap `role="region"` + `aria-label` + `tabindex="0"`
  wherever the table is used (CSS focus ring already at
  `enterprise.css:42`).
- Acceptance: table screenshot FA/EN; keyboard focus reaches wrap
  and row actions in DOM order.

### G11. Form error state has no ARIA wiring

- Checklist: §2.5 form matrix.
- Evidence: input normal/hover/focus/placeholder match spec
  (`tokens.css:330-344`), but grep finds no `aria-invalid`,
  `aria-describedby` field-error pattern in `app.js`/
  `tokens.css`/`enterprise.css`; focus adds outline offset 1px
  (`base.css:96-98`) on top of the spec ring shadow
  (`tokens.css:341-344`).
- Required: error = `--er` border + 12px message +
  `aria-invalid` + `aria-describedby`, hint replaced not stacked,
  first error focused on submit; one focus treatment per §2.5.
- Acceptance: submit-invalid screenshot + screen-reader name/
  description check; disabled/loading field states per §2.5.

### G12. Chart range filter is not the shared filter pattern

- Checklist: §2.6 filter, §2.1 selected segment.
- Evidence: range buttons are a segmented control with
  `aria-pressed` (`index.html:1657-1661`, `app.js:13242-13249`)
  — good — but selected state is neutral
  `color-mix(var(--tx) 13%)` (`index.html:433`) overriding the
  accent-fill rule (`index.html:412`), height `min-height:32px`
  (`index.html:538`), radius 7/8px literals
  (`index.html:409-431`). No count badge / Clear (not needed for
  range, but the pattern deviation is undocumented).
- Required: selected = `--ac-fill`/`--ac-on` per §1/§2.1 (after
  G1), 30px compact height, token radius; or document range
  segment as its own pattern in phase1-acceptance.
- Acceptance: selected/hover/focus screenshots dark + light;
  keyboard tab order through range + legend.

### G13. RTL: dashboard values lack `<bdi>`; physical alignment remains

- Checklist: §3.4 RTL + English.
- Evidence: zero `<bdi>` in dashboard markup
  (`index.html:1589-1675`); RTL value alignment hard-coded
  `text-align:right` (`index.html:1117`), traffic values
  `text-align:left; direction:ltr` (`index.html:318`), sidebar
  `border-right` (`index.html:72`). Logical properties are used
  elsewhere (`margin-inline-start`, `inset-inline-start` in
  `app.js:12120`, `app.js:12740`), and FA letter-spacing/
  uppercase reset exists (`index.html:1106`, `index.html:320`).
- Required: numbers/IPs/rates in `<bdi>` + tabular numerals both
  languages; replace physical alignment/borders with logical
  properties in dashboard CSS.
- Acceptance: FA + EN screenshots at 1440/375px (§3.6); mixed
  Persian label + IP/rate renders LTR without reordering.

### G14. Heading structure: no dashboard H1, card titles are spans

- Checklist: §3.1 one H1, card titles H4.
- Evidence: shell has two `<h1>` (`index.html:1475`,
  `index.html:1542`, topbar title 14px at
  `enterprise.css:1884`); dashboard section has no h1–h4 at all —
  titles are `span`/`p` at 14px (`app.js:12633`) and 15px
  (`index.html:172`, `index.html:427`, `app.js:12707`).
- Required: one H1 per screen (24px), card titles H4 (14px)
  semantic elements; unify 15px titles to H4 token.
- Acceptance: heading outline check per screen; computed title
  sizes = `--fs-h4`.

## P2 — polish / consistency

### G15. Modal dimensions and close-button treatment drift

- Checklist: §2.4 modal matrix.
- Evidence: width 520px + radius `--r-lg` match
  (`enterprise.css:61-66`), but max-height `88dvh` + whole-modal
  scroll (`enterprise.css:62`) vs `calc(100dvh - 2*--sp-4)` with
  fixed header/footer; header/footer padding `14px 16px`, body
  gap 12px (`enterprise.css:67-70`) vs `--sp-4`/`--sp-3`; close
  button is accent-tinted with glow shadow
  (`enterprise.css:71-76`) vs plain icon-button, `--s3` hover.
  Focus trap/Escape/restore already implemented
  (`app.js:142-160`).
- Required: align dimensions/padding to §2.4; de-glow close
  button. Keep existing a11y behavior.
- Acceptance: modal screenshot 375px (header/footer fixed, body
  scrolls); Esc/trap/restore keyboard test.

### G16. Non-interactive KPI cards react to hover; icon chips oversized

- Checklist: §2.3 KPI hover, anatomy.
- Evidence: all `.tunnel-card` get hover border
  (`index.html:161`), KPI icon/chip hover animations
  (`index.html:517`, `app.js:12613`, `app.js:12658-12669`);
  chips are 36–54px (`app.js:12588`, `app.js:12637`,
  `app.js:12657`, `app.js:12706`) vs spec 18px icon chip; only
  the agents card is a link (`index.html:1625`) and it is not
  one focusable card element with border `--ac-b30` on hover.
- Required: non-interactive cards do not react; interactive card
  = one focusable element, accessible name, spec hover; chip
  size unified.
- Acceptance: hover screenshots; keyboard focus on agents card.

### G17. Chart x-axis labels show time only for 7D/30D ranges

- Checklist: §3.1 chart area (labels), §3.2.
- Evidence: x labels always `HH:MM` (`app.js:13157-13163`)
  regardless of range; tooltip also time-only (`app.js:13192`).
- Required: date (and time where useful) for 7D/30D, localized
  FA/EN; keep 12px `--mu` axis labels (size already 12px,
  `enterprise.css:1900`).
- Acceptance: 7D/30D screenshots FA/EN.

### G18. Legend/filter touch targets rely on global coarse rule

- Checklist: §3.5 touch targets.
- Evidence: legend buttons padding `2px 6px` (`app.js:12762`,
  `enterprise.css:1821`), range buttons 32px
  (`index.html:538`); coarse-pointer 44px minimum comes only
  from the global rule (`base.css:190-196`), which also forces
  `min-width:44px` on every button.
- Required: verify legend/range hit areas at coarse pointer
  after G12; keep fine-pointer icon buttons 32px.
- Acceptance: coarse-pointer emulation tap-target audit ≥44px.

## Already satisfied (verified in code, no gap)

- Tokens exist for type/spacing/control/radius scales with 12px
  minimum (`tokens.css:33-94`); no dashboard font-size below
  12px found in dashboard CSS (grep, `app.js:12091-12800`).
- Chart axis labels 12px tabular (`enterprise.css:1900`,
  `index.html:324`); legend dot + text label, `aria-pressed`
  toggles (`index.html:1665-1670`, `app.js:13250-13257`).
- KPI values tabular-nums (`index.html:245-248`,
  `index.html:515`); status shown with dot + label in tunnels/
  agents summaries (`index.html:1637-1640`).
- Focus ring: global `:focus-visible` 2px `--ent-focus`
  (= `--ac`, `tokens.css:459`) offset 2px (`base.css:92-95`).
- Reduced motion: blanket guard (`base.css:107-114`) plus
  component rules; reduced transparency/contrast fallbacks
  (`tokens.css:163-167`, `index.html:135`).
- Coarse-pointer 44px targets and `--ctl-h` 44px step
  (`base.css:190-196`); body 15px at ≤640px
  (`tokens.css:151`), FA body steps (`index.html:1112-1113`).
- Modal focus trap, Escape, focus restore (`app.js:142-160`);
  shared empty/error block helpers with Retry action exist for
  other sections (`app.js:99-140`) — dashboard just does not use
  them yet (G3/G4).
- Table stacked mode + `data-label`, sortable `aria-sort`
  (`enterprise.css:468-482`); Vazirmatn first in font stack
  (`tokens.css:30`); FA uppercase/letter-spacing reset
  (`index.html:1106`).
- No `--gold` in dashboard markup (premium-only rule holds);
  chart card spans full content width (`index.html:1652`,
  `index.html:237`).

## Suggested implementation order for Frontend #1

1. G1 tokens PR (sky blue) — unblocks all accent states.
2. G2 + G3 + G4 widget states (skeleton/empty/error) — one
   shared dashboard state pass reusing `app.js:99-140` helpers.
3. G5 + G6 layout/breakpoints, then G8 CSS tokenization move.
4. G7 chart tokens, G9–G14 component alignment, G15–G18 polish.
5. §3.6 sign-off screenshots (8 + states) attached to the
   implementation PR; any unpassable item listed with reason.
