# Navigation Shell Standard (Phase 2)

Owner: Quantum UI Lead — UI/UX. Scope: the application shell and primary
navigation for the six sections — dashboard, agents, topologies, tunnels,
cores, benchmark. This document is the final design contract; it changes no
code. Frontend #1 owns the shell implementation, Frontend #2 owns section
adoption. It builds on the merged phase-2 standards: iconography,
typography/spacing, accessibility, component contract, responsive layout,
motion, and modal/dialog.

Naming (manager verdict 2026-12-29): the mobile navigation surface is
always the **nav drawer** and the DD1 agent surface is always the
**agent detail drawer**, in this document and in every design
document. The bare word for either surface is not used where it could
be ambiguous. Every nav drawer rule below (§5, NAV-3/4/5) governs the
nav drawer only and is never agent detail drawer coverage; the agent
detail drawer navigation surface is scored separately in the
navigation re-audit (#259 §3.1), denominator **7**, tally **0 pass /
5 partial / 2 fail of 7**, never summed with the navigation 48 or
the NAV-1…NAV-13 denominator 13. The Agents row may not pass until
all seven checks pass with merged Frontend #1 implementation, QA
verification and the real defined agent detail drawer screenshot
(0/109, no sign-off).

ND5 governing history rule (manager verdict 2026-12-29): opening the
agent detail drawer from the agents list uses `pushState`; browser Back
closes it and Forward reopens it. Closing from the UI uses
`history.back()` when the app created that history entry; when the user
arrived by direct deep-link, UI close uses `replaceState` to return to
the agents list so Back does not take them out of the panel. Internal
agent detail drawer changes (tab, section, filter) use `replaceState`
and never create duplicate history entries. Frontend #1 implements; QA
verifies with Back, Forward and direct deep-link evidence. This is a
decision, not an implementation claim: ND5 stays partial, no pass,
until merged implementation and QA evidence (screenshots 0/109, no
sign-off).

Evidence base: `dev` at `e98ca31`. All `file:line` citations are against
`internal/panel/` at that commit. No device, browser, or assistive-technology
test was run for this document; §10 lists what still needs real testing. No
compliance claim is made.

## 1. Audit summary

### 1.1 What already works (keep)

- One shell: `.app-layout` flex row (`index.html:71`), sticky sidebar
  (`index.html:72`), sticky topbar (`index.html:130`), single `.page`
  content column (`index.html:155`). Direction-agnostic layout using logical
  properties (`border-inline-end`, `margin-inline-start:auto` at
  `index.html:151`).
- Sidebar width is a token: `--ent-w-sidebar: 232px` (`tokens.css:460`),
  consumed at `index.html:72`. Background/border are tokens
  (`--sidebar-bg`, `--ln`).
- Primary navigation is a real tab pattern: `role="tablist"` with
  `aria-orientation="vertical"` and a translated label (`index.html:1511`),
  items are `role="tab"` with `aria-selected`, `aria-controls`, and roving
  `tabindex` (`index.html:1512`–`1526`).
- Keyboard support is implemented, not promised: roving tabindex with
  ArrowUp/Down, RTL-aware ArrowLeft/Right, Home/End, automatic activation
  (`app.js:511`–`524`).
- Active state is triple-encoded: `.on` background + inset ring
  (`index.html:123`), accent icon (`index.html:125`), and a 3px inline-start
  indicator bar (`index.html:509`). Not colour-only.
- The six sections come first, in product order — dashboard, agents,
  topologies, tunnels, cores, benchmark. Agents/tunnels are injected after
  dashboard (`meshtabs.js:3930`–`3943`) and the boot sequence re-orders
  topologies, cores, and benchmark into positions 3–6 (`meshtabs.js:4300`–
  `4315`). The order is correct; the mechanism (runtime DOM surgery in two
  files) is fragile — see NAV-2.
- Hash routing with deep links: `#t=<tab>` plus `&topo=`, `&core=`
  (`app.js:448`–`458`), `&ag=`, `&tun=` (`meshtabs.js:860`–`866`); legacy
  aliases resolve instead of breaking (`topology`/`mtopo` → topologies,
  `app.js:391`–`392`; `spoof` → cores detail, `app.js:407`). Back/forward
  and in-page links switch panels via `hashchange` (`app.js:372`–`388`).
  Re-clicking the open section returns to its list view (`app.js:462`–`478`,
  `meshtabs.js:837`–`847`).
- Sidebar collapse exists and persists (`quantum_sb`, `app.js:9393`–`9399`):
  68px icon rail (`enterprise.css:426`), labels hidden but accessible name
  and tooltip restored per item (`app.js:9388`–`9391`), toggle exposes
  `aria-pressed` and a translated label that flips collapse/expand
  (`index.html:1509`, `app.js:9383`–`9387`).
- Nav drawer: sidebar hidden and hamburger shown at ≤760px
  (`index.html:619`–`622`), nav drawer is `min(84vw,300px)` from inline-start
  with correct RTL transform (`index.html:629`–`634`), focus moves to the
  selected item on open and returns to the opener on close
  (`app.js:526`–`537`), Escape and overlay click close
  (`app.js:539`, `app.js:550`), picking any item closes it
  (`app.js:543`–`549`).
- Topbar title follows the section, and detail views get a breadcrumb in the
  `h1`: topologies (`app.js:327`–`334`), tunnels (`app.js:335`–`341`),
  agents (`app.js:342`–`348`), cores (`app.js:349`–`360`). Title text sits
  in its own span so it ellipsizes instead of clipping (`app.js:362`–`370`).
- Nav item touch height is 40px (`index.html:539`), above the 32px floor
  from the accessibility standard. Badges exist for tunnels/doctor/update
  (`index.html:1513`, `1518`, `1525`) and survive collapse as corner badges
  (`enterprise.css:433`).

### 1.2 Gaps (fix in migration, §9)

- **NAV-1 — Two navigation sources of truth.** Static items live in
  `index.html:1512`–`1526`; agents/tunnels/alerts/billing are injected by
  `meshtabs.js:3904`–`3958`, with a second switcher, a `goTab` wrapper
  (`meshtabs.js:884`–`895`), and capture/bubble click delegation
  (`meshtabs.js:4243`–`4268`). Every shell behaviour (active state, nav drawer
  clone, collapse labels, palette) must be implemented twice and kept in
  sync by hand.
- **NAV-2 — Order is runtime surgery.** Final order depends on
  `insertAdjacentElement` chains in `meshtabs.js:3930`–`3958` and
  `meshtabs.js:4300`–`4315`, duplicated for sidebar and nav drawer. A renamed
  `data-tab` silently reorders or drops a section; nothing fails loudly.
- **NAV-3 — Nav drawer is a clone, not a component.** `drawerSync` copies
  `sideNav.innerHTML` (`app.js:483`–`503`) and strips only two known
  duplicate ids (`termNav`, `updBadge`). Any future id inside a nav item
  duplicates silently. Both navs carry the same tablist label
  (`index.html:1511`, `1577`), so landmark/tablist lists show two identical
  "Main navigation" entries with no way to tell which is visible.
- **NAV-4 — Nav drawer semantics incomplete.** The nav drawer is an unlabelled-role
  `<aside aria-label="Menu">` (`index.html:1575`): no `role="dialog"`, no
  `aria-modal`, no focus trap, no `inert` on the page behind it. The
  hamburger (`index.html:1534`) has no `aria-expanded`/`aria-controls`.
  Focus return and Escape exist (§1.1); containment does not. This is the
  same class of gap as the modal standard's trap-wiring findings.
- **NAV-5 — Collapse leaks into the nav drawer.** `html[data-sb="1"]` also
  collapses the nav drawer to a 68px rail and hides its close button
  (`enterprise.css:450`–`461`). A desktop preference thus degrades the
  phone menu to icon-only with no visible close affordance (Escape/overlay
  still work, but neither is discoverable on touch).
- **NAV-6 — Breakpoint mismatch.** The shell switches at 760px
  (`index.html:619`) and the activity rail hides at 1200px
  (`index.html:1028`–`1030`), neither of which is a contract switch point
  (640/1024 per the responsive standard). Between 761–1024px the full
  232px sidebar plus content is squeezed; the collapsed rail is never
  offered automatically.
- **NAV-7 — Icon size/stroke off-standard.** Nav icons render at 17px
  (`index.html:92`) — not one of the iconography sizes 14/16/18/22 — with
  no explicit stroke width on the static set (`index.html:1512`–`1526`),
  while the collapse toggle uses 16px/stroke 2 (`index.html:85`). Hover
  adds scale + infinite glow + stroke-draw animation
  (`index.html:94`–`106`) and a dashboard-only tile cascade with overshoot
  easing (`index.html:107`–`121`), both against the motion standard
  (no infinite decorative motion, no overshoot). RTL hover is a different
  transform again (`index.html:1041`–`1043`) instead of a mirrored token.
- **NAV-8 — Grouping CSS exists, grouping does not.** `.nav-sec` section
  headers are styled for sidebar and nav drawer (`index.html:414`–`416`,
  `645`–`646`) but no element uses the class: 19 items (15 static + 4
  injected) render as one flat list, with plan/badges mixed in. The six
  product sections are first only by the NAV-2 surgery.
- **NAV-9 — Breadcrumb is title text, not navigation.** The detail
  breadcrumb is a `<span>` inside the `h1` (`app.js:330`, `337`, `343`,
  `353`): no `<nav aria-label="Breadcrumb">`, no list structure, current
  page has no `aria-current="page"`, and the separator is a hard-coded
  `‹` character whose direction is wrong for one of FA/EN by construction.
  Benchmark and dashboard have no breadcrumb (correct — no detail level),
  but nothing states that rule.
- **NAV-10 — Panels are not labelled by their tabs.** Tabs have
  `aria-controls` but no `id`; sections have `role="tabpanel"` with no
  `aria-labelledby` (e.g. `index.html:1583`, `1671`, `2076`, `3101`;
  injected sections likewise, `meshtabs.js:3921`–`3928`). The tab↔panel
  relationship is one-directional.
- **NAV-11 — Topbar crowding and hard-coded text.** The topbar carries
  menu, title, role line, language toggle, notifications, theme, command
  palette, and a Refresh button whose label is hard-coded English
  (`index.html:1533`–`1572`). At 375px the actions compete with the title;
  only the title ellipsizes. The hamburger glyph is the text character
  `☰` (`index.html:1534`) and nav drawer close is `×` (`index.html:1576`) —
  text glyphs, against the iconography standard.
- **NAV-12 — Small targets in the shell.** Collapse toggle is 30×30px
  (`index.html:83`), nav drawer close 32×32px (`index.html:637`); both under
  the 40px the nav items themselves meet. The right activity rail uses
  physical `border-left` patched for RTL (`index.html:976`–`1039`) instead
  of logical properties, and its segment control is 26px tall
  (`index.html:995`).
- **NAV-13 — Unknown routes fail silently.** `bootRestoreTab` ignores an
  unknown `#t=` value and leaves dashboard (`app.js:453`–`458`); there is
  no stated rule, and no feedback when a shared link names a removed tab.
  Hash writes use `replaceState` (`app.js:450`), so section switches do
  not create history entries — back-button behaviour is therefore
  "previous page", which must be a stated decision, not an accident.

## 2. Shell contract

One shell, three regions, no per-section variants:

| Region | Element | Contract |
|---|---|---|
| Sidebar | `<aside class="sidebar">` | Brand block, primary nav (§3), footer (logout). Sticky, full height, width `--ent-w-sidebar` (232px) expanded / 68px collapsed. Hidden ≤640px (nav drawer takes over, §5). |
| Topbar | `<header class="topbar">` | Menu button (≤640px only), breadcrumb-or-title (§6), role/status line, actions (§7). Sticky. One `h1` per view, owned by the shell. |
| Content | `<main class="page">` | Exactly one visible `tabpanel` per section. Page never scrolls horizontally (responsive standard). |
| Activity rail | `.right-sidebar` | Optional fourth region, ≥1024px only; hiding it must never hide navigation or the only copy of any status. Logical border properties only. |

Rules:

1. The shell is built once, in markup. No section injects, clones, or
   re-orders shell DOM at runtime (closes NAV-1/NAV-2/NAV-3). Injected
   sections register through the same static list as every other item.
2. All shell dimensions, colours, and spacing are tokens
   (`--ent-w-sidebar`, `--sidebar-bg`, `--topbar-bg`, `--sp-*`). No literal
   px in shell CSS except the collapsed-rail width, which becomes a token
   (`--ent-w-sidebar-collapsed: 68px`) when touched.
3. Switch points are the responsive contract's: **640px** (sidebar →
   nav drawer) and **1024px** (activity rail appears; between 641–1024px the
   sidebar defaults to the collapsed rail, user-expandable). The 760px and
   1200px shell breakpoints are retired (closes NAV-6).
