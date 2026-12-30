# FA/EN copy pack — dashboard labels (phase 2)

Owner: Quantum UI Lead — UI/UX. Status: copy contract only; nothing here
is implemented by this document. Evidence base: `dev` `97f84ab`.
Real screenshots: **0/108**; no visual sign-off is claimed.

This pack gives Frontend the exact Persian and English strings for the
manager verdicts Q2/Q4/Q5/Q6 recorded in the dashboard spec (PR #188,
pending), the keyed Live/Paused and range labels from the RTL/theme
review (PR #184, pending), and the one missing tunnels key from that
review. Wording follows the state copy in
[`state-copy-fa-en.md`](./state-copy-fa-en.md) (#77) and the status
vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139);
PR #177 (pending) aligns the section specs to that vocabulary and is
not assumed merged. No new decision, datum, or threshold is created.

## 1. Audit — dashboard `data-i18n` keys

Dashboard markup is `internal/panel/index.html:1583-1670`
(`#tab-dashboard`). Measured on `dev` `97f84ab`:

- **29** `data-i18n` occurrences, **17** unique keys.
- **15/17** unique keys exist in the `I18N.en` dictionary
  (`internal/panel/app.js:584`).
- **2/17** are dead (no dictionary entry; the English fallback text in
  markup is what renders, and FA depends on the phrase pass):
  - `dash_trf_total` (`index.html:1607`) — Q5 removes this key.
  - `active` (`index.html:1633`) — replaced by `dash.tunnels_active`
    below; its pair `disabled` (`index.html:1634`) does exist
    (`app.js` dictionary, "Disabled") but Q3 makes its wording
    conditional (§5).
- Unkeyed dashboard text: Live badge (`index.html:1651`, set by
  phrase pass at `app.js:3311` and `app.js:8923` via `tr('', …)`) and
  range buttons `24H`/`7D`/`30D` (`index.html:1653-1655`).

For scale: the whole `index.html` carries 316 `data-i18n`
occurrences / 276 unique keys, 29 of them dead; only the dashboard
subset above is in scope here. The rest belong to their section
owners and are not re-decided in this pack.

## 2. Decided labels — exact strings

One row per string. `Key` is the proposed i18n key; where a key
already exists it is marked *reuse* and must not be duplicated.
Values render inside `<bdi>` per Q4 (§3).

| # | Key | FA (exact) | EN (exact) | Replaces / notes |
|---|---|---|---|---|
| 1 | `dash.online_agents_by_role` | ایجنت‌های آنلاین بر اساس نقش | Online agents by role | Q2: replaces `dash_conns` "Active connections" (`index.html:1640`, `app.js:800`). Side labels `side_iran`/`side_foreign` stay. Real per-side connection data returns only with a Backend definition of "active connection". |
| 2 | `dash.traffic_rate` | نرخ ترافیک ایجنت‌ها | Agent traffic rate | Q5: replaces dead `dash_trf_total` "Total agent traffic" (`index.html:1607`); delete that key only after proof of no consumption + a test (SC9), and do not add it to the dictionary. |
| 3 | `dash.traffic_rate_unit` | بر ثانیه | per second | Q5: unit suffix next to each rate value, e.g. `<bdi>12.4 Mb/s</bdi>`; cumulative totals only with real Backend data. |
| 4 | `dash.agent_uptime` | آپتایم ایجنت | Agent uptime | Q6: replaces `dash_uptime` "Uptime" (`index.html:1604`, `app.js:793`). Host uptime shown separately only with real host data. |
| 5 | `rs_live` *(reuse)* | زنده | Live | Keyed Live badge (`index.html:1651`); key exists (`app.js:1117`). Stop the `tr('', 'Live')` phrase pass (`app.js:3311`, `app.js:8923`). |
| 6 | `rs_paused` *(reuse)* | متوقف | Paused | Keyed Paused badge; key exists (`app.js:1117`). Same phrase-pass removal. |
| 7 | `dash.range_24h` | ۲۴ ساعت گذشته | Last 24 hours | Accessible name for the `24H` button (`index.html:1653`); visible text stays `<bdi>24H</bdi>`. |
| 8 | `dash.range_7d` | ۷ روز گذشته | Last 7 days | Accessible name for `7D` (`index.html:1654`); visible text stays `<bdi>7D</bdi>`. |
| 9 | `dash.range_30d` | ۳۰ روز گذشته | Last 30 days | Accessible name for `30D` (`index.html:1655`); visible text stays `<bdi>30D</bdi>`. |
| 10 | `dash.tunnels_active` | فعال | Active | Replaces dead `active` (`index.html:1633`). Status word per #139 vocabulary. |
| 11 | `tuNoVitals` | دادهٔ کیفیت اتصال و مصرف موتور هنوز ثبت نشده است. | No connection-quality or engine-usage data recorded yet. | Missing key: `meshtabs.js:1756` renders the raw key in both languages today (sole fail in PR #184). Add to the meshtabs dictionary next to `tuQualityT`/`tuLiveRate` (`meshtabs.js:100-101`). |

Denominator: **11 strings** (9 new keys, 2 reused keys), each with
exact FA and EN. No other dashboard label changes in this pack.

## 3. Q4 — numerals, dates, units

Verdict: FA text with Latin technical values inside `<bdi>`; FA dates
Jalali, EN dates Gregorian, explicit locale; one global helper
(R14 in PR #184) and bidi tests. Examples are format contracts, not
new data:

| Case | FA rendering | EN rendering |
|---|---|---|
| Rate value | نرخ دانلود: `<bdi>12.4 Mb/s</bdi>` | Download rate: `<bdi>12.4 Mb/s</bdi>` |
| Count with denominator | ایجنت آنلاین: `<bdi>3 / 5</bdi>` | Online agents: `<bdi>3 / 5</bdi>` |
| IP / port / version | آدرس: `<bdi>203.0.113.10:443</bdi>` | Address: `<bdi>203.0.113.10:443</bdi>` |
| Date | ۷ دی ۱۴۰۵ | 28 Dec 2026 |
| Time | `<bdi>15:44</bdi>` (Tehran) | `<bdi>15:44</bdi>` (Tehran) |
| Range label | `<bdi>24H</bdi>` + aria «۲۴ ساعت گذشته» | `<bdi>24H</bdi>` + aria "Last 24 hours" |

Rules: never mix digit sets inside one card; units stay Latin
(`Mb/s`, `ms`, `%`); the helper takes an explicit locale
(`fa-IR-u-ca-persian` / `en-GB`) — no locale-less
`toLocaleTimeString` (today at `app.js:3537` in the legacy path).
Persian digits appear only in FA prose and accessible names
(rows 7–9), never inside a technical value.

## 4. Q1 — stale wording (conditional, Backend evidence first)

No stale threshold exists until Backend supplies a last-success
timestamp per source and QA evidence sets the limit (D3/D12).
Until then the only permitted wording is the existing error copy
from #77 (`state.dashboard.error.*`) plus the existing
`dash_last_update` label ("Last update", `app.js:791`) with a real
timestamp when one is available. Do not add "stale" / «کهنه»
badges, ages, or limits in Frontend code before that evidence;
when it lands, the badge word follows #139 (`Stale` / «کهنه»)
and this pack is updated in a separate PR.

## 5. Q3 — tunnels "Disabled" (conditional, Backend evidence first)

The tunnels card shows `total − up` as "Disabled"
(`index.html:1634`). Until Backend states the semantics:

- If the remainder is only disabled tunnels, `disabled` /
  «غیرفعال» stays.
- If degraded/down are folded in, the label changes to the #139
  vocabulary (`Down` / «قطع» or a split of statuses) — exact split
  decided with that evidence, not here.
- Frontend must not rename it speculatively, and QA must not pass
  the card's wording before the Backend statement exists.

## 6. Owners and order

1. Frontend #1: dictionary entries for rows 1–4 and 7–10, delete
   `dash_trf_total` usage only after proof of no consumption + a test
   (SC9 dead-key condition), keyed Live/Paused (rows 5–6), global
   numeral/date helper (Q4).
2. Frontend #1: card implementation (Q2/Q5/Q6 labels; UI/UX owns
   card text and acceptance, Backend Go #2 owns data/API).
   Frontend #2: `tuNoVitals`
   entry (row 11; exact text owned by UI/UX per SC9, execution in
   Frontend #2's tunnels section, QA verifies), range accessible
   names, bidi checks per card.
3. QA: FA RTL + EN LTR pass over the 11 strings, raw-key scan
   (no `tuNoVitals`-style leaks), screenshot matrix from the #71
   pack, taking implementation evidence from Frontend #1 and data
   evidence from Backend Go #2. UI/UX sign-off only after real
   shots exist (today 0/108).

## 7. Acceptance checks

- [ ] All 11 strings render exactly as tabled in FA and EN;
      no raw key text anywhere on dashboard or tunnel detail.
- [ ] `dash_trf_total` and dead `active` gone from markup, each
      removed only after proof of no consumption + a test (SC9);
      dashboard dead keys 2/17 → 0/17 (denominator §1).
- [ ] Live/Paused and range names come from keys, not phrase pass.
- [ ] Q4 examples match §3; one digit set per card; `<bdi>` on
      every technical value.
- [ ] No stale badge/threshold (Q1) and no speculative tunnels
      rename (Q3) before Backend evidence.
- [ ] Screenshots real count reported honestly; no sign-off
      claimed from this document.
