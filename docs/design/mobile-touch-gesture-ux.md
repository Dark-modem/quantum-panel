# Mobile, touch and gesture UX — Quantum UI Lead, UI/UX

Status: specification and code audit on live `dev` `4c782e9` (2026-12-28).
Open/pending PRs receive no credit. This document makes **no device claim**:
no physical phone, tablet, touch digitiser or assistive technology was run.
Screenshots remain **0/108** and there is no visual sign-off.

Related merged standards: [accessibility](accessibility-standard.md),
[chart and graph](chart-graph-standard.md), [table](table-standard.md),
[state copy FA/EN](state-copy-fa-en.md).

## 1. What ships today (evidence)

- The viewport is honest: `width=device-width, initial-scale=1,
  viewport-fit=cover` with no `user-scalable=no` / `maximum-scale` zoom lock
  (`internal/panel/index.html:5`). Pinch-zoom of the page is not disabled.
- A real touch token exists: `--ctl-touch: 44px` beside `--ctl-h: 36px` and
  `--ctl-icon: 32px` (`internal/panel/tokens.css:76-78`).
- Under `@media (pointer: coarse), (max-width: 640px)` buttons, tabs, nav
  items, selects, textareas and text inputs get
  `min-height/min-width: var(--ctl-touch)`, and `--ctl-h`/`--ctl-icon` are
  re-pointed to the touch size (`internal/panel/base.css:189-196`). Modal
  close buttons repeat the coarse rule (`internal/panel/enterprise.css:82`)
  and chart legend items reach 44px on coarse pointers
  (`internal/panel/enterprise.css:3408`).
- `touch-action: manipulation` is set globally (`base.css:102`), so taps do
  not wait for double-tap zoom; only `.mtb-act` suppresses the tap highlight
  (`enterprise.css:2742`), so most controls still flash the platform default.
- There is **no gesture layer**: no `touchstart`/`touchmove`/`touchend`,
  `pointerdown`/`pointermove`, swipe or pinch handler exists in the panel.
  The only `touchstart` listener records user activity for idle timing
  (`internal/panel/app.js:204`). Nothing is gesture-only today — that is a
  pass to protect, not a feature to add casually.
- The mobile drawer is button-driven: `#menuBtn` opens `.drawer`
  (`index.html:1534`, `index.html:1574-1578`), width `min(84vw,300px)`,
  logical `inset-inline-start` with an explicit RTL transform
  (`index.html:626-634`). There is no edge-swipe to open or swipe to close,
  and the close button is 32px in the base rule (`index.html:637`), rescued
  only by the coarse-pointer minimum.
- Chart/graph inspection is mouse-shaped: `mousemove` handlers exist in
  `app.js` (5), `topology.js` (1) and `meshtabs.js` (1); no touch or pointer
  equivalent inspects a data point, and topology interaction is click-based.
- Safe-area insets are almost unused despite `viewport-fit=cover`: only the
  command palette overlay (`enterprise.css:396`) and the mobile bell panel
  (`enterprise.css:3276`) read `env(safe-area-inset-top)`. The drawer,
  topbar, modals and bottom action bars read none.
- Gaps in the coarse rule: plain links (`<a>`) are not listed, checkboxes
  and radios stop at 24px (`base.css:194`, row label reaches 44px), and
  `input[type=range]` is explicitly excluded (`base.css:192`), so slider
  thumbs keep their small native target.
- Horizontal scroll regions exist (table wrappers, topology map, filter and
  legend strips, e.g. `enterprise.css:1381`, `enterprise.css:1821`,
  `enterprise.css:2586`) but none declares scroll chaining or a visible
  affordance; `overscroll-behavior: contain` appears only on the palette
  list, sidebar nav and a few popovers (`enterprise.css:382`,
  `index.html:88`).

## 2. Rules

### 2.1 Target size

1. Every interactive element is at least **44×44 CSS px** on coarse pointers
   and at ≤640px, via `--ctl-touch`; never hardcode a second touch size.
2. The coarse rule must cover links acting as controls, icon-only buttons,
   pagination, chips, table row actions and drawer controls — audit by
   component, not by tag name alone.
3. Checkbox/radio rows keep the 44px label row; the box itself may stay
   24px only inside that row. Range inputs get a 44px-high hit strip with a
   visible thumb; the exclusion in `base.css:192` is removed.
4. Adjacent destructive and safe actions keep at least `--sp-2` separation
   and never share a 44px target.

### 2.2 Gestures

5. **No action is gesture-only.** Swipe, pinch, long-press and drag may only
   duplicate a visible button/menu path (WCAG 2.5.1/2.5.7 direction; no
   compliance claim is made here).
6. Do not add swipe-to-delete, swipe-to-dismiss-toast or edge-swipe drawer
   without a manager verdict: each conflicts with horizontal table scroll,
   RTL direction, or browser back-swipe. If approved later, direction must
   follow logical inline direction in FA/RTL and EN/LTR alike.
7. Pinch-zoom stays enabled everywhere, including charts and the topology
   graph; a graph that captures touch must still allow page zoom and a
   one-finger scroll escape (no scroll trap).
8. Long-press never reveals the only copy of help or a destructive action;
   `title=` is not a touch tooltip.

### 2.3 Drawer and navigation

9. The drawer opens/closes by button and overlay tap, traps focus while
   open, returns focus to `#menuBtn`, and closes on route change. It is a
   modal dialog in behaviour and labelling (see navigation standard).
10. Drawer width stays `min(84vw,300px)`; content pads for
    `env(safe-area-inset-*)` on notched devices in both orientations.

