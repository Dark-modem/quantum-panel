# Rating process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rating and score
presentation, scale and band wording, star and meter
behaviour, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that compresses evidence into a judgement —
numeric scores, letter or word bands, star rows, health
circles, strength meters, quality scores, and ranks — and
how the value, its scale, its inputs, and its freshness are
declared. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[chart and graph](chart-graph-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[status and badge](status-badge-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Rating/score presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rating treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Score meaning, inputs, weights, thresholds, eligibility | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a score means, which inputs feed it, how they are weighted,
where band boundaries fall, and which subjects are eligible
to be scored at all; UI/UX states how value, scale, band, and
freshness are presented. Neither may invent the other's half:
presentation never re-weights, re-bands, rounds into a
different band, or relabels a score Backend published, and no
threshold, weight, or eligibility rule is derived from a
colour, a star count, or a convenient round number.

## 2. Ratings on merged `dev` today

Scores ship in several local dialects and no rating component
governs them. The Doctor hero shows a health score in a
coloured circle with a `/100` denominator (`index.html:2955-2957`,
`834-841`) and a word badge from a four-band map — excellent,
good, warning, critical, plus unset (`app.js:8273`) — where
the band arrives from the report (`app.js:8286-8290`) and an
unconfigured server honestly shows `—` and "Not set up"
instead of zero. That is the strongest dialect, and still the
circle is a plain `div` with no meter semantics, the band is
carried by border colour plus badge word, and no input list,
weight, or checked-at freshness sits with the number itself;
the timestamp lives in the meta line below
(`app.js:8296-8305`). The same score is repeated as toast text
`score + '/100'` (`app.js:8825`) and in the copied report
(`app.js:8459`), two more renderings with no shared grammar.

Benchmark and ctunnel scores are bare numbers in table cells.
The ctunnel board promises "reachability, latency,
throughput, PMTU and a score, with the best method suggested"
(`app.js:707`) and renders the score as an isolated
`<bdi dir="ltr">` number or `—` (`app.js:10444`, `10455`)
under a plain "Score" heading (`app.js:10491`): no scale, no
denominator, no band word, and no statement of what the
number rewards. A "Quality Score" label exists in copy
(`app.js:1016`) with no rendered surface using it, and rank
ships as a styled numeral with a highlighted first place
(`index.html:1152-1171`) and as a raw table value beside
loss, jitter, and goodput (`app.js:10220-10222`), while the
wizard badge honestly states "Unmeasured methods are not
ranked" (`app.js:1023`, `index.html:3112`). A star symbol is
defined (`index.html:1441`) and a star marks the recommended
method (`app.js:10445`), but the star is a title-only
recommendation glyph, not a rating: no star row, no partial
star, and no accessible name states why that method won.

Password strength is a third dialect: a client-side 0–5 count
of character classes and length (`app.js:4746-4755`) rendered
as coloured text in a meter-named `div` with no meter role,
value, or live announcement (`index.html:3299`,
`app.js:4759-4766`), and enforced at save time below the top
score (`app.js:4773`). Its bands — Weak, Medium, Strong —
are invented in presentation code, exactly the half Backend
must own for any operational score. `forced-colors` appears
nowhere in the ten panel files, so a band circle, rank
highlight, star, or strength colour has no system-colour
survival story, and colour is load-bearing in every dialect
except where a word happens to accompany it.

## 3. The rating contract

- **A rating must earn its compression.** A score is allowed
  only where Backend publishes its meaning, inputs, weights,
  and band boundaries, and a manager verdict records why the
  underlying evidence — the findings, measurements, or checks
  themselves — cannot be the primary surface. The evidence
  stays reachable from the score in one action; a score that
  hides a critical finding behind a good average is
  forbidden, and the worst input is stated beside any
  aggregate that could mask it. Inventing a rating dialect
  per section is forbidden.
- **One family, named variants.** A rating is exactly one of:
  numeric score (value with scale); banded score (value,
  scale, and band word); star rating (filled count with
  total, only for operator-given or Backend-published
  ordinal judgement); strength meter (input quality while
  typing); or rank (ordinal position inside a stated set).
  Each variant names its subject in words, and badge, chart,
  progress, or status naming is never borrowed for a rating.
  A progress bar is not a score, and a status badge is not a
  band.
- **Value, scale, and band are stated together.** Every
  rating states its subject, its value, and its scale or
  denominator — "Health score 82 of 100, Good" in the single
  copy system — in visible text or an accessible name, never
  as colour, stars, or a bare number alone. Band boundaries
  are Backend-published and stated where the band is shown;
  rounding never crosses a boundary silently, and a value on
  a boundary reads as its declared band. Unknown, unmeasured,
  ineligible, and not-set-up subjects are named states, never
  zero, the lowest band, an empty star row, or the previous
  score presented as current.
- **Inputs and freshness travel with the score.** A rating
  states, or links in one action to, what fed it: the input
  set, the count measured versus eligible, and when it was
  computed. A partial score — some inputs missing — says so
  in words and never averages the missing inputs as zero or
  as perfect. Staleness follows D3/D12/Q1: a last-computed
  timestamp is required and no fresh/stale threshold is
  invented here; an old score is labelled with its age, not
  recoloured by an invented limit.
- **Comparison is honest or absent.** Scores are comparable
  only inside one published scale, input set, and eligibility
  rule; a rank states its set and denominator — "rank 2 of
  9 measured methods" — and unmeasured subjects are listed
  as unranked, never last. Sorting or ordering by score
  follows D4 where it applies: agent order stays fixed and
  no score reorders it. A recommended marker names its
  reason in words, not only a star glyph or title text.
- **Interactive ratings are real controls.** Where an
  operator sets a rating, it is one named control: a radio
  group or slider with a stated scale, each step named in
  words, current value announced, clear/reset offered where
  the value is optional, and targets meeting the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`). Hover preview never commits, keyboard
  arrows move one declared step, and the committed value —
  not the hovered one — is what submits. Read-only ratings
  take no tab stop and expose value and scale as text or
  meter semantics, never as five separate tab stops.
- **Keyboard, touch, and direction agree.** With no pointer
  at all, an interactive rating is reachable, adjustable,
  clearable, and named for its subject and scale; a
  read-only rating is reachable as text in logical order.
  Star fill follows the declared FA/RTL and EN/LTR reading
  direction, numerals stay Latin technical values in
  `<bdi>` under Q4, and geometry holds at 1440/1024/768/375
  and 200% zoom with no page horizontal scroll. Band, fill,
  focus, and boundary survive forced-colors in system
  colours and words, and score animation uses the motion
  tokens and stills under reduced-motion without removing
  the value signal.
- **States and actions are honest.** Loading, unmeasured,
  ineligible, partial, failed, stale-with-last-good, and
  not-set-up are separate named states; unknown is never
  zero, worst, or current. Actions beside a rating name
  their subject, state their consequence before acting
  where the effect leaves the rating, confirm destructive
  actions with focus on Cancel, announce busy and result
  once, and never fire twice. Bulk actions follow D1: none
  are introduced in phase 2, and no bulk-rating pattern is
  introduced under D1.

## 4. Proposal gate

Every rating change is one record naming: the change class
(add, re-scale, re-band, re-weight, restyle, remove); why the
underlying evidence cannot be the primary surface; the score
semantics, inputs, weights, band boundaries, and eligibility
as published by Backend, including what a band or rank change
actually triggers; the variant; the surfaces and sections
affected; the rating and call-site denominator counted on
merged `dev` before the change, script-built ratings
included; value, scale, band, partial, and freshness
behaviour; comparison and rank set behaviour; keyboard,
touch, and direction behaviour; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
rating to hide a critical finding, or presenting an invented
threshold as product truth, is forbidden. No weight, boundary,
or eligibility is invented here; an unproven rating stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Rating proof, every change

Proof is per surface, never per score in isolation, in FA
and EN, light and dark.

- With no pointer at all, an interactive rating is reachable,
  adjustable step by step, clearable, and named for subject
  and scale; a read-only rating reads as subject, value,
  scale, and band in logical order and takes no tab stop.
- Value, scale, denominator, and band read as declared at
  the minimum, a band boundary, and the maximum; rounding
  crosses no boundary silently; loading, unmeasured,
  ineligible, partial, failed, not-set-up, and stale states
  each read as their named state, and unknown never reads
  as zero, worst, or current.
- Inputs, measured-versus-eligible counts, and computed-at
  time are stated or one action away; a partial score says
  so; the worst input beside an aggregate is visible where
  masking is possible.
- Rank states its set and denominator, unmeasured subjects
  read as unranked rather than last, and a recommendation
  marker states its reason in words.
- Band, star fill, and strength survive with colour removed;
  fill direction follows FA/RTL and EN/LTR; hover preview
  commits nothing and the submitted value is the committed
  one.
- At 1440/1024/768/375 and 200% zoom, interactive targets
  meet the 32/44 floors, score animation causes no layout
  shift under the reader or page horizontal scroll, and the
  underlying evidence remains reachable from the score.
- In forced-colors, band, fill, boundary, and focus survive
  in system colours and words; under reduced-motion, score
  animation stills without removing the value signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never rating acceptance, and code reading alone
never passes a band-boundary or focus item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected ratings included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, scale, and band effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared rating
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, scale, band, and
   freshness change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across band boundaries,
   partial and unmeasured inputs, refresh success and
   failure, and both ends of the scale; the denominator
   never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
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
  of 62 keys are wired today. Rating band words, scale text,
  unmeasured/partial wording, and recommendation reasons are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A rating inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rating change waives either gate; a
  destructive action beside a rating still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no score reorders agents and no
  bulk-rating pattern is introduced. No stale threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  score is labelled fresh or stale from an invented age.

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
one rating score. A rating change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 value, scale, and
band stated together, C4 inputs, partial state, and freshness
stated, C5 comparison and rank set honest, C6 keyboard, touch,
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
the only pass; family, value/scale/band, inputs/partial/
freshness, comparison/rank, and keyboard/touch/RTL/
forced-colors are partial because scores ship as a Doctor
health circle with band word but no meter semantics or
inputs beside the number, bare benchmark and ctunnel numbers
with no scale or band, a title-only recommendation star, and
a client-invented password-strength band in a meter-named
div with no meter role, while no forced-colors layer exists
and both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RTG1 | Manager verdict adopting this rating process | Manager, UI/UX |
| RTG2 | One rating family; retire local score dialects | Frontend #1, UI/UX |
| RTG3 | Value, scale, and band stated together everywhere | Frontend #1, Backend |
| RTG4 | Inputs, partial state, and freshness with the score | Frontend #1, Backend |
| RTG5 | Honest comparison; rank set and denominator stated | Frontend #2, UI/UX |
| RTG6 | Interactive rating as one named, clearable control | Frontend #1, QA |
| RTG7 | Named states distinct: unmeasured, partial, unknown | Frontend #2, Backend |
| RTG8 | Rating copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| RTG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RTG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next score, band, star row, strength
meter, or rank change so value, scale, inputs, and freshness
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
