# Jitterbackoff process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (delay-jitter presentation,
naming, delay-jitter variants, subject/failure/base-delay/
jitter-rule/next-attempt presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs whether
and how a retry or poll delay is randomised before the
next attempt: an exponential poller with no jitter, a
bounded re-read at a fixed delay, fixed-interval polls
that can synchronise many clients, and a manual Retry
with no spread at all. It is distinct from the backoff
process, which governs how a delay grows; from cooldown,
which governs a forbidden interval; from retry, which
governs attempting again; and from network jitter, which
is a measured metric and never a delay rule. Delay
jitter governs the spread itself: what base delay is
randomised, by what rule and range, whether the result
can be shorter or longer than the base, what cap and
floor apply, whether attempts are decorrelated, what
seed or randomness source is used, and when the next
attempt is actually due. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Delay-jitter presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared delay-jitter treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Delay-jitter identity, subject, failure, base delay, jitter rule and range, cap, attempt budget, reset, seed/randomness, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the failure, the base delay, the
jitter rule and range, the cap and floor, and the budget
and reset rules a delay is
judged by; UI/UX states how jitter-waiting, due, exhausted,
and reset are presented, named, and reached. Neither may
invent the other's half: delay jitter never states a delay or
a next attempt Backend did not publish, and no surface
presents a delayed attempt as a failed attempt, or a
silent delay as recovery, in a way another surface
contradicts.

## 2. Delay jitter on merged `dev` today

No delay-jitter component ships, and randomised delay is
absent while its vocabulary is borrowed by a metric.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `jitter` appears 21
times as the measured network metric, `backoff` and
`exponential` twice each in code comments, `random`
eleven times and `Math.random` once — to name a wizard
topology (`wizard.js:610`), never to spread a delay —
while `cooldown` and `forced-colors` appear zero times,
`retry` 112 times, `poll` 67, `interval` 69, and
`delay` 28. Whether many surfaces will retry together,
spread across a declared range, or wait an exact fixed
interval is carried by code constants and silence, and
no surface names subject, failure, base delay, jitter
rule and range, cap, and next attempt together beside
the surface it holds.

The exponential poller is the fullest grammar and still
local. It honestly pauses while the tab is hidden,
doubles its delay after each failure from its base to a
sixty-second cap, counts at most ten failures, and resets
and runs at once when the tab returns (`app.js:80-97`),
serving bases of fifteen, five, and three seconds
(`app.js:8913`, `8915`, `9037`), so a failing surface
neither hammers the server nor stays stale after the
operator comes back. Yet every client with the same base
waits the same deterministic delay: no jitter spreads
the attempts, no surface names that absence, which
failure set the delay, what range a next attempt could
fall in, or when it is due, and the one visible word —
"Connection interrupted — retrying…" over last-good
events (`app.js:9013-9019`) — names neither delay nor
spread, so synchronised retry, spread retry, and
recovery are one quiet screen.

The bounded catalog re-read is the second dialect, a
fixed delay without spread and without words. It honestly
re-reads a pending answer rather than declaring it empty:
one delayed retry after two seconds heals a cold-cache
catalog (`app.js:13367-13375`), a pending methods list
re-reads every two and a half seconds at most three
times without forcing a refresh (`app.js:13755-13777`),
and an explicit refresh honestly restarts the budget
(`app.js:13798`). Yet every cold client re-reads at the
same two- or two-and-a-half-second mark, pending is not
failure and no surface says so beside the empty state,
and no surface names attempt count, budget, spread, or
exhaustion, so a catalog still healing, a catalog whose
budget is exhausted, and a genuinely empty catalog are
one "No method catalog yet".

Fixed-interval polling is the third dialect, repetition
with no spread at all. Cluster status honestly re-polls
every three seconds and only toasts on a manual load
(`app.js:10991-11008`), the bell polls every ten seconds
(`app.js:12698-12703`), and the dashboard refresh,
connection sampling, and traffic poll run at fixed ten,
five, and sixty seconds (`app.js:12707-12709`), with a
failed dashboard poll honestly keeping last-good values
(`app.js:12462`). Yet none of these delays is jittered,
capped by a declared range, or stopped however long
failure lasts, and kept last-good values carry no word
that the next attempt is exact, spread, or synchronised
with every other client, so a jittered wait and a fixed
three-second retry forever are one freshness claim.

