# Decorrelation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (decorrelation
presentation, naming, decorrelation variants,
subject/failure/previous-delay/independence-rule/
next-attempt presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs whether
retry and poll attempts are independent of one another
or arrive together: an exponential poller whose every
client waits the same deterministic delay, a bounded
re-read at one exact mark for every cold client,
fixed-interval polls that stay aligned through endless
failure, and a manual Retry pressed by many operators
at once. It is distinct from delay jitter, which governs
how one delay is spread; from backoff, which governs
how a delay grows; from cooldown, which governs a
forbidden interval; and from retry, which governs
attempting again. Decorrelation governs independence
itself: whether the next delay derives from the
previous delay by a named rule, whether clients and
surfaces draw independently, what seed or offset
separates them, what cap and floor bound the result,
what re-synchronises attempts, and when the next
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
| Decorrelation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared decorrelation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Decorrelation identity, subject, failure, base and previous delay, independence rule, seed/offset, cap, attempt budget, reset, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the failure, the base and
previous delay, the independence rule, the seed or
offset basis, the cap and floor, and the budget and
reset rules independence is judged by; UI/UX states how
decorrelated-waiting, due, exhausted, and reset are
presented, named, and reached. Neither may invent the
other's half: decorrelation never states a delay, a
seed, or a next attempt Backend did not publish, and no
surface presents synchronised attempts as independent,
or a silent delay as recovery, in a way another surface
contradicts.

## 2. Decorrelation on merged `dev` today

No decorrelation component ships, and independence is
absent while its vocabulary is borrowed by a metric.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `decorrelat` appears zero
times, `jitter` 21 times as the measured network metric,
`backoff` and `exponential` twice each in code comments,
`random` eleven times and `Math.random` once — to name a
wizard topology (`wizard.js:610`), never to separate
attempts — while `cooldown` and `forced-colors` appear
zero times, `retry` 112 times, `poll` 67, `interval` 69,
and `delay` 28. Whether many clients and surfaces will
attempt together, independently, or on one exact fixed
interval is carried by code constants and silence, and
no surface names subject, failure, previous delay,
independence rule, seed or offset, cap, and next attempt
together beside the surface it holds.

The exponential poller is the fullest grammar and still
local. It honestly pauses while the tab is hidden,
doubles its delay after each failure from its base to a
sixty-second cap, counts at most ten failures, and resets
and runs at once when the tab returns (`app.js:80-97`),
serving bases of fifteen, five, and three seconds
(`app.js:8913`, `8915`, `9037`), so a failing surface
neither hammers the server nor stays stale after the
operator comes back. Yet every client with the same base
and failure count waits the identical deterministic
delay, and every returning tab resets and fires at once:
no previous-delay rule, independent draw, or seed offset
separates attempts, no surface names that absence, which
failure set the delay, or when the next attempt is due,
and the one visible word — "Connection interrupted —
retrying…" over last-good events (`app.js:9013-9019`) —
names neither delay nor independence, so synchronised
retry, decorrelated retry, and recovery are one quiet
screen.

The bounded catalog re-read is the second dialect, one
exact mark for every client and without words. It
honestly re-reads a pending answer rather than declaring
it empty: one delayed retry after two seconds heals a
cold-cache catalog (`app.js:13367-13375`), a pending
methods list re-reads every two and a half seconds at
most three times without forcing a refresh
(`app.js:13755-13777`), and an explicit refresh honestly
restarts the budget (`app.js:13798`). Yet every cold
client re-reads at the same two- or two-and-a-half-second
mark, pending is not failure and no surface says so
beside the empty state, and no surface names attempt
count, budget, independence, or exhaustion, so a catalog
still healing, a catalog whose budget is exhausted, and
a genuinely empty catalog are one "No method catalog
yet".

Fixed-interval polling is the third dialect, alignment
with no independence at all. Cluster status honestly
re-polls every three seconds and only toasts on a manual
load (`app.js:10991-11008`), the bell polls every ten
seconds (`app.js:12698-12703`), and the dashboard
refresh, connection sampling, and traffic poll run at
fixed ten, five, and sixty seconds (`app.js:12707-12709`),
with a failed dashboard poll honestly keeping last-good
values (`app.js:12462`). Yet none of these intervals is
offset per client or surface, derived from the previous
delay, capped by a declared independence rule, or
stopped however long failure lasts, and kept last-good
values carry no word that the next attempt is exact,
independent, or aligned with every other client, so a
decorrelated wait and a fixed three-second retry forever
are one freshness claim.

