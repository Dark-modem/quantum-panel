# Ping process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (ping presentation, naming,
variants, identity/subject/source/target/path/protocol/
sent/received/loss/RTT/jitter/timeout/interval/sampled-at/
freshness/evidence-gap/residual/refusal presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs ping itself: one published, governed
account of a named probe from a named source to a named
target over a named path — for example a GRE tunnel ping,
a peer public-IP ping outside the tunnel, a TCP-latency
fallback when ICMP is filtered, a diagnostics ping run, a
persisted ping-history sparkline, a watchdog check, or a
manual Ping action. A ping value may cite a latency, but
ping is the probe account, not the millisecond alone. It
carries a published identity, subject, source, target,
path (inside the tunnel, outside the tunnel, control
session, or public internet), protocol (ICMP echo, TCP
latency, session liveness, or another named probe),
packets sent and received, packet loss, round-trip time
(average, minimum, and maximum where published), jitter,
timeout and retry rule, interval and sampled-at time,
inclusions and exclusions, source and clock, unit and
rounding, data quality and gaps, freshness, evidence
gaps, residual risk, and how the account changes or is
superseded. It is distinct from latency, the duration a
ping may report but a session-up word does not become;
from jitter and packet-loss percent, companion measures
rather than the probe; from rate, speed, and throughput,
quantities per unit time rather than a round trip; from
traffic, usage, and billable, flow and consumed or
charged quantities; from wire, payload, and overhead,
counted quantities; from coefficient, ratio, percent,
fraction, and share, relationships; from a total, count,
or average with no probe stated; from quota, limit, and
capacity, bounds beside a ping; from price, invoice, and
charge; from a sample or sampling, the evidence a ping
is derived from; from evaluation; from healthy, unknown,
stale, empty, loading, and failed, states ping must
never imitate; from eligibility and scope; from weight,
the configured distribution rule; from heartbeat and
keepalive, liveness signals that are not a named ping
unless published as one; from a watchdog or rescue
inference drawn from ping, which is a consequence, never
the probe itself; and from a dash, zero, blank, badge,
dot, sparkline, animated ping ring, or absent value,
renderings that state no ping account. Ping presentation
governs the probe claim: identity, subject, source,
target, path, protocol, sent, received, loss, RTT,
jitter, timeout, interval, sampled-at, freshness,
evidence gaps, residual risk, and change. An answered
ping was not automatically a governed account stated, a
TCP latency was not an ICMP reply, session up was not a
ping, no answer was not proof the tunnel carries no
data, ICMP filtered was not down, a lowest-of-peers
millisecond was not every peer's ping, a sparkline was
not the samples behind it, a Ping button was not a
result, an animated ring was not a probe, evidence for
one target was not a ping for its neighbours, and
silence, delay, repeated attempts, or an unverified
override never prove ping is answered, unanswered,
filtered, unrecorded, complete, or absent by themselves;
that judgement is published, never assumed, and ping is
never dressed as healthy alone, unknown alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no ping account,
and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Ping presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared ping treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Ping identity, subject, source, target, path, protocol, sent, received, loss, RTT, jitter, timeout, interval, sampled-at, freshness, evidence gaps, residual risk, change, and ping semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a ping account on its own say-so, and
no owner treats another owner's silence as proof ping is
answered, unanswered, filtered, unrecorded, complete, or
absent. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, source, target, path, protocol, sent, received,
loss, RTT, jitter, timeout, interval, sampled-at,
freshness, evidence gaps, residual, and change rules;
UI/UX states how answered, unanswered, filtered,
TCP-fallback, session-up, unrecorded, anomalous, missing,
unknown, loading, failed, empty, and stale pings are
presented, named, and reached. Neither may invent the
other's half: ping presentation never states a target,
path, protocol, sent or received count, timeout, or
rounding Backend did not publish, and no surface presents
a millisecond, a badge, or a sparkline as a governed ping
account in a way another surface contradicts. A secret
beside a ping-bearing surface is never ping text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a ping.

## 2. Ping on merged `dev` today

