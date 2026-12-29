# Quantum Panel — Dashboard Design Spec (Phase 2)

Status: normative UI/UX specification for the dashboard section — the
last of the six sections to receive its own spec. Base: upstream `dev`
`4208e0c` at authoring; re-verify before implementation starts. This
spec consolidates — and does not repeat — the dashboard gaps G1–G18 in
[`dashboard-gap-review.md`](./dashboard-gap-review.md) (#42), the
dashboard criteria in
[`dashboard-visual-review.md`](./dashboard-visual-review.md) (#69),
state copy in [`state-copy-fa-en.md`](./state-copy-fa-en.md) (#77),
decisions D1–D12 in
[`open-design-decisions.md`](./open-design-decisions.md) (#95), and the
merged phase-2 standards it references below. Where this spec and an
earlier decision conflict, the earlier decision wins and this file is
corrected. Docs only: no code or token change is claimed. UI/UX owns
acceptance; UI/UX owns dashboard card text and acceptance,
Frontend #1 owns implementation (shared shells and cards),
Backend Go #2 owns data/API, and QA takes implementation and
data evidence from those owners (§11).

Pending inputs, cited as pending and never assumed merged: the
six-section RTL/theme review (PR #184, dashboard row 2 pass / 6
partial of 8 checks), the fresh fix queue (PR #176), and the spec
status-vocabulary alignment (PR #177). Real screenshots: **0 of 109**
(#71 pack not yet executed); no visual sign-off is claimed anywhere
in this spec.

## 1. Purpose, users, scope

The dashboard is the operator's read-only overview: host resources,
system health, agent and tunnel counts, traffic rate and volume, in
one grid, refreshed by polling. Its job is triage — "is anything
wrong, and where do I go next" — not management. The single
navigation affordance in the grid today is the agents card header
linking to `#t=magt` (`index.html:1620`); every other card is
non-interactive except the chart controls (§5.9).

Explicit non-goals, by decision and by evidence: no bulk actions
(D1), no sorting (D4 was agents-scoped; the dashboard has no table),
no search/filter toolbar (nothing to filter), no modal or form on
this section (modal/form standards apply only if a future action is
added by manager verdict), and no new metric, threshold, or cadence
invented by UI/UX — every number below is either already rendered by
code on `dev` or marked Backend-owned (§10 decision log).

## 2. Current evidence (audit on `dev` `4208e0c`)

Markup: `index.html:1583-1670` — one `tabpanel` section, an error
slot `#dashError` (`index.html:1584`), and `#dashGrid`
(`index.html:1585`, `aria-busy="true"` and class `dash-loading` on
first paint) holding **9 cards** in DOM order:

| # | Card | Markup | Data source (code) |
| --- | --- | --- | --- |
| 1 | CPU | `index.html:1586-1590` | `api/ui/overview` host fields, `app.js:12415-12424` |
| 2 | RAM | `index.html:1591-1595` | same, `app.js:12425-12426` |
| 3 | Disk | `index.html:1596-1600` | same, `app.js:12427-12428` |
| 4 | System health | `index.html:1601-1605` | `api/mesh/alerts` open list, `app.js:12366-12391` |
| 5 | Agent traffic (rate) | `index.html:1606-1618` | overview traffic counters, delta rate `app.js:12393-12409` |
| 6 | Agents status | `index.html:1619-1628` | overview counts, `app.js:12436-12447` |
| 7 | Tunnels | `index.html:1629-1638` | overview counts, `app.js:12448-12458` |
| 8 | "Active connections" | `index.html:1639-1646` | `api/ui/agents`, `app.js:12660-12669` |
| 9 | Traffic volume chart | `index.html:1647-1669` | `api/ui/traffic-series?range=`, `app.js:12565-12579` |

Refresh cadences are code facts, not UI/UX choices: legacy
`refreshDash()` every 5s via `makePoller` with backoff and
visibility skip (`app.js:8915`), `refreshAll()` every 10s
(`app.js:12707`), connection sampling every 5s (`app.js:12708`),
chart reload every 60s (`app.js:12709`). The chart "Live" badge
switches to "Paused" on tab hide (`app.js:8917-8924`).

Three labelling mismatches are evidence, recorded here so the spec
does not bless them:

- Card 8 is titled "Active connections" (`dash_conns`) but counts
  **online agents by role** (Iran vs foreign), not connections
  (`app.js:12663-12667`). The mini chart plots that count's history.
- Card 5 is titled "Total agent traffic" (`dash_trf_total`, a dead
  key per PR #184 §4.1) but shows **per-second rates** derived from
  counter deltas, `NA` until the second poll (`app.js:12406-12409`).
- Card 4's "Uptime" is the **maximum agent uptime**
  (`resources.max_uptime_s`, `app.js:12459-12460`), not host uptime,
  and health itself is the alert engine's verdict — Unknown / Not
  monitored / Healthy / Critical / Warning (`app.js:12386`) — with
  thresholds owned by alert rules, deliberately not a UI ratio
  (`app.js:12372-12375`).

The deprecated hero/peers markup (`index.html:1809-1907`,
`data-deprecated="tunnel-overview"`) lives in the tunnels section,
not the dashboard, and is out of scope here; its removal is tracked
by the tunnels spec, not this one.

## 3. Layout regions

One grid, no page header of its own (the shell owns title/nav per
[`navigation-shell-standard.md`](./navigation-shell-standard.md),
#132; heading order still owes one `h1` per G14 — shell-owned).
Grid: 12 columns, `--sp-4` gap, container queries on the grid
itself (`index.html:235`): cards span 3 (`enterprise.css:2726`),
span 6 at container ≤720px, full width at ≤420px
(`enterprise.css:3400-3401`); the chart spans the full row
(`index.html:237`, `dash-span`). DOM order above is the reading and
tab order at every width; no card is reordered visually.

Normative: keep the 9-card inventory and order until a manager
verdict changes it; card chrome (radius, padding, border, title
style) comes from the component contract in
[`component-inventory.md`](./component-inventory.md) (#107), icon
chips from [`iconography-standard.md`](./iconography-standard.md)
(#97, 24 grid / stroke 1.9 / 22px glyph), type and spacing tokens
only per [`typography-spacing-standard.md`](./typography-spacing-standard.md)
(#102, floor 12px, `--sp-1..12`). Non-interactive cards must not
signal clickability on hover (G16); the agents header link is the
one exception and must look like a link, not a card-wide target.

## 4. Components

- **KPI card** (cards 1–3): title, icon chip, ring with percent,
  supporting values (cores/load/GHz; used/total), 44px sparkline
  (`enterprise.css:3303`). Ring and sparkline are decorative
  duplicates of the text value: `aria-hidden` on the SVG (already
  true, `index.html:1588`) and the percent as real text.
- **Health card** (4): status word + sub-line + uptime pill. Status
  presentation follows
  [`status-badge-standard.md`](./status-badge-standard.md) (#139):
  token colour **plus text plus shape**, never colour alone; the
  five health words map to badge variants ok/err/warn/dim/dim
  (Healthy/Critical/Warning/Unknown/Not monitored) and are not
  renamed by this spec.
- **Rate card** (5): two side groups (Iran/Foreign) × download/
  upload, `<bdi>`-isolated values (`index.html:1609-1614` — the
  bidi model surface per PR #184 §4.1).
- **Donut summary** (6–7): legend pills with counts plus donut with
  centre `online / total` (agents) or `up / total` (tunnels).
  Tunnels "Disabled" today is `total − up` (`app.js:12452`), which
  silently folds every non-up state into one word; §10 Q3 verdict:
  Backend evidence first, no definitive word until then.
- **Split + mini chart** (8): two side counts plus sampled bar
  history (≤360 samples kept client-side, `app.js:12668`).
- **Chart card** (9): title/subtitle, Live/Paused badge, range
  group 24H/7D/30D with `aria-pressed` (`index.html:1652-1655`),
  4-series line chart (Iran/Foreign × DL solid / UL dashed,
  `app.js:12465-12470`), legend toggle buttons with `aria-pressed`
  (`index.html:1661-1664`), hover tooltip (`app.js:12518-12552`).
  Series colours are the `--sc1`/`--sc2` tokens; canvas/SVG literal
  rgba/white values (`app.js:2632-2634` et al., PR #184 §4.1) are a
  defect against
  [`chart-graph-standard.md`](./chart-graph-standard.md) (#115),
  not a pattern to copy.

No table, pager, search, or bulk surface exists on this section;
[`table-standard.md`](./table-standard.md) (#120) and
[`search-filter-toolbar-standard.md`](./search-filter-toolbar-standard.md)
(#148) therefore impose nothing here beyond the range group behaving
as a pressed-state toggle group, not a filter bar.

## 5. Data shown — and what is not claimed

Only values the code already fetches may be displayed; this spec
adds none. Per card, the displayed datum, its unit, and its
unknown-value rendering:

| Card | Datum (evidence) | Unknown rendering today |
| --- | --- | --- |
| CPU | percent ring; cores, 1-min load, GHz (`app.js:12419-12424`) | `—` per field |
| RAM / Disk | used/total + percent (`app.js:12425-12428`) | `—` |
| Health | alert verdict + open crit/warn counts + max agent uptime (`app.js:12386-12391`, `12459-12460`) | "Unknown" + "Could not load alerts" |
| Agent traffic rate | Iran billable + foreign wire remainder, B/s (`app.js:12394-12409`) | `NA` until 2nd poll / counter reset |
| Agents | online/offline counts (`app.js:12436-12444`) | `—` centre when total 0 |
| Tunnels | up/total (`app.js:12450-12452`) | `0 / 0` |
| Connections* | online agents by role (*mislabelled, §2) | last value kept, silent catch |
| Chart | volume per bucket, 24h/7d/30d (`app.js:12493-12517`) | empty state / error state (§6) |

Rules: a missing value is never rendered as `0` (the benchmark
four-state rule, #93, applied here); a rate is never shown before
two samples exist; counts that include a denominator always show
it. Freshness: the section has no "last updated" timestamp in the
grid today (the legacy `dashChecked` is in deprecated markup,
`index.html:1849`). Per D3(c)/D12(b) — stale **style**, never
suppression, exact limit from Backend/QA evidence, timestamp
required — the dashboard must show when its data was last
successfully fetched from the Backend last-success timestamp per
source (§10 Q1 verdict), with the stale limit set only from QA
evidence; UI/UX sets no staleness threshold and none is invented
until that evidence exists.

## 6. States

Copy comes from #77 `state.dashboard.*` keys; presentation from
[`empty-error-state-standard.md`](./empty-error-state-standard.md)
(#154), [`loading-skeleton-standard.md`](./loading-skeleton-standard.md)
(#146), and [`feedback-toast-standard.md`](./feedback-toast-standard.md)
(#135, merged). The dashboard raises no toast of its own; failures
are inline.

- **First load**: skeleton via `dash-loading`
  (`enterprise.css:494-508`), `aria-busy="true"` on the grid, values
  hidden behind the skeleton — never bare `—` placeholders (G2).
  Skeleton ends on first success **or** first failure
  (`app.js:3168`, `app.js:3539`).
- **Empty (not set up)**: no tunnel on this server → compact empty
  state with Setup action in `#dashError` (`app.js:3182`), host KPI
  cards still live. Distinct from chart-empty.
- **Chart empty**: no points in range → `stateEmpty` "No traffic
  data in this range" (`app.js:12493`), range controls stay usable.
- **Error**: dashboard fetch failure → error banner above the grid,
  last good values kept and labelled stale by the banner
  (`app.js:3539`); chart failure → in-card error with retry
  (`app.js:12576-12578`, `window.__dashChartRetry`). Raw backend
  text is never shown; map to `state.dashboard.error.*` /
  `feedback.*` keys (#118 rule). Per-widget retry for the KPI grid
  (G3) remains owed; banner retry is the minimum.
- **Partial**: one source failing must not blank the others —
  alerts failure degrades only health to Unknown
  (`app.js:12386-12388`); overview failure keeps last values
  (`app.js:12461`); connection sampling failure is silent today
  (`app.js:12669`) and must at minimum mark the card stale (§10 Q1
  verdict: per-source last-success timestamp, QA-evidenced limit).
- **Refreshing/pending**: polls never blank current values
  (`state.dashboard.pending.*`); the Live badge shows Paused when
  the tab is hidden (`app.js:8921-8923`). No spinner replaces data.
- **Offline**: covered by error + stale labelling; no separate
  offline illustration is specified.

## 7. FA RTL / EN LTR

Dashboard is the bidi model surface (PR #184 §4.1, C3 pass): keep
`<bdi>` around every numeric/unit value, logical properties only,
chart axis direction unchanged by language (time flows the same;
labels localise). Owed fixes from PR #184 (pending): key the
"Live"/"Paused" badge and `24H/7D/30D` labels instead of the phrase
pass (`index.html:1651-1655`, R5), retire the dead `dash_trf_total`
key, and route times through one numeral/date helper with explicit
locale (R14) — today `toLocaleTimeString` is locale-less in the
legacy path (`app.js:3537`) while chart axis dates pass the
document language (`app.js:12506`). Numeral/date policy is decided
(§10 Q4 verdict): FA text with Latin technical values inside
`<bdi>`, FA dates Jalali and EN dates Gregorian, explicit locale
through the one global helper (R14) with bidi tests; do not mix
digit sets within one card. FA labels are longer: no `nowrap` value may clip
at 375px (PR #184 C8 partial).

## 8. Light / dark and tokens

All colour from `tokens.css`; sky-blue brand hue 202 with the
verified text pairs (dark `--ac` `#55bbf6`, fill `#0c78b6`; light
`#0a689e`; `--ac-on:#ffffff`, ≥4.5:1). Dashboard-specific tokens
`--dash-cpu/ram/disk` (`enterprise.css:3352-3354`) and series
`--sc1/--sc2` are the only sanctioned card accents. Known contrast
exceptions from PR #184 §2.4 apply here: dark `--sc` as text
(4.01–4.48:1, tooltip upload text 4.20:1) and light `--orange`
(4.26–4.49:1) must not carry text until the token step is fixed
(R7, Frontend #1). Theme switch repaints without reload and must
not reset range/legend state. No hex/rgba literal in dashboard
markup, CSS, or JS strings (G7/G8); grep is the acceptance test.

## 9. Responsive and accessibility

Acceptance widths 1440 / 1024 / 768 / 375 in FA and EN, both themes
([`responsive-layout-standard.md`](./responsive-layout-standard.md)
#109: switch points 640/1024, no page horizontal scroll, hiding
data by width forbidden). Container breakpoints (720/420) must be
verified against those widths with the side panel open and closed
(G6); at 375 every card is full-width, chart height 180px
(`app.js:12494`), range and legend targets ≥32px, ≥44px on coarse
pointers (G18). Accessibility per
[`accessibility-standard.md`](./accessibility-standard.md) (#106,
WCAG 2.2 AA target): one `h1` (shell), card titles as headings in
order (G14 — today `h4` without `h1`/`h2` context), `aria-busy`
only during first load, live regions must not announce every poll
(health changes only, polite), chart has a text alternative
summarising range, series, and latest values, tooltip reachable by
keyboard focus on data points or an equivalent table-free summary,
focus visible on the agents link, range and legend buttons, and
`prefers-reduced-motion` disables skeleton shimmer and chip
animation (`enterprise.css:508`, motion standard #113). Real
screen-reader, keyboard, and 200%-zoom testing is QA-owned; none
is claimed here.

## 10. Decision log — manager verdicts Q1–Q6 (2026-12-28)

Decided by the senior manager; recorded here exactly. A verdict is
not implementation: nothing below claims code, data, or a threshold
exists today.

- **Q1 — decided (Backend/QA evidence)**: Backend provides a
  last-success timestamp per data source; the staleness limit for
  the D3/D12 stale style is set only from QA evidence. Until then:
  banner labelling only, no invented threshold.
- **Q2 — decided, staged**: card 8 is renamed now to what it counts
  — online agents by role. Real per-side connection data comes
  later, only with a Backend definition of "active connection".
- **Q3 — decided, evidence first**: Backend states the semantics of
  `total − up` on the tunnels card. If the remainder is only
  disabled, the word stays; if degraded/down are folded in, the
  label changes to the #139 vocabulary or the statuses are split
  in full. No definitive word is claimed until that evidence
  exists; PR #177 (pending) aligns the other specs.
- **Q4 — decided**: FA text with Latin technical values inside
  `<bdi>`; FA dates Jalali, EN dates Gregorian, explicit locale;
  one global numeral/date helper (PR #184 R14) with bidi tests.
  The dashboard adopts that helper; it does not fork its own.
- **Q5 — decided, immediate**: traffic card title is rate wording
  ("Agent traffic rate" / «نرخ ترافیک ایجنت‌ها», the sole Q5 title) with the per-second unit, and the
  dead `dash_trf_total` key is removed. Cumulative totals return
  only as a separate datum with real Backend data.
- **Q6 — decided, immediate**: health uptime is labelled agent
  uptime («آپتایم ایجنت»). Showing agent and host uptime separately
  happens only with real host-uptime data from Backend.

## 11. Migration order and owners

1. Frontend #1: token/literal cleanup (G7/G8, R7), skeleton and
   error-banner shells (G2/G3), heading structure with shell (G14).
2. Frontend #1: card implementation — Q2 rename (online agents by
   role), Q5 sole rate title («نرخ ترافیک ایجنت‌ها») + dead-key
   removal, Q6 agent-uptime label, keyed Live/range copy (R5),
   per-widget retry, chart text alternative. UI/UX owns the card
   text and acceptance; Backend Go #2 owns the data/API behind the
   cards. Q3 wording only after Backend semantics evidence.
3. Frontend #1: global numeral/date helper (R14) per Q4 verdict
   with bidi tests; stale style only after Q1 Backend timestamps
   and QA-evidenced limit.
4. QA: screenshot matrix for dashboard states × 1440/1024/768/375
   × FA/EN × light/dark from the #71 pack, taking implementation
   evidence from Frontend #1 and data evidence from Backend Go #2;
   UI/UX sign-off only after real shots exist (today 0/109).

## 12. Acceptance checklist (denominator 24)

Pass = evidence exists (screenshot, grep, or keyboard/AT test by
QA); this spec itself passes none of them.

Layout/data (6): A1 9 cards, DOM order, no reorder; A2 no invented
metric/threshold/cadence; A3 missing ≠ 0, rate needs 2 samples;
A4 denominator shown with counts; A5 card 8 label matches datum
(Q2 verdict); A6 agent-uptime label (Q6 verdict).
States (6): A7 first-load skeleton, no bare `—`; A8 not-set-up
empty with Setup action; A9 chart empty ≠ chart error; A10 error
banner + last values labelled stale, no raw backend text; A11
partial failure degrades one card only; A12 poll never blanks
values, Live/Paused honest.
Language/theme (6): A13 FA RTL + EN LTR, `<bdi>` values, logical
properties; A14 Live/range copy keyed, dead key retired only after proof of no consumption + a test (SC9); A15 one
numeral/date policy per Q4 verdict; A16 token-only colour, grep clean;
A17 text pairs ≥4.5:1 both themes incl. tooltip; A18 theme switch
keeps range/legend state.
Responsive/a11y (6): A19 1440/1024/768/375 no h-scroll, no hidden
data; A20 375 full-width cards, targets ≥32/44px; A21 heading
order with one `h1`; A22 chart text alternative + keyboard path;
A23 live region announces health change only; A24 reduced-motion
honoured, focus visible.

## 13. Sign-off

UI/UX sign-off requires: A1–A24 evidenced, the Q1–Q6 verdicts
(§10) implemented with their Backend/QA evidence conditions met,
and real dashboard screenshots
in the #71 matrix (FA/EN × light/dark). Until then this section is
**specified, not signed off** — the same status the other five
sections carry.