Manual Retry is the fourth dialect, immediacy in
decorrelation clothing. Error states honestly offer a
real Retry control that re-runs the loader that rendered
them (`app.js:106`, `113`, `132-158`), and mesh error
cards do the same (`meshtabs.js:435-451`), so the
operator is never trapped waiting for a timer. Yet no
Retry names whether pressing it now is the next attempt,
whether an independent automatic attempt is also
scheduled and pressing resets, duplicates, or cancels
it, or whether many operators pressing together are
separated or refused, so an operator retry, a scheduled
decorrelated attempt, and a hammered failing endpoint
are one button. `title=` appears 117 times across the
checked files.

## 3. The decorrelation contract

- **Decorrelation must earn its independence.** Attempts
  are presented as independent only at a strength that
  names a real, Backend-published subject, failure, base
  and previous delay, and independence rule, and a
  manager verdict records why that variant, rather than a
  fixed interval or immediate retry, carries the meaning.
  Decorrelation never creates a base, a previous-delay
  rule, a seed, a cap, or an eligibility Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  a silent delay alone. Presenting synchronised attempts
  as decorrelated, a delayed attempt as a failed attempt,
  and a waiting surface as due or as recovered are
  forbidden.
- **One family, named variants, declared semantics.**
  Decorrelation is exactly one of: previous-delay
  decorrelation (the next delay is drawn from a named
  range derived from the previous delay, with cap and
  floor named); independent-draw decorrelation (each
  client or surface draws from a named range independently
  of its previous delay and of other clients, with the
  randomness basis named); seed-offset decorrelation (a
  named seed or offset basis separates clients or surfaces
  on a declared interval, without exposing any secret);
  or no decorrelation, declared as such (attempts are
  exact and synchronisation is accepted in words). Each
  variant states its subject, failure, base and previous
  delay, range, and independence basis in the same
  declaration and is never a second toast, badge, or Retry
  button in decorrelation clothing, and network jitter is
  never a variant.
- **Decorrelated-waiting, due, and exhausted are three
  facts.** A delay still running under a declared
  independence rule, the moment the next attempt is due,
  and a budget spent with no further automatic attempt
  are each named in words and never collapsed into one
  dash, zero, badge, dot, Retry button, or absence.
  Waiting is never dressed as failed, down, or recovered
  without the published rule, a pending re-read is never
  proof of failure, and decorrelation never masks down,
  cut, expired, or not-serving — those facts are named
  beside it.
- **One subject, one independence rule.** The same subject
  keeps one declared base delay, previous-delay or
  independent-draw rule, range, cap, and budget on card,
  table, chart, meter, tooltip, and copied report, or the
  difference is a declared variant with its rule named in
  words where the values are compared. A sixty-second
  capped poller beside a three-second fixed poll of the
  same subject, a bounded re-read beside an unbounded
  one, a tab-return reset that re-synchronises every
  client, and a manual Retry beside a scheduled attempt
  it silently duplicates are forbidden without that
  declaration; `title` alone is never the decorrelation.
- **Next attempt is a Backend fact, and says so.** A
  current delay, a next-attempt moment, and a reset test
  run on the exact Backend-published failure, base,
  previous delay, and independence rule, never on a
  browser timer, a printed elapsed count, a topology name,
  or a fallback delay, and the surface names that basis —
  and what a manual Retry during the delay does — in words
  where a delayed label could appear to contradict the
  evidence. Base and previous delays, ranges, caps,
  floors, seeds, budgets, and reset rules are Backend
  facts and are never decided by a browser percent, a
  meter width, or a timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, failure, base,
  previous delay, independence rule, or next attempt is
  named in words and never a bare dash, a hidden hint, an
  empty status, a delay the browser supplies, or a
  silently swallowed fetch; a failed read names the
  failure and the retry and never leaves a stale delay
  dressed as current, and a delay shown before a fresh
  read is never shown as fresh. State text follows the
  single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — decorrelated-waiting surface with
  its next attempt reachable, bounded re-read with its
  budget and exhaustion declared, or fixed interval
  declared as no decorrelation — with its keyboard model
  stated once; the same subject is never waiting on one
  surface, due on another, and absent on a third without a
  verdict recording why. Re-checking states whether it
  resets the delay, attempts now, is refused without
  resetting it, or re-seeds independence, what evidence it
  re-reads, and what stop does, before the operator
  commits; attempting now confirms with focus on Cancel
  and names the delay it interrupts.
- **A delay is a promise kept in words.** A failure,
  delay, cap, or budget is never lengthened, shortened, or
  re-based without the old and new delays both named in
  words before the change; a bounded re-read is declared
  with its budget, an empty or invalid delay field is
  refused in words, never parsed as zero, off, or a
  default, and a delayed or budget-exhausted item is a
  named state, never a silent absence. Declared
  decorrelation is part of the value: card, table, chart,
  meter, and copied report carry one subject under one
  declared independence rule, and decorrelation never
  turns an unreported value into a verdict or a pending
  answer into failure.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, failure, base and
  previous delay, independence rule, next attempt, and
  state; previous-delay decorrelation names its derived
  range, independent-draw its range and randomness basis,
  seed-offset its offset basis without exposing any
  secret, and no decorrelation names that attempts are
  exact, and a secret beside a waiting surface is never
  decorrelation text. Decorrelation is never auto-applied
  to a decision; attempting now is a separate, confirmed
  operator action on the exact subject and delay.