No ping component ships, and whether ping means an ICMP
echo inside a GRE tunnel, a public-IP echo outside it, a
TCP latency, a live control session, a diagnostics run, a
persisted history, a watchdog check, or a manual action
is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `ping` appears 233 times
case-insensitively (88 as a standalone word, the rest
inside words such as mapping and stopping) and پینگ 31,
and the near words `latency` 163, `jitter` 21, `rtt` 61,
`probe` 56, `icmp` 26, `speed` 135, `rate` 307,
`throughput` 38, `benchmark` 111, `heartbeat` 3, and
`keepalive` 6, while `forced-colors`, `aria-keyshortcuts`,
and `retransmission` appear zero times. The near words
that do appear mean something else: latency and jitter
are durations, rate and throughput are quantities per
unit time, and heartbeat and keepalive are liveness
signals. Whether a quiet ping word was an answered echo,
a filtered echo with a TCP fallback, a session that is
merely up, or a history bucket is carried by adjacency
and a local heading, and no surface names identity,
subject, source, target, path, protocol, sent, received,
loss, RTT, jitter, timeout, interval, sampled-at,
freshness, evidence gaps, residual risk, and change
together beside the subject.

The dashboard KPI and link-badge surfaces are the first
dialect, a lowest millisecond in ping clothing. The KPI
honestly rounds a millisecond value, names No tunnel yet
or No answer when none stands, and adds an ICMP-filtered
chip beside a latency badge (`app.js:3261-3262`;
`index.html:1839-1840`), and the link helper honestly
refuses to call a healthy link with filtered ICMP "no
ping", showing its TCP latency plus a muted chip instead
(`app.js:3644-3653`), but the KPI silently takes the
lowest value across peers, falls back from ping to
healthy latency to another engine's latency to a mesh
latency (`app.js:3252-3259`), and names neither which
peer, target, path, protocol, sent count, nor sampled-at
time the winning millisecond came from, while the badge
collapses answered echo, TCP latency, and session up
into one ok badge and every other state into no answer
(`app.js:3655-3659`, `3679`).

The diagnostics surfaces are the second dialect, a
probe run with companion measures. Diagnostics honestly
names inside the tunnel to a target or outside the
tunnel to the peer public IP, average RTT or Not
measured or No reply, packet loss with received over
sent, jitter, and min/max (`app.js:8350-8364`;
`index.html:3025-3040`), honestly badges Not tested, No
reply, High loss, Unstable, High latency, or Good
(`app.js:8365-8371`), and the copied report honestly
keeps tunnel ping and public-IP ping apart with loss
and jitter (`app.js:8461-8462`), but the badge
thresholds — loss above 15, loss above 2 or jitter above
25, average RTT above 250 — live only in code, the
inside result silently replaces the outside one as the
headline when both were tested, and no surface names
packets sent as a rule, timeout, retry, probe interval,
or the age of the run beside the badge.

The history and fleet surfaces are the third dialect, a
persisted sparkline in ping clothing. The fleet view
honestly reads server-persisted ping history, says
Collecting data below two points, averages answered
pings per bucket, and keeps a loss mark on any bucket
with loss (`app.js:9098-9110`), but the bucket width,
sample cadence, retention, target, and path live in code
comments, a bucket average beside a loss mark states
neither how many were sent nor how many answered, the
sparkline is aria-hidden with no words carrying the same
account (`app.js:9122`), and a flat or gapped line is
indistinguishable from an unrecorded window.

The action, watchdog, and rescue surfaces are the fourth
dialect, a consequence in ping clothing. A manual Ping
action honestly exists beside peer and tunnel rows with
a Pinging busy label and an output toast
(`app.js:1558-1562`, `1854`, `2157`, `2335`), the watchdog
honestly names monitoring GRE ping and FRP service every
1 minute with alerts and optional auto-restart after
consecutive failures (`app.js:926`; `i18n-fa.js:553`),
and rescue honestly names ping works but every TCP
connection is dropped, in FA and EN (`app.js:1063-1065`;
`i18n-fa.js:1034-1035`), but the manual action names no
target, path, protocol, count, or timeout before it
runs, its output is truncated into a toast, the watchdog
threshold of consecutive failures is not named beside
the ping it watches, and a rescue inference beside a
ping word states no difference between the probe, the
TCP evidence, and the direction reversal it triggers.

