# Sampling process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (sampling presentation, naming,
variants, identity/subject/signal/scope/sampler/cadence/
window/sample-count/aggregation/retention/gap/next-sample/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs sampling itself: one
published, governed regime in which a named signal of a named
subject is taken at a named cadence over a named window,
producing named samples whose count, gaps, aggregation, and
retention are stated — for example link latency sampled every
30 seconds and kept in memory for 24 hours, fleet health
sampled over the last hour, dashboard sparklines sampled live
from dashboard open, or a tunnel rate carrying its own
`sampled_at` time. It carries a published identity, subject,
signal, scope, sampler and authority, cadence, window,
expected and taken sample counts, aggregation or downsampling
rule, retention and where samples live, gaps and missed
samples, the last and next sample times, evidence gaps, the
clock and source, residual risk, and how the sampling regime
is superseded, expires, or closes. It is distinct from a
sample, one taken value rather than the regime that takes it;
from evaluation, an assessment against criteria rather than
the taking of the values assessed; from a trigger, a standing
rule rather than a taking cadence; from monitoring,
observation in general rather than a declared cadence, window,
and count; from polling or refresh, a browser read habit
rather than a published sampling regime; from a probe or
measurement run, one exercise rather than a continuing regime;
from a chart, sparkline, or series, a rendering rather than
the samples behind it; from an average, aggregate, or bucket,
a reduction rather than the samples reduced; from a counter, a
tally rather than a taken value; from a history, a kept
collection rather than the regime that filled it; from a
benchmark, controlled samples under a run rather than a
standing regime; from unknown, a question sampling was
expected to answer but presently cannot; from healthy,
degraded, down, offline, disabled, revoked, and not
installed, subject states sampling must never imitate; from
loading, failed, empty, and stale reads; from no data, no
samples, and unreported, missing inputs that may or may not
mean anything was sampled; and from a dash, zero, blank, flat
line, or hidden row, renderings that state no sample.
Sampling presentation governs the regime itself: identity,
subject, signal, scope, sampler, cadence, window, counts,
aggregation, retention, gaps, last and next sample, evidence
gaps, residual risk, and closure. A cadence caption was not a
governed sampling regime, a sample count was not a window, a
flat line was not a series of samples, an average was not the
samples behind it, a dash was not a missed sample stated, a
browser interval was not a published cadence, a name beside a
subject was not necessarily sampling, no samples was not
necessarily a down subject, samples present was not
necessarily a healthy subject, and silence, delay, repeated
attempts, or an unverified override never prove sampling is
running, paused, complete, gapped, or superseded by
themselves; that judgement is published, never assumed, and
sampling is never dressed as healthy alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no sampling regime, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md), [component
inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md), and [state copy
FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Sampling presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared sampling treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Sampling identity, subject, signal, scope, sampler, cadence, window, expected and taken counts, aggregation, retention, gaps, last and next sample, evidence gaps, residual risk, closure, and sampling eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a sampling regime on its own say-so, and no
owner treats another owner's silence as proof sampling is
running or stopped. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, signal, scope, sampler, cadence, window, counts,
aggregation, retention, gaps, last and next sample, evidence
gaps, residual, and closure rules; UI/UX states how sampling,
collecting, insufficient-samples, gapped, paused, stopped,
sampling-failed, expired, superseded, unknown, loading,
failed, empty, and stale are presented, named, and reached.
Neither may invent the other's half: sampling presentation
never states a cadence, window, count, or retention Backend
did not publish, and no surface presents a caption, a count, a
flat line, or an average as a governed sampling regime in a
way another surface contradicts. A secret beside a
sampling-bearing surface is never sampling text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a sample was taken.

## 2. Sampling on merged `dev` today

No sampling component ships, and whether a value was sampled
under a regime, accumulated in the browser, downsampled for a
chart, or merely counted is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `sampling`,
`subsample`, `resample`, `median`, `percentile`, `aggregation`,
and `retention` appear zero times, while `sample` appears 36,
`sampled` 11, `samples` 15, `downsample` 2, `cadence` 1 (only
in the design-system preview caption, never a live regime),
`interval` 69, `poll` 67, `polling` 5, `probe` 56,
`measurement` 17, `metric` 49, `average` 1, `aggregate` 5,
`bucket` 10, `granularity` 5, `resolution` 7, `history` 91,
`series` 32, `chart` 223, `sparkline` 5, `debounce` 19,
`hysteresis` 1, `suppress` 7, `watchdog` 63, `threshold` 17,
and `trigger` 50, and `forced-colors`, `aria-keyshortcuts`,
`escalat`, `on-call`, `responder`, and `cooldown` appear zero
times. The near words that do appear mean something else:
`sample` is a caption, a count, or a chart point, `interval`
is mostly a browser timer, and `history` is a kept collection,
never a published regime with its cadence, window, counts,
gaps, and retention. Whether a quiet chart means sampling has
not started, samples were missed, the subject is down, a
summary hid a gap, or nothing was reported is carried by
adjacency and a local caption, and no surface names identity,
subject, signal, scope, sampler, cadence, window, expected
and taken counts, aggregation, retention, gaps, last and next
sample, evidence gaps, residual risk, and closure together
beside the subject.

The link-history caption is the first dialect, a regime
claimed in full by a help line and no sample account stated.
Markup honestly says link latency is sampled every 30 s, kept
in memory for 24 h, and cleared on panel restart
(`index.html:3315`), FA honestly renders the same cadence,
retention, and restart loss (`i18n-fa.js:761`), and the
summary honestly replaces that caption with average latency,
max, up percent, and a sample count with red meaning down
(`app.js:5509`). Yet no surface names the sampling identity,
the expected count for the chosen window beside the taken
count, which samples were missed inside the window, what a
restart gap looks like against a down stretch, or when the
next sample is due, so a caption reads as the whole sampling
vocabulary and a governed regime has no word of its own. Those
local renderings are existing presentation, never a sampling
record invented here; cadence, window, and retention remain
Backend facts.

The fleet card is the second dialect, a window and a count
stated in full and the regime behind them left implied. Copy
honestly names an updated time, a sampled-every-seconds
cadence, and a last-hour window (`app.js:1097`), FA honestly
renders the same (`i18n-fa.js:1091`), the sparkline honestly
downsamples to at most 60 buckets averaging answered pings
while a bucket with any loss keeps a loss mark
(`app.js:9106`), and the footer honestly shows average, loss,
and uptime only when samples exist, a dash otherwise
(`app.js:9170-9172`). Yet no surface names the expected count
for the hour, how many samples were missed or excluded from
the average, what the dash means beside a down subject, or
whether the cadence is the server's regime or a read habit,
so a dash reads as a missed sample stated and a bucket reads
as a sample.

The dashboard sparkline is the third dialect, samples
accumulated in full and the regime left to a code comment. A
comment honestly says sparklines are sampled live from
dashboard open because there is no host history API
(`app.js:12183`), history honestly persists in browser
storage and restarts when storage is blocked, one sample
honestly draws a flat line at the current level
(`app.js:12209`), the connection split honestly says the
panel keeps no per-side history and buckets live samples into
about fourteen groups (`app.js:12606`, `12618`), and
connection sampling honestly runs on a five-second browser
interval (`app.js:12708`). Yet no surface names the cadence,
window, or retention beside the chart, whether a flat line is
one sample or a steady subject, what closing the dashboard
does to the account, or which gaps are browser absence rather
than subject absence, so a flat line reads as a series and a
browser timer reads as a published cadence.

The rate timestamp and the controlled run are the fourth
dialect, a sampled-at time and a sample count delivered in
full and the regime that produced them left invisible. The
tunnel surface honestly carries the rate's own `sampled_at`
into an updated-at line and omits the line when it is absent
(`meshtabs.js:1679-1680`), the benchmark honestly names a
measuring-controlled-samples phase (`app.js:10195`), the
advisor honestly reports an up percent with its sample count
per carrier (`app.js:5466`), and the traffic chart honestly
says it is collecting and needs at least two samples
(`app.js:2664`). Yet no surface names the cadence or window
behind `sampled_at`, how stale a rate may be before it stops
reading as current, how many controlled samples a benchmark
takes or excludes, or what one sample may claim before the
second arrives, so a timestamp reads as a regime and a count
reads as coverage.

## 3. The sampling contract

- **Sampling must earn its authority.** Sampling is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, signal, scope, sampler,
  cadence, window, expected and taken counts, aggregation,
  retention, gaps, last and next sample, evidence gaps,
  residual risk, and closure rules, and a manager verdict
  records why that variant, rather than a cadence caption, a
  sample count, a flat line, an average, an empty state, or
  direct labelling, carries the meaning. Sampling presentation
  never creates a cadence, window, count, gap, or retention
  Backend did not publish, never declares a regime from one
  caption, count, line, silence, delay, or repeated attempts,
  never extends one sampling account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting an aggregate as current sampling,
  a sample count as its coverage account, silence as sampling
  acknowledgement, a loading account as already sampled, no
  record as zero or full coverage, and a subject under
  sampling as healthy are forbidden.
- **One family, named variants, declared semantics.** Sampling
  is exactly one of: agent sampling (published regime over a
  named agent signal, with cadence, window, counts, and
  unreachable consequences, revoked permanent refusal declared
  apart); tunnel sampling (published regime over a named
  tunnel or topology link signal, with forwarding, degraded,
  down, and disabled declared apart); credential sampling
  (published regime over a named credential path, with scope,
  counts, and unreachable consequences, the secret itself
  never rendered); engine sampling (published regime over a
  named engine, core, or service signal, with unread-page and
  not-installed declared apart); panel sampling (published
  regime over the panel's own function, expected restart pause
  declared apart from a sampling gap); record sampling
  (published regime over a named record or subject, with
  evidence gaps and unreachable consequences); collecting,
  declared as such (regime running, too few samples yet for
  the declared use, taken and needed counts named); or no
  sampling, declared as such (no regime for the subject, in
  words). Each variant states its subject, signal, scope,
  cadence, window, counts, aggregation, retention, gaps, and
  closure in the same declaration and is never a second badge,
  count, or refresh button in sampling clothing.
- **Sampling, collecting, insufficient, gapped, paused,
  stopped, sampling-failed, expired, superseded, unknown,
  loading, failed, empty, and stale are thirteen facts.** A
  regime taking samples, a regime not yet at its declared
  minimum, too few samples for the stated use, named missed
  samples inside the window, a regime held by a named guard, a
  regime ended by a named authority, a taking attempt that
  failed, a window that ended by its clock, a regime replaced
  by a newer one, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash, zero,
  pill, dot, flat line, toast, or absence. Planned, unplanned,
  excluded, partial, total, open-ended, queued, waiting,
  remaining, recurred, shared, unreported, and unread are
  distinct further facts, sampling is never dressed as safe or
  as healthy without the published record, and sampling never
  masks degraded, down, cut, expired, revoked, or not-serving
  — those facts are named beside it, including an alert that
  was already open when sampling ran.
- **One regime, one sampling record.** The same regime keeps
  one declared subject, signal, scope, sampler, cadence,
  window, counts, aggregation, retention, gaps, and next
  sample on card, table, chart, list, tooltip, and copied
  report, or the difference is a declared variant with its
  rule named in words where the values are compared. A
  sampling aggregate beside a subject judged not covered, a
  bucket beside the samples it reduces never named, a cadence
  beside its subject, and a subject named on one surface and
  reversed on another are forbidden without that declaration;
  `title` alone is never the sampling account. Repeated
  sampling states whether it is one regime continued, several
  regimes, or a re-sampling after a gap, never a count whose
  rule is unstated.
- **Sampling is a Backend fact, and says so.** A subject,
  signal, scope, sampler, cadence, window, counts,
  aggregation, retention, and gaps run on the exact
  Backend-published clock, samples, and rules, never on a
  browser timer, a toast arrival time, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface
  names that basis — and what backing up, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or
  deleting the subject does to the sampling record — in words
  where a sampling label could appear to contradict the
  evidence. Cadences, windows, counts, gaps, aggregation,
  retention, and next samples are Backend facts and are never
  decided by a browser percent, a list length, a chart
  rescale, or a refresh habit. A browser-accumulated series is
  named as browser-accumulated, with its storage and restart
  behaviour, and is never dressed as a server regime.
- **Sampling, loading, and failed are three states.** An
  unreported subject, signal, scope, sampler, cadence, window,
  count, aggregation, retention, gap, next sample, exclusion,
  or evidence gap is named in words and never a bare dash, a
  hidden hint, an empty plan, a time the browser supplies, or
  a silently swallowed fetch; a failed sampling read names the
  failure, which part of the account still stands, and the
  retry, and never leaves a stale count dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, signal,
  scope, and counts reachable, tunnel surface with subject,
  forwarding, degraded, down, and disabled declared apart,
  engine surface with subject, unread-versus-not-installed
  declared, panel surface with expected and measured declared
  apart, or record surface with subject, evidence gap, and
  unreachable reachable — with its keyboard model stated once;
  the same regime never has a current record on one surface,
  merely stale on another, and absent on a third without a
  verdict recording why. Acting on a sampling state states
  whether it samples, re-samples, bounds, closes, or deletes,
  what evidence it re-reads, and what stop and rollback do to
  the account, before the operator commits; a destructive
  closure confirms with focus on Cancel and names the account
  it withdraws. A manual sample-now control, where one
  exists, is named as manual and its sample is never dressed
  as a scheduled sample.
- **Sampling is a promise kept in words.** A subject, signal,
  scope, sampler, cadence, window, aggregation, retention, or
  closure rule is never changed without the old and new rules
  both named in words before the change, and past samples keep
  the regime they were taken under; a partial rule names which
  subjects moved and which did not, an empty or invalid
  sampling field is uncovered in words, never parsed as no
  subject, full coverage, accepted, or a default, and a
  collecting, failed, expired, or closed sampling account is a
  named state, never a silent absence. A declared sampling
  state is part of the value: card, table, chart, list, and
  copied report carry one regime under one declared sampling
  record, and sampling presentation never turns a count
  account into an evaluation or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, signal, scope, sampler,
  cadence, window, counts, aggregation, retention, gaps, and
  state; agent sampling names its subject, signal, and counts,
  tunnel sampling its subject and
  forwarding-versus-degraded-versus-down-versus-disabled apart,
  credential sampling its subject and former scope apart,
  engine sampling its subject and unread-versus-not-installed
  apart, panel sampling its expected and measured apart,
  record sampling its subject and evidence gap, and a secret
  beside a sampling-bearing surface is never sampling text. A
  sampling account is never auto-corrected by a decision;
  forcing a sampling declaration, re-sampling, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Sampling text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Sampling,
  collecting, insufficient, gapped, paused, stopped,
  sampling-failed, expired, superseded, unknown, loading,
  failed, empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical sampling values stay one token
  isolated in `<bdi>` under Q4, subject and signal words stay
  with them, and no mirroring reverses subject and scope,
  taken and expected, before and after, cadence and window,
  Iran and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted by
  a sampling state.
- **Sampling keeps its identity and actions.** Each
  sampling-bearing subject or chart names its subject in
  words, its signal, scope, cadence, window, counts,
  aggregation, retention, gaps, and consequence are stated
  beside it and never by colour or glyph alone, and any action
  inside or beside a sampling-bearing surface is a real
  control keeping the 32px fine-pointer and 44px touch floors.
  No sampling option, subject, scope, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A sampling-bearing
  subject wraps with its surface without clipping subject,
  signal, scope, sampler, cadence, window, counts, aggregation,
  retention, gaps, next sample, consequence, closure, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating sampling
  surface is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, sampling identity and state survive in system
  colours and words; under reduced-motion, a sampling-bearing
  word still updates in words without moving content or
  implying an account that has not been accepted.

## 4. Proposal gate

Every sampling change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a cadence
caption, a sample count, a flat line, an average, a sampling
account, an empty state, or direct labelling cannot carry the
meaning as well; the sampling identity, subject, signal,
scope, sampler, cadence, window, expected and taken counts,
aggregation, retention, gaps, last and next sample, evidence
gaps, residual risk, closure, and sampling semantics as
published by Backend, including what happens on loss, pending,
partial rule, refusal, open-ended exposure, rollback, and
re-verification and when the sampling state takes effect; the
variant and its presentation pattern and
sampling/collecting/insufficient/gapped/paused/stopped/
sampling-failed/expired/superseded/unknown/loading/failed/
empty/stale/closed rule; the surfaces and sections affected;
the sampling and call-site denominator counted on merged `dev`
before the change, script-injected markup included; sampling
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accepted.
Repurposing sampling to fake a declared account, hide a gap,
overwrite an account silently, spend a confirmation window
silently, declare a value without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unreturned sampling account stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Sampling proof, every change

Proof is per surface, never per sampling state in isolation,
in FA and EN, light and dark.

- Every sampling state actually takes effect with its declared
  variant and semantics: the declared subject, signal, scope,
  sampler, cadence, window, counts, aggregation, retention,
  gaps, and next sample are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The sampling state is announced with its subject and state;
  subject, signal, scope, sampling, collecting, insufficient,
  gapped, paused, stopped, sampling-failed, expired,
  superseded, unknown, loading, failed, empty, stale, and
  current read in words, and empty, loading, and failed states
  are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects inside
  the regime, at the scope edge, at the cadence edge, at the
  window edge, at the collecting-minimum and retention edges,
  planned, unplanned, excluded, unread, no samples, one
  sample, a signal unreachable, a missed sample inside and
  outside the window, a restart gap beside a down stretch, a
  manual sample beside a governed regime, a browser series
  beside a server regime, an alert already open when sampling
  occurs, and across a recurrence render the declared state,
  verdict, and label, a sampling claim follows exactly the
  declared rule, a partial rule names every subject's counts,
  confirmation expiry rolls back in words, a failed read names
  which part of the account still stands, and one regime keeps
  one sampling record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  taken/expected, cadence/window, giver/receiver,
  sent/received, preserved/deleted, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, signal,
  scope, sampler, cadence, window, counts, aggregation,
  retention, gaps, next sample, consequence, closure, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  sampling state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; sampling controls are
  reachable by keyboard with effect announced, a destructive
  closure confirms with focus on Cancel, and a sampling change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  sampling-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never sampling acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared sampling
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Sampling state and empty text
  follow the same rule; no sampling or state word is baked
  into markup in one language only, and the existing FA
  rendering of sampled-every, samples, and collecting wording
  is reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Sampling for a subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in
  every section until closed with merged evidence. No sampling
  change waives either gate; a destructive action beside a
  sampling-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no sampling label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection sampling pattern
  is introduced under D1. `aria-keyshortcuts` is not invented
  for a manual sample-now control; any shortcut follows its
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

Unlike denominators are never added, averaged, or turned into
one sampling score. A sampling change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, signal, scope, sampler, cadence, window,
expected and taken counts, aggregation, retention, gaps, last
and next sample, evidence gaps, residual risk, closure, and
identity in words, C4 sampling state, consequence, and named
states stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and scope and
identity, sampling state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries link-history-caption, fleet-card,
dashboard-sparkline, and rate-timestamp dialects with no
declared identity, subject, signal, scope, sampler, cadence,
window, expected and taken counts, aggregation, retention,
gaps, last and next sample, evidence gaps, or residual risk,
a sampling word that appears nowhere as a governed regime, a
caption with no sample account, a dash with no missed sample
stated, a flat line merged with a steady subject, and a
timestamp that reads as the regime itself, with sampling,
collecting, insufficient, gapped, paused, stopped,
sampling-failed, expired, superseded, loading, and failed
collapsed into dashes, absence, flat lines, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SMP1 | Manager verdict adopting this sampling process | Manager, UI/UX |
| SMP2 | One sampling family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SMP3 | Identity, subject, signal, scope, sampler, cadence, window, expected and taken counts, aggregation, retention, gaps, last and next sample, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| SMP4 | Subject identity, scope, signal, and sampler in words beside the sampling-bearing form, never a bare number or badge | Frontend #1, QA |
| SMP5 | Sampling, collecting, insufficient, gapped, paused, stopped, sampling-failed, expired, superseded, loading, and failed sampling states named | Frontend #2, Backend |
| SMP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SMP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SMP8 | Sampling labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SMP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SMP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next sampling, evaluation, trigger,
arming, disarming, firing, threshold, spike, alert, watchdog,
schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability,
availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, subject, signal, scope,
sampler, cadence, window, expected and taken counts,
aggregation, retention, gaps, last and next sample, and
exclusions apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