4. Z-order is fixed: content < topbar (20) < sidebar (50) < nav drawer overlay
   (60) < nav drawer (61) < modal (per modal standard) < toast. No section
   raises itself above the shell.

## 3. Primary navigation contract

1. **One list, declared order.** Items render in this order, grouped with
   `.nav-sec` headers (closes NAV-8):
   - *Product*: dashboard, agents, topologies, tunnels, cores, benchmark.
   - *Operations*: alerts, billing, cluster, firewall, netopt, watchdog,
     doctor, logs.
   - *System*: performance, method board, update, settings, terminal
     (flag-gated, hidden when off).
   Group headers are presentational (`aria-hidden` or `role="presentation"`
   text), never focusable, translated FA/EN, 12px floor, no letter-spacing
   in FA (typography standard).
2. **Item anatomy**: icon 18px, stroke 1.9, 24 grid, `currentColor`
   (iconography standard; closes NAV-7) + label (single line, ellipsis,
   never wraps) + optional badge at inline-end. Min-height 40px, padding
   `--sp-3`, gap `--sp-2`–`--sp-3`, radius token. Whole row is the target.
3. **States**: default `--mu` text; hover `--sunk` background, no transform
   in either direction (retire the translateX hovers); active = `.on`
   background + inset ring + 3px inline-start bar + accent icon (keep
   §1.1); focus-visible = global ring (accessibility standard), never
   removed. Disabled/flag-off items are not rendered (terminal precedent),
   never rendered-disabled. Plan badges (`badge_plan`) stay, but the item
   remains navigable.
