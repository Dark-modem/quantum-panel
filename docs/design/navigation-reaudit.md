# Navigation Shell Re-audit (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: the application shell and primary
navigation for the six sections — dashboard, agents, topologies, tunnels,
cores, benchmark — re-scored against the merged navigation shell standard
(PR #132, `navigation-shell-standard.md`). This document changes no code.
Frontend #1 owns the shell implementation, Frontend #2 owns section
adoption; QA only verifies.

Evidence base: live `dev` at `f5db149`. All `file:line` citations are
against `internal/panel/` at that commit. Open pull requests were treated
as pending and given no credit; only merged `dev` code is scored. Real
screenshots remain **0/108**; no visual sign-off, device test,
assistive-technology test, or compliance claim is made. §6 lists what
still needs real testing.

## 1. Headline result

The shell surface is essentially unchanged since #132 was written against
`e98ca31`. The strengths #132 recorded still hold — one shell, a real
vertical tab pattern with roving tabindex and RTL-aware arrows
(`index.html:1511`, `app.js:505`–`524`), triple-encoded active state,
persisted collapse (`index.html:43`, `app.js:9385`–`9395`), hash routing
with aliases, and a drawer with focus move/return and Escape
(`app.js:526`–`548`). None of the thirteen NAV gaps has closed. One has
partially improved: the detail breadcrumb parent is now a real link
(`app.js:330`, `337`, `343`, `353`) instead of a plain span, but it is
still not breadcrumb navigation (NAV-9).

**NAV-1…NAV-13 re-score, denominator 13: 0 closed / 1 partial / 12 open.**

## 2. NAV-1…NAV-13 re-score

| Gap | Verdict | Live evidence |
|---|---|---|
| NAV-1 two sources of truth | open | 15 static items `index.html:1512`–`1526`; agents/tunnels injected `meshtabs.js:3931`–`3951`; `goTab` wrapper `meshtabs.js:886`–`894` |
| NAV-2 order is runtime surgery | open | `insertAdjacentElement` chains `meshtabs.js:3938`, `3951`, `4299`–`4313`, duplicated for sidebar and drawer |
| NAV-3 drawer is a clone | open | `drawerSync` copies `sideNav.innerHTML` (`app.js:482`–`484`), strips only `termNav`/`updBadge` ids (`app.js:488`–`489`); both tablists share one label (`index.html:1511`, `1577`) |
| NAV-4 drawer semantics | open | `<aside aria-label="Menu">` (`index.html:1575`), no `role="dialog"`/`aria-modal`/trap/`inert`; hamburger has no `aria-expanded`/`aria-controls` (`index.html:1534`) |
| NAV-5 collapse leaks into drawer | open | `html[data-sb="1"] .drawer` is a 68px rail and `.drawer-x` is hidden (`enterprise.css:450`–`457`) |
| NAV-6 breakpoint mismatch | open | shell switches at 760px (`index.html:619`), activity rail hides at 1200px (`index.html:1028`); contract points are 640/1024 |
| NAV-7 icon size/stroke/motion | open | nav icons 17px (`index.html:92`), hover scale + infinite glow + stroke-draw (`index.html:94`–`106`), dashboard tile cascade with overshoot (`index.html:112`) |
| NAV-8 grouping CSS, no grouping | open | `.nav-sec` styled (`index.html:414`, `645`) but zero elements use it; 19 items render as one flat list |
| NAV-9 breadcrumb is title text | **partial** | parent is now a link (`app.js:330`, `337`, `343`, `353`), but still a span inside the `h1`: no `<nav aria-label="Breadcrumb">`, no list, zero `aria-current` in the shell, hard-coded `‹` separator |
| NAV-10 panels not labelled by tabs | open | tabs have `aria-controls` but no `id` (zero `id="nav-…"`); 17 `tabpanel`s, zero with `aria-labelledby` |
| NAV-11 topbar crowding/hard-coded text | open | Refresh label hard-coded English (`index.html:1571`); hamburger is the text glyph `☰` (`index.html:1534`) |
| NAV-12 small shell targets | open | collapse toggle 30×30px (`index.html:83`), drawer close 32×32px (`.drawer-x`); nav items themselves meet 40px |
| NAV-13 unknown routes silent | open | `bootRestoreTab` ignores an unknown `#t=` and leaves dashboard with no feedback (`app.js:452`–`458`); `replaceState` (`app.js:450`) is now a stated decision in #132 §8.4, but the unknown-route toast does not exist |

No gap regressed. The one partial (NAV-9) is a real improvement inside
the gap; the named missing parts — breadcrumb element, `aria-current`,
direction-mirroring separator — all remain.

## 3. Six-section matrix

Checks per section: (1) nav presence and declared order, (2) active
state, (3) keyboard model, (4) panel labelling, (5) breadcrumb/detail
behaviour, (6) badge behaviour, (7) drawer/collapse behaviour,
(8) route and deep link. Denominator: 6 sections × 8 checks = **48**.

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Tally |
|---|---|---|---|---|---|---|---|---|---|
| Dashboard | pass | pass | pass | fail | pass | pass | partial | partial | 5/2/1 |
| Agents | partial | pass | pass | fail | partial | pass | partial | partial | 3/4/1 |
| Topologies | partial | pass | pass | fail | partial | partial | partial | partial | 2/5/1 |
| Tunnels | partial | pass | pass | fail | partial | pass | partial | partial | 3/4/1 |
| Cores | partial | pass | pass | fail | partial | pass | partial | partial | 3/4/1 |
| Benchmark | partial | pass | pass | fail | pass | pass | partial | partial | 4/3/1 |

**Total: 20 pass / 22 partial / 6 fail of 48.**

Reading the matrix:

- Check 4 fails for every section (NAV-10): the tab↔panel relationship
  is one-directional everywhere, injected sections included.
- Check 1 is partial for five sections: only dashboard is statically
  first; agents/tunnels are injected (`meshtabs.js:3931`–`3951`) and
  topologies/cores/benchmark are re-ordered at boot
  (`meshtabs.js:4299`–`4313`). The visible order is correct; the
  mechanism is the gap.
- Checks 2 and 3 pass everywhere: active state is triple-encoded and
  the roving-tabindex keyboard model (`app.js:505`–`524`) covers both
  tablists, RTL included.
- Check 5 passes only where no breadcrumb should exist (dashboard,
  benchmark, per #132 §6.3); the four detail sections are partial
  (NAV-9).
- Check 6 is partial for topologies: a down-count badge exists, but the
  accessible name does not yet carry the count as #132 §3.4 requires.
- Check 7 is partial everywhere: drawer and collapse work, but the
  drawer is a clone (NAV-3), lacks dialog semantics (NAV-4), and
  inherits the collapsed rail (NAV-5).
- Check 8 is partial everywhere: deep links and aliases resolve, but an
  unknown route fails silently (NAV-13).

## 4. What to keep

Do not regress these during migration: the tab pattern and keyboard
model, triple-encoded active state, persisted collapse with
before-first-paint application (`index.html:43`), drawer focus
move/return and Escape, hash deep links with legacy aliases, and
re-click returning to the section list view. The migration in #132 §10
is behaviour-preserving by design; this re-audit changes none of it.

## 5. Fix queue

Dependency order follows #132 §10; each item is its own PR.

| ID | Fix | Closes | Owner |
|---|---|---|---|
| NQ1 | One declared nav list renders sidebar + drawer; delete injection, re-ordering, cloning, `goTab` wrapper | NAV-1/2/3 | Frontend #1 |
| NQ2 | Tab ids + panel `aria-labelledby`; drawer `role="dialog"`/trap/`inert`; hamburger `aria-expanded`/`aria-controls` | NAV-10/4 | Frontend #1 |
| NQ3 | Breadcrumb element + `aria-current="page"` + mirroring CSS separator | NAV-9 | Frontend #1 |
| NQ4 | Drawer ignores `data-sb`; close button always visible; 40px shell targets | NAV-5/12 | Frontend #1 |
| NQ5 | Breakpoints 760→640, 1200→1024; rail default 641–1024px | NAV-6 | Frontend #1 |
| NQ6 | 18px/1.9 icons, retire hover choreography and text glyphs, group headers on, translated Refresh | NAV-7/8/11 | Frontend #1 |
| NQ7 | Unknown-route and stale-detail info toasts; document title sync | NAV-13 | Frontend #2 |
| NQ8 | Six-section adoption check against #132 §9 with the screenshot pack; UI/UX sign-off | — | Frontend #2 |

## 6. QA plan (real testing still owed)

- Keyboard-only pass: tablist arrows/Home/End in FA and EN, drawer trap
  and focus return, collapse toggle — real browser, both directions.
- Screen-reader pass (NVDA/JAWS + VoiceOver): tablist announcement,
  drawer dialog, breadcrumb, badge names, collapsed-rail names. QA
  owns; no AT claim is made here.
- Viewport evidence at 1440/1024/768/375 for expanded, rail, and
  drawer states, FA RTL and EN LTR, via the merged screenshot script
  once a Docker host runs it. Screenshots are **0/108** today.
- Deep-link matrix: every #132 §9 route + aliases + unknown route,
  refresh and post-login restore.
- 200% zoom / 320px reflow check of topbar actions.

## 7. Acceptance

This re-audit is accepted when the manager merges it as the current
navigation evidence. The shell itself is accepted only when NQ1–NQ8
land, the matrix re-scores with check 4 passing for all six sections,
and the §6 real tests pass with screenshot evidence. Until then: no
visual sign-off.