The label and glyph surfaces are the fifth dialect, one
ping name over several protocols and meanings. Ping,
Ping Latency, Ping / Latency, Latency / Ping, GRE Ping,
Diagnostics Ping, and Peer Ping labels are rendered in
FA and EN (`app.js:663-664`, `772`, `842`, `1843`;
`index.html:1883-1884`, `3481`; `i18n-fa.js:236`, `279`,
`868`, `965`, `983`, `1217`, `1836`, `3477-3478`), a
cluster view honestly keeps Latency and Ping as separate
rows and names ping not available, only the sessions are
checked (`app.js:11813`, `11821`), and an xray row
honestly prefixes a positive ping millisecond in words
(`app.js:7044`), while hero and detail ping rings animate
with no probe behind them (`index.html:268-269`,
`612-613`; `enterprise.css:688-691`), but ICMP echo, TCP
latency, session liveness, a diagnostics run, a history
bucket, and an animated ring share the one ping name
with no protocol or variant declaration beside the
subject, and a qualitative claim beside a measured value
states no difference between answered, filtered,
session-up, and merely drawn.

## 3. The ping contract

- **Ping must earn its authority.** Ping is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, source, target,
  path, protocol, sent, received, loss, RTT, jitter,
  timeout, interval, sampled-at, freshness, evidence
  gaps, residual risk, and change rules, and a manager
  verdict records why that variant, rather than a
  latency alone, a badge alone, a qualitative claim, an
  empty state, or direct labelling, carries the meaning.
  Ping presentation never creates a target, path,
  protocol, sent or received count, timeout, or rounding
  Backend did not publish, never declares reachability
  from one number, heading, label, silence, delay, or
  repeated attempts, never extends one ping account to a
  neighbouring tunnel, engine, datacenter, session,
  cache entry, or record, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by a silent push or refresh
  alone. Presenting a TCP latency as an ICMP reply,
  session up as a ping, no answer as proof no data
  flows, ICMP filtered as down, a lowest-of-peers value
  as every peer's ping, a dash as unrecorded stated, a
  zero millisecond as unrecorded, a held last ping as
  current, silence as ping acknowledgement, a loading
  read as already current, no record as one or as
  missing, a neighbour's ping as this subject's ping,
  and a stale sample as fresh are forbidden.
- **One family, named variants, declared semantics.**
  Ping is exactly one of: measured ping (a named probe
  from a named source to a named target over a named
  path and protocol, sent, received, loss, RTT, jitter,
  timeout, and sampled-at named); declared ping (a value
  published by a named server, probe, or upstream
  authority, protocol and path or their absence named,
  never measured by its presence); fallback latency (a
  TCP or session latency shown because ICMP is filtered
  or absent, named as fallback, never an echo reply);
  session liveness (a control session named as up, never
  a ping); diagnostics ping (a bounded run inside or
  outside the tunnel, target, count, timeout, and age
  named, never live state by adjacency); history ping (a
  persisted bucket or sparkline, cadence, bucket rule,
  and retention named, never the current sample);
  unrecorded ping (no ping recorded, declared in words,
  never a dash or a zero); or no ping, declared as such
  (not applicable, or nothing to probe, in words). A
  watchdog check and a rescue inference are consequences
  of their own, never the probe by adjacency, and an
  animated ring is decoration, never a ping. Each
  variant states its subject, source, target, path,
  protocol, sent, received, loss, RTT, jitter, timeout,
  interval, and sampled-at in the same declaration and
  is never a second badge, dash, or bold number in ping
  clothing.
