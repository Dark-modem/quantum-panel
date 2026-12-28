# Percent process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (percent presentation, percent
variants, denominator and precision wording behaviour, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every percentage an operator reads — utilisation and quota
percents, share and weight percents, loss and uptime percents,
install and job progress percents, the bar, ring, and gauge
that draw them, and the unknown, zero, over-range, loading,
and failed forms of each. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Percent presentation, denominator wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared percent treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Numerator, denominator, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
numerator, the denominator, the window, and what a limit or
threshold means; UI/UX states how the percentage is presented,
rounded, and named. Neither may invent the other's half: a
percent never states a whole, freshness, or importance Backend
did not publish, and no warn or error threshold is derived
from a local comparison, a bar colour, or a guess.

## 2. Percents on merged `dev` today

No percent component ships, and percent meaning is rebuilt per
surface in competing dialects. The word `percent` appears 30
times across the examined panel files, almost all as data
field names (`cpu_percent`, `resolved_percent`,
`weight_pct`), while the displayed sign is glued on locally:
`+ '%'` appears 32 times in the scripts, each call site
deciding its own precision — `Math.round(pct) + '%'` on the
dashboard gauge (`app.js:3469`), `num(v, 1) + '%'` in the two
copied `pct()` helpers (`meshtabs.js:368`, `mesh.js:422`),
`(packet_loss || 0).toFixed(0) + '%'` in the doctor
(`app.js:8361`), `(Math.round(tn.weight_pct * 10) / 10) + '%'`
in a tunnel cell (`meshtabs.js:3245`), and a one-decimal
uptime share in topology (`topology.js:1230`). The same share
therefore reads as an integer in one section and with a
decimal in another, and no formatter is shared. The Persian
percent sign `٪` and the word `درصد` appear nowhere in the
examined files, so FA text carries the Latin `%` glued to the
number with no declared sign, spacing, or direction rule.

The denominator is usually hidden and sometimes invented. A
gauge percent names no whole beside it (`app.js:3463-3469`);
the mesh aggregate even sums per-agent CPU percents into a
`%` total (`mesh.js:663`), a percentage of nothing; quota
percent clamps at 100 before display (`app.js:8691`), so an
over-quota tunnel and an exactly-full one read alike; and the
install percent is clamped to 99 while a job runs
(`meshtabs.js:3175`), an honest guard with no declared rule
behind it. Where the whole is stated it is local prose —
`{0}% full` for connection tracking (`app.js:5825`), received
over sent beside loss (`app.js:8361`), healthy and faulty
counts beside uptime (`topology.js:1242-1249`) — so one
percent carries its denominator in words and its neighbour
does not. An unknown percent collapses to a bare `—`
(`app.js:3469`, `meshtabs.js:3064`) or a zero-width bar
(`meshtabs.js:3063`), never a named unknown state, and a
measured zero and an unread value can draw the same empty
meter.

Thresholds and drawing drift locally. The dashboard gauge
turns warn at 75 and error at 90 (`app.js:3467`), the mesh
meter at 70 and 90 (`mesh.js:648`), connection tracking at 70
and 90 with an extra capacity condition (`app.js:5824`), and
the quota and speed meters at 90 and 95 (`app.js:8694`,
`8705`) — five local verdicts about when a percent is bad,
none published as Backend semantics. The drawing is equally
local: bars and meters are `aria-hidden` decoration
(`app.js:8632`, `8700`) with a minimum 2% fill that draws a
value that is not there (`mesh.js:649`), rings carry the
percent as `stroke-dasharray` (`meshtabs.js:3066`), and
exactly one surface, engine install, declares
`role="progressbar"` with `aria-valuenow`
(`meshtabs.js:3201`); there is no `<progress>` and no
`<meter>` anywhere. `forced-colors` appears nowhere in the
examined panel files, so a percent whose state is carried by
bar tint or ring colour alone has no system-colour survival
story.

## 3. The percent contract

- **A percent must earn its whole.** A percentage is shown
  only when Backend publishes both the part and the whole it
  is a part of, and a manager verdict records why a percent
  serves the operator better than the two counts. A percent
  never creates a denominator, window, freshness, or
  importance Backend did not publish, never substitutes for a
  label, state, or empty state, and operational status is
  never carried by a percent, bar, or ring alone. Summing
  percents, averaging percents without their wholes, and
  presenting an unknown as 0% or a measured zero as unknown
  are forbidden.
- **One family, named variants, declared semantics.** A
  percent is exactly one of: utilisation percent (part of a
  published capacity); quota percent (part of a published
  allowance); share percent (part of a published set or
  total); quality percent (loss, success, or uptime over a
  published sample); progress percent (part of a published
  job); or input percent (a limit the operator sets). Each
  variant has one class or utility, defined once, and states
  its denominator, precision, and unknown form in the same
  declaration.
- **Denominator, window, and freshness are stated in words.**
  Every percent states, in the same place in every dialect,
  what the whole is — capacity, quota, sample count, set
  size, or job — plus the window or sample it was measured
  over, its source, and its age where it qualifies a
  measurement. Empty, loading, unknown, and failed percents
  keep a named state in words — never a bare dash, blank,
  previous percent presented as current, or a fake 0%. State
  text follows the single copy system in section 7.
- **Precision, rounding, and range are declared, not local.**
  Every percent states its decimal places and rounding rule
  in the variant declaration; the same measurement rounds the
  same way on every surface, and a rounded percent never
  implies precision Backend did not publish. Values above
  100 or below 0 are shown as published or capped by a
  declared rule stated in words beside them, never silently
  clamped; a progress percent reaches 100 only on a published
  completion, and that rule is declared once, not per job.
  Copying a percent copies the exact published part and
  whole, never the rounded display text alone.