4. **Badges** communicate count/state, never decoration: numeric count or
   state word, tabular numerals, translated accessible name on the item
   (e.g. "Tunnels, 2 down") — the badge alone is `aria-hidden` once the
   name carries it. Error/warn colours pair with the word, not colour-only.
5. **Motion**: state changes use `--dur-fast`; no hover icon animation, no
   infinite glow, no per-section icon choreography (motion standard).
   Reduced-motion removes the nav drawer slide and any remaining transition
   per that standard's substitution rule.
6. **Semantics**: keep the tab pattern (it is correct for in-page section
   switching): one `tablist`, vertical, translated label; each tab has a
   stable `id` (`nav-<tab>`), `aria-controls="tab-<tab>"`; each panel has
   `aria-labelledby="nav-<tab>"` (closes NAV-10). Exactly one tab is
   `aria-selected="true"` and `tabindex="0"` at all times, in sidebar and
   nav drawer alike — they are two renderings of one list, driven by one state
   function, never cloned markup (closes NAV-3).

## 4. Sidebar collapse contract

1. Collapse is a desktop/tablet affordance: expanded 232px ⇄ rail 68px,
   toggled by a 40×40px button (closes NAV-12) with `aria-pressed` and a
   label that names the action ("Collapse sidebar" / "Expand sidebar",
   FA equivalents via i18n keys `sb_collapse`/`sb_expand`).