- **Type and colour come from tokens only.** Decorrelation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Waiting, due,
  exhausted, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in
  its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical decorrelation values
  stay one token isolated in `<bdi>` under Q4, subject
  and scope words stay with them, and no mirroring
  reverses waiting and due, delayed and sent, before and
  after, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a delay.
- **Decorrelation keeps its identity and actions.** Each
  waiting subject or verdict names its subject in words,
  its failure, current delay, and next attempt are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a waiting surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No decorrelation option, subject, next attempt,
  or manual-retry path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A waiting subject
  wraps with its surface without clipping subject,
  failure, base, previous delay, independence rule, next
  attempt, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating decorrelation surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, decorrelation identity and state survive
  in system colours and words; under reduced-motion, a
  next-attempt word still updates in words without moving
  content or implying due-ness that has not arrived.

## 4. Proposal gate

Every decorrelation change is one record naming: the
change class (add, re-variant, re-word, restyle, remove);
why a fixed interval, immediate retry, or direct
labelling cannot carry the meaning as well; the
decorrelation identity, subject, failure, base and
previous delay, independence rule and range, seed or
offset basis, cap, floor, budget, and reset behaviour,
and coverage semantics as published by Backend, including
what happens on failure, pending, exhaustion, reset,
re-synchronisation, and rollback and when the
decorrelation takes effect; the variant and its
presentation pattern and waiting/due/exhausted rule; the
surfaces and sections affected; the decorrelation and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; decorrelation
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is
returned, not accepted. Repurposing decorrelation to fake
stability, hide a failure, lengthen a delay silently,
spend a budget silently, hold a value, or carry state is
forbidden. No data, state, rule, or effect is invented
here; an unproven decorrelation stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Decorrelation proof, every change

Proof is per surface, never per decorrelation in
isolation, in FA and EN, light and dark.

- Every decorrelation actually takes effect with its
  declared variant and semantics: the declared subject,
  failure, and delay are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The decorrelation is announced with its subject and
  scope; waiting, due, and exhausted read in words, and
  empty, loading, and failed states are named, never an
  exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: attempts
  just before, at, and just after each due moment render
  the declared state, verdict, and label, consecutive
  failures follow exactly the declared previous-delay or
  independent-draw rule to its cap, clients and surfaces
  do not re-synchronise on tab return or refresh, a manual
  Retry during the delay does exactly what the declared
  reset rule says, exhaustion stops automatic attempts in
  words, and one subject keeps one independence rule
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no waiting/due, delayed/sent, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, failure,
  base, previous delay, independence rule, next attempt,
  consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  decorrelation; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; decorrelation
  controls are reachable by keyboard with effect
  announced, a destructive manual retry confirms with
  focus on Cancel, and a decorrelation change never
  strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, next-attempt updates still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never decorrelation acceptance, and
code reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   decorrelation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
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
  Decorrelation state and empty text follow the same rule;
  no decorrelation or scope word is baked into markup in
  one language only.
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
  evidence. No decorrelation change waives either gate; a
  destructive action beside a waiting surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  decorrelation labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection decorrelation pattern is introduced under
  D1.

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
into one decorrelation score. A decorrelation change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, failure, previous delay, independence
rule, and identity in words, C4 decorrelation, waiting
state, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, failure and
independence and identity, decorrelation and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries exponential,
bounded-re-read, fixed-interval, and manual-only dialects
with no declared failure, previous-delay rule, seed, or
next attempt, a poller every client waits identically and
every returning tab re-synchronises, a catalog re-read at
one exact mark for every client, a fixed three-second
poll through endless failure, and a manual Retry that may
duplicate a scheduled attempt, with unknown, loading, and
failed collapsed into dashes, absence, fallback delays, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DCR1 | Manager verdict adopting this decorrelation process | Manager, UI/UX |
| DCR2 | One decorrelation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DCR3 | Subject, failure, base and previous delay, independence rule and range, cap, and budget declared for every variant, FA and EN | Frontend #1, Backend |
| DCR4 | Subject identity, failure, and next attempt in words beside the waiting form, never a bare silence or badge | Frontend #1, QA |
| DCR5 | Unknown, loading, and failed decorrelation states named | Frontend #2, Backend |
| DCR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DCR7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| DCR8 | Decorrelation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DCR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DCR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next previous-delay,
independent-draw, seed-offset, or no-decorrelation change
so variant, subject, failure, previous delay, and
independence basis apply from the start. It takes its
exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
