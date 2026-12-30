# Quantum Panel — Motion Re-audit (Phase 2)

Status: re-audit only, no implementation or visual sign-off claim.
Author: Quantum UI Lead — UI/UX. Evidence was read from merged
`dev` `2fa1edc` by scripted scan of the same eight UI files as
the motion standard (#113): `tokens.css`, `base.css`,
`enterprise.css`, `quantum-mesh.css`, `index.html`, `app.js`,
`meshtabs.js`, `topology.js` under `internal/panel/`. Open PRs
were treated as pending and given no credit. Screenshots remain
0/109; no device, vestibular or reduced-motion OS test is claimed.

## 1. Counts against #113

| Measure | #113 | Now | Evidence |
|---|---:|---:|---|
| `transition:` declarations | 107 | 107 | 57 `enterprise.css`, 40 `index.html`, 5 `tokens.css`, 3 `meshtabs.js`, 1 each `base.css`/`quantum-mesh.css` |
| `animation:` declarations | 77 | 78 | 45 `enterprise.css`, 27 `index.html`, 3 `meshtabs.js`, 2 `quantum-mesh.css`, 1 `base.css` |
| `@keyframes` definitions | 48 | 48 | 28 `enterprise.css`, 15 `index.html`, 2 each `quantum-mesh.css`/`meshtabs.js`, 1 `base.css`; 47 unique names |
| `infinite` animations | 41 | 41 | 29 `enterprise.css`, 11 `index.html`, 1 `quantum-mesh.css` |
| `prefers-reduced-motion` references | 25 | 25 | 15 `enterprise.css`, 6 `index.html`, 2 `app.js`, 1 each `base.css`/`meshtabs.js` |
| `var(--dur…)` token uses | 29 | 29 | 20 `enterprise.css`, 7 `tokens.css`, 2 `index.html`, against 185 declarations |
| `transition: all` | 6 | 6 | 3 `index.html`, 2 `tokens.css`, 1 `base.css` |
| `requestAnimationFrame` sites | 8 | 8 | 7 `app.js`, 1 `meshtabs.js`; WAAPI `.animate()` still 0 |

The surface has not materially moved since #113: one added
`animation:` declaration is the only count change. Existing
tokens remain `--dur-fast: .15s` and `--dur: .25s`
(`tokens.css:87-88`) with `--spring` used 25 times, while the
three contract tokens `--dur-meter`, `--ease-out` and
`--ease-pulse` still occur 0 times. Literal durations still
dominate: `.2s` ×50, `.15s` ×39, `.25s` ×21, `.18s` ×21,
`0.2s` ×7, `.6s` ×7 and a long tail to `3s`. Easing is still
`ease` ×115, `linear` ×20, `ease-in-out` ×19, `ease-out` ×7,
plus literal cubic-beziers including the retired overshoot
`cubic-bezier(.34,1.56,.64,1)` ×2. The §2 grep gate therefore
still fails: literal durations and cubic-beziers outside
`tokens.css` are not zero and `transition: all` is not zero.

## 2. Duplicated systems still ship

- Modal entry: `entPop` (`enterprise.css:66,70`) and
  `mtbModalIn` (`meshtabs.js:526,528`) both remain; the third
  shell still has no unified entry. This follows the modal
  shells and must unify with them, not before them.
- Toast entry: `entSlideIn` (`enterprise.css:120,122`) and
  `toast-in` (`quantum-mesh.css:188,192`) both remain.
- Skeleton: `entShimmer` (`enterprise.css:160,162`) remains
  alongside the mesh skeleton dialect; one shimmer definition
  has not landed.
- Spinner: `@keyframes entSpin` is still defined twice
  (`enterprise.css:168` and `enterprise.css:2715`), with uses
  at `enterprise.css:166,1131,2714`.
- Status pulse: multiple beat/ping/pulse families remain, for
  example `enterprise.css:2694-2695`, `index.html:144,149`,
  `index.html:611-613` and `index.html:994,997`; one keyframe
  at `2s --ease-pulse` has not landed.

Layout-property transitions also remain: sidebar
`transition:width .25s var(--spring)` (`enterprise.css:416`),
meters at `enterprise.css:587,1170`, progress at
`enterprise.css:2021,3006,3377`, stack height at
`enterprise.css:912` and gauge width at `index.html:544`.
Meter/progress width is permitted by #113 §5.5; shell width is
not, and literal `.3s`/`.4s`/`.5s` progress durations remain
outside the token scale.

## 3. Reduced motion and JS motion

The blanket guard remains correct at `base.css:107-114`:
durations collapse, iteration is capped and scroll behaviour
becomes auto. Local rules still mostly remove rather than
substitute: status animation is switched off at
`enterprise.css:55`, toast/modal/life-bar at
`enterprise.css:142`, skeleton/spinner at
`enterprise.css:169`, graph flow at `enterprise.css:185,637`,
and mesh tabs receive a blanket `!important` kill at
`meshtabs.js:762`. A static live dot, static skeleton, pending
label and static dashed link are not yet the systematic
equivalent required by #113 §6.

JS gating is still two local checks, `app.js:3053` and
`app.js:4452`, with no shared helper. Smooth scrolling remains
in CSS at `index.html:88,922` and in nine JS
`behavior:'smooth'` calls, including `app.js:400,2241,2413,
3751,3858,7198,9338,11577`. The eight rAF sites include canvas
and background loops at `app.js:3093,3108,3111,4622,4627,4634`
and row entry at `meshtabs.js:2961`; only part of that motion
is gated by the two media-query checks.

RTL direction is likewise partial. The toast life-bar origin
pattern remains the model, but drawer, wizard, tab indicator
and shimmer sweep have no complete audited `[dir="rtl"]`
counterpart set, while data motion such as graph dash flow
must not mirror. No FA/EN motion screenshot pair exists yet.

## 4. Matrix — six sections × eight checks

Checks: M1 duration tokens, M2 easing tokens/no overshoot,
M3 one surface definition, M4 infinite means live state,
M5 reduced-motion substitution, M6 JS/smooth-scroll gating,
M7 RTL direction, M8 transform/opacity only except meters.

| Section | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | partial | partial | fail | partial | partial |
| agents | partial | partial | fail | partial | partial | partial | partial | partial |
| topologies | partial | partial | partial | partial | partial | partial | partial | partial |
| tunnels | partial | partial | fail | partial | partial | partial | partial | partial |
| cores | partial | partial | partial | partial | partial | partial | partial | partial |
| benchmark | partial | partial | partial | partial | partial | partial | partial | partial |

Denominator 48: **0 pass / 45 partial / 3 fail**. No check
passes outright because the token contract itself is incomplete
in every section. The fails are the duplicate modal/toast
surfaces dominating agents and tunnels, and dashboard JS/smooth
motion that is not systematically gated. This is a code-evidence
score, not a perceived-smoothness or vestibular-safety verdict.

### 4.1 Agent detail drawer motion submatrix (manager verdict 2026-12-29)

Motion of the DD1 agent detail drawer is scored separately with
only the truly applicable checks: denominator **7**, tally
**0 pass / 5 partial / 2 fail of 7**. **7 is never summed with
the main 48 or the migration denominator 6**, and no combined
total is announced. Only the six contractual motion tokens may
be used (`--dur-fast`, `--dur`, `--dur-meter`, `--spring`,
`--ease-out`, `--ease-pulse`); no arbitrary new duration or
curve is created. The governing drawer motion is: panel enter
`transform var(--dur) var(--spring)`, overlay enter
`opacity var(--dur-fast) var(--ease-out)` (the modal-overlay
rule in the motion standard §5.1, not a second overlay timing),
exit `var(--dur-fast) var(--ease-out)` for both, and instant
enter/exit under `prefers-reduced-motion` with no information
loss. The inline-end direction sign is explicit and opposite
the nav drawer: in EN-LTR the panel is anchored inline-end
(right) and starts at `translateX(102%)`; in FA-RTL it is
anchored inline-end (left) and starts at `translateX(-102%)`;
both end at `transform: none`. The nav drawer is inline-start
(`index.html:629-634`) and must not be copied sign-for-sign.

| Check | Score | Merged-`dev` evidence |
|---|---|---|
| M1 duration tokens | partial | `--dur-fast`/`--dur` exist (`tokens.css:87-88`) and the nav panel already moves at the `.25s` value (`index.html:631`), but as a literal; no agent detail drawer exists to consume the tokens |
| M2 easing tokens / no overshoot | fail | `--spring` exists (`tokens.css:120`) but contractual `--ease-out` occurs 0 times in code and the retired overshoot literal remains ×2 |
| M3 one surface definition | fail | no agent detail drawer surface ships; modal/toast entry duplicates in §2 remain and the only drawer motion is the nav drawer |
| M5 reduced-motion substitution | partial | the blanket guard (`base.css:107-114`) collapses durations and the contract makes enter/exit instant, but no drawer, OS reduced-motion run or animated/reduced pair exists |
| M6 JS / smooth-scroll gating | partial | nav open/close is a class toggle inheriting the CSS guard, but there is no shared reduced-motion helper and smooth-scroll calls remain ungated; no drawer JS exists |
| M7 RTL direction | partial | the nav drawer mirror pattern exists (`index.html:631-634`) and the opposite inline-end sign is now explicit above, but no agent detail drawer or FA/EN motion pair exists |
| M8 transform/opacity only | partial | nav panel/overlay already animate `transform`/`opacity` only (`index.html:626-631`) and the contract keeps that rule, but the drawer itself is unimplemented |

M4 (infinite means live state) is excluded with reason, not
scored to fill the matrix: the drawer shell has no infinite
animation; infinite pulse/spinner/shimmer inside it belongs to
the loading/feedback and status-badge submatrices, and scoring
it here would double-count. If a future shell adds an infinite
animation, M4 returns only with a fresh verdict and an explicit
new denominator. The Agents row of the main matrix may not pass
until all seven checks pass with merged Frontend #1
implementation, QA verification with real animated/reduced and
FA/EN evidence, and the real defined agent detail drawer
screenshot (screenshots 0/109, no sign-off; a still screenshot
alone does not prove motion). Fixes ride MQ1/MQ3/MQ5/MQ7/MQ8;
no new queue denominator is created. Textual staleness absorbed
here: the motion standard §3 says "two are added" while its own
table adds three tokens (`--dur-meter`, `--ease-out`,
`--ease-pulse`) to the three existing ones for the six-token
contract; the table governs.

## 5. Migration steps re-scored

Against #113 §8, denominator 6: **0 closed / 2 partial / 4 open**.

| Step | State | Reason |
|---|---|---|
| 1 tokens | open | `--dur-meter`/`--ease-out`/`--ease-pulse` occur 0 times; overshoot ×2 remains |
| 2 literal sweep | open | 185 declarations, 29 duration-token uses, `transition: all` ×6, duplicate `entSpin` |
| 3 surface unification | open | modal, toast and skeleton duplicates in §2 remain |
| 4 pulse consolidation | open | multiple pulse families remain; no static equivalent system |
| 5 JS motion | partial | two local reduced-motion checks exist, but no shared helper or full gating |
| 6 RTL audit | partial | life-bar pattern exists; drawer/wizard/shimmer pairs are not complete |

## 6. Fix queue

| ID | Fix | Owner |
|---|---|---|
| MQ1 | Add `--dur-meter`, `--ease-out`, `--ease-pulse`; retire overshoot literals | Frontend #1 |
| MQ2 | Literal duration/easing sweep file by file; delete `transition: all` ×6 and duplicate `entSpin` | Frontend #1, then #2 |
| MQ3 | Unify modal, toast and skeleton entry/shimmer with their shells | Frontend #1 |
| MQ4 | Consolidate status pulse to one keyframe/duration with static reduced-motion equivalent | Frontend #1 shared, #2 sections |
| MQ5 | Shared reduced-motion helper; gate rAF loops and every smooth-scroll call | Frontend #1 |
| MQ6 | Replace shell width transition; keep meter width only where #113 permits it, tokenised | Frontend #1/#2 |
| MQ7 | RTL counterparts for drawer, wizard, tab indicator and shimmer; never mirror data motion | Frontend #2, UI/UX acceptance |
| MQ8 | Re-run §1 counts in each migration PR and attach screenshot pairs for touched surfaces | Frontend #1/#2, QA verify |

## 7. QA plan — real testing still required

QA verifies only: reduced-motion emulation plus real OS
settings on Windows/macOS/Android; side-by-side animated and
reduced screenshots proving identical information; FA/EN pairs
for modal, wizard, drawer, toast and skeleton; keyboard pass
proving input never waits on animation; low-end device jank
check for meters, backdrop blur and graph dash flow; 375px
touch press/drawer timing. Until those run, screenshots stay
0/109 and there is no visual sign-off.

Related: [motion standard](motion-standard.md),
[accessibility standard](accessibility-standard.md),
[loading skeleton standard](loading-skeleton-standard.md).
