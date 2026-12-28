# Date, time and number format UX — Quantum UI Lead, UI/UX

Status: specification and code audit on live `dev` `4c782e9` (2026-12-28).
Open/pending PRs receive no credit. Screenshots remain **0/108** and there
is no visual sign-off or compliance claim.

Related merged standards: [state copy FA/EN](state-copy-fa-en.md),
[table](table-standard.md), [chart and graph](chart-graph-standard.md),
[accessibility](accessibility-standard.md),
[dashboard spec](dashboard-spec.md).

## 1. What ships today (evidence)

- Two calendar behaviours ship. `mesh.js` honours a stored calendar
  preference (`mesh_cal`, default `jalali`, `internal/panel/mesh.js:10`)
  and formats in `Asia/Tehran`: Jalali via `fa-IR` /
  `en-US-u-ca-persian-nu-latn`, Gregorian via `fa-IR-u-ca-gregory` /
  `en-US` (`mesh.js:423-433`). `meshtabs.js` always formats Jalali in
  `Asia/Tehran` and ignores that preference (`meshtabs.js:377-385`), so
  agents/tunnels can disagree with the mesh surfaces on the same screen
  journey. This contradicts Q4 (FA Jalali / EN Gregorian, explicit
  locale) as a single rule.
- `app.js` (dashboard, cores, benchmark) never names a timezone: 17
  `toLocale*` calls, zero `Asia/Tehran`. Examples use the browser locale
  and browser timezone silently — `toLocaleTimeString()` with no locale
  (`app.js:3151`), `toLocaleDateString()` (`app.js:5207`, `app.js:5780`),
  and grouped numbers with no locale (`app.js:5823`, `app.js:6186`).
  The same instant therefore renders differently per viewer device,
  with no label saying so.
- Chart axes repeat the split: mesh traffic labels pin `Asia/Tehran`
  (`mesh.js:1361-1362`); tunnel chart labels do not
  (`meshtabs.js:1586-1587`, `meshtabs.js:1810-1811`), and update dates
  do not (`meshtabs.js:3323`, `meshtabs.js:3338`). No surface labels
  the timezone it used; `Asia/Tehran` appears 9 times in code and zero
  times as visible text.
- Four byte formatters ship, all binary (1024) but labelled decimal
  (`KB/MB/GB`, never `KiB/MiB/GiB`): `app.js:2564-2570` (missing =
  `N/A`, always 1 decimal above B), `mesh.js:412-417` and
  `meshtabs.js:360-365` (missing = `—`, 0 decimals ≥100), and a local
  copy in `topology.js:1524` (no missing-value guard at all). The same
  byte count can render with different precision per section.
- Rates are byte-rates only in the shared helper (`B/s…GB/s`,
  `app.js:2571-2577`, axis variant `app.js:2580-2584`); tunnel surfaces
  append `/s` to a byte formatter (`mesh.js:1286-1287`). Bit-rates
  (Mbit) appear only inside prose hints (e.g. `app.js:701`), never as a
  formatted value with a unit contract. Q5 (traffic-rate title +
  per-second unit) is therefore only partly honoured.
- Numbers are `toFixed` strings, not locale numbers: 89 `toFixed` in
  `app.js`, 16 in `mesh.js`, 12 in `meshtabs.js`, 16 in `topology.js`.
  Percent is `num(v,1)+'%'` (`mesh.js:422`, `meshtabs.js:368`) — Latin
  digits and `.` decimal even in FA, while grouped integers elsewhere
  use `toLocaleString` (Persian digits in FA, e.g.
  `meshtabs.js:1814-1815`). One screen can mix digit systems.
- Direction isolation is real but uneven: `<bdi>` appears 69 times in
  `app.js`, 24 in `meshtabs.js`, 8 in `mesh.js`, 4 in `topology.js`,
  10 in `index.html`. Dashboard traffic values are isolated per value
  (`app.js:1465-1474`) and tunnel numbers via `tdNum`
  (`meshtabs.js:899`), but plain interpolations such as latency
  (`app.js:1708`) and percent cells rely on surrounding `mono`/`ltr`
  classes instead of isolation.
