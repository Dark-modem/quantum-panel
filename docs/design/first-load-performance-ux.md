# First-load and perceived-performance UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** design specification; no implementation, timing measurement,
device, assistive-technology or visual sign-off is claimed. Screenshots
remain **0/108**.
**Evidence baseline:** merged `dev` `4c782e9`. Open pull requests receive no
credit.
**Related standards:** [loading/skeleton](loading-skeleton-standard.md),
[empty/error state](empty-error-state-standard.md),
[responsive layout](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[motion](motion-standard.md), and [state copy](state-copy-fa-en.md).

## 1. Decision summary

First load is one perceived-performance contract, not a race to a number
nobody has measured. The user must see a truthful shell immediately, in the
right theme, language and direction; see reserved geometry instead of
jumping content; never read a placeholder as data; and reach the first
usable section without paying for every other section first. No timing
target in this document is invented: budgets below are byte and request
budgets derived from the shipped payload, and any millisecond target needs
Backend/QA measurement on a declared network profile before it binds.

What ships today is half of that contract. The good half is real: theme,
accent, density, language and direction are set before first paint
(`index.html:18-55`), the font is preloaded with `font-display: swap`
(`index.html:12`, `fonts.css:2-7`), assets are embedded, pre-gzipped and
served with a 24-hour cache plus a content-hash `?v=` tag
(`main.go:32`, `main.go:1126-1174`, `main.go:1182-1237`), and the dashboard
opens with `aria-busy` and dash placeholders rather than fake zeros
(`index.html:1585`).

The costly half is also real. The initial document references about
**2.03 MB uncompressed** before any API data: `index.html` 300,845 B, five
render-blocking stylesheets totalling 310,901 B (of which `enterprise.css`
is 280,189 B and `xterm.css` serves a terminal that is hidden by default),
five synchronous end-of-body scripts totalling 1,304,677 B (`app.js`
803,485 B, `meshtabs.js` 296,891 B, `topology.js` 183,157 B,
`tunnel_overview.js` 13,914 B, `matrix_edit.js` 7,230 B; `index.html:13-17`,
`index.html:4079-4083`), and the 111,152 B preloaded font. Persian adds
`i18n-fa.js` (359,691 B) loaded dynamically at boot (`app.js:1428-1435`),
and until it lands the whole body is `visibility:hidden`
(`index.html:51`, `index.html:1118`), with only a 3-second escape
(`app.js:1434`). Both `#login` and `#app` start hidden (`index.html:1449`,
`index.html:1495`), so nothing at all is visible until every synchronous
script has parsed and `/api/status` has answered (`app.js:8904-8908`); then
boot fires thirteen refresh calls unawaited in one breath (`app.js:8906`),
competing with the section the user actually opened.

This specification therefore locks: a visible shell before data, reserved
geometry for every late-arriving block, honest placeholders that are never
zero, section code that is deferred or lazy against a declared byte budget,
first-data priority over background refresh, no layout shift from font,
image, chart or banner, cache and compression kept and completed, and busy
state announced on the single copy system.

Copy-system rule SC9 applies unchanged: the 62 approved `state.*` keys in
[state copy](state-copy-fa-en.md) are the single source for state text, with
no parallel system, synonymous key or new hardcoded state text.
`tuNoVitals` takes its approved text from the dashboard copy pack, and the
29 dead keys are removed only after proof of no consumption plus tests.
Loading chrome that is not state text still needs exact FA/EN pairs owned
by UI/UX.

## 2. Evidence on merged dev

- **Pre-paint correctness is solved; pre-paint visibility is not.** Theme,
  accent, sidebar, density, language and direction are applied in `<head>`
  before paint, with storage-blocked fallbacks (`index.html:18-55`). But
  `#login` and `#app` both ship `hidden`, and Persian hides the entire body
  behind `.i18n-wait` until the 359,691 B phrase map loads or 3 seconds
  pass. A slow link therefore shows a blank page in exactly the language
  most operators use, even though the shell markup already arrived.
- **Everything is upfront.** Five stylesheets block first paint, including
  `xterm.css` for the hidden terminal; five scripts totalling 1.30 MB parse
  synchronously before boot can run, including `topology.js` and
  `meshtabs.js` for sections the user may never open. No `defer`, `async`,
  module split or lazy section load exists in the initial document.
  `xterm.js` itself (283,404 B) is correctly not in the initial set, which
  proves lazy loading is possible in this codebase; its CSS was simply
  left behind.
- **Compression and cache are the strongest part.** Text assets are
  pre-gzipped once and served with `Cache-Control: public, max-age=86400`
  and `Vary: Accept-Encoding`; the index revalidates with `no-cache` and
  carries content-hash `?v=` tags so a rebuilt panel is not masked by the
  24-hour cache (`main.go:1126-1237`). Gaps: `fonts.css`, `xterm.css`, the
  font and the favicons are served unversioned under the same 24-hour
  cache, no `ETag`/`Last-Modified` revalidation exists for the index, and
  gzip is the only encoding (no Brotli) — acceptable, but it must be a
  declared choice, not an accident.
- **Skeleton coverage is thin and uneven.** Only seven `ent-skel` blocks
  ship in `index.html`, two each in `app.js`, `meshtabs.js` and
  `topology.js`. The dashboard grid carries `dash-loading` with
  `aria-busy="true"` and dash values (`index.html:1585`), cleared on both
  success and error paths (`app.js:2468`, `app.js:3539`); the other five
  sections have no equivalent first-load geometry, so their tables, cards
  and graph appear by replacement rather than by filling reserved space.
- **Boot fan-out competes with first data.** After `/api/status`, thirteen
  refreshes fire unawaited (`app.js:8906`): setup defaults, version,
  terminal flag, TLS, 2FA, idle, terminal allowlist, alerts, metrics,
  history and advisor among them. None is the visible section's data, yet
  all share the link and the main thread with it. Pollers are better
  behaved — hidden-tab skip and backoff exist (`app.js:8910-8913`) — which
  makes the boot burst a choice, not a constraint.
- **Layout-shift sources are unreserved.** `font-display: swap` with a
  preloaded variable font still swaps metrics on slow links; engine images
  in the cores catalog have no declared dimensions in the initial markup
  (zero `<img>` in `index.html`, images are JS-created) and no
  `loading="lazy"` anywhere in the panel; banners, badges and the update
  pill appear after boot inside already-painted chrome; chart and graph
  containers size to content that arrives later.
- **Both P0s gate acceptance.** `entConfirm` focuses the danger button
  (`app.js:260`) and `setBtnLoading` is shadowed so `aria-busy` on buttons
  is dead. A fast first load that lands the user on an unsafe confirmation
  or a silent busy state has not met this specification.

## 3. The first-load contract

### 3.1 Visible shell before data

The shell — brand, navigation skeleton, section title and reserved content
geometry — paints from the initial document without waiting for section
scripts or `/api/status`. Exactly one of login or app is visible from first
paint; the auth check swaps content inside the shell, never reveals the
page. Persian never hides the body: the shell renders in final direction
with final geometry, and phrase-map arrival replaces text in place. If a
text swap would move geometry, the reserved geometry absorbs it; hiding
the page to hide the swap is forbidden.

### 3.2 Reserved geometry, honest placeholders

Every late block reserves its final geometry before data: KPI cards, table
header plus declared row count, chart/graph frame, banner slot, badge
slot. Skeletons use the one skeleton system from the
[loading standard](loading-skeleton-standard.md), are `aria-hidden`, and
sit inside a region with `aria-busy="true"` that clears on success, empty
and error alike. A placeholder value is a dash or skeleton, never `0`,
never a stale value presented as live, and never a spinner with no
geometry behind it. Skeleton shape matches final shape closely enough
that arrival is a fill, not a reflow; a single grey bar for a whole table
does not meet this clause.

### 3.3 Byte and request budget

The initial route — document, render-blocking CSS, synchronous JS and
preloaded font, uncompressed — is budgeted at or below its current
2.03 MB and may only shrink; any addition names what it displaces.
Section-only code (`topology.js`, `meshtabs.js` surfaces, terminal assets
including `xterm.css`) loads lazily on first section entry or idle
prefetch after first data, never synchronously before the shell is usable.
Persian phrase data is part of the budget, not an exception: it is split,
compressed or cached so first paint never waits for it. Budgets are
checked in CI from the embedded asset sizes; a breach fails the build
with the delta named. Millisecond targets are set only from Backend/QA
measurement on a declared profile (link, device, cache state) and are
recorded with that profile; until then no timing claim is made anywhere.

### 3.4 First-data priority

Boot loads in declared order: shell, auth, the visible section's data,
then background refresh. The thirteen-call fan-out becomes a queue:
visible-section data first, chrome badges second, settings-family
refreshes on idle or first entry to their surface. A background refresh
never delays, reorders or re-renders the visible section, and a failed
background call never blanks or banners over good visible data. Deep links
(`#t=…`) get the same priority for their target section; restoring a tab
must not first load the dashboard's data.

### 3.5 No layout shift

Font swap, image arrival, chart draw, banner insertion and badge
appearance move nothing already painted. Images carry width/height or
aspect-ratio and `loading="lazy"` below the fold; chart and graph frames
reserve their aspect before data; banners occupy a reserved slot or
overlay without pushing content; the update pill and nav badges reserve
their space or appear without resizing their row. Reduced-motion and
forced-colors users get the same geometry with no shimmer requirement.

### 3.6 Cache and compression, completed

The existing model stands: embedded assets, pre-compression, 24-hour
cache, content-hash version tags, revalidating index. It is completed so
every initial asset is versioned (including `fonts.css`, terminal CSS,
font and icons), the index revalidates cheaply (`ETag` or equivalent),
and a new build never mixes old and new assets in one page. A repeat
visit paints the shell from cache before any network answer; a stale
shell is labelled by the same stale contract as stale data, never
silently presented as current.

### 3.7 Announcement and copy

First-load busy state is announced once per region, not per skeleton:
`aria-busy` on the region plus one polite status naming the section,
cleared when data, empty or error replaces it. Error on first load is the
five-state error with retry of the exact failed load, on SC9 copy; it is
never a blank section, a dead Retry, or raw backend text. Timeout wording
carries no invented number; any threshold comes from Backend/QA evidence.

## 4. Section matrix

Checks: C1 shell visible before data · C2 reserved skeleton geometry ·
C3 honest placeholder, never fake zero · C4 section code within budget /
lazy · C5 first-data priority · C6 no layout shift · C7 cache and
compression benefit · C8 busy announcement and SC9 copy.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | pass | pass | fail | partial | fail | pass | partial |
| agents | partial | partial | partial | fail | fail | partial | pass | partial |
| topologies | partial | partial | partial | fail | fail | fail | pass | partial |
| tunnels | partial | partial | partial | fail | partial | partial | pass | partial |
| cores | partial | partial | partial | partial | partial | fail | pass | partial |
| benchmark | partial | partial | pass | partial | partial | partial | pass | partial |

**Tally: 9 pass / 30 partial / 9 fail of 48.** C1 passes nowhere because
both roots ship hidden and Persian hides the body; C4 fails wherever a
whole section script parses before the shell is usable; C7 passes
everywhere on the strength of pre-gzip, 24-hour cache and hash tags; C8
passes nowhere because busy announcement is dashboard-only and SC9 copy
is not yet wired.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| FL1 | Visible shell from first paint; one root visible; Persian never hides the body | Frontend #1 |
| FL2 | Lazy/deferred section code: topology, meshtabs surfaces, terminal CSS/JS on entry or idle | Frontend #1 |
| FL3 | CI byte/request budget for the initial route, breach fails with named delta | Frontend #1 + QA |
| FL4 | Boot queue: visible-section data first, background refresh on idle/entry | Frontend #1 |
| FL5 | Reserved geometry and one skeleton system for agents, topologies, tunnels, cores, benchmark | Frontend #2 |
| FL6 | Layout-shift closure: image dimensions/lazy, chart/graph frames, banner/badge slots, font swap | Frontend #1/#2 |
| FL7 | Version every initial asset; cheap index revalidation; no mixed-build page | Backend + Frontend #1 |
| FL8 | Phrase-map delivery inside budget: split/compress/cache, text swap without geometry move | Frontend #1 + UI/UX |
| FL9 | Busy announcement per region and SC9 first-load error/retry copy | Frontend #2 + UI/UX |
| FL10 | Declared-profile timing measurement before any millisecond target; P0 gates (`entConfirm` focus, `setBtnLoading` shadow) closed before sign-off | QA + Backend |

## 6. Acceptance

- Cold load, warm load and deep link, in FA and EN, light and dark, at
  1440/1024/768/375: shell visible before data, no blank page, no
  geometry jump on data, font, image, chart or banner arrival.
- Initial-route bytes at or below budget in CI; section entry loads its
  code once, with reserved geometry while it arrives.
- First data for the visible section is never delayed by background
  refresh; background failure never blanks visible data.
- Placeholder is dash/skeleton everywhere; zero appears only as measured
  data. First-load error retries the exact failed load, on SC9 copy.
- Repeat visit paints from cache; new build never mixes asset versions;
  stale shell is labelled stale.
- No timing, device or compliance claim without declared-profile
  measurement; screenshots remain 0/108 until the pack runs.