- **Sign, spacing, and direction follow one rule.** The
  percent sign, its spacing from the number, and its position
  are declared once for FA and once for EN; the number and
  sign stay one token isolated in `<bdi>` under Q4, visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR,
  and no mirroring separates a percent from its label,
  denominator, or bar, or reverses what a share, quota, or
  progress direction means.
- **Thresholds are Backend semantics, never local colour.**
  Warn and error bands, where they exist, are published by
  Backend with their meaning and stated in words beside the
  percent; state is never carried by bar tint, ring colour,
  or gauge level alone, and no surface invents its own 70,
  75, 90, or 95. A percent with no published band stays
  neutral in words and colour.
- **The drawing tells the same truth as the words.** A bar,
  ring, or gauge draws exactly the stated percent of the
  stated whole, with no minimum fill, no silent clamp, and
  no scale change between surfaces; decorative drawings are
  `aria-hidden` only when the same percent and denominator
  are named in words beside them, and a progress percent
  that advances is announced by the declared rule, never on
  every tick. Type and colour come from tokens only, at or
  above the 12px floor, with tabular numerals declared once
  for the family.
- **A percent survives every width.** A percent wraps or
  moves with its label and denominator by default; hiding,
  clamping, or ellipsising a percent, its denominator, or
  its consequence at a narrow width is a named variant
  behaviour with a keyboard- and touch-reachable path to the
  complete statement, never hover-only. A percent present at
  1440px is reachable at 375px, and actions beside it keep
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`).
- **Size and survival are declared.** A percent and its
  drawing wrap with their container without clipping label,
  denominator, or actions at 1440/1024/768/375 and 200%
  zoom, never push the page into horizontal scroll, and
  declare measure and shrink behaviour in the same
  declaration as the variant. In forced-colors, percent
  state and drawing survive in system colours and words;
  under reduced-motion, bar, ring, and count-up transitions
  still without implying a measurement change that did not
  happen.

## 4. Proposal gate

Every percent change is one record naming: the change class
(add, re-variant, re-format, re-round, re-word, re-draw,
re-band, remove); why the two counts, a label, a chart, or
prose cannot carry the measurement as well; the numerator,
denominator, window, precision, range, and threshold
semantics as published by Backend, including what zero,
unknown, and over-range each mean; the variant and its
formatting and drawing rule; the surfaces and sections
affected; the percent and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; percent, denominator, and state wording in FA and
EN; narrow-width and full-statement-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
percent to fake data, hide an unknown behind 0%, sum shares
into a whole that does not exist, or carry state is
forbidden. No denominator, threshold, or eligibility is
invented here; an unproven percent stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Percent proof, every change

Proof is per surface, never per percent in isolation, in FA
and EN, light and dark.

- Every percent actually takes effect with its declared
  variant and semantics: the declared denominator, precision,
  range rule, and unknown form are present at that call site,
  verified in the rendered layout, not assumed from the class
  name or the data field.
- The percent is announced with its label and denominator;
  window, source, and freshness read in words, and empty,
  loading, unknown, over-range, and failed states are named,
  never a stale percent, a bare dash, a silent clamp, or a
  fake 0%.
- The drawing matches the words exactly: bar, ring, and gauge
  fill equals the stated percent of the stated whole, with
  no minimum fill and no hidden cap, and removing colour
  loses no state information.
- Visual, DOM, tab, and assistive order agree in both
  directions; the percent stays with its label, sign, and
  denominator and no share or progress direction is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no percent, label,
  denominator, or action is hidden, clipped, or pushed into
  page horizontal scroll, narrow-width percents keep their
  full-statement path, and actions keep the 32/44 floors.
- Focus survives update and re-render; copying a percent
  yields the exact published part and whole by keyboard,
  touch, and pointer alike, and digits do not jitter on
  refresh.
- In forced-colors, no state signal was secretly carried by
  tint or ring colour; under reduced-motion, percent
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never percent acceptance, and code reading alone
never passes a denominator or threshold item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, denominator wording, and formatting rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared percent
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, formatting,
   drawing, and parity change together, never the surface now
   and parity later.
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
  of 62 keys are wired today. Percent unknown, empty, and
  state text follow the same rule; no percent state is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Percents inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No percent change waives either gate; a
  destructive action beside a percent still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no percent calls a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection percent pattern is introduced under D1.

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
one percent score. A percent change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
denominator, window, and named states stated, C4 precision,
rounding, range, and threshold bands declared, C5 direction
and sign honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, denominator and named
states, precision and threshold bands, direction and sign,
and keyboard/touch/RTL/forced-colors are partial because
percents are rebuilt per surface with the sign glued on at 32
call sites, precision chosen locally, denominators usually
hidden and once summed into a percent of nothing, warn and
error bands invented at 70, 75, 90, and 95 depending on the
surface, bars drawn `aria-hidden` with a minimum fill, the
Persian percent sign absent, and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PCT1 | Manager verdict adopting this percent process | Manager, UI/UX |
| PCT2 | One percent family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PCT3 | Denominator, window, source, and freshness in words | Frontend #1, Backend |
| PCT4 | Precision, rounding, range, and clamp rules declared once | Frontend #1, QA |
| PCT5 | Unknown, zero, over-range, loading, and failed percent states named | Frontend #2, Backend |
| PCT6 | Threshold bands published by Backend, stated in words | Backend, UI/UX |
| PCT7 | Sign, spacing, and direction parity in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| PCT8 | Drawing matches words; narrow-width survival and full-statement path | Frontend #1, QA |
| PCT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PCT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next utilisation, quota, share, loss,
uptime, or progress percent change so variant, denominator,
precision, and threshold wording apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
