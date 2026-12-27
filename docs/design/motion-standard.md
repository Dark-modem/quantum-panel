# Quantum Panel — Motion Standard (Phase 2)

Status: standard only, no implementation claim. Audited on
upstream `dev` `f44a535` by scripted scan of the eight
`internal/panel/` UI files (`tokens.css`, `base.css`,
`enterprise.css`, `quantum-mesh.css`, `index.html`, `app.js`,
`meshtabs.js`, `topology.js`); every count below is
reproducible from that scan and carries `file:line` evidence.
Component behaviour references the component contract (#107),
reduced-motion duties reference the accessibility standard
(#106), and section surfaces reference the phase-2 specs
(agents #83, topologies #84, tunnels #89, cores/benchmark
#93) instead of repeating them; those PRs were open and
unmerged when this was authored, so their links resolve once
they merge. Nothing here was device-tested: §9 lists what
still needs real hardware and observation.

## 1. Audit — what moves today

| Measure | Count | Evidence |
|---|---|---|
| `transition:` declarations | 107 | 40 in `index.html`, 33 `enterprise.css`, 24 `app.js` |
| `animation:` declarations | 77 | 31 `enterprise.css`, 27 `index.html`, 13 `app.js` |
| `@keyframes` definitions | 48 | 16 `enterprise.css`, 15 `index.html`, 12 `app.js` |
| `infinite` animations | 41 | 18 `enterprise.css`, 11 each `index.html`/`app.js` |
| `prefers-reduced-motion` references | 25 | 15 `enterprise.css`, 6 `index.html`, guard `base.css:107` |
| `var(--dur…)` token uses | 29 | against 184 transition/animation declarations |
| `transition: all` | 6 | `tokens.css:388`, `base.css:51`, `index.html:1093` |
| `requestAnimationFrame` loops | 8 | 7 `app.js`, 1 `meshtabs.js`; no WAAPI `.animate()` |

The token layer already exists and is sound: `--dur-fast:
.15s` and `--dur: .25s` (`tokens.css:87-88`, under the
comment "brief, and only where it explains a change") and
`--spring: cubic-bezier(.32,.72,0,1)` (`tokens.css:120`).
The defect is adoption, exactly as with typography (#102):
only 29 of 184 motion declarations use a duration token.

### 1.1 Duration inconsistency

Transition durations cluster near the tokens but never on
them: `.2s` ×49, `.15s` ×39, `.25s` ×20, `.18s` ×18, then
`.6s`, `.3s`, `.22s`, `.28s`, `.45s`, `.4s`, `.1s` and
spelling variants `0.2s`/`0.18s`/`0.3s`/`0.25s`/`0.15s`.
So the same hover feedback lasts 150, 180, 200 or 250ms
depending on which file authored it. Animation durations
span `.05s` (a nav glyph, `index.html:165`) to `3s` (toast
life bar, `app.js:12290`) across 31 distinct values.

### 1.2 Easing inconsistency

`ease` ×115 dominates, then `linear` ×22, `ease-in-out`
×19, `ease-out` ×7, and four distinct cubic-beziers:
`(.16,1,.3,1)` ×4 (`tokens.css:388`, `index.html:86,671`,
`app.js:12683`), the overshoot `(.34,1.56,.64,1)` ×2
(`index.html:112,1409`), `(.4,0,.6,1)` ×1
(`index.html:387`), plus tokenised `--spring`. Two
different "springy" curves therefore coexist, one of them
overshooting past its target.

### 1.3 Duplicated systems

- Modal entry exists three times at three durations:
  `entPop .22s var(--spring)` (`enterprise.css:66`),
  `mtbModalIn .18s ease` (`meshtabs.js:526`), and the
  `.modal` shell with no entry animation at all
  (`quantum-mesh.css:199-203`). This mirrors the three
  modal systems in #107; motion must not be unified before
  the modal itself is (#60 decision 1).
- Toast entry twice: `entSlideIn .25s var(--spring)`
  (`enterprise.css:120`) vs `toast-in .18s ease`
  (`quantum-mesh.css:188`).
- Skeleton shimmer twice: `entShimmer 1.4s ease-in-out`
  (`enterprise.css:160`) vs `skel 1.1s linear`
  (`quantum-mesh.css:215`), moving in opposite directions
  (`translateX(-100%→100%)` vs background-position
  `200%→-200%`).
- `@keyframes entSpin` is defined twice in one file
  (`enterprise.css:168` and `enterprise.css:2715`); the
  spinner itself is consistent at `.8s linear infinite`
  (`enterprise.css:166,1131,2714`).
- Status pulse is at least nine keyframe names
  (`entPulse`, `lsBeat`, `heroPing`, `liveDotPulse`,
  `pulse`, `peerArmPulse`, `detPing`, `docPulseAnim`,
  `rsBeat`, `ctbBeat`) at 1s–2.6s for the same "alive"
  meaning (`enterprise.css:49,688,2694`,
  `index.html:144,387,511,612`).

### 1.4 Reduced motion — strong base, uneven top

The blanket guard is correct and global: under
`prefers-reduced-motion: reduce`, all animation/transition
durations collapse to `.01ms`, iteration count to 1, and
scroll behaviour to auto (`base.css:107-114`). On top of it
sit 24 local rules, some redundant with the guard
(`enterprise.css:55,142,169`), one blanket `!important`
kill for mesh tabs (`meshtabs.js:762`), and two JS checks
(`app.js:3053,4452`). Gaps: JS-driven motion (the 8 rAF
loops, smooth scrolling at `index.html:88,922`) is only
partly gated, and `animation: none` on a status pulse
removes the "alive" signal entirely instead of replacing
it with a static state (see §6).

### 1.5 Layout-property animation

Most transitions animate `transform`/`opacity`/colour, but
width/height transitions remain: sidebar `width .25s`
(`enterprise.css:416`), meters `width var(--dur)`
(`enterprise.css:587,1170`), progress `width .3s/.4s`
(`enterprise.css:2021`, `app.js:12389`), gauge `width .6s`
(`index.html:544`), bars `height var(--dur-fast)`
(`enterprise.css:912`). These force layout each frame;
they are tolerable for meters, not for shells.

Acceptance: the audit table reproduces from a fresh scan
of the eight files at the cited `dev`; any count that
cannot be reproduced is corrected in this document before
migration starts.

## 2. Principles

1. Motion explains a change; it never decorates. If
   removing an animation loses no information, remove it.
2. One duration scale, one easing set (§3). A literal
   duration or cubic-bezier outside `tokens.css` is a
   defect after migration.
3. Enter is faster than the eye expects, exit is faster
   than enter. Nothing interactive waits on animation:
   input is accepted during every transition.
4. `transform` and `opacity` only, except meter/progress
   fills (§5.5). No `transition: all` — properties are
   named, so a future property change cannot silently
   start animating.
5. Infinite animation means "live state" and nothing
   else; it stops when the state stops, and it has a
   static equivalent under reduced motion (§6).
6. Direction follows reading direction (§7); a slide that
   means "forward" in EN means forward in FA too.

Acceptance: a grep for literal durations and
cubic-beziers outside `tokens.css` returns zero after
migration step 2 (§8); `transition: all` count is zero.

## 3. Token contract

Existing tokens keep their values; two are added. This is
a contract for Frontend #1 to implement in `tokens.css`,
not a change made by this document.

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | `.15s` (exists, `tokens.css:87`) | hover, focus, press, colour/border change |
| `--dur` | `.25s` (exists, `tokens.css:88`) | modal/menu/toast enter, tab and section change |
| `--dur-meter` | `.6s` (new; today literal at `index.html:342,544`) | gauge, ring and meter fills only |
| `--spring` | `cubic-bezier(.32,.72,0,1)` (exists, `tokens.css:120`) | transform movement: modal, menu, drawer, slide |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` (new; today literal ×4) | opacity/colour fades, skeleton-free reveals |
| `--ease-pulse` | `ease-in-out` (new name, existing curve) | status pulse, shimmer |

Rules: `linear` is reserved for spinner, shimmer sweep,
progress/life bars and graph dash flow — motion whose
speed itself is the information. The overshoot curve
`(.34,1.56,.64,1)` is retired: overshoot reads as bounce,
which principle 1 forbids in an operations panel; its two
uses (`index.html:112,1409`) move to `--spring`. Exit
animations use `--dur-fast` with `--ease-out` regardless
of enter duration. No duration between `--dur` and
`--dur-meter` exists; `.3s`/`.4s`/`.45s` literals resolve
to the nearer token by purpose, not by value.

Acceptance: `tokens.css` defines exactly these six motion
tokens; every other file references them by `var()`.

## 4. Interaction motion

- Hover/focus: colour, border and shadow at `--dur-fast`
  with `ease`; transform lift (cards, nav) at `--dur-fast`
  with `--spring`, maximum 2px travel. Focus ring itself
  never animates in late: it appears within one frame,
  only its colour may transition (#106 focus contract).
- Press/active: scale to `.98` maximum, `--dur-fast`;
  release returns with `--spring`. No press animation on
  destructive actions — the danger confirmation (#60)
  must feel deliberate, not playful.
- Disabled/pending: entering pending swaps label/spinner
  without layout shift (component contract #107); the
  spinner is the one sanctioned infinite animation on a
  control, `.8s linear` as today
  (`enterprise.css:166`).
- Row/card enter in lists: opacity + 4px `translateY`,
  `--dur` `--ease-out`, staggered only up to 8 rows at
  20ms steps; beyond that, no stagger — a 100-row table
  must not ripple. Reorder/filter changes do not animate
  rows that stay; only entering/leaving rows fade.

Acceptance: screenshot pairs at rest/hover/focus per
section show ≤2px travel; a keyboard-only pass (#106)
never waits for an animation to reach the next control.

## 5. Surface motion

### 5.1 Modal and wizard

One entry for the unified modal (#60): overlay fade
`--dur-fast` `--ease-out`; dialog opacity + `translateY
(8px) scale(.98)` → none at `--dur` with `--spring` —
today's `entPop` (`enterprise.css:66,70`) becomes the
single definition; `mtbModalIn` and the unanimated
`.modal` are deleted with their shells (#107 order).
Wizard step change slides on the inline axis (§7) at
`--dur` `--spring`; step content never scales. Exit is
`--dur-fast` fade, and focus returns immediately, not
after the fade.

### 5.2 Menu, popover, dropdown

Enter: opacity + `translateY(-4px)` → none, `--dur-fast`
`--ease-out`, transform-origin at the trigger edge.
Exit: `--dur-fast` fade only. Menus never spring and
never scale from centre; the overflow menu contract is
#107's, this section only times it. The command palette
list (`enterprise.css:382`) does not animate item
highlight; selection follows the keyboard instantly.

### 5.3 Toast and status change

Toast enter `translateY(8px)` + fade at `--dur`
`--spring` (today `enterprise.css:120`); the
`quantum-mesh.css` toast is deleted with its shell. The
life bar drains `linear` over the toast's own lifetime
and its origin already flips for RTL
(`enterprise.css:139-140`) — that pattern is the model
for §7. Status badge change (ok→warn→error) cross-fades
colour at `--dur-fast`; the badge never pulses to announce
a change — announcement is `aria-live` (#106), not motion.

### 5.4 Skeleton and loading

One shimmer: `entShimmer` direction and curve
(`enterprise.css:160-162`), duration fixed at `1.4s`
`--ease-pulse` infinite; `skel` (`quantum-mesh.css:215`)
is deleted. Skeleton → content is a `--dur-fast` opacity
cross-fade with no movement, and skeleton geometry must
match final geometry (#77 loading copy, #107 states) so
nothing jumps. Spinner `.8s linear infinite` everywhere,
one `@keyframes` definition.

### 5.5 Meters, gauges, graph

Meter/gauge/ring fills animate at `--dur-meter`
`--spring` on value change (today `index.html:342,544`,
`app.js:12629`); width animation is permitted here only,
preferring `transform: scaleX` with inline-start origin
where the fill is a plain bar. Graph link dash flow
(`enterprise.css:184,636,714,757`) stays `linear`
infinite while the link is up and stops when it is not —
flow direction encodes traffic direction and must not
reverse in RTL (§7). Node/edge selection highlight is
instant; pan/zoom follows the pointer with no easing
lag, and keyboard pan steps are discrete (#84 §9).

Acceptance: one keyframe definition each for modal
enter, toast enter, shimmer and spin; grep shows the
retired names (`mtbModalIn`, `toast-in`, `skel`, duplicate
`entSpin`) at zero after their migration step.

### 5.6 Section mapping

| Section | Dominant motion | Contract |
|---|---|---|
| dashboard | gauge/ring fills, hero pulse, card enter | §5.5 meter, §6 static pulse |
| agents | table row enter, add/edit modal, status pulse | §4 rows, §5.1, §5.3 |
| topologies | graph dash flow, pan/zoom, wizard slide | §5.5 graph, §5.1 wizard |
| tunnels | table rows, overflow menu, traffic meters | §4, §5.2, §5.5 |
| cores | install progress, spinner, health pulse | §5.4, §5.5 |
| benchmark | run progress, result reveal, ranking change | §5.5; rank change never animates rows past each other — results fade in place (#93 four-state model) |

## 6. Reduced motion

The `base.css:107-114` blanket guard stays as the floor.
Above it, the contract is substitution, not just removal:

- Status pulse → static dot at full opacity; "live" is
  still readable, and the text state (#77) carries the
  meaning. Local `animation: none` rules that hide the
  signal (`enterprise.css:55`, `index.html:150,998`) are
  replaced by the static equivalent.
- Shimmer → static skeleton block; spinner → static
  ring with the pending label visible (#77), so pending
  is never motion-only.
- Slide/spring entrances → opacity-only at `--dur-fast`,
  or instant where the guard already collapses them.
- Smooth scrolling → auto everywhere, including the two
  `scroll-behavior: smooth` shells (`index.html:88,922`);
  JS scroll and rAF loops check the media query before
  starting, as `app.js:3053,4452` already do in two
  places — that check becomes the shared helper, owned
  by Frontend #1.
- Graph dash flow → static dashed link; direction is
  then carried by the arrowhead/label, not movement.

Acceptance: with reduced motion emulated, every section
shows identical information content to the animated
version in side-by-side screenshots; no state is
distinguishable only by movement.

## 7. RTL direction rules

- Inline-axis slides mirror: wizard forward, drawer
  entry, tab indicator and toast life-bar origin follow
  reading direction. The life bar (`enterprise.css:140`)
  and drawer (`index.html:631`, `translateX(-102%)`) are
  audited per surface: a physical `translateX` that means
  "from inline-start" must flip under `dir=rtl`, written
  with a `[dir="rtl"]` counterpart or logical transform
  origin, never by duplicating keyframes.
- Block-axis motion (`translateY` modal/toast/menu entry)
  never mirrors.
- Data motion never mirrors: graph dash flow, traffic
  direction, gauge sweep and chart time axis keep their
  physical meaning in FA and EN alike (responsive
  standard #109 direction-locked surfaces).
- Skeleton shimmer sweep follows reading direction:
  inline-start → inline-end, so the FA sweep runs
  right-to-left; the single `entShimmer` keyframe gains
  an RTL direction rule instead of a second definition.
- Spinner rotation direction is meaningless and stays
  clockwise in both.

Acceptance: FA and EN screenshot pairs for modal, wizard,
drawer, toast and skeleton show mirrored inline motion
and identical block/data motion.

## 8. Ownership and migration order

Ownership follows #75/#107: Frontend #1 owns tokens,
shared shells and the reduced-motion helper; Frontend #2
owns section-level adoption. UI/UX owns this contract and
visual acceptance; no step merges on grep evidence alone
— each step ends with the screenshot matrix (#71/#74)
for the touched surfaces.

1. Tokens: add `--dur-meter`, `--ease-out`, `--ease-pulse`
   to `tokens.css`; retire overshoot literals. (Frontend #1)
2. Literal sweep: replace literal durations/easings with
   tokens file by file (`enterprise.css`, `index.html`,
   `app.js`, `meshtabs.js`, `quantum-mesh.css`); delete
   `transition: all` ×6 and the duplicate `entSpin`.
   (Frontend #1, then #2 for section files)
3. Surface unification with #107 shell order: modal,
   toast, skeleton single definitions. (Frontend #1)
4. Status pulse consolidation: one keyframe, one duration
   (`2s --ease-pulse`), static reduced-motion equivalent.
   (Frontend #2 per section, #1 for the shared class)
5. JS motion: shared reduced-motion helper, rAF and
   smooth-scroll gating. (Frontend #1)
6. RTL audit pass: drawer, wizard, shimmer direction
   rules with FA/EN screenshot pairs. (Frontend #2,
   UI/UX acceptance)

Acceptance: after each step the §1 audit counts are
re-run and attached to the PR; literal-duration count
strictly decreases and reaches zero at step 2.

## 9. Needs real testing — not claimed here

- Perceived smoothness and jank on low-end hardware,
  especially width-animated meters and backdrop blur
  (`enterprise.css:61,119`) during modal entry.
- Reduced-motion behaviour with real OS settings on
  Windows/macOS/Android, not only emulation.
- Whether the 8-row stagger cap and `--dur` modal entry
  feel right with real data volumes (agents/tunnels
  lists) — screenshot review with seeded fixtures (#71).
- Touch: press feedback timing and drawer gesture
  following on a real 375px device (#109 §9 overlap).
- Vestibular safety of graph dash flow at large topology
  sizes; the fixture decision is D6 in #95.

## 10. Gaps

- No `--dur-meter`/`--ease-out`/`--ease-pulse` tokens yet;
  §3 is the proposal, values are taken from existing
  literals so adoption changes no current timing except
  the retired overshoot.
- Menu/popover entry does not exist as a shared component
  yet (#107); §5.2 times it when it lands.
- JS animation has no shared helper or inventory beyond
  the 8 rAF sites; step 5 creates the helper, a full JS
  motion inventory is out of scope here.
- Print and forced-colors motion behaviour is undefined;
  forced-colors itself is an open gap in #106.