2. In the rail: icons centred, labels visually hidden, every item keeps
   its accessible name and a tooltip on hover/focus; badges move to the
   corner position; group headers hide; brand reduces to the mark.
   Active bar and focus ring remain visible.
3. The preference persists (`quantum_sb`) and applies before first paint
   (no expanded→collapsed flash). It never applies to the nav drawer
   (closes NAV-5): the nav drawer always shows full labels and its close
   button.
4. Between 641–1024px the rail is the default; a user expansion there is
   honoured for the session but does not overwrite the stored desktop
   preference.

## 5. Mobile navigation contract (≤640px)

1. Sidebar hidden; hamburger in the topbar, 40×40px, real icon (not `☰`),
   `aria-expanded`, `aria-controls="drawer"`, translated label.
2. Nav drawer: `role="dialog"`, `aria-modal="true"`, labelled by its brand/
   title; width `min(84vw, 300px)` from inline-start; overlay dims and
   closes on click. Page behind is `inert` while open; focus is trapped
   inside (same trap utility as the modal standard — one implementation).
   Closes NAV-4.
3. Open: focus moves to the selected item. Close (item pick, close button,
   overlay, Escape): focus returns to the hamburger. Close button is
   40×40px, real icon, always visible.
4. Nav drawer content is the §3 list rendered in full-label mode plus the
   footer actions; selecting a section closes the nav drawer and lands on that
   section's list view (current behaviour, kept).
