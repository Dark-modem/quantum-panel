# Goodput process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (goodput presentation, naming,
variants, identity/subject/source/destination/direction/path/useful-
bytes/elapsed-window/samples/derivation/exclusions/unit/rounding/
freshness/evidence-gap/residual/refusal presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`.

This document governs goodput itself: one published, governed account
of useful application data delivered for a named subject, from a named
source to a named destination, in a named direction over a named path,
stating useful bytes, elapsed window, samples, derivation, exclusions,
unit, rounding, freshness, evidence gap, residual risk, and change. A
rate numeral, benchmark rank, throughput label, speed badge, or dash
may cite goodput, but none is the account itself.

Goodput is distinct from throughput, which may count wire bits
including overhead; from rate and speed, generic quantity-per-time
accounts; from payload, a counted useful-byte quantity without the
elapsed window; from wire and overhead, carrier quantities; from
traffic, usage, and billable, accumulated or charged quantities; from
ping, latency, jitter, and packet loss, probe measurements; from
probe, diagnostics, and benchmark, examinations or comparisons that
may consume goodput; from health, healthy, unknown, stale, empty,
loading, and failed, states goodput must never imitate; from
evaluation, acceptance, and sign-off; from a recommendation, rank, or
best method, which is advice; from applying, switching, failover, or
any fix, which changes the system; and from a dash, zero, blank,
badge, or absent value, renderings that state no governed account.

A positive numeral was not proof useful bytes were delivered, zero was
not proof nothing was attempted, a dash was not proof goodput was
unmeasured, throughput was not goodput, payload was not a rate, a rank
was not a useful-byte account, a confirmed-data label was not proof of
acknowledgement semantics, and silence, delay, repeated attempts, or
an unverified override never prove goodput is unmeasured, measuring,
measured, zero, partial, failed, stale, unknown, empty, blocked,
legacy, or absent by themselves; that judgement is published, never
assumed. It changes no surface, implements nothing, declares no
goodput account, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Goodput presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared goodput treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Goodput identity, subject, source, destination, direction, path, useful bytes, elapsed window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, change, and goodput semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a goodput account on its own say-so, and no owner
treats another owner's silence as proof goodput is unmeasured,
measuring, measured, zero, partial, failed, stale, unknown, empty,
blocked, or legacy. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task explicitly expands
scope. Backend publishes identity, subject, source, destination,
direction, path, useful bytes, elapsed window, samples, derivation,
exclusions, unit, rounding, freshness, evidence gap, residual, and
change rules; UI/UX states how unmeasured, measuring, measured, zero,
partial, failed, stale, unknown, loading, empty, blocked, and legacy
goodput are presented, named, and reached. Neither may invent the
other's half: goodput presentation never states useful bytes, a
window, a sample count, an exclusion, or an acknowledgement rule
Backend did not publish, and no surface presents throughput, payload,
speed, or rank as governed goodput in a way another surface
contradicts. A secret beside a goodput-bearing surface is never
goodput text, and no credential, token, private key, or webhook secret
is ever rendered or copied to prove goodput.

## 2. Goodput on merged `dev` today

No governed goodput component ships, and whether goodput means the
pair-benchmark cell, its bytes-per-second formatter, the FA
confirmed-data label, a neighbouring wire-throughput value, a
diagnostics Mbps value, or a traffic-throughput claim is rebuilt
surface by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged `dev`,
`goodput` appears 4 times, `throughput` 38, `payload` 116, `wire`
241, `overhead` 63, `benchmark` 111, `loss` 92, `jitter` 21, `rtt`
61, `rate` 307, `speed` 135, `traffic` 261, `usage` 69, `billable`
44, `sample` 36, `average` 1, and `avg` 49, while `forced-colors`,
`aria-keyshortcuts`, and `retransmission` appear zero times. No
surface names identity, subject, source, destination, direction, path,
useful bytes, elapsed window, samples, derivation, exclusions, unit,
rounding, freshness, evidence gap, residual risk, and change together
beside the subject.

The pair-benchmark table is the first dialect, one governed-looking
cell inside a comparison. It honestly heads the column Goodput beside
method, status, source, loss, jitter, RTT, rank, and note, honestly
publishes a value only for a non-legacy completed row whose
`goodput_bytes_s` is numeric, and honestly dashes other rows
(`app.js:10220-10222`), but no surface beside the cell names the
subject pair, source, destination, direction, path, useful bytes,
elapsed window, sample count, derivation, exclusions for headers,
retransmissions, duplicates, or control traffic, sampled-at, or
freshness, and rank adjacency lets a comparison verdict borrow the
authority of a useful-byte account whose denominator is absent.

The formatter is the second dialect, unit and zero by helper. It
honestly converts bytes per second with binary 1024 steps and one
decimal (`app.js:10611-10619`), but every missing, zero, negative, or
otherwise non-positive input becomes exactly `0 B/s`, so a measured
zero, an invalid numeric value, and a value the helper could not
represent share one rendering; the column header does not declare
bytes rather than bits, binary rather than decimal scaling, or one
decimal rounding beside the subject.

The FA label is the third dialect, acknowledgement by translation.
English Goodput is rendered نرخ دادهٔ تأییدشده, confirmed-data rate
(`i18n-fa.js:3856`), but no rendered account states what confirms the
data, which endpoint acknowledges it, whether duplicates and
retransmissions are excluded, or whether the English and FA labels
name the same derivation; translation therefore adds a semantic claim
the cell itself does not publish.

The method board is the fourth dialect, wire throughput beside the
benchmark family. It honestly calls its unit wire bits-per-second,
honestly isolates a positive throughput value in `<bdi dir="ltr">`,
and honestly dashes zero or missing throughput (`app.js:10381`,
`10442`, `10490`), but that account counts carrier bits rather than
useful delivered bytes, zero and unmeasured share the dash, and no
variant declaration beside the pair prevents wire throughput, pair
goodput, and generic speed from being read as one quantity.

Diagnostics and traffic copy are the fifth dialect, neighbouring rates
and claims. Diagnostics honestly says Not measured before a speed
probe and publishes Mbps afterwards (`app.js:8392-8396`), but a tested
missing value is coerced through `|| 0`, Fast and Moderate thresholds
live only in code (`app.js:8404-8405`), and no useful-byte numerator,
window, direction, or exclusion account sits beside Mbps; dashboard
and method copy likewise use Tunnel Traffic Throughput, Server Traffic
Throughput, measured examples, and maximum-throughput claims
(`app.js:701`, `748`, `787`; `i18n-fa.js:246`, `668`, `1289`) without
declaring whether any is goodput, wire throughput, payload rate, or a
qualitative claim.

## 3. The goodput contract

- **Goodput must earn its authority.** Goodput is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, source, destination, direction, path, useful
  bytes, elapsed window, samples, derivation, exclusions, unit,
  rounding, freshness, evidence gap, residual risk, and change rules,
  and a manager verdict records why that variant, rather than a rate
  numeral alone, throughput alone, payload alone, a qualitative claim,
  an empty state, or direct labelling, carries the meaning. Goodput
  presentation never creates useful bytes, a window, a sample, an
  exclusion, or an acknowledgement effect, and never derives delivery
  from one numeral, heading, label, badge, or rank.

- **No silent upgrade or downgrade.** Throughput is never dressed as
  goodput, payload is never dressed as a rate, an unmeasured subject
  is never dressed as zero, a measured zero is never dressed as
  unmeasured, a partial window is never dressed as complete, a legacy
  row is never dressed as a fresh account, a stale value is never
  dressed as current, and a rank is never dressed as useful-byte
  evidence by adjacency. Presenting a confirmed-data label without its
  acknowledgement rule, a formatter zero as a measurement, silence as
  acknowledgement, a loading read as measured, a neighbour subject's
  account as this subject's account, and a copied value as current are
  forbidden.

- **One family, named variants.** Every goodput variant is declared as
  one of: measured account (identity, subject, source, destination,
  direction, path, useful bytes, elapsed window, samples, derivation,
  exclusions, unit, and sampled-at named); measuring account (identity,
  subject, direction, path, samples so far, elapsed window so far, and
  completion rule named, never final by adjacency); zero account
  (attempted subject, direction, window, samples, and why no useful
  bytes were delivered named); partial account (covered and missing
  samples, directions, or window named); historical account (identity,
  sampled-at, age, subject, derivation, and read-only boundary named);
  entry or empty state (which account would appear and why none does
  named); applied consequence (before-account identity, change
  applied, after-account identity, and rollback named, never the
  goodput account itself); or copied or exported account (language,
  redaction rule, identity, and completeness named). Each variant
  states subject, direction, useful bytes or their absence, window,
  samples, derivation, exclusions, unit, freshness, and change beside
  the subject.

- **Unmeasured, measuring, measured, zero, partial, failed, stale,
  unknown, loading, empty, blocked, and legacy are distinct facts.**
  No account yet, an account in progress, a completed useful-byte
  account, an attempted account delivering no useful bytes, incomplete
  coverage, an account that failed, an old account, a question
  presently unanswerable, a read still in flight, no account loaded, an
  account prevented by a named blocker, and a legacy row never share
  one dash, zero, badge, rank, or sentence. A state that cannot be
  returned is named unreturned with its owner and next step, never
  rounded up to measured or zero.

- **Identity survives comparison.** One goodput account keeps one
  declared identity, subject, source, destination, direction, path,
  useful bytes, elapsed window, samples, derivation, exclusions, unit,
  freshness, evidence gap, and change rule wherever it is compared. A
  pair-benchmark cell beside a method-board throughput value, a
  diagnostics Mbps value beside a dashboard rate, a before-switch
  account beside an after-switch account, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a remeasurement after new evidence, never a
  numeral whose numerator, direction, or window silently changed.

- **Numerator, window, and exclusions carry the account.** Every
  goodput value names useful bytes delivered, elapsed window, sample
  count, source, destination, direction, path, derivation, and what
  was excluded: headers, retransmissions, duplicates, control traffic,
  unacknowledged data, and data outside the window. Unit declares
  bytes or bits and binary or decimal scaling; rounding and tie
  handling are published beside the value, never only in a formatter.
  A rate without its numerator and window is a claim, and a
  confirmed-data label without its acknowledgement rule is not an
  account.

- **Absence is stated, never implied.** An unreported identity,
  subject, source, destination, direction, path, useful-byte count,
  elapsed window, sample count, derivation, exclusion, unit, rounding,
  freshness, evidence gap, or change is named in words and never a
  bare dash, supplied zero, hidden denominator, absent row, swallowed
  read, or rank that quietly absorbed the gap. Samples expected but
  none taken, directions expected but not measured, exclusions expected
  but undeclared, and history expected but none recorded are part of
  the account, and the retry or remeasurement path is named without
  leaving a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, direction, state, useful bytes,
  window, samples, derivation, unit, freshness, and actions reachable,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent a goodput dialect. A goodput surface with subject,
  direction, numerator, window, and samples in words is never replaced
  by a numeral alone on one surface, throughput alone on a second, and
  absence on a third without a verdict recording why.

- **Change is a new account.** A remeasurement, subject change,
  direction change, path change, sample or window change, derivation
  change, exclusion change, unit change, reset, or removal is a
  separate, named change with before and after identities, what
  evidence it preserves, what it withdraws, and how rollback or
  re-verification works. A manual measure control, where one exists, is
  named as manual, names its subject, direction, path, samples, and
  traffic consequence before it runs, and never silently spends a
  confirmation window, starts a switch, or replaces the previous
  account without naming the replacement.

- **Copy follows one system.** Goodput state, subject, direction,
  numerator, window, sample, derivation, exclusion, empty, loading,
  failed, stale, and blocked text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries goodput meaning in one language only, and
  the FA confirmed-data wording is reconciled with the published
  acknowledgement rule through that one system. Technical values,
  method and engine names, addresses, units, and timestamps inside FA
  sentences are isolated with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  goodput-bearing subject names its subject, source, destination,
  direction, path, state, useful bytes, window, samples, derivation,
  unit, and freshness in words and never by colour, glyph, numeral,
  rank, or bold weight alone, and any action inside or beside a
  goodput-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No goodput option, subject,
  direction, derivation explanation, retry path, or rollback path is
  reachable only by hover or `title`.

- **Size and survival are declared.** A goodput-bearing subject wraps
  with its surface without clipping subject, source, destination,
  direction, path, useful bytes, elapsed window, samples, derivation,
  exclusions, unit, rounding, freshness, evidence gap, change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating goodput surface is a named
  variant with a keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, goodput identity and state
  survive in system colours and words; under reduced-motion, a
  goodput-bearing word still updates in words without moving content
  or implying delivery that is not published.


## 4. Proposal gate

Every goodput change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a rate numeral alone,
throughput alone, payload alone, a qualitative claim, an empty state,
or direct labelling cannot carry the meaning as well; the goodput
identity, subject, source, destination, direction, path, useful bytes,
elapsed window, samples, derivation, exclusions, unit, rounding,
freshness, evidence gap, residual risk, change, and goodput semantics
as published by Backend, including what happens on partial coverage,
failed measurement, zero delivery, stale evidence, open-ended
exposure, switch, rollback, and re-verification and when the goodput
state takes effect; the variant and its presentation pattern and
unmeasured/measuring/measured/zero/partial/failed/stale/unknown/
loading/empty/blocked/legacy rule; the surfaces and sections affected;
the goodput and call-site count counted on merged `dev` before the
change, script-injected markup included; goodput wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not accepted.
Repurposing goodput to fake a declared account, hide an unmeasured
direction, overwrite an account silently, spend a confirmation window
silently, declare a rank without its evidence path, or carry state is
forbidden. No data, state, rule, or effect is invented here; an
unreturned goodput account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Goodput proof, every change

Proof is per surface, never per goodput state in isolation, in FA and
EN, light and dark.

- Every goodput state actually takes effect with its declared variant
  and semantics: the declared subject, source, destination, direction,
  path, useful bytes, elapsed window, samples, derivation, exclusions,
  unit, rounding, and freshness are present at that call site, verified
  in the rendered layout, not assumed from the control name.

- The goodput state is announced with its subject and state; subject,
  direction, unmeasured, measuring, measured, zero, partial, failed,
  stale, unknown, loading, empty, blocked, legacy, and current read in
  words, and empty, loading, and failed states are named, never an
  exact numeral, a bare dash, a bare question mark, a supplied zero, a
  hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  history value, a history value beside a fresh account, every sample
  completed, exactly one sample missing, exactly one direction
  unmeasured, useful bytes exactly zero, one useful byte in the window,
  a value at its rounding bound, one unit below the bound, a partial
  window beside a complete window, a failed measurement beside a
  completed account, a stale account beside the previous account, wire
  throughput beside goodput, payload beside goodput, a rank beside the
  account that justified it, a copied account beside the rendered
  account, samples expected but none taken, a subject added while
  goodput measures, monitoring off beside a measured subject, a manual
  measurement beside automatic measurement, a browser fallback beside a
  server value, an alert already open for a measured subject, and
  across a remeasurement render the declared state, verdict, and label,
  a goodput claim follows exactly the declared rule, a partial account
  names every missing sample or direction, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one goodput account keeps one goodput record wherever it
  is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject, source, destination,
  direction, path, useful bytes, elapsed window, samples, derivation,
  exclusions, unit, rounding, freshness, evidence gap, change, or
  action control is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the goodput state;
  removing colour, badge, numeral, rank, and bold styling loses no
  information.

- Focus preserves update and re-render; goodput controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a goodput change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, goodput-bearing updates still
  read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
goodput acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the goodput call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared goodput treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-
   colors, across collapse widths and both plans; goodput never silently
   shrinks, and a removed dialect needs scripted proof of no remaining
   references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-
   measured on the same goodput accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Goodput state and empty
  text follow the same rule; no goodput or state word is baked into
  markup in one language only, and the existing FA confirmed-data
  rendering is reconciled through that one system, never by a new
  synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the agent-
  detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Goodput
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No goodput change waives either gate; a
  destructive action beside a goodput-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale-evidence threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no goodput label calls an account fresh, stale, online,
  or offline from an invented comparison, and no bulk-selection goodput
  pattern is introduced under D1. `aria-keyshortcuts` is not invented
  for a manual goodput control; any shortcut follows its own governed
  process.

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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into one
goodput score. A goodput change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
source, destination, direction, path, useful bytes, elapsed window,
samples, derivation, exclusions, unit, rounding, freshness, evidence
gap, residual risk, change, and identity in words, C4 goodput state,
consequence, and named states stated, C5 direction and values honest
in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and direction and identity,
goodput state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries pair-table, formatter, FA-label, method-board-throughput, and
diagnostics/traffic-copy dialects with no declared identity, subject,
source, destination, direction, path, useful bytes, elapsed window,
samples, derivation, exclusions, unit, rounding, freshness, evidence
gap, or residual risk, a formatter zero shared by measured zero and
invalid values, an acknowledgement claim carried only by translation,
wire throughput and diagnostics Mbps beside the goodput family, and
maximum-throughput claims with no useful-byte account, with unmeasured,
measuring, measured, zero, partial, failed, stale, unknown, loading,
empty, blocked, and legacy collapsed into numerals, dashes, absence,
or swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| GDP1 | Manager verdict adopting this goodput process | Manager, UI/UX |
| GDP2 | One goodput family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| GDP3 | Identity, subject, source, destination, direction, path, useful bytes, elapsed window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| GDP4 | Subject identity and goodput in words beside the goodput-bearing form, never a bare numeral, throughput value, or shared label | Frontend #1, QA |
| GDP5 | Unmeasured, measuring, measured, zero, partial, failed, stale, unknown, loading, empty, blocked, and legacy goodput states named | Frontend #2, Backend |
| GDP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| GDP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| GDP8 | Goodput labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| GDP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GDP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next goodput, benchmark, diagnostics, ping, packet-loss,
latency, jitter, speed, rate, throughput, traffic, usage, billable,
wire, payload, overhead, coefficient, ratio, numerator, denominator,
coverage, gap, sampling, evaluation, trigger, arming, disarming,
firing, threshold, spike, alert, watchdog, schedule, failover, fallback,
retry, escalation, on-call, backup-responder, agent-state, tunnel-state,
certificate, alerting, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability, availability,
stability, uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, source, destination, direction, path, useful bytes,
elapsed window, samples, derivation, exclusions, unit, rounding,
freshness, evidence gap, and change apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index update
remains last, after a recount.
