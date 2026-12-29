# State copy — FA/EN (six sections × five states)

Exact user-facing copy for the empty / error / loading / pending / disabled states of the six panel sections, in Persian and English, with a proposed i18n key per string. This is the copy source for the state widgets required by the phase-1 acceptance criteria (PR #32, `phase1-acceptance.md` §2–§4) and the frontend fix queue (PR #75); it changes no code and claims no implementation.

Tone follows the current UI: short titles ("No … yet", "Could not load …"), one-sentence descriptions, verb-first actions; Persian mirrors the existing dictionary (`Retry` = «تلاش دوباره», `Loading…` = «در حال بارگذاری…»). Error states always offer the shared Retry action; loading/pending states have no action. Identical strings are defined once under Shared keys and referenced, never duplicated. SC9 (manager verdicts 2026-12-28 and 2026-12-29, recorded in #272): this registry is the single copy system; the 7 shared keys below the original three were approved into this same registry on 2026-12-29, so the denominator is **69 `state.*` keys** (62 + 7), 0/69 wired at last audit, plus `tuNoVitals` with the #200 text. No parallel system, no synonym key, no hardcoded substitute; no pass until real wiring + QA verification. Manager verdict 2026-12-29: `form.*` likewise stays a separate namespace in this same single registry with its own denominator of 16 keys (0/16 wired), never counted inside the 69 `state.*` keys; UI/UX owns text and acceptance, Frontend #1/#2 wire their own sections.

## Shared keys

| Key | فارسی | English | Used by |
|---|---|---|---|
| `state.shared.retry` | تلاش دوباره | Retry | every error state |
| `state.shared.add_agent` | افزودن ایجنت | Add agent | dashboard/agents/topologies empty |
| `state.shared.action_unavailable` | این اقدام در دسترس نیست | Action unavailable | agents/tunnels disabled title |
| `state.shared.no_results.title` | نتیجه‌ای پیدا نشد | No results found | filtered-empty (search/filter) in any section |
| `state.shared.no_results.description` | جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید. | Try a different search or clear the filters to see more. | filtered-empty description |
| `state.shared.clear_filters` | پاک‌کردن فیلترها | Clear filters | clear search + filters action |
| `state.shared.offline.title` | اتصال برقرار نیست | You're offline | panel unreachable |
| `state.shared.offline.description` | پنل در دسترس نیست — اتصال را بررسی کنید و دوباره تلاش کنید. | The panel is unreachable — check your connection and retry. | panel unreachable description |
| `state.shared.partial.title` | بخشی از داده‌ها بارگیری نشد | Some data could not be loaded | partial load |
| `state.shared.partial.description` | موارد نمایش‌داده‌شده ممکن است کامل یا به‌روز نباشند. | What's shown may be incomplete or out of date. | partial load description |

## Copy by section

### dashboard

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.dashboard.empty.title` | هنوز داده‌ای نیست | No data yet |
| empty | description | `state.dashboard.empty.description` | پس از اتصال اولین ایجنت، ترافیک و وضعیت اینجا نمایش داده می‌شود. | Traffic and status will appear here once the first agent connects. |
| empty | action | `state.shared.add_agent` | افزودن ایجنت | Add agent |
| error | title | `state.dashboard.error.title` | بارگذاری داشبورد ناموفق بود | Could not load the dashboard |
| error | description | `state.dashboard.error.description` | داده‌های تازه دریافت نشد؛ مقادیر قبلی ممکن است قدیمی باشند. | Fresh data could not be loaded; shown values may be stale. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.dashboard.loading.title` | در حال بارگذاری داشبورد… | Loading dashboard… |
| loading | description | `state.dashboard.loading.description` | در حال دریافت آخرین وضعیت سرور و ایجنت‌ها. | Fetching the latest server and agent status. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.dashboard.pending.title` | در حال به‌روزرسانی… | Refreshing… |
| pending | description | `state.dashboard.pending.description` | مقادیر فعلی تا رسیدن دادهٔ تازه باقی می‌مانند. | Current values stay until fresh data arrives. |
| pending | action | — | بدون اقدام | No action |
| disabled | — | — | N/A — داشبورد اقدام اصلی قابل غیرفعال‌کردن ندارد؛ فیلتر بازه هنگام بارگذاری زیر حالت loading پوشش داده می‌شود. | N/A — the dashboard has no primary action to disable; the range filter during load is covered by the loading state. |

### agents

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.agents.empty.title` | هنوز ایجنتی نیست | No agents yet |
| empty | description | `state.agents.empty.description` | اولین ایجنت را اضافه کنید تا اتصال و ترافیک آن را ببینید. | Add your first agent to see its connection and traffic. |
| empty | action | `state.shared.add_agent` | افزودن ایجنت | Add agent |
| error | title | `state.agents.error.title` | بارگذاری ایجنت‌ها ناموفق بود | Could not load agents |
| error | description | `state.agents.error.description` | فهرست ایجنت‌ها دریافت نشد. | The agent list could not be loaded. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.agents.loading.title` | در حال بارگذاری ایجنت‌ها… | Loading agents… |
| loading | description | `state.agents.loading.description` | در حال دریافت وضعیت ایجنت‌ها. | Fetching agent status. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.agents.pending.title` | در حال آماده‌سازی ایجنت… | Provisioning agent… |
| pending | description | `state.agents.pending.description` | ایجنت ساخته شده و منتظر اولین اتصال است. | The agent is created and waiting for its first connection. |
| pending | action | — | بدون اقدام | No action |
| disabled | title | `state.shared.action_unavailable` | این اقدام در دسترس نیست | Action unavailable |
| disabled | description | `state.agents.disabled.description` | ایجنت آفلاین است؛ پس از اتصال دوباره تلاش کنید. | The agent is offline; try again once it reconnects. |
| disabled | action | — | بدون اقدام | No action |

### topologies

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.topologies.empty.title` | هنوز توپولوژی‌ای نیست | No topologies yet |
| empty | description | `state.topologies.empty.description` | با افزودن ایجنت‌ها، نقشهٔ اتصال‌ها اینجا ساخته می‌شود. | The connection map will be built here once agents are added. |
| empty | action | `state.shared.add_agent` | افزودن ایجنت | Add agent |
| error | title | `state.topologies.error.title` | بارگذاری توپولوژی ناموفق بود | Could not load the topology |
| error | description | `state.topologies.error.description` | نقشهٔ اتصال‌ها دریافت نشد. | The connection map could not be loaded. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.topologies.loading.title` | در حال بارگذاری توپولوژی… | Loading topology… |
| loading | description | `state.topologies.loading.description` | در حال دریافت گره‌ها و لینک‌ها. | Fetching nodes and links. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.topologies.pending.title` | در حال بررسی لینک‌ها… | Probing links… |
| pending | description | `state.topologies.pending.description` | وضعیت لینک‌ها در حال سنجش است؛ نتیجه به‌زودی به‌روز می‌شود. | Link status is being measured; results will update shortly. |
| pending | action | — | بدون اقدام | No action |
| disabled | title | `state.topologies.disabled.title` | کنترل‌های نقشه غیرفعال‌اند | Map controls disabled |
| disabled | description | `state.topologies.disabled.description` | تا وقتی گره‌ای نباشد، بزرگ‌نمایی و جابه‌جایی در دسترس نیست. | Zoom and pan are unavailable until there is a node. |
| disabled | action | — | بدون اقدام | No action |

### tunnels

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.tunnels.empty.title` | هنوز تانلی نیست | No tunnels yet |
| empty | description | `state.tunnels.empty.description` | اولین تانل را بسازید تا مسیر ترافیک مشخص شود. | Create your first tunnel to route traffic. |
| empty | action | `state.tunnels.empty.action` | ساخت تانل | Create tunnel |
| error | title | `state.tunnels.error.title` | بارگذاری تانل‌ها ناموفق بود | Could not load tunnels |
| error | description | `state.tunnels.error.description` | فهرست تانل‌ها دریافت نشد. | The tunnel list could not be loaded. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.tunnels.loading.title` | در حال بارگذاری تانل‌ها… | Loading tunnels… |
| loading | description | `state.tunnels.loading.description` | در حال دریافت وضعیت تانل‌ها. | Fetching tunnel status. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.tunnels.pending.title` | در حال اتصال تانل… | Connecting tunnel… |
| pending | description | `state.tunnels.pending.description` | تانل در حال برقراری است؛ این کار ممکن است چند لحظه طول بکشد. | The tunnel is being established; this may take a moment. |
| pending | action | — | بدون اقدام | No action |
| disabled | title | `state.shared.action_unavailable` | این اقدام در دسترس نیست | Action unavailable |
| disabled | description | `state.tunnels.disabled.description` | تانل متوقف است؛ ابتدا آن را شروع کنید. | The tunnel is stopped; start it first. |
| disabled | action | — | بدون اقدام | No action |

### cores

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.cores.empty.title` | هنوز کوری نصب نشده است | No cores installed yet |
| empty | description | `state.cores.empty.description` | یک کور نصب کنید تا تانل‌ها بتوانند اجرا شوند. | Install a core so tunnels can run. |
| empty | action | `state.cores.empty.action` | نصب کور | Install core |
| error | title | `state.cores.error.title` | بارگذاری کورها ناموفق بود | Could not load cores |
| error | description | `state.cores.error.description` | وضعیت کورها دریافت نشد. | Core status could not be loaded. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.cores.loading.title` | در حال بارگذاری کورها… | Loading cores… |
| loading | description | `state.cores.loading.description` | در حال دریافت نسخه و وضعیت کورها. | Fetching core versions and status. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.cores.pending.title` | در حال نصب کور… | Installing core… |
| pending | description | `state.cores.pending.description` | نصب در جریان است؛ تا پایان، اقدام‌های این کارت غیرفعال‌اند. | Installation is in progress; this card's actions are disabled until it finishes. |
| pending | action | — | بدون اقدام | No action |
| disabled | title | `state.cores.disabled.title` | نصب در دسترس نیست | Install unavailable |
| disabled | description | `state.cores.disabled.description` | نسخهٔ قابل نصبی برای این پلتفرم پیدا نشد. | No installable release was found for this platform. |
| disabled | action | — | بدون اقدام | No action |

### benchmark

| State | Part | Key | فارسی | English |
|---|---|---|---|---|
| empty | title | `state.benchmark.empty.title` | هنوز نتیجهٔ بنچمارکی نیست | No benchmark results yet |
| empty | description | `state.benchmark.empty.description` | بنچمارک را اجرا کنید تا پروتکل‌ها مقایسه شوند. | Run a benchmark to compare protocols. |
| empty | action | `state.benchmark.empty.action` | اجرای بنچمارک | Run benchmark |
| error | title | `state.benchmark.error.title` | بارگذاری بنچمارک ناموفق بود | Could not load benchmark results |
| error | description | `state.benchmark.error.description` | نتایج بنچمارک دریافت نشد. | Benchmark results could not be loaded. |
| error | action | `state.shared.retry` | تلاش دوباره | Retry |
| loading | title | `state.benchmark.loading.title` | در حال بارگذاری نتایج… | Loading results… |
| loading | description | `state.benchmark.loading.description` | در حال دریافت آخرین نتایج بنچمارک. | Fetching the latest benchmark results. |
| loading | action | — | بدون اقدام | No action |
| pending | title | `state.benchmark.pending.title` | در حال اجرای بنچمارک… | Benchmark running… |
| pending | description | `state.benchmark.pending.description` | سنجش در جریان است؛ نتایج پس از پایان نمایش داده می‌شوند. | Measurement is in progress; results will appear when it finishes. |
| pending | action | — | بدون اقدام | No action |
| disabled | title | `state.benchmark.disabled.title` | اجرای بنچمارک در دسترس نیست | Benchmark unavailable |
| disabled | description | `state.benchmark.disabled.description` | تا وقتی ایجنت متصلی نباشد، بنچمارک اجرا نمی‌شود. | A benchmark needs at least one connected agent. |
| disabled | action | — | بدون اقدام | No action |

## Rules

- Use these strings verbatim; do not paraphrase per surface. New states reuse a shared key when the string already exists.
- Error copy never exposes raw error codes in the title/description; codes belong in details/logs.
- Pending copy states what is happening and that it will finish; it never shows a fake percentage or zero.
- Disabled copy always gives the visible reason (not tooltip-only), per the P2 decision U4.
- Persian is RTL-first; English strings keep LTR punctuation. Numbers/identifiers inside copy use `<bdi>`.

## Sign-off

- [ ] Frontend #1 wires every key above (shared keys once) with no hard-coded duplicates.
- [ ] Screenshots per section/state in FA (RTL) and EN match this copy exactly.