5. No bottom tab bar. One navigation pattern at every width; the six
   sections are reachable in ≤2 taps (menu → item).

## 6. Breadcrumb and title contract

1. The topbar `h1` is the view title. At a section's list level it is the
   section label. At a detail level it becomes a breadcrumb:
   `<nav aria-label="Breadcrumb">` (translated) containing an ordered list:
   section link → current detail name with `aria-current="page"`
   (closes NAV-9).
2. Separator is a CSS-generated chevron that mirrors with direction
   (inline-end pointing), never a hard-coded `‹`/`›` character, and is
   `aria-hidden`.
3. Breadcrumb depth is exactly 2 (section › detail). Sections without a
   detail level (dashboard, benchmark) never show a breadcrumb. Detail
   names are user data: rendered as text, `bdi`-wrapped, ellipsized in the
   topbar, full name available in the page body heading.
4. The section link returns to the list view and clears the detail deep
   link (current behaviour, kept). Document `<title>` follows the same
   "Detail — Section — Quantum" pattern.

## 7. Topbar actions contract

Fixed order at inline-end: command palette, notifications, language,
theme, refresh. Rules: every action is icon + accessible name (refresh
becomes icon + label ≥1024px, icon-only with name below; label translated,
closes NAV-11); targets ≥40px; notifications badge follows §3.4. At
≤640px, language and theme move into the nav drawer footer so the topbar keeps
menu, title, palette, notifications. The role/status line truncates before
actions shrink; actions never wrap to a second row.

## 8. Routing contract

1. Route grammar: `#t=<section>` + optional detail parameter
   (`&topo=`, `&core=`, `&ag=`, `&tun=`). Section ids are the six contract
   ids plus the operations/system ids in §3.1; `tunnel` remains the
   topologies id (renaming is a breaking change, out of scope).
2. Aliases keep resolving: `topology`, `mtopo` → topologies; `spoof` →
   cores detail. New aliases require a design decision, not a code patch.
3. Unknown or removed section: land on dashboard and show the standard
   info toast naming the unknown route (closes NAV-13) — never a blank
   panel, never silent.
4. Section switches use `replaceState` (no history spam). Agent detail
   drawer history follows the ND5 governing history rule above
   (manager verdict 2026-12-29): open from the agents list
   `pushState`, Back closes, Forward reopens; UI close
   `history.back()` for an app-created entry and `replaceState` to
   the agents list after a direct deep-link, so Back does not take
   the user out of the panel; internal agent detail drawer changes
   (tab, section, filter) `replaceState`, never duplicate entries.
   Frontend #1 implements; QA verifies Back, Forward and direct
   deep-link evidence. ND5 stays partial until merged implementation
   and that QA evidence.
5. Deep links restore section + detail after refresh and after login;
   a detail id that no longer exists lands on the section list with the
   §8.3 toast pattern.
