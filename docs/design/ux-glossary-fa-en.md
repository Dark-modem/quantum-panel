# UX glossary — FA/EN

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This glossary
fixes terminology and forbidden synonyms. It is **not** a copy source and it
creates no i18n key, dictionary, phrase pass, or parallel copy system.

## 1. Binding copy rule (SC9)

- The approved `state.*` keys and exact FA/EN text in
  [`state-copy-fa-en.md`](state-copy-fa-en.md) (#77) are the single source for
  state text: **62 keys**, wired exactly as approved.
- No parallel system, synonymous key, or new hardcoded state text is allowed.
  A glossary label below never authorises a new UI string.
- Add `tuNoVitals` only with the approved text in
  [`i18n-copy-pack-dashboard.md`](i18n-copy-pack-dashboard.md) (#200).
- Remove the 29 dead keys only after proof of no consumption, with tests.
- Frontend #1 and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Pending PRs receive no credit; only merged
  `dev` code is counted.
- Current honest state: 0 of 62 `state.*` keys are wired, screenshots are
  **0/108** (94 shootable, 14 blocked), and there is no sign-off.

## 2. How to read this glossary

| Column | Meaning |
|---|---|
| Concept | Stable concept identifier used in specs and reviews; not a UI key |
| فارسی | Preferred Persian term for discussion and, only where an approved source already uses it, UI text |
| English | Preferred English term under the same restriction |
| Source | Merged document or approved key family that already governs the term |
| Do not use | Synonym or ambiguity that must not enter a new spec or UI string |

Where the source column says **candidate**, the term is for design discussion
only. It needs a UI/UX verdict and an approved copy source before it appears
in the product. Technical values, identifiers, versions, addresses, and units
stay Latin inside `<bdi>`; Persian prose is RTL and English prose is LTR.

## 3. Section and object terms

| Concept | فارسی | English | Source | Do not use |
|---|---|---|---|---|
| dashboard | داشبورد | Dashboard | #77 section name | پنل اصلی / home as a section synonym |
| agent | ایجنت | Agent | #77, `state.shared.add_agent` | نود / client for a managed agent |
| topology | توپولوژی | Topology | #77 section name | نقشه as the object name; map is only its visualisation |
| tunnel | تانل | Tunnel | #77, `state.tunnels.empty.action` | کانال / route for the configured tunnel object |
| core | کور | Core | #77, `state.cores.empty.action` | موتور as a synonym for an installable core |
| benchmark | بنچمارک | Benchmark | #77, `state.benchmark.empty.action` | تست سرعت as the name of the measured comparison |
| node | گره | Node | topology vocabulary in merged specs | ایجنت when the graph vertex is not necessarily an agent |
| link | لینک | Link | topology vocabulary in merged specs | تانل for a graph edge that is not a configured tunnel |
| engine | موتور | Engine | `tuNoVitals` approved context (#200) | کور when referring to runtime usage data |
| detail drawer | کشوی جزئیات | Detail drawer | DD1 verdict; see §7 | صفحهٔ جزئیات / dialog for working agent detail |

## 4. State concepts

These rows name concepts only. Exact titles, descriptions, and actions come
from the matching `state.<section>.<state>.*` or `state.shared.*` key in #77;
do not paraphrase them per surface.

| Concept | فارسی | English | Source | Do not use |
|---|---|---|---|---|
| empty | خالی | Empty | #77 five-state model | بدون داده as a substitute for the approved empty title |
| error | خطا | Error | #77 five-state model | ناموفق alone where the approved error title is required |
| loading | در حال بارگذاری | Loading | #77 five-state model | لطفاً صبر کنید as a new loading string |
| pending | در انتظار | Pending | #77; D2 Backend owns transition | در حال انجام for a queued, not-yet-running state |
| disabled | غیرفعال | Disabled | #77; visible reason required | خاکستری / unavailable without the reason |
| partial | ناقص | Partial | candidate; needs approved copy before UI use | خالی when some real data is present |
| stale | کهنه | Stale | status standard; D3/D12 evidence gate | قدیمی for data age; قدیمی means outdated version |
| unknown | نامشخص | Unknown | status standard | خطا / آفلاین when the value was never read |
| unmeasured | سنجیده‌نشده | Unmeasured | benchmark vocabulary | صفر / رتبهٔ آخر for a method with no measurement |

## 5. Status vocabulary

Status words follow [`status-badge-standard.md`](status-badge-standard.md)
(#139): one word per section, fixed. The glossary does not create status keys;
implementation must use the approved copy route for each surface and must not
invent a synonymous key.

| Concept | فارسی | English | Fixed scope | Do not use |
|---|---|---|---|---|
| online | آنلاین | Online | agents | فعال / سالم for an agent connection |
| offline | آفلاین | Offline | agents | قطع for an agent connection |
| healthy | سالم | Healthy | dashboard fleet | آنلاین for aggregate fleet health |
| active | فعال | Active | tunnels, topologies, dashboard tunnel count | سالم / آنلاین in those scopes |
| degraded | افت‌کرده | Degraded | dashboard, tunnels, topologies | نامشخص for a known degraded state |
| down | قطع | Down | tunnels, topologies, dashboard fleet | آفلاین outside agents |
| checking | در حال بررسی | Checking | tunnels | در انتظار when probing is already running |
| running | در حال اجرا | Running | cores, benchmark run | فعال for a process state |
| stopped | متوقف‌شده | Stopped | cores, benchmark | غیرفعال for a stopped process |
| paused | متوقف | Paused | dashboard live indicator (`rs_paused`) | متوقف‌شده for the paused live stream |
| live | زنده | Live | dashboard live indicator (`rs_live`) | آنلاین for the refresh stream |
| completed | تکمیل‌شده | Completed | benchmark | موفق as a second completion word |
| failed | ناموفق | Failed | benchmark | خطا as the run outcome word |
| not installed | نصب نشده | Not installed | cores | نامشخص; unknown and not-installed are different |
| outdated | قدیمی | Outdated | cores version | کهنه for version age |
| revoked | لغوشده | Revoked | agents | آفلاین for a revoked credential |

Unknown is neutral, never warning. Yellow is reserved for a known degraded
state that wants attention. No pending, stale, or cadence threshold is defined
here: D2, D3, and D12 require Backend/QA evidence, and Q1 requires the Backend
last-success timestamp before stale wording is shown.

## 6. Action and measurement terms

| Concept | فارسی | English | Source | Do not use |
|---|---|---|---|---|
| retry | تلاش دوباره | Retry | `state.shared.retry` | تکرار / بارگذاری مجدد as a second retry label |
| add agent | افزودن ایجنت | Add agent | `state.shared.add_agent` | ساخت ایجنت as a synonymous action |
| create tunnel | ساخت تانل | Create tunnel | `state.tunnels.empty.action` | افزودن تانل as a synonymous action |
| install core | نصب کور | Install core | `state.cores.empty.action` | افزودن کور as a synonymous action |
| run benchmark | اجرای بنچمارک | Run benchmark | `state.benchmark.empty.action` | شروع تست as a synonymous action |
| traffic rate | نرخ ترافیک ایجنت‌ها | Agent traffic rate | `dash.traffic_rate` (#200) | ترافیک کل for a per-second rate |
| per second | بر ثانیه | per second | `dash.traffic_rate_unit` (#200) | مجموع beside a rate value |
| agent uptime | آپتایم ایجنت | Agent uptime | `dash.agent_uptime` (#200) | آپتایم alone where host uptime could be meant |
| online agents by role | ایجنت‌های آنلاین بر اساس نقش | Online agents by role | `dash.online_agents_by_role` (#200) | اتصال‌های فعال without a Backend definition |
| last 24 hours | ۲۴ ساعت گذشته | Last 24 hours | `dash.range_24h` (#200) | امروز for the rolling 24-hour range |
| last 7 days | ۷ روز گذشته | Last 7 days | `dash.range_7d` (#200) | هفتهٔ جاری for the rolling range |
| last 30 days | ۳۰ روز گذشته | Last 30 days | `dash.range_30d` (#200) | ماه جاری for the rolling range |

FA dates are Jalali and EN dates are Gregorian with explicit locale (Q4).
Counts with denominators, rates, addresses, ports, and versions remain Latin
technical values inside `<bdi>`. A missing value is never rendered as zero.

## 7. Decision terms that must not drift

- **D1:** no bulk selection in phase 2. “Readiness” never means bulk ships.
- **D4:** agents keep fixed order; no agent sorting. This does not forbid a
  separately specified tunnels order.
- **DD1:** D5 is formally amended from dialog-only to an inline-end detail
  drawer for agent detail; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections. This
  is a decision, not an implementation claim.
- **SC9:** one copy system only, as defined in §1.
- **Sign-off:** acceptance after the required evidence exists. A merged spec,
  green CI alone, or this glossary is not sign-off.

## 8. Gates

Both P0s block acceptance in every section:

1. `entConfirm` initially focuses the danger action (`app.js:260`); safe focus
   must land on Cancel.
2. `setBtnLoading` is shadowed (`app.js:117` versus `app.js:1542`) and
   `aria-busy` is dead.

Denominators stay separate and are never summed: criteria 59 (7 pass /
41 partial / 11 fail), screenshots 108 with 0 taken, pilot 48 with 0 pass,
keyboard 48 (11/32/5), and RTL/theme 48 (12/35/1). No compliance claim is made.

## 9. Readiness matrix

Checks: C1 canonical term, C2 FA term, C3 EN term, C4 forbidden synonym,
C5 approved source wired in code, C6 fixed section scope, C7 RTL/bidi rule,
C8 acceptance evidence. C5 fails everywhere because 0 of 62 `state.*` keys are
wired; C8 fails everywhere because screenshots are 0/108.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | pass | pass | partial | fail | pass | partial | fail |
| agents | pass | pass | pass | pass | fail | pass | partial | fail |
| topologies | pass | pass | pass | partial | fail | pass | partial | fail |
| tunnels | pass | pass | pass | partial | fail | pass | partial | fail |
| cores | pass | pass | pass | partial | fail | partial | partial | fail |
| benchmark | pass | pass | pass | partial | fail | pass | partial | fail |

**Tally: 24 pass / 12 partial / 12 fail of 48.**

## 10. Queue

| ID | Work | Owner |
|---|---|---|
| UG1 | Wire the exact 62 `state.*` keys from #77; no synonym or hardcoded duplicate | Frontend #1/#2, own sections |
| UG2 | Add `tuNoVitals` with the exact #200 text | Frontend #2 |
| UG3 | Prove no consumption, then remove 29 dead keys with tests | Frontend #1/#2 |
| UG4 | Replace section status synonyms with the fixed §5 scope words | Frontend #1/#2 |
| UG5 | Separate stale data age from outdated core version in copy and tests | Frontend #1, Backend evidence |
| UG6 | Keep unknown neutral and distinct from offline, down, and not-installed | Frontend #1/#2 |
| UG7 | Apply Q4 bidi, Jalali/Gregorian, and explicit-locale rules to glossary terms | Frontend #1/#2 |
| UG8 | Close both P0 gates before terminology acceptance | Frontend #1 |
| UG9 | Capture FA/EN screenshots for the 108-shot denominator | QA, DevOps environment |
| UG10 | Record acceptance only after UG1–UG9 evidence; no early sign-off | UI/UX, QA, manager verdict |

Dependency: this glossary depends on merged #77, #139, and #200 terminology
and on the SC9/DD1 verdicts. It should land before Frontend copy wiring so
UG1–UG7 are checked against one terminology table; #190 remains last after a
recount. No merge, `main`, or workflow change is proposed here.
