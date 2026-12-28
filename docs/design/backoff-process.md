# Backoff process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (backoff presentation,
naming, backoff variants, subject/failure/growth-rule/
cap/next-attempt presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
known delay that grows, repeats, or is budgeted after a
failure or pending answer before the next attempt: a
poller whose delay doubles after failures to a cap, a
bounded re-read of a pending catalog, a fixed-interval
poll that does not back off, and a manual Retry offered
with no delay at all. It is distinct from the cooldown
process, which governs a forbidden interval after an
action; from the retry process, which governs attempting
again; from the timeout process, which governs giving up
on a delay; and from pacing, which governs spacing work
allowed to proceed. Backoff governs how the delay itself
changes: what failure grew it, from what base, by what
rule, to what cap, with what jitter or none, after how
many attempts it stops, what resets it, and when the next
attempt is due. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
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
| Backoff presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared backoff treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backoff identity, subject, failure, base, growth rule, cap, jitter, attempt budget, reset, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the failure, the base, the growth
rule, the cap, and the budget and reset rules a delay is
judged by; UI/UX states how backing off, due, exhausted,
and reset are presented, named, and reached. Neither may
invent the other's half: backoff never states a delay or
a next attempt Backend did not publish, and no surface
presents a delayed attempt as a failed attempt, or a
silent delay as recovery, in a way another surface
contradicts.

## 2. Backoff on merged `dev` today

No backoff component ships, and the growing delay is
rebuilt per surface under competing timer habits. Across
the eleven panel script, markup, and style files checked,
`backoff` appears twice and `exponential` twice — both
pairs in code comments, never an operator word — while
`cooldown` appears zero times, `retry` 100 times,
`timeout` 76, `poll` 66, `interval` 58, `delay` 28, and
`forced-colors` zero; `jitter` appears 19 times, every
one the measured network metric, never delay jitter.
Whether a surface is delaying longer after each failure,
re-reading a pending answer a bounded number of times,
polling at a fixed interval through failure, or offering
an immediate manual Retry is carried by adjacency, local
labels, and silence, and no surface names subject,
failure, base, growth rule, cap, and next attempt
together beside the surface it holds.

The exponential poller is the fullest grammar and still
local. It honestly pauses while the tab is hidden,
doubles its delay after each failure from its base to a
sixty-second cap, counts at most ten failures, and resets
and runs at once when the tab returns (`app.js:80-97`),
serving bases of fifteen, five, and three seconds
(`app.js:8913`, `8915`, `9037`), so a failing surface
neither hammers the server nor stays stale after the
operator comes back. Yet the whole rule is a code comment
no operator inherits: no surface names that it is backing
off, which failure grew the delay, what the current delay
or cap is, that no jitter spreads the attempts, or when
the next attempt is due, and the one visible word —
"Connection interrupted — retrying…" over last-good
events (`app.js:9013-9019`) — names neither the delay nor
its growth, so a surface at its base interval, a surface
at the sixty-second cap, and a surface that recovered are
one quiet screen.

The bounded catalog re-read is the second dialect, a
budget without growth and without words. It honestly
re-reads a pending answer rather than declaring it empty:
one delayed retry after two seconds heals a cold-cache
catalog (`app.js:13367-13375`), a pending methods list
re-reads every two and a half seconds at most three
times without forcing a refresh (`app.js:13755-13777`),
and an explicit refresh honestly restarts the budget
(`app.js:13798`). Yet pending is not failure and no
surface says so beside the empty state, names the attempt
count or the budget, or states that the re-reads have
stopped when the budget ends, so a catalog still healing,
a catalog whose budget is exhausted, and a catalog that
is genuinely empty are one "No method catalog yet".

Fixed-interval polling is the third dialect, repetition
with no backoff at all. Cluster status honestly re-polls
every three seconds and only toasts on a manual load
(`app.js:10991-11008`), the bell polls every ten seconds
(`app.js:12698-12703`), and the dashboard refresh,
connection sampling, and traffic poll run at fixed ten,
five, and sixty seconds (`app.js:12707-12709`), with a
failed dashboard poll honestly keeping last-good values
(`app.js:12462`). Yet none of these delays grows, caps, or
stops however long the failure lasts, no surface names
that, and the kept last-good values carry no word that
the next attempt is ten seconds away or that the tenth
failure is treated exactly like the first, so a surface
backing off to sixty seconds and a surface retrying every
three seconds forever are one freshness claim.