Manual Retry is the fourth dialect, immediacy in jitter
clothing. Error states honestly offer a real Retry
control that re-runs the loader that rendered them
(`app.js:106`, `113`, `132-158`), and mesh error cards do
the same (`meshtabs.js:435-451`), so the operator is
never trapped waiting for a timer. Yet no Retry names
whether pressing it now is the next attempt, whether a
jittered automatic attempt is also scheduled and pressing
resets, duplicates, or cancels it, or whether repeated
presses are spread or refused, so an operator retry, a
scheduled jittered attempt, and a hammered failing
endpoint are one button. `title=` appears 117 times
across the checked files.

## 3. The delay jitter contract

- **Delay jitter must earn its delay.** A delay is presented
  as growing, budgeted, or capped only at a strength
  that names a real, Backend-published subject, failure,
  base, and jitter rule, and a manager verdict records
  why that variant, rather than a fixed interval or
  immediate retry, carries the meaning. Delay jitter never
  creates a base, a jitter rule, a cap, a jitter, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by a silent delay alone.
  Presenting a delayed attempt as a failed attempt, and a
  jitter-waiting surface as due or as recovered, are
  forbidden.
- **One family, named variants, declared semantics.**
  Delay jitter is exactly one of: full jitter (the next
  delay is drawn from a named range up to the capped base
  delay, with floor named); equal jitter (a named fixed
  half plus a named random half); decorrelated jitter
  (the range derives from the previous delay by a named
  rule, with cap and floor named); proportional jitter
  (the base delay varies by a named plus-or-minus share);
  or no jitter, declared as such (the delay is exact and
  synchronisation is accepted in words). Each variant
  states its subject, failure, base delay, range, and
  randomness basis in the same declaration and is never a
  second toast, badge, or Retry button in jitter clothing,
  and network jitter is never a variant.
- **Jitter-waiting, due, and exhausted are three facts.** A
  delay still running, the moment the next attempt is
  due, and a budget spent with no further automatic
  attempt are each named in words and never collapsed
  into one dash, zero, badge, dot, Retry button, or
  absence. Jitter-waiting is never dressed as failed, down,
  or recovered without the published rule, a pending
  re-read is never proof of failure, and delay jitter never
  masks down, cut, expired, or not-serving — those facts
  are named beside it.
- **One subject, one delay rule.** The same subject keeps
  one declared base delay, jitter rule and range, cap, and budget on
  card, table, chart, meter, tooltip, and copied report,
  or the difference is a declared variant with its rule
  named in words where the values are compared. A
  sixty-second capped poller beside a three-second fixed
  poll of the same subject, a bounded re-read beside an
  unbounded one, and a manual Retry beside a scheduled
  attempt it silently duplicates are forbidden without
  that declaration; `title` alone is never the delay jitter.
- **Next attempt is a Backend fact, and says so.** A
  current delay, a next-attempt moment, and a reset test
  run on the exact Backend-published failure, base, and
  jitter rule, never on a browser timer, a printed
  elapsed count, or a fallback delay, and the surface
  names that basis — and what a manual Retry during the
  delay does — in words where a delayed label could appear
  to contradict the evidence. Base delays, ranges, caps, floors,
  jitter, budgets, and reset rules are Backend facts and
  are never decided by a browser percent, a meter width,
  or a timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, failure, base, jitter rule,
  or next attempt is named in words and never a bare
  dash, a hidden hint, an empty status, a delay the
  browser supplies, or a silently swallowed fetch; a
  failed read names the failure and the retry and never
  leaves a stale delay dressed as current, and a delay
  shown before a fresh read is never shown as fresh.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — jitter-waiting surface with its next
  attempt reachable, bounded re-read with its budget and
  exhaustion declared, or fixed interval declared as no
  delay jitter — with its keyboard
  model stated once; the same subject is never jitter-waiting
  on one surface, due on another, and absent on a
  third without a verdict recording why. Re-checking
  states whether it resets the delay, attempts now, is
  refused without resetting it, or resets it, what
  evidence it re-reads, and what stop does, before the
  operator commits; attempting now confirms
  with focus on Cancel and names the delay it interrupts.
- **A delay is a promise kept in words.** A failure,
  delay, cap, or budget is never lengthened, shortened,
  or re-based without the old and new delays both named
  in words before the change; a bounded re-read is declared
  with its budget, an empty or invalid delay field is
  refused in words, never parsed as zero, off,
  or a default, and a delayed or budget-exhausted item is a named
  state, never a silent absence. Declared delay jitter is
  part of the value: card, table, chart, meter, and
  copied report carry one subject under one declared
  delay, and delay jitter never turns an unreported value
  into a verdict or a pending answer into failure.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, failure, base, jitter rule,
  next attempt, and state; full jitter names its
  range and floor, equal jitter its fixed and random
  shares, decorrelated jitter its previous-delay rule,
  proportional jitter its plus-or-minus share, and no
  jitter names that the delay is exact, and a
  secret beside a jitter-waiting surface is never delay jitter text.
  Delay jitter is never auto-applied to a decision; attempting now is a separate, confirmed operator action on
  the exact subject and delay.
