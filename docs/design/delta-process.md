# Delta process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (delta and change presentation,
delta variants, direction and sign wording behaviour, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that shows an operator a change between two
readings — trend pills, signed differences, percentage change,
up/down arrows, sparklines read as movement, and the unknown,
zero, loading, and failed forms of each — and how that change
is signed, based, and named. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Delta presentation, direction wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared delta treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Baseline, window, threshold and good-direction semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a delta compares, its baseline and window, and which direction
is good for that metric; UI/UX states how that change is
signed, coloured, and named. Neither may invent the other's
half: a delta never states a baseline, window, freshness, or
importance Backend did not publish, and no good/bad judgement
is derived from an arrow, a colour, or a guess — latency
falling and throughput falling are opposite news, and only
Backend semantics say which.

## 2. Deltas on merged `dev` today

No delta component ships, and change meaning is rebuilt per
surface in competing dialects. The word `delta` appears
exactly once in the examined panel files, in a comment about
the counter difference between two polls (`app.js:12395`);
`increase` and `decrease` appear nowhere. The one named trend
dialect is dead CSS: `.stat-pill-badge` with `.trend-up` and
`.trend-down` variants is defined in the token file
(`tokens.css:429-455`) and used by no markup and no script,
its up state coloured `--tx` and its down state `--dim` —
neither the `--ok`/`--er` status pair the token file reserves
for status (`tokens.css:8`, `105-108`) nor a declared neutral
— and its glyph sized 11px (`tokens.css:452-455`), below the
declared icon scale. A change pill can therefore ship by
wiring dead CSS whose direction, goodness, and baseline were
never decided.

The arrows that do ship mean something else. `↑` and `↓`
appear 23 times each and every use is traffic direction, not
change: received versus sent rates (`app.js:1657`, `3326`,
`8633`), wire and payload column heads (`mesh.js:1295-1296`),
and sort order in the mesh shell (`quantum-mesh.css:141-142`).
Their colours are series colours, `.tv-dn` in `--info` and
`.tv-up` in `--sc` (`enterprise.css:720`), so the same glyph
already carries direction-of-flow and sort meanings; a third
meaning, increase versus decrease, would be read against both.
No signed-delta formatter exists: precision is chosen at each
`toFixed` call site (67 in `app.js` alone), no call site
declares a sign rule, a percentage-change denominator, or a
zero-change form, and no surface states "unchanged" in words.

Movement is also implied without a delta at all. Fleet and
dashboard sparklines are `aria-hidden` drawings
(`app.js:9122`) sampled live from dashboard open with no host
history behind them (`app.js:12183`), so slope invites a
better/worse reading that no baseline, window, or word
supports. Comparison windows exist as controls — the fixed
7D/30D traffic range (`index.html:1654-1655`, D10) and a
1/6/24-hour history window (`index.html:3313`) — but no
surface states a change against either window, and the only
baseline wording in the panel is alert help text, "the first
reading after a restart is only a baseline"
(`index.html:3328`). `forced-colors` appears nowhere in the
examined panel files, so a delta whose direction or goodness
is carried by arrow tint or pill colour alone has no
system-colour survival story.

## 3. The delta contract

- **A delta must earn its comparison.** Content is presented
  as a delta only when both readings are real,
  Backend-published content and a manager verdict records why
  the change, its baseline, and its window are shown. A delta
  never creates a baseline, window, freshness, or importance
  Backend did not publish, never substitutes for a value,
  label, state, or empty state, and operational status is
  never carried by a delta alone. Inventing a delta dialect,
  arrow meaning, or sign rule per section is forbidden; an
  unknown change is never presented as zero change, and a
  measured zero change is never presented as unknown.
- **One family, named variants, declared semantics.** A delta
  is exactly one of: absolute delta (signed difference in the
  metric's unit); percentage delta (signed change with its
  denominator); trend pill (direction beside its value);
  sparkline delta (movement with its stated window); or
  unchanged (measured zero change, in words). Each variant
  has one class or utility, defined once, and states its
  baseline, window, sign rule, and unknown form in the same
  declaration. The dead `.stat-pill-badge` dialect is adopted
  by verdict or retired, never wired as found.
- **Direction, sign, and goodness are declared, not local.**
  Every delta states its sign convention, its decimal places
  or significant figures, and its rounding rule in the variant
  declaration; the same comparison signs and rounds the same
  way on every surface. Which direction is good is Backend
  semantics per metric, stated in the same declaration;
  colour follows that declaration — status colour only where
  Backend declares the direction good or bad, neutral
  otherwise — and never the arrow alone. Copying a delta
  copies the exact published readings and baseline, never the
  rounded display text alone where they differ.
- **Baseline, window, and freshness are stated in words.**
  Where a delta qualifies a measurement, its baseline
  reading, comparison window, denominator, source, and age
  are reachable in words in the same place in every dialect;
  a percentage delta always states its denominator, and a
  sparkline delta always states the window it was sampled
  over, including when sampling began at page open. Empty,
  loading, unknown, and failed deltas keep a named state in
  words — never a bare dash, a flat arrow, blank, a previous
  delta presented as current, or a fake zero. State text
  follows the single copy system in section 7.
- **Glyph and colour come from tokens only.** Delta text is
  set from the declared delta token at or above the 12px
  floor, in the one colour the variant declares, with tabular
  numerals declared once for the family, and contrast proven
  in light and dark. The direction glyph is one declared
  glyph at a declared icon size, distinct in words from the
  traffic-direction and sort arrows; literal sizes, 11px
  glyphs, and size-named utilities are retired; direction and
  goodness are never carried by glyph, tint, or colour alone.