- **Answered, unanswered, filtered, fallback, session-up,
  unrecorded, anomalous, missing, unknown, loading,
  failed, empty, and stale are twelve facts.** An
  answered echo, an echo with no reply, an echo filtered
  while data flows, a TCP latency standing in, a session
  merely up, no ping recorded, a reply outside its
  declared bound, no value present, a question presently
  unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing,
  and an old answer of known age are each named in words
  and never collapsed into one dash, one, bold number,
  pill, dot, toast, or absence. Collecting, insufficient,
  paused, stopped, enrolment-pending, expired,
  superseded, queued, waiting, remaining, recurred,
  shared, unreported, and unread are distinct further
  facts, ping is never dressed as safe or as healthy
  without the published record, and ping never masks
  degraded, down, cut, expired, revoked, or not-serving
  — those facts are named beside it, including an alert
  that was already open for a probed subject.
- **One ping, one ping record.** The same ping keeps one
  declared subject, source, target, path, protocol,
  sent, received, loss, RTT, jitter, timeout, interval,
  and sampled-at on card, table, chart, list, tooltip,
  and copied report, or the difference is a declared
  variant with its rule named in words where the values
  are compared. An inside-tunnel ping beside an
  outside-tunnel ping under one label, a dash beside its
  subject, an unavailable word beside a missing target,
  a server-reported ping beside a browser-derived
  latency, and a subject probed on one surface and
  excluded on another are forbidden without that
  declaration; `title` alone is never the ping account.
  A repeated ping states whether it is one account
  continued, several accounts, or a re-probe after new
  evidence, never a number whose rule is unstated.
- **Ping is a Backend fact, and says so.** A subject,
  source, target, path, protocol, sent, received, loss,
  RTT, jitter, timeout, interval, and sampled-at run on
  the exact Backend-published clock, records, and rules,
  never on an undeclared browser timer, a toast arrival
  time, a string comparison of loaded reports, a source
  enum the browser maps to a friendlier word, or an
  unaccepted offer, and the surface names that basis —
  and what backing up, restoring, rolling back,
  reconnecting, starting, cancelling, purging, or
  deleting the subject does to the ping record — in
  words where a ping label could appear to contradict
  the evidence. Targets, paths, protocols, counts,
  timeouts, intervals, and rounding are Backend facts
  and are never decided by a browser default, a list
  length, a chart rescale, or a refresh habit. A browser
  fallback value is named as a browser fallback, with
  its storage and restart behaviour, and is never
  dressed as subject ping.
- **Ping, loading, and failed are three states.** An
  unreported subject, source, target, path, protocol,
  sent, received, loss, RTT, jitter, timeout, interval,
  sampled-at, freshness, or evidence gap is named in
  words and never a bare dash, a hidden ratio, an empty
  plan, a value the browser supplies, or a silently
  swallowed fetch; a failed ping read names the failure,
  which part of the account still stands, and the retry,
  and never leaves a stale number dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  target, and ping value reachable, topology surface
  with subject and path declared apart, tunnel surface
  with subject and protocol declared apart, diagnostics
  surface with subject, target, count, and age declared
  apart, history surface with subject, cadence, and
  bucket rule declared apart, or cross-check surface
  with subject, both sources, and difference declared
  apart — with its keyboard model stated once; the same
  ping never has a current record on one surface, merely
  stale on another, and absent on a third without a
  verdict recording why. Acting on a ping state states
  whether it re-probes, widens, narrows, resets, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator
  commits; a destructive removal confirms with focus on
  Cancel and names the account it withdraws. A manual
  Ping control, where one exists, is named as manual,
  names its target, path, protocol, count, and timeout
  before it runs, and its result is never dressed as
  automatically measured.