- **Type and colour come from tokens only.** Delay jitter
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Jitter-waiting, due,
  exhausted, warning, and critical states are never carried
  by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical delay jitter values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  jitter-waiting and due, delayed and sent, before and after,
  numerator and denominator, Iran and foreign, inside
  and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a delay.
- **Delay jitter keeps its identity and actions.** Each jitter-waiting
  subject or verdict names its subject in words, its
  failure, current delay, and next attempt are stated beside it and
  never by colour or glyph alone, and any action inside
  or beside a jitter-waiting surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No delay jitter
  option, subject, next attempt, or manual-retry path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A jitter-waiting subject
  wraps with its surface without clipping subject,
  failure, base, jitter rule, next attempt, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating delay jitter surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, delay jitter
  identity and state survive in system colours and
  words; under reduced-motion, a next-attempt word still updates
  in words without moving content or implying due-ness
  that has not arrived.

## 4. Proposal gate

Every delay jitter change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
fixed interval, immediate retry, or direct labelling cannot carry the
meaning as well; the delay jitter identity, subject, failure,
base delay, jitter rule and range, cap, floor, budget,
and reset behaviour, and coverage
semantics as published by Backend, including what happens
on failure, pending, exhaustion, reset, and rollback and when
the delay jitter takes effect; the variant and its
presentation pattern and jitter-waiting/due/exhausted rule; the
surfaces and sections affected; the delay jitter and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; delay jitter wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing delay jitter to fake stability, hide a
failure, lengthen a delay silently, spend a budget silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven delay jitter stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Delay jitter proof, every change

Proof is per surface, never per delay jitter in isolation, in
FA and EN, light and dark.

- Every delay jitter actually takes effect with its declared
  variant and semantics: the declared subject, failure,
  and delay are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The delay jitter is announced with its subject and scope;
  jitter-waiting, due, and exhausted read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: attempts
  just before, at, and just after each due moment render
  the declared state, verdict, and label, consecutive
  failures grow the delay exactly by the declared rule to
  its cap, a manual Retry during the delay does exactly
  what the declared reset rule says, exhaustion stops
  automatic attempts in words, and one subject keeps one
  delay rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no jitter-waiting/due, delayed/sent, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  failure, base, jitter rule, next attempt, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  delay jitter; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; delay jitter controls
  are reachable by keyboard with effect announced, a
  destructive manual retry confirms with focus on Cancel,
  and a delay jitter change never strands focus or removes
  its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  next-attempt updates still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never delay jitter acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared delay jitter
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Delay jitter state and empty text follow the same rule; no
  delay jitter or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A held
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No delay jitter change waives either gate; a
  destructive action beside a jitter-waiting surface still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no delay jitter
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection delay jitter
  pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one delay jitter score. A delay jitter change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, failure, base, jitter rule, and identity in
words, C4 delay jitter, jitter-waiting state, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7
P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, failure and
delay and identity, delay jitter and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries exponential,
bounded-re-read, fixed-interval, and manual-only
dialects with no declared failure, jitter rule, or next
attempt, a poller waiting by a private sixty-second
cap with no spread, a catalog re-read at one exact mark
for every client, a fixed three-second poll through endless
failure, and a manual Retry that may duplicate a
scheduled attempt, with
unknown, loading, and failed collapsed into dashes,
absence, fallback delays, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| JTB1 | Manager verdict adopting this delay jitter process | Manager, UI/UX |
| JTB2 | One delay jitter family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| JTB3 | Subject, failure, base delay, jitter rule and range, cap, and budget declared for every variant, FA and EN | Frontend #1, Backend |
| JTB4 | Subject identity, failure, and next attempt in words beside the jitter-waiting form, never a bare silence or badge | Frontend #1, QA |
| JTB5 | Unknown, loading, and failed delay-jitter states named | Frontend #2, Backend |
| JTB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| JTB7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| JTB8 | Delay jitter state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| JTB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| JTB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next full-jitter,
equal-jitter, decorrelated, proportional, or no-jitter
change so variant, subject, failure, base delay, and
range apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index
update remains last, after a recount.