### 2.4 Graph and chart touch

11. Tap on a chart/graph selects the nearest datum and pins the same
    tooltip content a mouse hover shows; tap elsewhere or the close control
    dismisses it. Inspection never requires hover or a precise drag.
12. Topology nodes are tap targets of at least 44px or expose an equivalent
    list (the member list) with identical actions; pan/zoom, if added,
    keeps buttons for zoom in/out/reset.
13. Touch inspection announces through the same live region as keyboard
    inspection; it does not move focus.

### 2.5 Scroll and overflow

14. The page never scrolls horizontally. Tables, maps and strips that
    scroll internally show a fade/edge affordance, keep the first column or
    label reachable, and set `overscroll-behavior: contain` so a swipe does
    not chain to the page or trigger pull-to-refresh mid-task.
15. Hiding data columns on small screens stays forbidden (responsive
    standard); stack or scroll with labels instead.

### 2.6 Hover independence and feedback

16. Nothing essential appears only on `:hover`; hover styles are decoration.
    Every control shows a pressed (`:active`) state, and the tap highlight
    is either the design token or transparent everywhere — not per-component
    drift.
17. Destructive confirms keep focus on Cancel (P0 below); a fast double-tap
    must not confirm. Buttons disable or show progress on first tap so a
    second tap cannot double-submit.

### 2.7 Safe area, zoom and orientation

18. Fixed chrome (topbar, drawer, modal sheets, bottom bars, toasts) pads
    with `env(safe-area-inset-top/right/bottom/left)`; content is never
    under a notch or home indicator.
19. Layout survives 200% zoom and landscape phones (short height): modals
    scroll internally, primary actions stay reachable, no fixed-height
    clipping.

### 2.8 Copy

20. State text comes only from the single copy system of the SC9 verdict:
    the 62 approved `state.*` keys and exact FA/EN text of #77 are the sole
    source; no parallel system, synonymous key or new hardcoded text.
    `tuNoVitals` uses the approved #200 text; the 29 dead keys are removed
    only after proof of no consumption, with tests. Frontend #1/#2 execute
    their own sections; UI/UX owns text and acceptance.

## 3. Matrix (6 sections × 8 checks = 48)

Checks: C1 target ≥44px, C2 no gesture-only action, C3 drawer/nav touch,
C4 chart/graph touch inspection, C5 scroll/overflow behaviour,
C6 hover independence, C7 safe-area/zoom, C8 danger-tap safety.
✓ pass · ◐ partial · ✗ fail.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | ◐ | ✓ | ◐ | ✗ | ◐ | ◐ | ◐ | ◐ |
| Agents | ◐ | ✓ | ◐ | ◐ | ◐ | ◐ | ✗ | ◐ |
| Topologies | ◐ | ✓ | ◐ | ✗ | ◐ | ◐ | ✗ | ◐ |
| Tunnels | ◐ | ✓ | ◐ | ✗ | ✗ | ◐ | ✗ | ◐ |
| Cores | ◐ | ✓ | ◐ | ◐ | ◐ | ◐ | ✗ | ◐ |
| Benchmark | ◐ | ✓ | ◐ | ✗ | ✗ | ◐ | ✗ | ◐ |

**Tally: 6 pass / 31 partial / 11 fail of 48.** C2 passes everywhere only
because no gesture layer exists; C4 fails wherever inspection is
`mousemove`-only; C5 fails where columns are hidden or a 620px table forces
page-level squeeze (tunnels, benchmark); C7 fails outside the two surfaces
that read safe-area insets.

## 4. Standing P0s (unchanged, gate this spec)

- `entConfirm` focuses the danger button (`app.js:260`,
  `$('entModalYes').focus()`): on touch, the confirm sits under the tapping
  finger's momentum. Focus must start on Cancel.
- `setBtnLoading` is shadowed and `aria-busy` is dead, so a tapped action
  may show no progress and accept a second tap.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| MT1 | Extend coarse-pointer rule to link-controls, chips, pagination, row actions; remove range exclusion, 44px slider strip | Frontend #1 |
| MT2 | Tap-to-inspect for dashboard/tunnels/benchmark charts and topology graph, pinned tooltip + live region | Frontend #1 |
| MT3 | Safe-area padding for topbar, drawer, modals, bottom bars, toasts (both orientations) | Frontend #1 |
| MT4 | Drawer as modal dialog: focus trap/return, overlay tap, route-change close, 44px close in base rule | Frontend #1 |
| MT5 | Internal scroll regions: `overscroll-behavior: contain`, edge affordance, no page h-scroll; un-hide tunnels/benchmark data | Frontend #2 |
| MT6 | Uniform `:active` feedback and tap-highlight token; remove per-component drift | Frontend #2 |
| MT7 | Double-tap/double-submit guard on mutating actions (with P0 loading fix) | Frontend #1 |
| MT8 | 200% zoom + landscape short-height pass for modals and action bars | Frontend #2 |
| MT9 | Gesture proposals (swipe drawer/delete/dismiss) only with manager verdict + RTL direction proof | UI/UX |
| MT10 | Device QA: real phone/tablet matrix, FA/EN × light/dark, evidence per run; screenshots 0/108 until then | QA |

## 6. Acceptance

- Scripted: coarse-pointer coverage list per component, no
  `user-scalable=no`, safe-area usage on fixed chrome, zero gesture-only
  handlers.
- Manual (QA, real devices): 375px and tablet widths, FA/RTL and EN/LTR,
  light/dark, drawer, chart tap inspection, table scroll, danger confirm.
- No acceptance, device or compliance claim is made by this document.