- Missing vs zero is inconsistent: `N/A` (dashboard bytes), `—`
  (mesh/meshtabs), `0` coerced for counts (`meshtabs.js:367` `num0`
  renders missing as `0`), and `|| 0` inside tunnel byte pairs
  (`meshtabs.js:1205`). A missing reading can look like a measured
  zero — forbidden by the no-fake-zero rule.
- Relative time exists (`meshtabs.js:386-390` `ago`, localised
  just-now/minutes) but has no absolute counterpart on hover/focus and
  no shared contract with the dashboard "checked at" clock
  (`app.js:3537`).

## 2. Rules

### 2.1 Calendar and locale (Q4)

1. One formatter module owns every date/time/number rendering. FA =
   Jalali calendar, EN = Gregorian, always with explicit locale
   (`fa-IR` / `en-US` with calendar extension where needed); bare
   `toLocale*()` with no locale is forbidden.
2. The stored calendar preference does not override Q4 in the
   current phase: FA Jalali / EN Gregorian with explicit locale is
   the sole rule, panel-wide; no section may apply the preference
   instead.
3. Billing keeps its Jalali month contract
   (`mesh.js:1683-1687`, `meshtabs.js:394-398`) regardless of display
   calendar, and labels it "Jalali month" in both languages.

### 2.2 Timezone

4. Every absolute time renders in one named timezone. Until Backend
   publishes a panel timezone, that is `Asia/Tehran` (the existing
   mesh behaviour); the zone is labelled wherever a full date-time is
   shown (e.g. "Tehran time" / «به وقت تهران» via the copy system),
   never assumed.
5. Browser-local rendering is allowed only where explicitly labelled
   as device time. Mixing zones on one screen without labels is a
   defect.
6. Timestamps carry `<time datetime="…Z">` with the UTC instant;
   visible text is the zoned rendering. Relative labels ("5 min ago")
   always pair with the absolute time on hover, focus and in the
   accessible name.

### 2.3 Bytes and rates

7. Binary quantities are labelled honestly: either `KiB/MiB/GiB`
   (1024-based, current maths) or true decimal `KB/MB/GB`
   (1000-based). Pick one panel-wide with a manager verdict; never
   mix. Precision contract: 0 decimals for B and ≥100, 1 decimal
   otherwise, identical in every section (the mesh/meshtabs rule).
8. Rates always show the per-second unit in the value (`MB/s` or
   `MiB/s` per rule 7), never a bare byte value with `/s` appended by
   the caller. Bit-rates, if ever shown, are `Mbit/s` and never
   silently converted from byte-rates in prose.
9. Axis labels share the top gridline unit (existing
   `app.js:2578-2584` behaviour) in every chart, tunnels included.

### 2.4 Numbers, percent, duration

10. Counts and grouped integers use locale grouping with one digit
    system per language; decimals use the locale decimal separator.
    `toFixed` output is never shown raw in FA.
11. Percent is one contract: 1 decimal, locale digits, `%` placement
    per locale, isolated with the value. Latency is integer `ms`
    below 10 and 1 decimal above, or one fixed rule panel-wide —
    not per call site.
12. Durations use one helper (`d/h/m` today, `meshtabs.js:369-376`)
    with localised unit labels; uptime follows Q6 labelling.

### 2.5 Direction and isolation (Q4)

13. Every Latin technical value inside FA text — dates, rates, IPs,
    versions, keys — sits in `<bdi dir="ltr">` (or `dir="ltr"` on a
    block). `mono` class alone is not isolation.
14. Ranges and pairs (`rx / tx`, `from → to`) isolate as one unit so
    order cannot flip in RTL (existing `meshtabs.js:1205`,
    `mesh.js:1772-1779` pattern, applied everywhere).

### 2.6 Missing, zero, stale