6. Nav click on the already-open section returns to its list view and
   clears the detail parameter (kept). Keyboard activation behaves
   identically to click.

## 9. Six-section mapping

| Section | Nav id / route | Panel | Detail level | Breadcrumb | Badge |
|---|---|---|---|---|---|
| Dashboard | `dashboard` / `#t=dashboard` | `tab-dashboard` | none | never | none |
| Agents | `magt` / `#t=magt&ag=<id>` | `tab-magt` | agent detail drawer (DD1 inline-end agent detail drawer over the agents list; no separate detail page) | Agents › name (agent detail drawer open; closing returns to Agents) | none |
| Topologies | `tunnel` / `#t=tunnel&topo=<id>` | `tab-tunnel` | topology detail | Topologies › name | down-count (warn/err) |
| Tunnels | `mtun` / `#t=mtun&tun=<id>` | `tab-mtun` | tunnel detail | Tunnels › name | none |
| Cores | `cores` / `#t=cores&core=<id>` | `tab-cores` | core detail | Cores › name | none |
| Benchmark | `benchmark` / `#t=benchmark` | `tab-benchmark` | none | never | none |

All six: first group in the nav (§3.1), identical item anatomy, active
state, collapse behaviour, nav drawer behaviour, and keyboard model. No
section adds its own shell chrome; section-level tabs/filters live inside
the panel per the component contract.

## 10. Migration plan

Owner: Frontend #1 (shell), Frontend #2 (section adoption). Order is
dependency order; each stage is its own PR, behaviour-preserving unless
stated.

1. **Single nav source** (Frontend #1): render sidebar + nav drawer from one
   declared item list (id, icon, i18n key, group, badge slot); delete
   injection, re-ordering, cloning, and the `goTab` wrapper (NAV-1/2/3).
   Pilot: shell only, all sections keep working via existing ids.
2. **Semantics** (Frontend #1): tab ids + panel `aria-labelledby`
   (NAV-10), nav drawer dialog/trap/inert + hamburger `aria-expanded`
   (NAV-4), breadcrumb element + `aria-current` (NAV-9).
3. **Collapse/nav drawer separation** (Frontend #1): nav drawer ignores
   `data-sb`, close button always visible, 40px shell targets
   (NAV-5/12).
4. **Breakpoints** (Frontend #1): 760→640, 1200→1024, rail default
   641–1024 (NAV-6); topbar action overflow into nav drawer footer (§7).
5. **Visual alignment** (Frontend #1): 18px/1.9 icons, retire hover
   choreography and text glyphs, group headers on (NAV-7/8/11).
6. **Routing feedback** (Frontend #2): unknown-route and stale-detail
   toasts (§8.3/8.5), document title sync (§6.4).
7. **Section adoption check** (Frontend #2): each of the six sections
   verified against §9 (route, breadcrumb, badge, list-return) with the
   screenshot pack; sign-off by UI/UX.

## 11. Real-test needs (explicit, not yet done)

- Keyboard-only pass: tablist arrows/Home/End in FA and EN, nav drawer trap
  and focus return, collapse toggle — real browser, both directions.
- Screen-reader pass (NVDA/JAWS + VoiceOver): tablist announcement,
  nav drawer dialog, breadcrumb, badge names, collapsed-rail names. QA owns;
  no AT claim is made here.
- Viewport evidence at 1440/1024/768/375 (responsive standard) for
  expanded, rail, and nav drawer states, FA RTL and EN LTR, via the merged
  screenshot script once a Docker host runs it.
- Deep-link matrix: every §9 route + aliases + unknown route, refresh and
  post-login restore.
- 200% zoom / 320px reflow check of topbar actions (§7).

## 12. Open items

- Whether operations/system groups (§3.1) keep all current items visible
  or some move behind settings — product decision, manager verdict.
- ND5 agent detail drawer history (§8.4) implementation by Frontend #1
  and QA Back/Forward/direct deep-link evidence; the rule is decided,
  ND5 stays partial until that merged evidence exists.
- Command-palette parity with the single nav source (stage 1 must not
  regress palette items; palette contract is a separate document).
