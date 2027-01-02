# Benchmark process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (benchmark presentation, naming,
variants, identity/subject-pair/topology/endpoints/candidates/
methods-tested/methods-skipped/consent/samples/duration/metrics/
rank-rule/recommendation/cleanup-receipts/started-at/finished-at/
freshness/exclusions/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`.

This document governs benchmark itself: one published, governed
comparison run between a named subject pair over a named topology,
stating which candidates and methods were tested and which were
skipped, under whose consent, with how many samples over what
duration, publishing metrics, rank rule, recommendation, cleanup
receipts, start and finish, freshness, exclusions, residual risk, and
change. A rank, score, badge, best-method label, history row, or Start
button may cite benchmark, but none is the run itself.

Benchmark is distinct from ping, latency, jitter, packet loss, rate,
speed, throughput, and goodput, measurements a run may consume; from
probe and diagnostics, which examine rather than compare candidates;
from traffic, usage, billable, wire, payload, and overhead, counted
quantities; from health, healthy, unknown, stale, empty, loading, and
failed, states benchmark must never imitate; from evaluation,
acceptance, and sign-off; from a recommendation or best method, which
is advice; from applying, switching, failover, or any fix, which
changes the system; from a watchdog, rescue, alert, or escalation
inference; from a log, audit record, or support report; and from a
dash, zero, blank, badge, dot, rank numeral, star, or absent value,
renderings that state no governed run.

A completed run was not proof every candidate was tested, rank one was
not proof of fitness beyond the named pair, topology, samples, and
window, an unmeasured method was not a failed method, a history best
was not a current recommendation, cleanup-unverified was not cleaned
up, consent from one endpoint was not consent from both, and silence,
delay, repeated attempts, or an unverified override never prove
benchmark is not-run, consent-pending, running, complete, partial,
failed, stopped, unset, unknown, empty, unmeasured, stale,
cleanup-unverified, blocked, or absent by themselves; that judgement
is published, never assumed. It changes no surface, implements
nothing, declares no benchmark run, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Benchmark presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared benchmark treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Benchmark identity, subject pair, topology, endpoints, candidates, methods tested and skipped, consent, samples, duration, metrics, rank rule, recommendation, cleanup receipts, timing, freshness, exclusions, residual risk, change, and benchmark semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a benchmark run on its own say-so, and no owner
treats another owner's silence as proof benchmark is complete,
partial, failed, stopped, unset, unknown, empty, unmeasured, stale,
cleanup-unverified, or blocked. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity, subject
pair, topology, endpoints, candidates, methods tested and skipped,
consent, samples, duration, metrics, rank rule, recommendation,
cleanup receipts, timing, freshness, exclusions, residual, and change
rules; UI/UX states how not-run, consent-pending, running, complete,
partial, failed, stopped, unset, unknown, loading, empty, unmeasured,
stale, cleanup-unverified, and blocked benchmark are presented, named,
and reached. Neither may invent the other's half: benchmark
presentation never states a candidate, method, sample count, metric,
rank rule, recommendation, or cleanup effect Backend did not publish,
and no surface presents a rank, best label, or history row as a
governed benchmark run in a way another surface contradicts. A secret
beside a benchmark-bearing surface is never benchmark text, and no
credential, token, private key, or webhook secret is ever rendered or
copied to prove benchmark, consent, or cleanup.

## 2. Benchmark on merged `dev` today

No governed benchmark component ships, and whether benchmark means the
pair wizard, its run table, a previous-tests history row, a historical
method board, a carrier leaderboard, a smart-benchmark claim, or a
path test is rebuilt surface by surface from competing dialects.
Across the sixteen panel script, markup, and style files checked on
merged `dev`, `benchmark` appears 111 times, `bench` 176, `carrier`
340, `score` 58, `throughput` 38, `rtt` 50, `jitter` 21, `loss` 92,
`probe` 56, `duration` 9, `report` 106, `retry` 112, `cancel` 89,
`progress` 40, `history` 91, `compare` 19, `rank` 26, `recommend` 37,
`stale` 36, `unknown` 143, `empty` 331, `checked_at` 2,
`published_at` 3, `is_active` 16, and `metrics` 46, with بنچمارک 37
times, while `best_carrier`, `target_host`, `winner`,
`forced-colors`, and `aria-keyshortcuts` appear zero times. No surface
names identity, subject pair, topology, endpoints, candidates,
methods tested, methods skipped, consent, samples, duration, metrics,
rank rule, recommendation, cleanup receipts, started-at,
finished-at, freshness, exclusions, residual risk, and change together
beside the subject.

The pair wizard is the first dialect, a governed-looking selection
before an ungoverned run account. It honestly names Pair Benchmark,
comparing installed CTunnel methods between two enrolled topology
members, honestly warns that active measurement requires consent from
both endpoints and cleanup must be acknowledged separately by each,
and honestly badges stability first with unmeasured methods not ranked
(`index.html:3100-3114`; `app.js:1020-1023`), honestly walks topology,
Iran agent, foreign agent, and cores in four steps (`app.js:9947-9953`),
and honestly keeps a persistent selection summary of topology, agents,
datacenters, and selected cores and method count (`app.js:9827-9845`),
but step four says select cores while only the CTunnel core can be
picked, no surface names the sample count, duration, target, consent
state of each endpoint, or methods that will be skipped before Start,
and a dash in the summary is at once unselected, unloaded, and
unavailable.

The run view is the second dialect, phases and a ranked table. It
honestly starts only through the authenticated pair-run call with
topology, both servers, both agents, and the method list
(`app.js:10167`), honestly polls, stops by run id, and names consent,
measuring, and cleanup-receipt phases in words (`app.js:10173-10204`),
honestly separates Completed, Did not come up, Failed, Stopped, and
Pending per method, honestly publishes loss, jitter, RTT, goodput, and
rank only for a non-legacy completed row and dashes otherwise
(`app.js:10220-10224`), and honestly states cleanup confirmed only
when both endpoints confirmed it, otherwise cleanup unverified with
per-method receipts (`app.js:10211-10215`), but the head badge reads
Finished for partial, stopped, and failed runs alike beside a
completed-only count, the rank rule and stability weighting, sample
count, and duration live nowhere beside the rank, and a dash is at
once unmeasured, failed, stopped, legacy, and not yet run.

Previous tests are the third dialect, history as verdict. The card
honestly names the last ten runs, newest first (`index.html:3116-3123`),
and each row honestly keeps finished time in the reader's locale,
topology, Iran-to-foreign agents, completed-over-total cores, and best
method with its source (`app.js:9913-9944`), but the card hides
entirely when history is empty so no runs, unrecorded runs, and a
failed history read share one absence, best method carries no metrics,
rank rule, sample count, or age beside it, full topology and agent
names hide in `title`, and an old best reads with the same authority
as a fresh recommendation.

The method board is the fourth dialect, historical rows under a live
name. It honestly declares historical CTunnel observations read-only
with new active work belonging to the pair wizard (`app.js:10283-10285`),
honestly separates Reachable and Blocked and keeps the honest word for
converge-timeout, stopped, and unprobed rows, and honestly dashes
missing latency, throughput, PMTU, and score while truncating error
text (`app.js:10436-10458`), but the recommended star explains itself
only in `title`, the score rule, sampled-at, run identity, and sample
count are absent beside the score, throughput of exactly zero dashes
like unmeasured, and refresh history, live probing, and method
history share one board name with no variant declaration beside the
pair.

Legacy copy is the fifth dialect, claims without a governed surface.
Carrier Benchmark & Auto-Pilot, automatic failover off by default, a
packet-loss trigger threshold, a Carrier Performance Leaderboard, a
path test before any tunnel with temporary servers removed afterwards,
quality score columns, and last-benchmark, empty, running, complete,
failed, and load-failed sentences remain in copy (`app.js:951-1018`,
`1171-1225`), and FA copy still promises a smart multi-protocol
benchmark across all seven protocols and the best protocol for lowest
packet loss (`i18n-fa.js:647-660`), but no rendered surface declares
which of these accounts, if any, a current run belongs to, failover
and auto-pilot sit beside benchmark wording with no applied-change
boundary, and one benchmark name covers pair comparison, carrier
ranking, path testing, smart discovery, and history with no variant,
denominator, or freshness beside the subject.

## 3. The benchmark contract

- **Benchmark must earn its authority.** Benchmark is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject pair, topology, endpoints, candidates, methods
  tested, methods skipped, consent, samples, duration, metrics, rank
  rule, recommendation, cleanup receipts, started-at, finished-at,
  freshness, exclusions, residual risk, and change rules, and a
  manager verdict records why that variant, rather than a rank alone,
  a best label alone, a qualitative claim, an empty state, or direct
  labelling, carries the meaning. Benchmark presentation never creates
  a candidate, method, sample, metric, rank rule, recommendation, or
  cleanup effect, and never derives fitness, completeness, or
  reachability from one rank, heading, label, badge, or history row.

- **No silent upgrade or downgrade.** A partial run is never dressed
  as complete, an unmeasured method is never dressed as failed or
  ranked, a history best is never dressed as a current
  recommendation, cleanup-unverified is never dressed as cleaned up,
  one endpoint's consent is never dressed as both, a legacy or
  historical row is never dressed as a fresh pair run, and a
  recommendation is never dressed as an applied switch by adjacency.
  Presenting rank one as acceptance, a score as a verdict, a skipped
  method as a tested method, a failed read as no history, silence as
  acknowledgement, a loading read as complete, a neighbour pair's run
  as this pair's run, and a stale report as current are forbidden.

- **One family, named variants.** Every benchmark variant is declared
  as one of: pair run (identity, topology, both endpoints, candidates,
  methods tested and skipped, consent, samples, duration, metrics,
  rank rule, and cleanup receipts named); run in progress (run
  identity, phase, current candidate, completed-over-declared count,
  consent and cleanup state named, never finished by adjacency);
  previous-tests history (run identity, finished-at, age, pair,
  completed-over-total, best method with its metrics and rank rule
  named, never a current recommendation); historical method board
  (pair, sampled-at or age, score rule, and read-only boundary named);
  entry or empty state (which runs would appear and why none does
  named); applied consequence (before-run identity, change applied,
  after-run identity, and rollback named, never the benchmark account
  itself); or copied or exported report (language, redaction rule, run
  identity, and completeness named). A recommendation is advice, never
  an applied change. Each variant states its subject pair, candidates,
  methods, consent, samples, metrics, rank rule, timing, freshness,
  and change beside the subject.

- **Not-run, consent-pending, running, complete, partial, failed,
  stopped, unset, unknown, loading, empty, unmeasured, stale,
  cleanup-unverified, and blocked are distinct facts.** No run yet,
  waiting for an endpoint's consent, a run in progress, every declared
  method finished, some methods skipped or failed, the run itself
  failed, an operator-stopped run, nothing configured to compare, a
  question presently unanswerable, a read still in flight, no report
  loaded, a candidate with no measurement, an old report, cleanup
  receipts outstanding, and a run prevented by a named blocker never
  share one dash, badge, rank, or sentence. A state that cannot be
  returned is named unreturned with its owner and next step, never
  rounded up to complete or best.

- **Identity survives comparison.** One benchmark run keeps one
  declared identity, subject pair, topology, endpoints, candidates,
  methods, consent, samples, duration, metrics, rank rule, timing,
  freshness, exclusions, and change rule wherever it is compared. A
  history row beside a fresh run, a method-board row beside a pair
  row, a before-switch report beside an after-switch report, and a
  copied report beside the rendered report name whether they are one
  account continued, several accounts, or a rerun after new evidence,
  never a rank whose denominator, pair, or sample count silently
  changed.

- **Rank carries evidence and boundary.** Every rank, score, and best
  label names its subject pair, candidates ranked, candidates
  unmeasured or excluded, samples, duration, metrics, rank rule
  including stability weighting and tie handling, recommendation
  boundary, what applying it would change, what it would never
  change, and how it is re-verified. Rank thresholds, score
  deductions, and badge rules are published beside the row or run,
  never only in code. A rank without its denominator is a claim, a
  recommendation without a boundary is not an instruction, and an
  auto-switch mark never implies consent, safety, or completion.

- **Absence is stated, never implied.** An unreported subject pair,
  topology, endpoint, candidate, method, consent, sample count,
  metric, rank rule, cleanup receipt, timing, freshness, exclusion,
  or change is named in words and never a bare dash, a hidden
  denominator, an absent row, a swallowed read, or a rank that
  quietly absorbed the gap. Methods skipped, candidates excluded,
  endpoints not consenting, cleanup expected but unacknowledged, and
  history expected but none recorded are part of the account, and the
  retry or rerun path is named without leaving a stale best dressed
  as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject pair, candidates, state, metrics,
  rank rule, timing, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  benchmark dialect. A benchmark surface with pair, candidates,
  consent, samples, and timing in words is never replaced by a rank
  numeral alone on one surface, a star alone on a second, and absence
  on a third without a verdict recording why.

- **Change is a new account.** A rerun, candidate-set change, method
  change, sample or duration change, rank-rule change, consent change,
  cleanup, reset, or removal is a separate, named change with before
  and after identities, what evidence it preserves, what it withdraws,
  and how rollback or re-verification works. A manual Start control,
  where one exists, is named as manual, names its pair, candidates,
  consent, and cleanup consequence before it runs, and never silently
  spends a confirmation window, starts a switch, or replaces the
  previous report without naming the replacement.

- **Copy follows one system.** Benchmark state, candidate, method,
  rank, recommendation, cleanup, empty, loading, failed, stale, and
  blocked text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries benchmark meaning in one language only. Technical values,
  method and engine names, addresses, and timestamps inside FA
  sentences are isolated with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  benchmark-bearing subject names its subject pair, candidates, state,
  consent, samples, metrics, rank rule, timing, and freshness in words
  and never by colour, glyph, rank numeral, star, or bold weight
  alone, and any action inside or beside a benchmark-bearing surface
  is a real control keeping the 32px fine-pointer and 44px touch
  floors. No benchmark option, candidate, method, rank explanation,
  cleanup path, or rollback path is reachable only by hover or
  `title`.

- **Size and survival are declared.** A benchmark-bearing subject
  wraps with its surface without clipping subject pair, topology,
  endpoints, candidates, methods, consent, samples, duration,
  metrics, rank rule, recommendation, cleanup receipts, timing,
  freshness, change, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  benchmark surface is a named variant with a keyboard-reachable path
  to the full declaration, never an omitted row alone. In
  forced-colors, benchmark identity and state survive in system
  colours and words; under reduced-motion, a benchmark-bearing word
  still updates in words without moving content or implying a run
  that has not finished, and a pulsing Start button never implies
  progress that is not published.

## 4. Proposal gate

Every benchmark change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a rank alone, a best label
alone, a qualitative claim, an empty state, or direct labelling cannot
carry the meaning as well; the benchmark identity, subject pair,
topology, endpoints, candidates, methods tested, methods skipped,
consent, samples, duration, metrics, rank rule, recommendation,
cleanup receipts, started-at, finished-at, freshness, exclusions,
residual risk, change, and benchmark semantics as published by
Backend, including what happens on consent refusal, partial run,
failed method, stopped run, cleanup-unverified, open-ended exposure,
switch, rollback, and re-verification and when the benchmark state
takes effect; the variant and its presentation pattern and
not-run/consent-pending/running/complete/partial/failed/stopped/
unset/unknown/loading/empty/unmeasured/stale/cleanup-unverified/
blocked rule; the surfaces and sections affected; the benchmark and
call-site count counted on merged `dev` before the change,
script-injected markup included; benchmark wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not accepted.
Repurposing benchmark to fake a declared run, hide an untested
candidate, overwrite a report silently, spend a confirmation window
silently, declare a rank without its evidence path, or carry state is
forbidden. No data, state, rule, or effect is invented here; an
unreturned benchmark account stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Benchmark proof, every change

Proof is per surface, never per benchmark state in isolation, in FA
and EN, light and dark.

- Every benchmark state actually takes effect with its declared
  variant and semantics: the declared subject pair, topology,
  endpoints, candidates, methods tested, methods skipped, consent,
  samples, duration, metrics, rank rule, recommendation, cleanup
  receipts, started-at, finished-at, and freshness are present at
  that call site, verified in the rendered layout, not assumed from
  the control name.

- The benchmark state is announced with its subject pair and state;
  subject pair, candidates, not-run, consent-pending, running,
  complete, partial, failed, stopped, unset, unknown, loading, empty,
  unmeasured, stale, cleanup-unverified, blocked, and current read in
  words, and empty, loading, and failed states are named, never an
  exact rank, a bare dash, a bare question mark, a supplied zero, a
  hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no run beside a history
  best, a history best beside a fresh run, every method completed,
  exactly one method skipped, exactly one candidate unmeasured, a tie
  at rank one, rank one beside an excluded candidate, a failed method
  beside a completed run, a stopped run beside the previous report,
  one endpoint consenting beside the other refusing, cleanup confirmed
  by one endpoint only, a score at its declared bound, one point below
  the bound, a switch beside the report that justified it, a copied
  report beside the rendered report, samples expected but none taken,
  a candidate added while benchmark runs, monitoring off beside a
  compared pair, a manual run beside automatic measurement, a browser
  fallback beside a server value, an alert already open for a compared
  pair, and across a rerun render the declared state, verdict, and
  label, a benchmark claim follows exactly the declared rule, a partial
  run names every skipped method, confirmation expiry rolls back in
  words, a failed read names which part of the account still stands,
  and one benchmark run keeps one benchmark record wherever it is
  compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, start/end, or giver/receiver pair is
  silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject pair, topology,
  endpoints, candidates, methods, consent, samples, duration, metrics,
  rank rule, recommendation, cleanup receipts, timing, freshness,
  change, or action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the benchmark
  state; removing colour, badge, rank numeral, star, and bold styling
  loses no information.

- Focus preserves update and re-render; benchmark controls are
  reachable by keyboard with effect announced, a destructive removal
  confirms with focus on Cancel, and a benchmark change never strands
  focus or removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, benchmark-bearing updates
  still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
benchmark acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the benchmark call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared benchmark treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-
   colors, across collapse widths and both plans; benchmark never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-
   measured on the same benchmark accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Benchmark state and empty
  text follow the same rule; no benchmark or state word is baked into
  markup in one language only, and the existing FA rendering of
  benchmark, carrier, rank, best, consent, and cleanup wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the agent-
  detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections.
  Benchmark for a subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No benchmark change waives either gate;
  a destructive action beside a benchmark-bearing surface still
  confirms with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale-evidence threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no benchmark label calls a report fresh, stale, online,
  or offline from an invented comparison, and no bulk-selection
  benchmark pattern is introduced under D1. `aria-keyshortcuts` is not
  invented for a manual benchmark control; any shortcut follows its
  own governed process.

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
benchmark score. A benchmark change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject
pair, topology, endpoints, candidates, methods tested, methods
skipped, consent, samples, duration, metrics, rank rule,
recommendation, cleanup receipts, started-at, finished-at, freshness,
exclusions, residual risk, change, and identity in words, C4 benchmark
state, consequence, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject pair and candidates and identity,
benchmark state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries pair-wizard, run-table, previous-tests, method-board, and
legacy-copy dialects with no declared identity, subject pair,
topology, endpoints, candidates, methods tested, methods skipped,
consent, samples, duration, metrics, rank rule, recommendation,
cleanup receipts, started-at, finished-at, freshness, exclusions, or
residual risk, rank and score rules living nowhere beside the rank, a
step-four cores promise beside a CTunnel-only pick, a Finished badge
over partial and stopped runs, a hidden empty history, and a
title-only recommended star, with not-run, consent-pending, running,
complete, partial, failed, stopped, unset, unknown, loading, empty,
unmeasured, stale, cleanup-unverified, and blocked collapsed into
ranks, badges, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BMK1 | Manager verdict adopting this benchmark process | Manager, UI/UX |
| BMK2 | One benchmark family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BMK3 | Identity, subject pair, topology, endpoints, candidates, methods tested, methods skipped, consent, samples, duration, metrics, rank rule, recommendation, cleanup receipts, started-at, finished-at, freshness, exclusions, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| BMK4 | Subject identity and benchmark in words beside the benchmark-bearing form, never a bare rank, star, or shared label | Frontend #1, QA |
| BMK5 | Not-run, consent-pending, running, complete, partial, failed, stopped, unset, unknown, loading, empty, unmeasured, stale, cleanup-unverified, and blocked benchmark states named | Frontend #2, Backend |
| BMK6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| BMK7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| BMK8 | Benchmark labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BMK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BMK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next benchmark, diagnostics, ping, packet-loss, latency,
jitter, speed, rate, throughput, traffic, usage, billable, wire,
payload, overhead, coefficient, ratio, numerator, denominator,
coverage, gap, sampling, evaluation, trigger, arming, disarming,
firing, threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder, agent-state,
tunnel-state, certificate, alerting, repair, restore, rollback, backup,
update, credential, engine-purge, resilience, reliability,
availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, subject pair, topology, endpoints,
candidates, methods tested, methods skipped, consent, samples,
duration, metrics, rank rule, recommendation, cleanup receipts,
started-at, finished-at, freshness, exclusions, and change apply from
the start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
