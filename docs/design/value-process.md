# Value process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (value presentation, value
variants, precision and unit wording behaviour, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that shows an operator a measured, counted,
derived, or identifying value — KPI and hero numbers, stat
and ring values, detail-row values, table-cell values,
identifiers, ratios and proportions, and the unknown, zero,
loading, and failed forms of each — and how that value is
formatted, rounded, and named. It changes no surface,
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
| Value presentation, precision wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared value treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a value measures, its unit, its denominator, its precision,
and what a limit means; UI/UX states how that value is
presented, rounded, and named. Neither may invent the other's
half: a value never states a unit, denominator, freshness, or
importance Backend did not publish, and no threshold,
eligibility, or priority rule is derived from large type, a
local formatter, or a guess.

## 2. Values on merged `dev` today

No value component ships, and value meaning is rebuilt per
surface in competing dialects. The examined panel files carry
no `<output>` and no `<data>` element at all, while `-val`
appears 87 times as local classes, not one family: `.kpi-val`
is literal 24px in the page shell (`index.html:245`) and a
`clamp()` in the traffic column (`index.html:307`);
`.hero-val` is 26px (`index.html:273`); `.dkpi-val` and
`.mc-val` read `--fs-h2` (`enterprise.css:2730`, `3212`);
`.hc-val` reads `--fs-h1` (`enterprise.css:3247`);
`.ring-val` reads `--fs-h4` (`enterprise.css:3231`);
`.wd-stat-val` is declared twice, 18px (`index.html:811`)
then 26px with gradient text (`index.html:909`); the mesh
shell invents `.kval` at 1.45rem (`quantum-mesh.css:106`);
and detail and gauge values are 13px and 12px
(`index.html:582`, `344`). The same measured number ships as
a KPI, hero, ring, stat, or detail value depending on the
section, and its value nature is carried by size and weight
alone.

Formatting is local and uneven. `toFixed` appears 133 times
with the precision chosen at each call site, `toLocaleString`
13 times — some with no locale argument at all
(`app.js:5823`, `6186`) — and `Intl.NumberFormat` exactly
once (`app.js:8306`), so grouping, decimals, and unit wording
are decided per surface, not by rule. Two byte formatters
disagree about the unknown: `fmtBytes` and `fmtRate` return
`N/A` for a missing input (`app.js:2564`, `2571`), while
`formatBytes` returns `0 B` for missing or non-positive input
(`app.js:7635`), presenting an unknown as a measured zero;
`|| 0` fallbacks appear 52 times in the scripts, each one a
place where absence can silently become zero. The unknown
itself has competing spellings — a bare `—` at most call
sites (`app.js:1470`, `1751`, `3131`), the `N/A` constant
(`app.js:2563`), lowercase `n/a` in a history summary
(`app.js:5507`), and blank — with no rule for which means
unknown, not applicable, or not yet loaded, and none of them
named in words for assistive technology.

Survival and direction drift locally. Tabular numerals are
declared 71 times but class by class
(`tokens.css:16`, `163`; `index.html:515`, `1114`), so a new
value dialect can ship proportional digits that jitter on
refresh; `<bdi>` isolation exists 115 times (Q4) beside
values that rely on `unicode-bidi` utilities instead
(`quantum-mesh.css:106`, `387`). Many value dialects are
`white-space:nowrap` (`enterprise.css:2730`, `3212`, `3231`),
so a long value at a narrow width or 200% zoom has no declared
wrap, shrink, or full-value path. Loading hides values behind
a dashboard-only treatment (`enterprise.css:494`), and
`forced-colors` appears nowhere in the examined panel files,
so a value whose state is carried by gradient text, tint, or
colour alone — `.kpi.ok .kval`, `.kpi.err .kval`
(`quantum-mesh.css:109-110`) — has no system-colour survival
story.

## 3. The value contract

- **A value must earn its number.** Content is presented as a
  value only when it is real, Backend-published content and a
  manager verdict records why it is shown at that precision,
  unit, and prominence. A value never creates a measurement,
  denominator, freshness, or importance Backend did not
  publish, never substitutes for a label, state, or empty
  state, and operational status is never carried by a value
  alone. Inventing a value dialect or formatter per section is
  forbidden; an unknown is never presented as zero, and a
  measured zero is never presented as unknown.
- **One family, named variants, declared semantics.** A value
  is exactly one of: headline value (the one number a card
  leads with); stat value (one of a named set); detail value
  (the answer in a key/value row); cell value (inside a
  table); identifier value (host, address, port, name); or
  proportion value (a part with its denominator). Each variant
  has one class or utility, defined once, and states its
  precision, unit, and unknown form in the same declaration.
- **Precision and rounding are declared, not local.** Every
  value states its unit, its decimal places or significant
  figures, and its rounding rule in the variant declaration;
  the same measurement rounds the same way on every surface,
  grouping follows the declared FA/EN locale rule, and a
  rounded value never implies precision Backend did not
  publish. Copying a value copies the exact published value,
  never the rounded display text alone where they differ.