- **A delta survives every width.** A delta wraps, shrinks by
  its declared rule, or moves with its value by default;
  hiding, clamping, or ellipsising a delta at a narrow width
  is a named variant behaviour with a keyboard- and
  touch-reachable path to the complete comparison, never
  hover-only, and never on a baseline, window, or consequence
  statement. A delta present at 1440px is reachable at 375px.
- **Direction and deltas stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the delta stays with its value, unit,
  and baseline in both directions, Latin identifiers, units,
  and numbers stay isolated in `<bdi>` under Q4, the sign
  stays attached to its number, and no mirroring reverses
  what an increase, a decrease, or a trend means.
- **Deltas keep their identity and actions.** Each delta is
  named by its metric in words, direction and goodness are
  stated beside it and never by colour alone, and any action
  inside or beside a delta — open, compare, retry — is a real
  control keeping the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). A non-interactive
  delta takes no tab stop; a live-updating delta announces by
  the declared rule, never on every refresh tick, and a
  direction flip is announced in words, not by colour change
  alone.
- **Size and survival are declared.** A delta wraps with its
  container without clipping its value, baseline, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and declares its measure, clamp, or
  shrink rule in the same declaration as its variant. In
  forced-colors, direction and goodness survive in system
  colours and words; under reduced-motion, delta entry,
  count-up, or direction-flip transitions still without
  implying a change that did not happen.

## 4. Proposal gate

Every delta change is one record naming: the change class
(add, re-variant, re-base, re-window, re-sign, re-word,
re-size, restyle, remove); why a value, caption, chart, or
prose cannot carry the comparison as well; the metric,
baseline, window, denominator, and good-direction semantics
as published by Backend, including what zero change and
unknown change each mean; the variant and its sign and
rounding rule; the surfaces and sections affected; the delta
and call-site denominator counted on merged `dev` before the
change, script-injected markup included; delta, unchanged,
and unknown wording in FA and EN; narrow-width and
full-comparison-path behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a delta to fake movement,
hide an unknown behind zero change, or carry state is
forbidden. No baseline, window, or eligibility is invented
here; an unproven delta stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Delta proof, every change

Proof is per surface, never per delta in isolation, in FA and
EN, light and dark.

- Every delta actually takes effect with its declared variant
  and semantics: the declared baseline, window, sign rule,
  and unknown form are present at that call site, verified in
  the rendered layout, not assumed from the class name.
- The delta is announced with its metric; direction, goodness,
  baseline, window, and freshness read in words, and empty,
  loading, unknown, unchanged, and failed states are named,
  never a stale delta, a flat arrow, or a fake zero.
- Visual, DOM, tab, and assistive order agree in both
  directions; the delta stays with its value and baseline and
  no increase or decrease is silently reversed by mirroring.
- At 1440/1024/768/375 and 200% zoom, no delta, baseline, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, narrow-width deltas keep their full-comparison
  path, and actions keep the 32/44 floors.
- Direction and goodness read from words beside the number;
  removing colour, glyph, and pill tint loses no information,
  and digits do not jitter on refresh.
- Focus survives update and re-render; copying a delta yields
  the exact published readings and baseline by keyboard,
  touch, and pointer alike.
- In forced-colors, no direction or goodness signal was
  secretly carried by colour or tint; under reduced-motion,
  delta transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never delta acceptance, and code reading alone never
passes a baseline or unknown-state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and sign rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared delta
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, sign rule, and
   parity change together, never the surface now and parity
   later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect or formatter needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Delta unknown, unchanged, and
  state text follow the same rule; no delta state is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Deltas inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No delta change waives either gate; a destructive
  action beside a delta still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand; D10 keeps the traffic range fixed at
  7d/30d, so no delta invents a comparison window beside it.
  No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no delta calls a surface fresh,
  stale, online, or offline from an invented age, and no
  bulk-selection delta pattern is introduced under D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one delta score. A delta change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
direction, sign, and goodness declared, C4 baseline, window,
and named states stated, C5 direction and deltas honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, direction and sign,
baseline and named states, direction parity, and
keyboard/touch/RTL/forced-colors are partial because no delta
component ships, the one trend dialect is dead CSS in
`tokens.css:429-455` with undecided colour semantics, the
shipped arrows mean traffic direction and sort order rather
than change, sparklines imply movement with no stated window
or word, and no forced-colors layer exists, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DLT1 | Manager verdict adopting this delta process | Manager, UI/UX |
| DLT2 | One delta family, named variants and semantics; adopt or retire dead trend CSS | Frontend #1, UI/UX |
| DLT3 | Direction, sign, rounding, and good-direction declared once | Frontend #1, Backend |
| DLT4 | Baseline, window, denominator, and freshness in words | Frontend #1, QA |
| DLT5 | Unknown, unchanged, loading, and failed delta states named | Frontend #2, Backend |
| DLT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DLT7 | Narrow-width survival, full-comparison path, focus survival | Frontend #1, QA |
| DLT8 | Delta state text in FA/EN, one copy system | UI/UX, Frontend #2 |
| DLT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DLT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next trend pill, signed difference,
percentage change, sparkline, or comparison-window change so
variant, baseline, sign, and unknown-state wording apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
