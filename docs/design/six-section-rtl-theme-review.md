# Six-section RTL and theme review — FA/EN × light/dark (phase 2)

Owner: Quantum UI Lead — UI/UX. Status: review and fix queue; no code change in
this document, no visual sign-off.

Base: `dev` at `4208e0c1f6be54943bcf51f3c355b5902acb26bb`, verified live through
the GitHub API before the audit. Every citation below is `file:line` in
`internal/panel/` at that commit unless a full path is given.

## 1. Scope, combinations, denominator

Sections (6): `dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
`benchmark`. Combinations (4): FA-RTL, EN-LTR, light, dark — i.e. FA-RTL-light,
FA-RTL-dark, EN-LTR-light, EN-LTR-dark. Direction and theme are orthogonal in
the code (separate bootstrap keys, §2), so each check below was evaluated for
the direction axis and the theme axis and the worse verdict recorded.

Checks (8) per section, denominator **6 × 8 = 48 section-checks**:

| ID | Check |
| --- | --- |
| C1 | i18n coverage: user-visible strings keyed/translated, no hardcoded or dead-key copy |
| C2 | `lang`/`dir` switching, persistence, no flash of wrong direction/theme |
| C3 | Bidi isolation of technical values (IP, host, IDs, numbers, units, versions) |
| C4 | Logical layout properties; physical `left/right` only where direction is fixed |
| C5 | Theme tokens only; no hex/rgba leaks outside `tokens.css` (flag artwork excepted) |
| C6 | Contrast of text token pairs ≥ 4.5:1 in light and dark, incl. accent presets |
| C7 | Typography, numerals, dates, units in FA and EN |
| C8 | Overflow/responsive behaviour identical in RTL and LTR (min-width, nowrap, stacking) |

Method: static audit of the shipped sources — `index.html` (4,086 lines),
`app.js` (14,429), `meshtabs.js` (4,357), `topology.js` (3,132),
`tunnel_overview.js` (157), `i18n-fa.js` (3,894), `tokens.css` (484),
`base.css` (196), `enterprise.css` (3,412), `quantum-mesh.css` (434),
`fonts.css` (8) — plus scripted counts (key inventories, literal-colour and
physical-property scans, WCAG contrast arithmetic on the token values).
**Real screenshots: 0.** No browser, device, or assistive-technology run was
performed; nothing here is a visual sign-off. Where a verdict says "pass" it
means the code contract holds statically, not that a rendered pixel was seen.

Section code map used for the audit:

| Section | Primary surface |
| --- | --- |
| dashboard | `index.html:1583-1670`, `app.js:3154-3752` |
| agents | `meshtabs.js:2270-4357` (`#tab-magt`, injected) |
| topologies | `index.html:1671-2075` (`#tab-tunnel`), `topology.js:1-3132` |
| tunnels | `meshtabs.js:900-2269` (`#tab-mtun`, injected), `tunnel_overview.js` |
| cores | `index.html:2076-2130`, `app.js:12759-14429` |
| benchmark | `index.html:3101-3126`, `app.js:9779-10753` |

## 2. Global mechanisms (all six sections)

These are shared; a defect here is counted once in the fix queue (§6) but
colours every section cell it touches.

### 2.1 Direction and language switching — sound

- Pre-paint bootstrap sets theme, accent, language and direction before first
  paint, so RTL never flashes LTR and dark never flashes white:
  `index.html:30-53` (`lsGet('gre_theme')`, `prefers-color-scheme` fallback,
  `documentElement.dir = l === 'fa' ? 'rtl' : 'ltr'` at `index.html:50`).
- Runtime switch persists `quantum_lang` and reloads, rebuilding every string
  cleanly instead of half-swapping the DOM: `app.js:1313-1328`. Theme switch
  persists `gre_theme`, sets `data-t` on both `<html>` and `<body>`, and
  follows the OS until the user picks: `app.js:564-583`.
- Both hooks are pinned by tests: `ui_rtl_theme_test.go` (language/direction
  and theme wiring) and `dashboard_rtl_ui.test.cjs` (dashboard bidi/logical
  contracts). C2 passes for all six sections.