- **Unit, denominator, and freshness are stated in words.**
  Where a value qualifies a measurement, its unit, range or
  window, denominator, source, and age are reachable in words
  in the same place in every dialect; a proportion always
  states its denominator, and a rate always states its
  per-second or window basis. Empty, loading, unknown, and
  failed values keep a named state in words — never a bare
  dash, `N/A`, blank, previous value presented as current,
  or a fake zero. State text follows the single copy system
  in section 7.
- **Type and colour come from tokens only.** Value text is set
  from the declared value token at or above the 12px floor,
  in the one colour the variant declares, with tabular
  numerals declared once for the family, and contrast proven
  in light and dark. Literal sizes, gradient text, half-pixel
  sizes, and size-named utilities are retired; hierarchy and
  state are never carried by size, tint, or colour alone.
- **A value survives every width.** A value wraps, shrinks by
  its declared rule, or moves with its label by default;
  hiding, clamping, or ellipsising a value at a narrow width
  is a named variant behaviour with a keyboard- and
  touch-reachable path to the complete value, never
  hover-only, and never on a unit, denominator, or consequence
  statement. A value present at 1440px is reachable at 375px.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the value stays with its label and unit
  in both directions, Latin identifiers, units, and numbers
  stay isolated in `<bdi>` under Q4, and no mirroring
  separates a value from what it measures or reverses what a
  range, ratio, or trend means.
- **Values keep their identity and actions.** Each value is
  named by its label in words, state and freshness are stated
  beside it and never by colour alone, and any action inside
  or beside a value — copy, open, retry — is a real control
  keeping the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). A non-interactive
  value takes no tab stop; a live-updating value announces by
  the declared rule, never on every refresh tick.
- **Size and survival are declared.** A value wraps with its
  container without clipping its label, unit, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and declares its measure, clamp, or
  shrink rule in the same declaration as its variant. In
  forced-colors, value hierarchy and state survive in system
  colours and words; under reduced-motion, value entry,
  count-up, or update transitions still without implying a
  measurement change that did not happen.

## 4. Proposal gate

Every value change is one record naming: the change class
(add, re-variant, re-format, re-round, re-word, re-size,
restyle, remove); why a label, caption, chart, or prose cannot
carry the measurement as well; the measurement, unit,
denominator, precision, and freshness semantics as published
by Backend, including what zero and unknown each mean; the
variant and its formatting rule; the surfaces and sections
affected; the value and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; value and unknown wording in FA and EN;
narrow-width and full-value-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
value to fake data, hide an unknown behind zero, or carry
state is forbidden. No measurement, unit, or eligibility is
invented here; an unproven value stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Value proof, every change

Proof is per surface, never per value in isolation, in FA and
EN, light and dark.

- Every value actually takes effect with its declared variant
  and semantics: the declared precision, unit, and unknown
  form are present at that call site, verified in the
  rendered layout, not assumed from the class name.
- The value is announced with its label; unit, denominator,
  and freshness read in words, and empty, loading, unknown,
  and failed states are named, never a stale value, a bare
  dash, or a fake zero.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value stays with its label and unit and no
  range or ratio is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no value, label, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, narrow-width values keep their full-value path, and
  actions keep the 32/44 floors.
- Value hierarchy and state read from words beside the
  number; removing colour, gradient, and large type loses no
  information, and digits do not jitter on refresh.
- Focus survives update and re-render; copying a value yields
  the exact published value by keyboard, touch, and pointer
  alike.
- In forced-colors, no hierarchy or state signal was secretly
  carried by colour or tint; under reduced-motion, value
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never value acceptance, and code reading alone never
passes a precision or unknown-state item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and formatting rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared value
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, formatting, and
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
  of 62 keys are wired today. Value unknown, empty, and state
  text follow the same rule; no value state is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Values inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No value change waives either gate; a destructive
  action beside a value still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no value calls a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection value pattern is introduced under D1.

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
one value score. A value change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
precision, rounding, and formatting declared, C4 unit,
denominator, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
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
the only pass; family and semantics, precision and formatting,
unit and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because values
are rebuilt per surface as `.kpi-val`, `.hero-val`, ring and
stat dialects, and a mesh `.kval` with no value semantics,
precision is chosen at 133 `toFixed` call sites, an unknown
can ship as `0 B` or a bare dash, sizes and nowrap behaviour
drift by dialect, and no forced-colors layer exists, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| VAL1 | Manager verdict adopting this value process | Manager, UI/UX |
| VAL2 | One value family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| VAL3 | Precision, rounding, and locale formatting declared once | Frontend #1, Backend |
| VAL4 | Unit, denominator, window, and freshness in words | Frontend #1, QA |
| VAL5 | Unknown, zero, loading, and failed value states named | Frontend #2, Backend |
| VAL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| VAL7 | Narrow-width survival, full-value path, focus survival | Frontend #1, QA |
| VAL8 | Value state text in FA/EN, one copy system | UI/UX, Frontend #2 |
| VAL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| VAL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next KPI value, stat value, detail
value, identifier, or proportion change so variant, precision,
unit, and unknown-state wording apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