- **Ping is a promise kept in words.** A subject, source,
  target, path, protocol, sent, received, loss, RTT,
  jitter, timeout, interval, sampled-at, or change rule
  is never changed without the old and new rules both
  named in words before the change, and a past row keeps
  the ping state it was probed under; a partial rule
  names which subjects changed and which did not, an
  empty or invalid ping field is unset in words, never
  parsed as one, zero, unrecorded, missing, or a default,
  and an open, failed, expired, or closed ping account
  is a named state, never a silent absence. A declared
  ping state is part of the value: card, table, chart,
  list, and copied report carry one ping under one
  declared ping record, and ping presentation never
  turns a ratio into an evaluation or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, source, target,
  path, protocol, sent, received, loss, RTT, jitter,
  timeout, interval, sampled-at, freshness, and state; a
  dashboard ping names its subject, target, and ping
  value, a topology ping its subject and path apart, a
  tunnel ping its subject and protocol apart, a
  diagnostics ping its subject, target, count, and age
  apart, a history ping its subject, cadence, and bucket
  rule apart, an engine ping its subject and target
  apart, a panel ping its browser derivation apart, a
  cross-check ping its subject and both sources, and a
  secret beside a ping-bearing surface is never ping
  text. A ping account is never auto-corrected by a
  decision; forcing a ping declaration, re-probe, reset,
  or removal is a separate, confirmed operator action on
  the exact subject and account.
- **Type and colour come from tokens only.** Ping text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and
  literal sizes and literal state colours are closed.
  Answered, unanswered, filtered, fallback, session-up,
  unrecorded, anomalous, missing, unknown, loading,
  failed, empty, stale, warning, and critical states are
  never carried by accent colour, badge, dot, ring,
  glyph, bold weight, or disabled styling alone; the
  state reads in words and in its pressed or checked
  state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical ping values stay
  one token isolated in `<bdi>` under Q4, subject and
  target words stay with them, and no mirroring reverses
  source and target, inside and outside the tunnel, sent
  and received, before and after, start and end, Iran
  and foreign, or download and upload. Fixed agent order
  under D4 is never re-sorted by a ping state.
- **Ping keeps its identity and actions.** Each
  ping-bearing subject or chart names its subject in
  words, its source, target, path, protocol, sent,
  received, loss, RTT, jitter, timeout, interval, and
  sampled-at are stated beside it and never by colour,
  glyph, or bold weight alone, and any action inside or
  beside a ping-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No ping option, subject, target, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A ping-bearing
  subject wraps with its surface without clipping
  subject, source, target, path, protocol, sent,
  received, loss, RTT, jitter, timeout, interval,
  sampled-at, freshness, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating ping surface
  is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, ping identity and state survive in
  system colours and words; under reduced-motion, a
  ping-bearing word still updates in words without
  moving content or implying an account that has not
  been accepted, and an animated ping ring never implies
  a probe.

## 4. Proposal gate

Every ping change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a ping
count alone, a quality pill alone, a qualitative claim,
an empty state, or direct labelling cannot carry the
meaning as well; the ping identity, subject, source,
target, path, protocol, sent, received, loss, RTT,
jitter, timeout, interval, sampled-at, freshness,
evidence gaps, residual risk, change, and ping semantics
as published by Backend, including what happens on loss,
pending, partial rule, refusal, open-ended exposure,
rollback, and re-verification and when the ping state
takes effect; the variant and its presentation pattern
and answered/unanswered/filtered/fallback/session-up/
unrecorded/anomalous/missing/unknown/loading/failed/
empty/stale rule; the surfaces and sections affected;
the ping and call-site count counted on merged `dev`
before the change, script-injected markup included; ping
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is
returned, not accepted. Repurposing ping to fake a
declared account, hide an unprobed subject or target,
overwrite an account silently, spend a confirmation
window silently, declare a value without its evidence
path, or carry state is forbidden. No data, state, rule,
or effect is invented here; an unreturned ping account
stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Ping proof, every change

Proof is per surface, never per ping state in isolation,
in FA and EN, light and dark.

- Every ping state actually takes effect with its
  declared variant and semantics: the declared subject,
  source, target, path, protocol, sent, received, loss,
  RTT, jitter, timeout, interval, and sampled-at are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The ping state is announced with its subject and state;
  subject, target, path, protocol, answered, unanswered,
  filtered, fallback, session-up, unrecorded, anomalous,
  missing, unknown, loading, failed, empty, stale, and
  current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a
  bare question mark, a supplied one, a supplied zero, a
  hidden ratio, or a silently swallowed read.
