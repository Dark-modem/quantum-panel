# Motion token process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (motion standard, token verdict, text, and
visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document defines how
a motion token — a duration or easing value — is proposed, changed, verified
under reduced motion, and retired. It adds no token, changes no code, and
claims no section acceptance or sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [motion standard](motion-standard.md),
[design standard](design-standard.md),
[accessibility standard](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The motion
standard is the timing authority; this document is the change path that
feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Token name, value, purpose, reduced-motion verdict, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires `tokens.css` | QA |
| Token wiring, shared shells, reduced-motion helper, pilot, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning of a live/pending state that motion signals | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own motion-token change. Design tokens
(`--dur-*`, `--ease-*`, `--spring`) are UI/UX-owned; credential and server
tokens are DevOps-owned, and the two meanings are never merged in one
record. QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- `internal/panel/tokens.css` defines exactly three motion tokens:
  `--dur-fast: .15s` (line 87), `--dur: .25s` (line 88), and
  `--spring: cubic-bezier(.32, .72, 0, 1)` (line 120). The motion standard
  contract names six; `--dur-meter`, `--ease-out`, and `--ease-pulse` are
  not defined on merged `dev`, so meter fills, fades, and pulses still run
  on literal values outside the token file.
- Literal durations and easings still ship beside the tokens, including
  inside `tokens.css` itself (`.2s ease` at line 196, `transition: all`
  with a literal curve at lines 388 and 414) and in `base.css`
  (`transition: all 0.2s ease` at line 51, a `1.6s` draw animation at
  line 33). A literal outside the token contract is migration debt, never
  a second source.
- The reduced-motion floor exists: `base.css:107-114` collapses animation
  and transition duration under `prefers-reduced-motion: reduce`. The
  substitution contract above that floor — static pulse, static skeleton,
  pending label without motion — is not uniformly wired, and JS motion has
  no shared reduced-motion helper on merged `dev`.
- No `--ease-*` family exists yet, so easing has one named curve
  (`--spring`) and every other curve is a literal or a keyword.

None of this is a smoothness claim. No frame-rate, jank, or perceived-timing
budget is invented here; timing binds only after QA measurement on a
declared device profile, and vestibular safety is verified with real OS
reduced-motion settings, not emulation alone.

## 3. When a motion-token change may be proposed

A new duration or easing is the last resort, not the first. The proposal
record proves all four points before any value lands:

1. **A named gap.** The exact surface and state change that no existing
   token times correctly is named, with the section where it fails. "Feels
   nicer" is not a gap; motion explains a change or it is removed.
2. **Existing tokens cannot cover it.** `--dur-fast`, `--dur`, and
   `--spring` were tried first and the failure is shown in FA and EN
   separately. A value between `--dur` and a meter duration resolves to
   the nearer token by purpose, not by number.
3. **Reduced-motion equivalent is designed first.** Every proposal states
   its static or opacity-only substitute before its animated form is
   reviewed. A token whose meaning disappears under reduced motion is
   rejected, however good it looks animated.
4. **Call-site denominator is declared.** Added or changed tokens state
   how many literal sites they replace, per file, so the literal count
   strictly decreases. No token is added silently beside the literals it
   was meant to retire.

Per-section durations, component-local curves, and `transition: all` are
not contribution sources. Every motion value is defined once in
`tokens.css` and referenced by `var()`.

## 4. Token contract for changes

- **One definition:** each duration and easing is defined once in
  `tokens.css` with a purpose name (`--dur-fast`, `--dur`, `--dur-meter`,
  `--spring`, `--ease-out`, `--ease-pulse` per the motion standard). No
  component re-declares a curve, and no section ships its own scale.
- **Purpose, not value:** a token is chosen by what moves — hover/focus,
  surface enter, meter fill, fade, pulse — never by matching a literal
  number. Renaming a token is a breaking change with a declared call-site
  denominator; repurposing an existing name to a new meaning is forbidden.
- **Enter/exit asymmetry holds:** exit uses `--dur-fast` with the fade
  easing regardless of enter duration. A change that makes exit slower
  than enter needs its own verdict.
- **Named properties only:** transitions name their properties; a change
  that introduces `transition: all` is rejected, because a future property
  change must not start animating silently.
- **Infinite means live:** a looping animation signals a live state and
  stops when the state stops. A new infinite animation without a Backend
  live-state meaning and a static equivalent is rejected.

## 5. Reduced-motion contract

- **The floor stays:** the `base.css:107-114` blanket guard is never
  weakened by a token change. New tokens inherit it automatically; a
  change that needs an exception to the guard is a manager verdict, not a
  token tweak.
- **Substitution, not removal:** status pulse becomes a static dot at full
  opacity with the text state carrying meaning; shimmer becomes a static
  skeleton block; spinner becomes a static ring with the pending label
  visible; slide/spring entrances become opacity-only at `--dur-fast` or
  instant; graph dash flow becomes a static dashed link whose direction
  is carried by arrowhead or label.
- **JS checks before starting:** smooth scrolling and `requestAnimationFrame`
  loops consult the shared reduced-motion helper owned by Frontend #1
  before starting. A JS animation that cannot be gated does not ship.
- **Identical information:** with reduced motion on, every section shows
  the same information content as the animated version. No state is
  distinguishable only by movement, in either language.

## 6. RTL direction contract

- Inline-axis motion mirrors with reading direction: wizard forward,
  drawer entry, tab indicator, toast life-bar origin, and skeleton shimmer
  sweep run inline-start to inline-end in FA and EN alike, written with a
  `[dir="rtl"]` counterpart or logical origin, never duplicated keyframes.
- Block-axis motion (modal, toast, and menu entry on `translateY`) never
  mirrors. Data motion never mirrors: graph dash flow, traffic direction,
  gauge sweep, and chart time axis keep their physical meaning in both
  languages. Spinner rotation stays clockwise in both.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created. `tuNoVitals` is
  added only with the approved #200 text, and the 29 dead keys are removed
  only after proving no consumption, with tests. Motion work never
  introduces a second copy path; the text state, not the pulse, carries
  meaning under reduced motion; 0 of 62 keys are wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end detail
  drawer for agent detail, with no separate detail page and dialog only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  Drawer entry timing follows this process; the decision is not an
  implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No motion-token
  change waives either, focus is never animated in late, and no section
  passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand;
  rank and row order never animate past each other. No stale threshold is
  invented under D3/D12/Q1; Backend owns that evidence, and a pulse never
  implies a freshness threshold.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 token inventory, one definition
in `tokens.css`; C3 literal sweep, no `transition: all`; C4 reduced-motion
substitution above the floor; C5 JS motion gating; C6 RTL direction rules;
C7 P0 gate; C8 screenshot evidence in both languages.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes everywhere
because it is shared; the token inventory is partial everywhere because
only three of the six contract tokens are defined on merged `dev`; the
literal sweep is partial because literal durations, curves, and
`transition: all` still ship beside the tokens; reduced-motion is partial
because the blanket floor exists but substitution is uneven and JS motion
has no shared helper; RTL is partial because direction rules are recorded
but not verified per surface; the P0 gate and screenshot evidence fail
everywhere at **0/108**. No section acceptance, compliance, or sign-off is
claimed.

## 9. Queue MTP1–MTP10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| MTP1 | Record the motion-token change template: gap, substitute, denominator | UI/UX | Merged record used by the next token PR |
| MTP2 | Define `--dur-meter`, `--ease-out`, `--ease-pulse` in `tokens.css` | Frontend #1 | Six-token inventory on merged `dev` |
| MTP3 | Literal sweep: durations and curves to tokens, `transition: all` to zero | Frontend #1, Frontend #2 own sections | Declared denominator, grep proof per file |
| MTP4 | Reduced-motion substitution: pulse, shimmer, spinner, slide, dash | Frontend #1 shared, Frontend #2 own sections | FA/EN reduced-motion run record, QA verified |
| MTP5 | Shared JS reduced-motion helper; gate scroll and rAF loops | Frontend #1 | Inventory of gated call sites |
| MTP6 | RTL direction pass: drawer, wizard, shimmer, life-bar | Frontend #2, UI/UX acceptance | FA/EN screenshot pairs |
| MTP7 | Retire the overshoot curve to `--spring` with call-site proof | Frontend #1 | Grep proof on merged tree |
| MTP8 | Real-OS reduced-motion verification, not emulation only | QA | Run record per OS, declared profile |
| MTP9 | Close both P0 gates before any section motion acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| MTP10 | Screenshot evidence FA/EN at the frozen seed, then sign-off review | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A motion token is retired only with a recorded verdict, a declared
call-site denominator for every `var()` reference, scripted proof of no
remaining consumption on the merged tree, and its reduced-motion substitute
removed or repointed in the same change. A retired curve is never left as a
literal at its old call sites. No retirement duration is invented; an
unknown consumer blocks removal, and rollback is the exact merge SHA.