- Two blemishes, neither blocking: the sidebar theme button label is written
  as hardcoded English and its `data-i18n` removed (`app.js:569-572`), relying
  on the FA phrase pass to re-translate the text node; and the topbar language
  toggle's `aria-label` is set in English only (`app.js:1457`,
  "Switch to Persian"/"Switch to English"), again relying on the attribute
  pass. Both work only as long as the phrase map keeps those exact strings.

### 2.2 Three i18n systems, not one

1. **Keyed EN + FA phrase map** (`app.js`, `topology.js`, static HTML):
   `I18N.en` holds 777 keys (`app.js:585-1306`); `tr(key, fallback)` returns
   the English value, translated in FA by exact-phrase lookup in
   `window.FA_TEXT` (`i18n-fa.js`, 3,837 entries), then by known-phrase
   substitution inside the string (`app.js:1356-1392`). Unknown text stays
   English by design, and a sentence that would end up mostly English is kept
   whole rather than half-translated (`app.js:1390`). A `MutationObserver`
   translates text nodes and `placeholder`/`title`/`aria-label` as they are
   added (`app.js:1396-1441`), skipping `code, pre, .mono, [data-no-i18n]`
   and friends (`app.js:1396`).
2. **Paired dictionary** (`meshtabs.js` agents/tunnels): `TXT[k] = [fa, en]`,
   384 entries / 382 unique keys, `L(k)` picks by `isFa()` (`meshtabs.js:56-60`,
   `meshtabs.js:343`). This is the only system where FA is authored next to EN.
3. **Static `data-i18n` attributes** in `index.html`: 316 uses / 276 unique
   keys, resolved by `applyTranslations` (`app.js:1333-1354`); a key missing
   from `I18N.en` silently leaves the English HTML text, which the phrase
   pass may then translate.

Coverage arithmetic (scripted): of the 777 `I18N.en` values, 741 have an exact
FA phrase; **36 do not** and depend on partial-phrase substitution or stay
English. Section-relevant examples: `eng_art_sub` and `chk_sub` (cores),
`bench_wiz_badge` (benchmark), `agents_tokens_hint`, `agents_add_waiting`
(agents-adjacent legacy copy). Of the 276 unique `data-i18n` keys, **29 are
absent from `I18N.en`** (dead keys), including `dash_trf_total`
(`index.html:1607`, dashboard), `topology_stat_total` (`index.html:1686`,
topologies), `bench_hist_t`/`bench_hist_d` (`index.html:3118`, `index.html:3121`,
benchmark), and capitalised non-keys `Activate`, `Delete`, `Edit`,
`Notifications`. EN is unaffected (HTML text shows); FA depends entirely on
the phrase pass matching the HTML sentence exactly — brittle, and invisible
to anyone editing the key table.

### 2.3 Bidi and logical layout — strong base, uneven adoption

- Global RTL rules are correct and deliberate: letter-spacing/uppercase are
  neutralised for joined Persian script (`index.html:1102`), every text run
  gets `unicode-bidi: plaintext` (`index.html:1112`), KPI/table cells align
  `start` (`index.html:1113`), machine text (`canvas, pre, code, .mono`) is
  forced LTR-isolated (`index.html:1116`), FA body size steps up
  (`index.html:1108-1109`).
- Logical properties dominate the shared sheets: `enterprise.css` has 166
  logical-property uses vs 17 physical ones, and most physical uses are
  legitimately direction-fixed (LTR code fields `enterprise.css:559`,
  `enterprise.css:1113`; symmetric lane geometry `enterprise.css:706-736`).
  `quantum-mesh.css`: 21 logical, 2 physical (both LTR code/error blocks).
- Adoption is uneven per section (§4): `dir="ltr"` + `<bdi>` counts in the
  section code ranges are dashboard 0/6 static + isolate classes, agents
  30/14, topologies 21/4, tunnels 22/9, cores 40/39, benchmark 6/6. Cores is
  the model; topologies leans on the global plaintext rule instead of explicit
  isolation.

### 2.4 Theme tokens and contrast