Manual Retry is the fourth dialect, immediacy in backoff
clothing. Error states honestly offer a real Retry
control that re-runs the loader that rendered them
(`app.js:106`, `113`, `132-158`), and mesh error cards do
the same (`meshtabs.js:435-451`), so the operator is
never trapped waiting for a timer. Yet no Retry names
whether pressing it now is the next attempt, whether an
automatic attempt is also scheduled and pressing resets,
duplicates, or cancels it, or whether repeated presses
grow any delay, so an operator retry, a scheduled
backoff attempt, and a hammered failing endpoint are one
button. `title=` appears 99 times across the checked
files.

## 3. The backoff contract

- **Backoff must earn its delay.** A delay is presented
  as growing, budgeted, or capped only at a strength
  that names a real, Backend-published subject, failure,
  base, and growth rule, and a manager verdict records
  why that variant, rather than a fixed interval or
  immediate retry, carries the meaning. Backoff never
  creates a base, a growth rule, a cap, a jitter, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by a silent delay alone.
  Presenting a delayed attempt as a failed attempt, and a
  backing-off surface as due or as recovered, are
  forbidden.
- **One family, named variants, declared semantics.**
  Backoff is exactly one of: exponential (the delay
  grows by a named multiplier after named failures, with
  base, cap, jitter or its declared absence, and reset
  named); linear or stepped (the delay grows by a named
  increment or rung, with its cap named); bounded re-read
  (a pending, not failed, answer re-read a named number
  of times at a named delay, with exhaustion named);
  fixed-interval, declared as no backoff (the delay never
  grows, however long failure lasts); or manual-only,
  declared as no backoff (the next attempt is the
  operator's Retry, with any scheduled attempt named).
  Each variant states its subject, failure, and rule in
  the same declaration and is never a second toast,
  badge, or Retry button in backoff clothing.
- **Backing off, due, and exhausted are three facts.** A
  delay still running, the moment the next attempt is
  due, and a budget spent with no further automatic
  attempt are each named in words and never collapsed
  into one dash, zero, badge, dot, Retry button, or
  absence. Backing off is never dressed as failed, down,
  or recovered without the published rule, a pending
  re-read is never proof of failure, and backoff never
  masks down, cut, expired, or not-serving — those facts
  are named beside it.
- **One subject, one delay rule.** The same subject keeps
  one declared base, growth rule, cap, and budget on
  card, table, chart, meter, tooltip, and copied report,
  or the difference is a declared variant with its rule
  named in words where the values are compared. A
  sixty-second capped poller beside a three-second fixed
  poll of the same subject, a bounded re-read beside an
  unbounded one, and a manual Retry beside a scheduled
  attempt it silently duplicates are forbidden without
  that declaration; `title` alone is never the backoff.
- **Next attempt is a Backend fact, and says so.** A
  current delay, a next-attempt moment, and a reset test
  run on the exact Backend-published failure, base, and
  growth rule, never on a browser timer, a printed
  elapsed count, or a fallback delay, and the surface
  names that basis — and what a manual Retry during the
  delay does — in words where a delayed label could appear
  to contradict the evidence. Bases, multipliers, caps,
  jitter, budgets, and reset rules are Backend facts and
  are never decided by a browser percent, a meter width,
  or a timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, failure, base, growth rule,
  or next attempt is named in words and never a bare
  dash, a hidden hint, an empty status, a delay the
  browser supplies, or a silently swallowed fetch; a
  failed read names the failure and the retry and never
  leaves a stale delay dressed as current, and a delay
  shown before a fresh read is never shown as fresh.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — backing-off surface with its next
  attempt reachable, bounded re-read with its budget and
  exhaustion declared, or fixed interval declared as no
  backoff — with its keyboard
  model stated once; the same subject is never backing off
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
  state, never a silent absence. Declared backoff is
  part of the value: card, table, chart, meter, and
  copied report carry one subject under one declared
  delay, and backoff never turns an unreported value
  into a verdict or a pending answer into failure.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, failure, base, growth rule,
  next attempt, and state; an exponential names its
  base, multiplier, cap, and jitter or its absence, a
  linear or stepped names its increment and cap, a
  bounded re-read names its delay, budget, and exhaustion,
  a fixed-interval names that it never grows, and a
  manual-only names any scheduled attempt, and a
  secret beside a backing-off surface is never backoff text.
  Backoff is never auto-applied to a decision; attempting now is a separate, confirmed operator action on
  the exact subject and delay.
- **Type and colour come from tokens only.** Backoff
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Backing off, due,
  exhausted, warning, and critical states are never carried
  by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical backoff values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  backing off and due, delayed and sent, before and after,
  numerator and denominator, Iran and foreign, inside
  and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a delay.
- **Backoff keeps its identity and actions.** Each backing-off
  subject or verdict names its subject in words, its
  failure, current delay, and next attempt are stated beside it and
  never by colour or glyph alone, and any action inside
  or beside a backing-off surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No backoff
  option, subject, next attempt, or manual-retry path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A backing-off subject
  wraps with its surface without clipping subject,
  failure, base, growth rule, next attempt, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating backoff surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, backoff
  identity and state survive in system colours and
  words; under reduced-motion, a next-attempt word still updates
  in words without moving content or implying due-ness
  that has not arrived.

## 4. Proposal gate

Every backoff change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
fixed interval, immediate retry, or direct labelling cannot carry the
meaning as well; the backoff identity, subject, failure,
base, growth, cap, budget, and reset behaviour, and coverage
semantics as published by Backend, including what happens
on failure, pending, exhaustion, reset, and rollback and when
the backoff takes effect; the variant and its
presentation pattern and backing-off/due/exhausted rule; the
surfaces and sections affected; the backoff and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; backoff wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing backoff to fake stability, hide a
failure, lengthen a delay silently, spend a budget silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven backoff stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Backoff proof, every change

Proof is per surface, never per backoff in isolation, in
FA and EN, light and dark.

- Every backoff actually takes effect with its declared
  variant and semantics: the declared subject, failure,
  and delay are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The backoff is announced with its subject and scope;
  backing off, due, and exhausted read in words, and empty,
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
  no backing-off/due, delayed/sent, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  failure, base, growth rule, next attempt, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  backoff; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; backoff controls
  are reachable by keyboard with effect announced, a
  destructive manual retry confirms with focus on Cancel,
  and a backoff change never strands focus or removes
  its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  next-attempt updates still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never backoff acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared backoff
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
  Backoff state and empty text follow the same rule; no
  backoff or scope word is baked into markup in one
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
  evidence. No backoff change waives either gate; a
  destructive action beside a backing-off surface still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no backoff
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection backoff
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
into one backoff score. A backoff change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, failure, base, growth rule, and identity in
words, C4 backoff, backing-off state, and named states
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
delay and identity, backoff and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries exponential,
bounded-re-read, fixed-interval, and manual-only
dialects with no declared failure, growth rule, or next
attempt, a poller backing off by a private sixty-second
cap with no jitter, a catalog re-read budget spent in
silence, a fixed three-second poll through endless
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
| BKO1 | Manager verdict adopting this backoff process | Manager, UI/UX |
| BKO2 | One backoff family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BKO3 | Subject, failure, base, growth rule, cap, and budget declared for every variant, FA and EN | Frontend #1, Backend |
| BKO4 | Subject identity, failure, and next attempt in words beside the backing-off form, never a bare silence or badge | Frontend #1, QA |
| BKO5 | Unknown, loading, and failed backoff states named | Frontend #2, Backend |
| BKO6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BKO7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| BKO8 | Backoff state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BKO9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BKO10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next exponential, linear,
bounded-re-read, fixed-interval, or manual-only change
so variant, subject, failure, base, and growth rule apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index
update remains last, after a recount.