15. Missing is `—` everywhere (retire dashboard `N/A`); measured zero
    is `0` with its unit. `num0`-style coercion of missing to `0` and
    `|| 0` in value pairs are removed.
16. Stale values keep the D3/D12/Q1 contract: last-success timestamp
    from Backend, stale styling, no invented threshold. The
    timestamp itself follows rules 1–6.

### 2.7 Copy

17. State text comes only from the single copy system of the SC9
    verdict: the 62 approved `state.*` keys and exact FA/EN text of
    #77 are the sole source; no parallel system, synonymous key or
    new hardcoded text. `tuNoVitals` uses the approved #200 text;
    the 29 dead keys are removed only after proof of no consumption,
    with tests. Frontend #1/#2 execute their own sections; UI/UX
    owns text and acceptance. Unit and timezone labels are copy and
    follow the same rule.

## 3. Matrix (6 sections × 8 checks = 48)

Checks: C1 calendar/locale explicit (Q4), C2 timezone named+labelled,
C3 relative+absolute pairing, C4 bytes honest+uniform, C5 rate unit
contract, C6 number/percent locale, C7 `<bdi>` isolation, C8
missing≠zero. ✓ pass · ◐ partial · ✗ fail.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | ✗ | ✗ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| Agents | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ✓ | ◐ |
| Topologies | ✗ | ✗ | ◐ | ◐ | ✗ | ◐ | ◐ | ◐ |
| Tunnels | ◐ | ✗ | ◐ | ◐ | ◐ | ◐ | ✓ | ◐ |
| Cores | ◐ | ✗ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| Benchmark | ◐ | ✗ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |

**Tally: 2 pass / 38 partial / 8 fail of 48.** C2 fails wherever
`app.js`/chart code renders in the viewer's silent timezone and no
surface labels its zone; C1 fails where locale is omitted entirely;
the only passes are `<bdi>` discipline in agents/tunnels tables.
No section passes calendar+timezone together today.

## 4. Standing P0s (unchanged, gate this spec)

- `entConfirm` focuses the danger button (`app.js:260`): any
  reformat confirm (calendar/timezone switch with unsaved state)
  inherits the danger-focus defect. Focus must start on Cancel.
- `setBtnLoading` is shadowed and `aria-busy` is dead, so a
  preference save may show no progress and accept a second submit.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| DT1 | Single formatter module (date/time/bytes/rate/number/percent/duration); delete the four byte copies and local topology copy | Frontend #1 |
| DT2 | Explicit locale everywhere; remove bare `toLocale*()`; FA Jalali / EN Gregorian per Q4, stored calendar preference does not override Q4 | Frontend #1 |
| DT3 | Named timezone (`Asia/Tehran` until Backend publishes one) + visible label; `<time datetime>` UTC underneath | Frontend #1 / Backend |
| DT4 | Relative time always paired with absolute (hover/focus/accessible name) | Frontend #2 |
| DT5 | Byte unit verdict (KiB vs KB) then uniform precision; rate unit inside the value; axis unit sharing in tunnel charts | UI/UX verdict, Frontend #1 |
| DT6 | Locale digits/grouping/decimal for percent, latency, counts; one digit system per language | Frontend #2 |
| DT7 | `<bdi dir="ltr">` audit for every Latin technical value and range/pair in FA | Frontend #2 |
| DT8 | Missing = `—` panel-wide; remove `N/A`, `num0` coercion and `|| 0` value pairs | Frontend #1 |
| DT9 | Billing Jalali-month label in both languages under the Q4 display rule | Frontend #2 |
| DT10 | QA matrix: FA/EN × Jalali/Gregorian × two device timezones, evidence per run; screenshots 0/108 until then | QA |

## 6. Acceptance

- Scripted: zero bare `toLocale*()` without locale, one byte/rate
  formatter definition, zero `N/A` value rendering, timezone label
  present beside full date-times, `<bdi>` coverage list.
- Manual (QA): same instant rendered in FA and EN from two device
  timezones matches; billing month unchanged; missing vs zero
  distinguishable in every section.
- No acceptance or compliance claim is made by this document.