- `tokens.css:9` states the rule — "No hex values outside this file" — and the
  token layer itself is complete: dark block `tokens.css:204-237`, light
  block `tokens.css:240-281`, sky-blue accent hue 202 with separate text/fill
  steps (`tokens.css:151-160`), status fills carrying white text
  (`tokens.css:105-110`).
- Scripted WCAG ratios, text tokens on `--bg/--s1/--s2/--s3` (worst surface):
  dark `--tx` 14.42, `--tx2` 12.49, `--mu` 6.18, `--dim` 4.89, `--faint`
  4.52, `--ac` 7.43, `--ok` 6.96, `--wr` 8.27, `--er` 5.73, `--info` 7.40,
  `--orange` 7.38, `--gold` 9.62 — all ≥ 4.5. Light `--tx` 15.83, `--tx2`
  13.30, `--mu` 6.90, `--dim` 5.40, `--faint` 4.77, `--ac` 5.38, `--ok` 6.37,
  `--wr` 6.12, `--er` 5.78, `--info` 6.76, `--gold` 5.68 — all ≥ 4.5.
  White on `--ac-fill`: 4.82 dark, 6.03 light. White on status fills:
  info 5.93, ok 5.48, er 6.47, wr 4.92, sc 5.70.
- **Three contrast exceptions**, all in secondary-series/accent territory:
  1. Dark `--sc: #a855f7` (`tokens.css:235`) as text: 4.48 on `--s2`, 4.01 on
     `--s3`, 4.20 on its own 12% tint over `--s1`. It is used as text in the
     dashboard chart tooltip (`index.html:452`), tunnels upload label
     (`meshtabs.js:733`), topologies GRE tag (`enterprise.css:697`,
     `enterprise.css:776`, `enterprise.css:805`) and benchmark violet pill
     (`base.css:187`, 15% tint). Light `--sc: #9333ea` passes (≥ 4.81, 4.50 on
     tint — exactly at the floor).
  2. Light `--orange: #b45309` (`tokens.css:273`) as text: 4.49 on `--bg`
     (a rounding hair under 4.5) and 4.26 on its own 16% soft tint
     (`tokens.css:272`). Used on hover text in topologies actions
     (`enterprise.css:2351`).
  3. Accent presets (`enterprise.css:253-264`): dark indigo/violet/rose
     `--ac` on `--s3` are 4.00/4.42/4.30 (pass on `--s1`: 4.72/5.22/5.07);
     light orange `--ac` is 4.29 on `--bg` (4.81 on `--s1`). Default sky-blue
     passes everywhere; presets fail on the deepest surface / page ground.
- Literal-colour leaks outside `tokens.css` (scripted hex counts):
  `topology.js` 98 (mostly legitimate flag artwork, `topology.js:343-382`,
  plus fallback values), `meshtabs.js` 61 (almost all `var(--token, #hex)`
  fallbacks in the injected style, e.g. `meshtabs.js:529`,
  `meshtabs.js:536` — harmless while tokens load, wrong-theme if they ever
  fire), `enterprise.css` 26, `index.html` 17 (brand mark, `theme-color`
  `#09090b` at `index.html:8` which never follows the light theme),
  `app.js` 11 hex + 48 `rgba(` (canvas charts resolve tokens via `tokenRGB`,
  `app.js:1481-1488`, but grid/axis/tooltip colours are hardcoded per-theme
  literals, `app.js:2632-2634`, `app.js:2979`, `app.js:3046`), `base.css` 1,
  `quantum-mesh.css` 3. Cores and benchmark section code: 0 hex.

### 2.5 Typography, numerals, dates

- One offline font for both languages: Vazirmatn variable 100-900,
  `fonts.css:2-8`, `--font-sans` stack `tokens.css:30`. FA gets a larger body
  size (`index.html:1108`); letter-spacing is globally removed in RTL
  (`index.html:1102`), which also removes it from Latin technical labels
  inside FA — acceptable, but it means EN tracking tokens never apply in FA.