- Boundary cases are proven at the boundary: ping
  answered with exactly one reply, zero replies with
  sent packets present, RTT recorded as exactly zero,
  zero sent and zero received, loss exactly at its
  declared bound, a jitter-bound excess, a held last
  ping beside a fresh ping, filtered ICMP beside a
  flowing tunnel, one subject probed, one subject
  excluded, an unavailable word beside a missing target,
  an inside-tunnel reply beside an outside-tunnel
  silence, a diagnostics run beside a live ping,
  evidence expected but none taken, a subject added
  while the checker runs, monitoring off beside a probed
  subject, a manual Ping beside automatic measurement,
  a browser fallback beside a server value, an alert
  already open for a probed subject, and across a
  re-probe render the declared state, verdict, and
  label, a ping claim follows exactly the declared rule,
  a partial rule names every subject's state,
  confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one
  ping keeps one ping record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  source/target, inside/outside, sent/received,
  start/end, giver/receiver, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source,
  target, path, protocol, sent, received, loss, RTT,
  jitter, timeout, interval, sampled-at, freshness,
  change, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  ping state; removing colour, badge, and bold styling
  loses no information.
- Focus preserves update and re-render; ping controls
  are reachable by keyboard with effect announced, a
  destructive removal confirms with focus on Cancel, and
  a ping change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, ping-bearing updates still read in
  words without moving content.

A surface that cannot be returned is recorded as
unreturned with its owner and next step, never rounded
up to a pass. Green CI alone is never ping acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the ping
   call sites counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared ping
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both plans; the ping never silently shrinks, and a
   removed dialect needs scripted proof of no remaining
   references on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same ping accounts;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single
  baseline for state text. No parallel system,
  synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no remaining
  references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Ping state and empty text follow the same rule;
  no ping or state word is baked into markup in one
  language only, and the existing FA rendering of ping,
  latency, wire, payload, usage, and billing wording is
  reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Ping for a
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No ping change waives either gate; a
  destructive action beside a ping-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  ping label calls a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection ping pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual Ping
  control; any shortcut follows its own governed process.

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

Unlike denominators are never added, averaged, or turned
into one ping score. A ping change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 identity, subject, source, target, path,
protocol, sent, received, loss, RTT, jitter, timeout,
interval, sampled-at, freshness, evidence gaps, residual
risk, change, and identity in words, C4 ping state,
consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, subject and
targets and identity, ping state and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries KPI-lowest,
link-badge, diagnostics inside/outside, history-bucket,
manual-action, watchdog, rescue, and animated-ring
dialects with no declared identity, subject, source,
target, path, protocol, sent, received, loss, RTT,
jitter, timeout, interval, sampled-at, freshness,
evidence gaps, or residual risk, badge thresholds living
in code, a TCP latency and a session-up word inside an
ok ping badge, a lowest-of-peers millisecond beside
per-peer badges, and ICMP echo beside TCP latency beside
session liveness under one ping name, with answered,
unanswered, filtered, unrecorded, anomalous, missing,
unknown, loading, and failed collapsed into numbers,
dashes, absence, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PING1 | Manager verdict adopting this ping process | Manager, UI/UX |
| PING2 | One ping family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PING3 | Identity, subject, source, target, path, protocol, sent, received, loss, RTT, jitter, timeout, interval, sampled-at, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| PING4 | Subject identity and ping in words beside the ping-bearing form, never a bare column, badge, or shared label | Frontend #1, QA |
| PING5 | Answered, unanswered, filtered, fallback, session-up, unrecorded, anomalous, missing, unknown, loading, and failed ping states named | Frontend #2, Backend |
| PING6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PING7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| PING8 | Ping labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PING9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PING10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next ping, latency, jitter,
speed, rate, throughput, traffic, usage, billable, wire,
payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation,
trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry,
escalation, on-call, backup-responder, agent-state,
tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting
change so variant, subject, source, target, path,
protocol, sent, received, loss, RTT, jitter, timeout,
interval, sampled-at, freshness, evidence gaps, and
change apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index
update remains last, after a recount.