- Numerals are mixed by design and by accident. Tabular numerals are applied
  to KPI/table/mono (`tokens.css:163`). Dates: meshtabs and benchmark/cores
  paths use explicit `fa-IR` vs `en-US` (`meshtabs.js:382`,
  `meshtabs.js:1586-1587`, `app.js:9923`, `app.js:13654`), but dashboard
  "checked/live" times call `toLocaleTimeString()` with **no locale**
  (`app.js:3151`, `app.js:3537`), so FA users get the browser locale, not
  necessarily Persian digits/calendar. Relative times in agents/tunnels keep
  Latin digits with a Persian unit (`meshtabs.js:386-392`). Byte/rate units
  stay Latin (`B`, `B/s`, `meshtabs.js:1814-1815`) inside `<bdi>` — consistent
  with the technical-value rule, but it must be a stated decision, not drift.
- No Persian-digit conversion helper exists anywhere (0 matches); digit shape
  is entirely a side effect of which `toLocale*` call a given surface uses.

## 3. Verdict matrix (48 section-checks)

P = pass, ◐ = partial, F = fail. Tally: **12 P / 35 ◐ / 1 F of 48**.

| Section | C1 i18n | C2 switch | C3 bidi | C4 logical | C5 tokens | C6 contrast | C7 numerals | C8 overflow |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | ◐ | P | P | P | ◐ | ◐ | ◐ | ◐ |
| agents | ◐ | P | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| topologies | ◐ | P | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| tunnels | F | P | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| cores | ◐ | P | P | ◐ | P | ◐ | ◐ | ◐ |
| benchmark | ◐ | P | ◐ | P | P | ◐ | ◐ | ◐ |

Reading: the switching infrastructure (C2) is uniformly sound and the token
layer is nearly so; almost everything else is partial — working, but held
together by the phrase-map fallback, global plaintext bidi, and per-section
habits rather than one enforced contract. The single F is a missing dictionary
key that renders its own key name to users (§4.4).

## 4. Per-section findings

### 4.1 Dashboard

- C1 ◐: static copy is keyed (29 `data-i18n` uses in `index.html:1583-1670`)
  except the chart "Live" badge (`index.html:1652`) and range labels
  `24H/7D/30D` (`index.html:1654-1656`), which rely on the phrase pass; the
  `dash_trf_total` key is dead (§2.2). Dynamic copy uses `tr()` (81 calls in
  `app.js:3154-3752`), including fallback-only `tr('', 'live')` /
  `tr('', 'Checked')` (`app.js:3151`, `app.js:3537`).
- C3 P: the model surface — `<bdi>` around traffic/connection values
  (`index.html:1610-1615`, `index.html:1642-1643`), isolate + tabular classes
  (`index.html:1114`), RTL hero/legend adjustments (`index.html:260`,
  `index.html:1119`), pinned by `dashboard_rtl_ui.test.cjs`.
- C5/C6 ◐: canvas charts hardcode per-theme rgba/white literals
  (`app.js:2632-2634`, `app.js:2979`, `app.js:2994`, `app.js:3046`) instead of
  tokens; tooltip upload text is dark `--sc` at 4.20:1 on tint (§2.4).
- C7 ◐: locale-less time formatting (§2.5); chart axis dates do pass the
  document language (`app.js:12506`, `app.js:12536`).
- C8 ◐: no section min-width; risk is nowrap KPI/badge text at 375px in FA
  (longer labels, larger body size) — unverifiable without screenshots.

### 4.2 Agents

- C1 ◐: paired dictionary is complete for its 301 `L()` calls in range, but
  `TXT` contains duplicate `up`/`down` keys (`meshtabs.js:205` vs
  `meshtabs.js:214`; last wins, silently), and legacy agents copy in
  `app.js` (`agents_tokens_hint`, `agents_add_waiting`) has no exact FA
  phrase. Placeholders in range are technical values (`v1.29.1`, artifact
  URL, `meshtabs.js:3513-3515`) — correctly untranslated, `dir="ltr"`.
- C3/C4 ◐: 30 `dir="ltr"` / 14 `<bdi>` in range; agent names, IPs and
  datacenters are isolated in the wizard (`meshtabs.js:2438`,
  `meshtabs.js:2470`) but list cells rely on global plaintext. Injected
  `.mtb-*` styles use some logical properties (15 in file) mixed with
  physical fallbacks.
- C5 ◐: section hex is fallback-only (§2.4); the injected stylesheet is a
  second, un-tokenised copy of shell values (`meshtabs.js:521-761`).
- C7 ◐: relative-time digits Latin + Persian unit (`meshtabs.js:386-392`);
  release dates correctly `fa-IR`/`en-US` (`meshtabs.js:3323`).
- C8 ◐: legacy agents table hides columns by width
  (`quantum-mesh.css:286-290`, `#page-agents` ≤560px) — data hidden by
  viewport, against the responsive standard; the injected list needs the
  stacked-card treatment verified in both directions.

### 4.3 Topologies

- C1 ◐: `topology.js` is thoroughly keyed (317 `tr()` calls), but the static
  `#tab-tunnel` markup carries ~65 hardcoded English text lines in
  `index.html:1671-2075` (e.g. "Matrix tunnel", "This server", "Bagher
  Tunnel", "ACTIVE TUNNEL" at `index.html:1793-1901`) plus 12 literal
  `aria-label`s and 5 literal placeholders in range, all dependent on the
  phrase pass; `topology_stat_total` is a dead key (`index.html:1686`).
- C3/C4 ◐: graph/map are direction-fixed LTR by design
  (`enterprise.css:607-608`, `enterprise.css:1386-1388` `.topo-graph`
  `direction:ltr` scroll well) — correct for a node diagram, but node labels
  inside are Persian text in an LTR canvas; only 4 `<bdi>` in `topology.js`.
  Table head RTL fix exists (`enterprise.css:1268-1269`).
- C5 ◐: 98 hex in `topology.js`, mostly flag artwork (legitimate,
  `topology.js:343-382`); the rest are fallbacks that should be deleted, not
  kept. GRE/`--sc` tag text fails dark contrast (§2.4); orange action hover
  is the light `--orange` case (`enterprise.css:2351`).
- C8 ◐: `.topo-graph { min-width:640px }` (`enterprise.css:1388`) and
  `#clMap { min-width:680px }` (`enterprise.css:608`) scroll inside their
  wells — page never scrolls, but at 375px the graph is a pan surface in
  both directions; RTL scroll-origin behaviour needs a real-device check.

### 4.4 Tunnels

- C1 **F**: `L('tuNoVitals')` (`meshtabs.js:1756`) has no `TXT` entry — the
  only missing key among 302 unique `L()` calls — so `L()` returns the key
  itself (`meshtabs.js:343`) and users in **both** languages see the literal
  text "tuNoVitals" in the connection-quality card empty state. One-line fix,
  but it is a shipped raw key.
- C1 otherwise ◐: 182 `L()` calls in range, paired FA/EN authored together;
  "Wire" label hardcoded (`meshtabs.js:1763`) as a technical term.
- C3/C4 ◐: 22 `dir="ltr"` / 9 `<bdi>`; route line uses symmetric physical
  `left/right:14px` (`meshtabs.js:720`) and flips its arrow in RTL
  (`meshtabs.js:623`), sparkline time labels are positioned with physical
  `left:%` (`meshtabs.js:1778`) inside an LTR chart — correct, but implicit.
- C5/C6 ◐: fallback hex in injected styles; upload label dark `--sc`
  (`meshtabs.js:733`) contrast case (§2.4).
- C7 ◐: chart dates/numbers explicit `fa-IR`/`en-US`
  (`meshtabs.js:1586-1587`, `meshtabs.js:1810-1815`) — the best in the panel —
  but byte unit stays Latin `B` next to Persian digits.
- C8 ◐: tunnel table stacks ≤760px with `data-l` labels
  (`meshtabs.js:607`); legacy `#page-tunnels` table keeps
  `min-width:620px` + nowrap ≤700px (`quantum-mesh.css:281-284`). Two
  behaviours for one section, direction-dependent label alignment unverified.

### 4.5 Cores

- C1 ◐: static shell fully keyed (9 uses, `index.html:2076-2130`), dynamic
  copy 265 `tr()` calls in range, 0 hardcoded text lines; but `eng_art_sub`
  and `chk_sub` have no exact FA phrase (§2.2), and the search input's
  `aria-label` is literal English without `data-i18n-aria`
  (`index.html:2088`), relying on the attribute pass.
- C3 P: strongest adoption — 40 `dir="ltr"` / 39 `<bdi>` in range; versions,
  arch, ids and hashes are isolated as a habit, not an exception.
- C5 P: 0 hex / 0 rgba in section code; brand mark just outside the range
  (`app.js:12745`, `#38bdf8`) should still become a token.
- C6 ◐: only via global preset/orange cases; no section-specific failure.
- C7 ◐: dates explicit `fa-IR` (`app.js:13654`); version strings Latin by
  design.
- C8 ◐: catalog table `min-width:860px` in a scroll well
  (`enterprise.css:2587`) with nowrap headers — the widest fixed surface in
  the six sections; no stacked alternative, so 375px FA/EN both pan.

### 4.6 Benchmark

- C1 ◐: shell keyed (6 uses) but `bench_hist_t`/`bench_hist_d` are dead keys
  (`index.html:3118`, `index.html:3121`) and `bench_wiz_badge` has no exact
  FA phrase; wizard copy 118 `tr()` calls in range; literal `aria-label="on"`
  / `"off"` for status glyphs (`app.js:10535-10536`) will not translate.
- C3/C4 ◐/P: 6 `dir="ltr"` / 6 `<bdi>`; section shell is explicitly
  `min-width:0; max-width:100%` (`index.html:1130`); rank numerals mono
  tabular (`index.html:1152-1165`).
- C5 P: 0 hex in section code. C6 ◐: violet protocol pill is dark `--sc`
  text on 15% tint (`base.css:187`) — the §2.4 failure; rank-1 `--info`
  passes both themes.
- C7 ◐: run dates explicit `fa-IR` (`app.js:9923`); scores/latency numerals
  Latin tabular — needs the same stated unit/digit decision as tunnels.
- C8 ◐: results table `min-width:620px` (`enterprise.css:480`) scrolls in
  its shell; whether it also gets `.ent-stack` ≤640px
  (`enterprise.css:481-488`) decides phone behaviour — unverified statically.

## 5. Cross-cutting conclusions

1. **Direction infrastructure is done; copy infrastructure is not.** C2 is
   6/6 pass, C1 is 0/6 pass. The phrase-map system works until someone edits
   an English sentence, at which point FA silently reverts to English with
   no test failing. The paired `TXT` dictionary (agents/tunnels) cannot
   drift that way — it can only miss a key, which is exactly the one F.
2. **Theme is tokenised at the centre and literal at the edges.** Canvas
   charts, injected `.mtb-*` styles and fallback hex are where light/dark
   will break first; the token pairs themselves pass except `--sc` dark,
   `--orange` light, and three accent presets on deep surfaces.
3. **Bidi correctness currently depends on a global plaintext rule**
   (`index.html:1112`). It is a good safety net and a bad contract: cores
   proves explicit isolation is achievable; topologies proves it is optional
   today.
4. **Numeral/digit policy is emergent, not decided.** Persian digits appear
   where `fa-IR` was typed, Latin digits elsewhere, units always Latin.
   Phase 2 needs one written rule (recommended: FA prose numbers and dates
   Persian digits; technical values — IP, version, hash, rate with unit —
   Latin digits inside `<bdi>`, unit Latin) applied by helper, not by habit.

## 6. Fix queue (18 items)

Owner: Frontend #1 = shell/tokens/i18n infrastructure; Frontend #2 = section
adoption. Order is dependency order within each owner.

| # | Fix | Owner | Evidence |
| --- | --- | --- | --- |
| R1 | Add missing `tuNoVitals` FA/EN pair; add a test that every `L()` key exists in `TXT` and no duplicate keys | Frontend #2 | `meshtabs.js:1756`, `meshtabs.js:343`, dups `meshtabs.js:205/214` |
| R2 | Kill dead `data-i18n` keys: add the 29 missing keys to `I18N.en` or remove the attributes; test that every `data-i18n*` key resolves | Frontend #1 | §2.2; `index.html:1607`, `index.html:1686`, `index.html:3118` |
| R3 | Give the 36 `I18N.en` values without exact FA phrases real translations (cores/benchmark/agents first); CI check on exact-phrase coverage | Frontend #1 | §2.2 |
| R4 | Key the ~65 hardcoded strings + literal aria/placeholder in `#tab-tunnel` static markup | Frontend #2 | `index.html:1671-2075` |
| R5 | Key dashboard "Live"/range labels and benchmark `aria-label="on/off"`; add `data-i18n-aria` to cores search | Frontend #2 | `index.html:1652-1656`, `app.js:10535`, `index.html:2088` |
| R6 | Theme/lang toggle labels through `tr()` instead of hardcoded English + attribute removal | Frontend #1 | `app.js:569-572`, `app.js:1457` |
| R7 | Darken/lighten dark `--sc` text step (or add `--sc-text`) so text on `--s2/--s3`/tint ≥ 4.5; re-check dashboard/tunnels/topologies/benchmark usages | Frontend #1 | `tokens.css:235`, §2.4 |
| R8 | Light `--orange` text step ≥ 4.5 on `--bg` and its soft tint | Frontend #1 | `tokens.css:272-273` |
| R9 | Accent presets: dark indigo/violet/rose and light orange `--ac` ≥ 4.5 on `--s3`/`--bg`, or scope preset text to `--s1` surfaces explicitly | Frontend #1 | `enterprise.css:253-264` |
| R10 | Canvas chart colours from tokens (grid/axis/tooltip/peak), deleting per-theme rgba/white literals | Frontend #1 | `app.js:2632-2634`, `app.js:2979-3046`, `app.js:3555-3557` |
| R11 | Delete `var(--token, #hex)` fallbacks in injected `.mtb-*` styles and `topology.js`; keep flag artwork hex only, marked as artwork | Frontend #2 | `meshtabs.js:521-761`, `topology.js:343-382` |
| R12 | `theme-color` meta follows theme (two metas with media, or JS sync in `setTheme`) | Frontend #1 | `index.html:8` |
| R13 | Explicit bidi isolation pass for topologies node labels and agents list cells (match cores habit); keep global plaintext as net only | Frontend #2 | §2.3, §4.2-4.3 |
| R14 | One numeral/date/unit helper + written policy (§5.4); route dashboard times and relative times through it with explicit locale | Frontend #1 | `app.js:3151`, `app.js:3537`, `meshtabs.js:386-392` |
| R15 | Agents: replace width-based column hiding with stacked cards ≤640px, both directions | Frontend #2 | `quantum-mesh.css:286-290` |
| R16 | Tunnels: one phone behaviour — stacked table everywhere; retire legacy 620px nowrap table | Frontend #2 | `meshtabs.js:607`, `quantum-mesh.css:281-284` |
| R17 | Cores catalog + benchmark results: stacked ≤640px or explicitly accepted scroll well with labelled region; verify `.ent-stack` on benchmark results | Frontend #2 | `enterprise.css:480-488`, `enterprise.css:2587` |
| R18 | Topology graph 640px/680px wells: labelled scroll region, RTL scroll-origin check, keyboard pan parity | Frontend #2 | `enterprise.css:607-608`, `enterprise.css:1386-1388` |

## 7. Acceptance for closing this review

- R1-R18 landed or explicitly deferred by the senior manager with reason.
- Key-coverage tests (R1-R3) green in CI; contrast values (R7-R9) recomputed
  and recorded in `tokens.css` comments.
- Real screenshot pack executed for the 4 combinations × 6 sections at
  1440/1024/768/375 (screenshot execution pack, 108-shot plan): **currently
  0 screenshots**, so C8 and every ◐ above remain statically judged until
  then. No visual sign-off is claimed by this document.
- QA verifies FA-RTL and EN-LTR in both themes on a real build; UI/UX
  sign-off only after that evidence exists.
