# Packet loss process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (packet-loss presentation,
naming, variants, identity/subject/source/target/path/
protocol/sent/received/lost/loss-percent/timeout/interval/
sampled-at/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs packet loss itself: one published,
governed account of packets sent and not received for a
named subject, from a named source to a named target over
a named path and protocol — for example a diagnostics
tunnel probe, a public-IP underlay probe, a persisted
fleet-history window, a core benchmark run, a source-IP
scan, or a failover threshold that consumes a loss value.
A loss percent may cite a ping, but packet loss is the
sent/received/lost account, not the percent alone. It
carries a published identity, subject, source, target,
path (inside the tunnel, outside the tunnel, control
session, or public internet), protocol, packets sent,
packets received, packets lost, loss percent and its
rounding, timeout and retry rule, interval and sampled-at
time, inclusions and exclusions, source and clock, data
quality and gaps, freshness, evidence gaps, residual
risk, and how the account changes or is superseded. It is
distinct from ping, the probe that may produce it; from
latency and jitter, companion durations; from rate, speed,
and throughput, quantities per unit time; from traffic,
usage, and billable, flow and consumed or charged
quantities; from wire, payload, and overhead, counted
quantities; from coefficient, ratio, percent, fraction,
and share, relationships a loss percent must not become
without its denominator; from a total, count, or average
with no probe stated; from quota, limit, capacity, and a
configured max-loss or failover threshold, bounds beside
a measured loss; from price, invoice, and charge; from a
sample or sampling, the evidence a loss account is
derived from; from evaluation; from healthy, unknown,
stale, empty, loading, and failed, states packet loss
must never imitate; from eligibility and scope; from
weight, the configured distribution rule; from heartbeat
and keepalive; from a watchdog, rescue, or failover
inference drawn from loss, which is a consequence, never
the account itself; from a dropped TCP connection, a
lost session, or an anti-loss engine claim; and from a
dash, zero, blank, badge, dot, sparkline loss mark, or
absent value, renderings that state no loss account.
Packet-loss presentation governs the claim: identity,
subject, source, target, path, protocol, sent, received,
lost, loss percent, timeout, interval, sampled-at,
freshness, evidence gaps, residual risk, and change. A
percent was not automatically a governed account stated,
zero percent was not proof every packet arrived, one
hundred percent was not proof no data flows, a threshold
was not a measurement, a passed-row table was not every
candidate's loss, a sparkline mark was not a denominator,
a dash was not unrecorded stated, an anti-loss label was
not zero loss, evidence for one target was not loss for
its neighbours, and silence, delay, repeated attempts, or
an unverified override never prove packet loss is zero,
partial, total, filtered, unrecorded, complete, or absent
by themselves; that judgement is published, never
assumed, and packet loss is never dressed as healthy
alone, unknown alone, zero alone, a prediction, recovery,
or a cure. It changes no surface, implements nothing,
declares no packet-loss account, and claims no sign-off.
Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Packet-loss presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared packet-loss treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Packet-loss identity, subject, source, target, path, protocol, sent, received, lost, loss percent, timeout, interval, sampled-at, freshness, evidence gaps, residual risk, change, and packet-loss semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a packet-loss account on its own
say-so, and no owner treats another owner's silence as
proof packet loss is zero, partial, total, filtered,
unrecorded, complete, or absent. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the identity, subject, source, target, path,
protocol, sent, received, lost, loss percent, timeout,
interval, sampled-at, freshness, evidence gaps, residual,
and change rules; UI/UX states how zero, partial, total,
filtered, unrecorded, anomalous, missing, unknown,
loading, failed, empty, and stale packet loss are
presented, named, and reached. Neither may invent the
other's half: packet-loss presentation never states a
target, path, protocol, sent or received count, timeout,
or rounding Backend did not publish, and no surface
presents a percent, a badge, or a loss mark as a governed
packet-loss account in a way another surface contradicts.
A secret beside a packet-loss-bearing surface is never
packet-loss text, and no credential, token, private key,
or webhook secret is ever rendered to prove packet loss.

## 2. Packet loss on merged `dev` today

No packet-loss component ships, and whether packet loss
means a diagnostics percent with received over sent, an
underlay percent alone, a fleet-history percent over
samples, a benchmark loss percent, a source-scan pass
rule, a failover threshold, or an anti-loss claim is
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `packet loss` appears 17
times, `packet-loss` 3, `loss` 92, `lost` 11, `dropped`
11, and the near words `ping` 233, `latency` 163,
`jitter` 21, `rtt` 61, `icmp` 26, `probe` 56, `received`
13, and `sent` 72, while `forced-colors`,
`aria-keyshortcuts`, and `retransmission` appear zero
times. The near words that do appear mean something
else: ping is a probe, latency and jitter are durations,
and dropped also names TCP connections and sessions.
Whether a quiet loss word was a measured denominator, a
threshold, a history bucket, a passed candidate, or a
qualitative claim is carried by adjacency and a local
heading, and no surface names identity, subject, source,
target, path, protocol, sent, received, lost, loss
percent, timeout, interval, sampled-at, freshness,
evidence gaps, residual risk, and change together beside
the subject.

The diagnostics surfaces are the first dialect, a percent
with a denominator in one row and without one in the
next. Diagnostics honestly renders packet loss as a
rounded percent with received over sent (`app.js:8361`;
`index.html:3036`), honestly names the public-IP underlay
separately with its own percent or No reply
(`app.js:8364`), honestly badges High loss above 15 and
Unstable above 2 or jitter above 25 (`app.js:8368-8369`),
and the copied report honestly keeps tunnel loss and
public-IP loss apart (`app.js:8461-8462`), but a missing
percent, received, or sent is silently read as exactly
zero by `|| 0`, the underlay percent carries no
denominator, the badge thresholds live only in code, and
no surface names packets sent as a rule, timeout, retry,
probe interval, or the age of the run beside the percent.

The fleet-history surfaces are the second dialect, a
percent over unnamed samples. The fleet view honestly
shows Loss only when samples exist and a dash otherwise,
beside average and uptime (`app.js:9170-9172`), honestly
says Collecting data below two history points
(`app.js:9105`), and a history bucket with any unanswered
ping keeps a loss mark (`app.js:9106-9110`), but the
percent states neither sent nor received nor lost, the
bucket mark states neither how many were sent nor how
many answered, the sparkline is aria-hidden with no words
carrying the same account (`app.js:9122`), and a dash for
no samples is indistinguishable from an unrecorded
window, a filtered probe, or a failed read.

The benchmark and failover surfaces are the third
dialect, a measured percent beside a configured bound.
Core benchmark rows honestly carry a loss percent beside
jitter, RTT, and goodput only when measured
(`app.js:10220-10222`), the Packet Loss column and
failover threshold are named in FA and EN
(`app.js:957-961`, `1014`; `i18n-fa.js:682`, `700-701`),
and automatic failover is honestly off by default
(`app.js:958`), but the benchmark percent states no sent,
received, lost, target, path, or sampled-at beside the
row, a threshold percent beside a measured percent
states no difference between bound and account, and a
watchdog spike claim (`i18n-fa.js:698`) names no window,
denominator, or consecutive-evidence rule beside the
loss it consumes.

The source-scan surfaces are the fourth dialect, a pass
rule that hides its failures. The scan honestly names
Packets/IP and Max loss % with defaults 10 and 20 and
sends packet_count and max_loss (`app.js:6786-6787`,
`6812`), honestly renders each passed IP with received
over sent and loss to one decimal (`app.js:6856-6858`),
and honestly warns when no IPs passed
(`app.js:6854`), but only passed rows are shown, so a
candidate above the max-loss rule, a candidate with no
reply, and a candidate never probed are one absence, the
one-decimal percent beside diagnostics' rounded percent
states no rounding rule, and no surface names timeout
behaviour, target path, or the age of the scan beside
the table.

The label and claim surfaces are the fifth dialect, one
loss name over several meanings. Packet loss, Loss, Max
loss %, Zero loss link, and tuLoss labels are rendered in
FA and EN (`app.js:960`, `1014`, `1103`, `1169`, `6787`;
`meshtabs.js:231`; `i18n-fa.js:126`, `136`, `677-682`,
`1140`, `2040`), KCP is honestly described as resending
lost packets for lossy links (`app.js:6328`;
`i18n-fa.js:2785`), and rescue honestly names ping
working while TCP is dropped (`app.js:1063-1065`), but
measured loss, a configured maximum, a zero-loss claim,
an anti-loss engine label, a dropped TCP connection, and
a lost session share the loss name with no variant
declaration beside the subject, and a qualitative claim
beside a measured percent states no difference between
zero measured, zero claimed, and merely unrecorded.

## 3. The packet loss contract

- **Packet loss must earn its authority.** Packet loss is
  presented as effective only at a strength that names a
  real, Backend-published identity, subject, source,
  target, path, protocol, sent, received, lost, loss
  percent, timeout, interval, sampled-at, freshness,
  evidence gaps, residual risk, and change rules, and a
  manager verdict records why that variant, rather than a
  percent alone, a badge alone, a qualitative claim, an
  empty state, or direct labelling, carries the meaning.
  Packet-loss presentation never creates a target, path,
  protocol, sent or received count, timeout, or rounding
  Backend did not publish, never declares reachability or
  unreachability from one percent, heading, label,
  silence, delay, or repeated attempts, never extends one
  packet-loss account to a neighbouring tunnel, engine,
  datacenter, session, cache entry, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting zero percent as proof every
  packet arrived, one hundred percent as proof no data
  flows, a threshold as a measurement, a passed-row table
  as every candidate's loss, a sparkline mark as a
  denominator, a dash as unrecorded stated, a missing
  count as exactly zero, a held last loss as current,
  silence as loss acknowledgement, a loading read as
  already current, no record as one or as missing, a
  neighbour's loss as this subject's loss, and a stale
  sample as fresh are forbidden.
- **One family, named variants, declared semantics.**
  Packet loss is exactly one of: measured packet loss (a
  named probe from a named source to a named target over
  a named path and protocol, sent, received, lost, loss
  percent, timeout, and sampled-at named); declared
  packet loss (a value published by a named server,
  probe, or upstream authority, denominator or its
  absence named, never measured by its presence);
  threshold packet loss (a configured max-loss or
  failover bound, named as a bound, never a measurement);
  diagnostics packet loss (a bounded run inside or
  outside the tunnel, target, count, timeout, and age
  named, never live state by adjacency); history packet
  loss (a persisted bucket or sparkline, cadence, bucket
  rule, denominator, and retention named, never the
  current sample); benchmark packet loss (a controlled
  run, method, target, count, and age named, never live
  tunnel state); source-scan packet loss (a candidate
  rule, packets per candidate, max-loss bound, and every
  candidate's outcome named, never only the passed rows);
  unrecorded packet loss (no packet loss recorded,
  declared in words, never a dash or a zero); or no
  packet loss, declared as such (not applicable, or
  nothing to probe, in words). A watchdog, rescue, or
  failover inference is a consequence of its own, never
  the account by adjacency, and an anti-loss label is a
  claim, never zero loss. Each variant states its
  subject, source, target, path, protocol, sent,
  received, lost, loss percent, timeout, interval, and
  sampled-at in the same declaration and is never a
  second badge, dash, or bold number in packet-loss
  clothing.
- **Zero, partial, total, filtered, unrecorded,
  anomalous, missing, unknown, loading, failed, empty,
  and stale are eleven facts.** No packets lost of a named
  denominator, some lost, all lost, a probe filtered
  while data flows, no packet loss recorded, a value
  outside its declared bound, no value present, a
  question presently unanswerable, a read still in
  flight, a read that ended in error, a successful read
  that found nothing, and an old answer of known age are
  each named in words and never collapsed into one dash,
  zero, bold number, pill, dot, toast, or absence.
  Collecting, insufficient, paused, stopped,
  enrolment-pending, expired, superseded, queued,
  waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, packet loss is never
  dressed as safe or as healthy without the published
  record, and packet loss never masks degraded, down,
  cut, expired, revoked, or not-serving — those facts are
  named beside it, including an alert that was already
  open for a probed subject.
- **One packet loss, one packet-loss record.** The same
  packet loss keeps one declared subject, source, target,
  path, protocol, sent, received, lost, loss percent,
  timeout, interval, and sampled-at on card, table,
  chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in
  words where the values are compared. An inside-tunnel
  loss beside an outside-tunnel loss under one label, a
  dash beside its subject, an unavailable word beside a
  missing target, a server-reported loss beside a
  browser-derived percent, and a subject probed on one
  surface and excluded on another are forbidden without
  that declaration; `title` alone is never the packet-loss
  account. A repeated packet loss states whether it is
  one account continued, several accounts, or a re-probe
  after new evidence, never a percent whose denominator
  is unstated.
- **Packet loss is a Backend fact, and says so.** A
  subject, source, target, path, protocol, sent,
  received, lost, loss percent, timeout, interval, and
  sampled-at run on the exact Backend-published clock,
  records, and rules, never on an undeclared browser
  timer, a toast arrival time, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the
  surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to
  the packet-loss record — in words where a packet-loss
  label could appear to contradict the evidence. Targets,
  paths, protocols, counts, timeouts, intervals, and
  rounding are Backend facts and are never decided by a
  browser default, a list length, a chart rescale, or a
  refresh habit. A browser fallback value is named as a
  browser fallback, with its storage and restart
  behaviour, and is never dressed as subject packet loss.
- **Packet loss, loading, and failed are three states.**
  An unreported subject, source, target, path, protocol,
  sent, received, lost, loss percent, timeout, interval,
  sampled-at, freshness, or evidence gap is named in
  words and never a bare dash, a hidden denominator, an
  empty plan, a value the browser supplies, or a silently
  swallowed fetch; a failed packet-loss read names the
  failure, which part of the account still stands, and
  the retry, and never leaves a stale percent dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — dashboard surface with subject,
  target, and packet-loss value reachable, topology
  surface with subject and path declared apart, tunnel
  surface with subject and protocol declared apart,
  diagnostics surface with subject, target, count, and
  age declared apart, history surface with subject,
  cadence, and bucket rule declared apart, benchmark
  surface with subject, method, and count declared apart,
  or cross-check surface with subject, both sources, and
  difference declared apart — with its keyboard model
  stated once; the same packet loss never has a current
  record on one surface, merely stale on another, and
  absent on a third without a verdict recording why.
  Acting on a packet-loss state states whether it
  re-probes, widens, narrows, resets, or deletes, what
  evidence it re-reads, and what stop and rollback do to
  the account, before the operator commits; a destructive
  removal confirms with focus on Cancel and names the
  account it withdraws. A manual probe control, where one
  exists, is named as manual, names its target, path,
  protocol, count, and timeout before it runs, and its
  result is never dressed as automatically measured.
- **Packet loss is a promise kept in words.** A subject,
  source, target, path, protocol, sent, received, lost,
  loss percent, timeout, interval, sampled-at, or change
  rule is never changed without the old and new rules
  both named in words before the change, and a past row
  keeps the packet-loss state it was probed under; a
  partial rule names which subjects changed and which did
  not, an empty or invalid packet-loss field is unset in
  words, never parsed as one, zero, unrecorded, missing,
  or a default, and an open, failed, expired, or closed
  packet-loss account is a named state, never a silent
  absence. A declared packet-loss state is part of the
  value: card, table, chart, list, and copied report
  carry one packet loss under one declared packet-loss
  record, and packet-loss presentation never turns a
  percent into an evaluation or a pending confirmation
  into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, source, target,
  path, protocol, sent, received, lost, loss percent,
  timeout, interval, sampled-at, freshness, and state; a
  dashboard packet loss names its subject, target, and
  packet-loss value, a topology packet loss its subject
  and path apart, a tunnel packet loss its subject and
  protocol apart, a diagnostics packet loss its subject,
  target, count, and age apart, a history packet loss its
  subject, cadence, and bucket rule apart, a benchmark
  packet loss its subject, method, and count apart, an
  engine packet loss its subject and target apart, a
  panel packet loss its browser derivation apart, a
  cross-check packet loss its subject and both sources,
  and a secret beside a packet-loss-bearing surface is
  never packet-loss text. A packet-loss account is never
  auto-corrected by a decision; forcing a packet-loss
  declaration, re-probe, reset, or removal is a separate,
  confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Packet-loss
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes and literal state colours are
  closed. Zero, partial, total, filtered, unrecorded,
  anomalous, missing, unknown, loading, failed, empty,
  stale, warning, and critical states are never carried
  by accent colour, badge, dot, loss mark, glyph, bold
  weight, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical packet-loss
  values stay one token isolated in `<bdi>` under Q4,
  subject and target words stay with them, and no
  mirroring reverses source and target, inside and
  outside the tunnel, sent and received, before and
  after, start and end, Iran and foreign, or download and
  upload. Fixed agent order under D4 is never re-sorted
  by a packet-loss state.
- **Packet loss keeps its identity and actions.** Each
  packet-loss-bearing subject or chart names its subject
  in words, its source, target, path, protocol, sent,
  received, lost, loss percent, timeout, interval, and
  sampled-at are stated beside it and never by colour,
  glyph, or bold weight alone, and any action inside or
  beside a packet-loss-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No packet-loss option, subject, target, or rollback
  path is reachable only by hover or `title`.
- **Size and survival are declared.** A packet-loss-
  bearing subject wraps with its surface without clipping
  subject, source, target, path, protocol, sent,
  received, lost, loss percent, timeout, interval,
  sampled-at, freshness, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating packet-loss
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, packet-loss identity and state
  survive in system colours and words; under
  reduced-motion, a packet-loss-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted, and a loss mark
  never implies a denominator.

## 4. Proposal gate

Every packet-loss change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
packet-loss percent alone, a quality pill alone, a
qualitative claim, an empty state, or direct labelling
cannot carry the meaning as well; the packet-loss
identity, subject, source, target, path, protocol, sent,
received, lost, loss percent, timeout, interval,
sampled-at, freshness, evidence gaps, residual risk,
change, and packet-loss semantics as published by
Backend, including what happens on loss, pending, partial
rule, refusal, open-ended exposure, rollback, and
re-verification and when the packet-loss state takes
effect; the variant and its presentation pattern and
zero/partial/total/filtered/unrecorded/anomalous/missing/
unknown/loading/failed/empty/stale rule; the surfaces and
sections affected; the packet-loss and call-site count
counted on merged `dev` before the change, script-injected
markup included; packet-loss wording in FA and EN;
truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing packet loss to fake a declared
account, hide an unprobed subject or target, overwrite an
account silently, spend a confirmation window silently,
declare a value without its evidence path, or carry state
is forbidden. No data, state, rule, or effect is invented
here; an unreturned packet-loss account stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Packet loss proof, every change

Proof is per surface, never per packet-loss state in
isolation, in FA and EN, light and dark.

- Every packet-loss state actually takes effect with its
  declared variant and semantics: the declared subject,
  source, target, path, protocol, sent, received, lost,
  loss percent, timeout, interval, and sampled-at are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The packet-loss state is announced with its subject and
  state; subject, target, path, protocol, zero, partial,
  total, filtered, unrecorded, anomalous, missing,
  unknown, loading, failed, empty, stale, and current
  read in words, and empty, loading, and failed states
  are named, never an exact value, a bare dash, a bare
  question mark, a supplied one, a supplied zero, a hidden
  denominator, or a silently swallowed read.
- Boundary cases are proven at the boundary: zero lost
  of a named denominator, exactly one lost, all lost with
  sent packets present, zero sent and zero received, loss
  exactly at its declared bound, one above the bound, a
  held last loss beside a fresh loss, filtered ICMP
  beside a flowing tunnel, one subject probed, one
  subject excluded, an unavailable word beside a missing
  target, an inside-tunnel reply beside an outside-tunnel
  silence, a diagnostics run beside a live loss, a
  benchmark percent beside a failover threshold, a passed
  candidate beside a failed candidate, evidence expected
  but none taken, a subject added while the checker runs,
  monitoring off beside a probed subject, a manual probe
  beside automatic measurement, a browser fallback beside
  a server value, an alert already open for a probed
  subject, and across a re-probe render the declared
  state, verdict, and label, a packet-loss claim follows
  exactly the declared rule, a partial rule names every
  subject's state, confirmation expiry rolls back in
  words, a failed read names which part of the account
  still stands, and one packet loss keeps one packet-loss
  record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  source/target, inside/outside, sent/received,
  start/end, giver/receiver, Iran/foreign, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source,
  target, path, protocol, sent, received, lost, loss
  percent, timeout, interval, sampled-at, freshness,
  change, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  packet-loss state; removing colour, badge, and bold
  styling loses no information.
- Focus preserves update and re-render; packet-loss
  controls are reachable by keyboard with effect
  announced, a destructive removal confirms with focus on
  Cancel, and a packet-loss change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, packet-loss-bearing updates still read
  in words without moving content.

A surface that cannot be returned is recorded as
unreturned with its owner and next step, never rounded up
to a pass. Green CI alone is never packet-loss
acceptance, and code reading alone never passes an effect
or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   packet-loss call sites counted on merged `dev`, script
   literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   packet-loss treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the packet loss never silently shrinks, and
   a removed dialect needs scripted proof of no remaining
   references on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same packet-loss
   accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single
  baseline for state text. No parallel system, synonymous
  key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no remaining
  references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Packet-loss state and empty text follow the same
  rule; no packet-loss or state word is baked into markup
  in one language only, and the existing FA rendering of
  packet-loss, ping, latency, wire, payload, usage, and
  billing wording is reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Packet loss for a
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No packet-loss change waives either
  gate; a destructive action beside a packet-loss-bearing
  surface still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  packet-loss label calls a surface fresh, stale, online,
  or offline from an invented comparison, and no
  bulk-selection packet-loss pattern is introduced under
  D1. `aria-keyshortcuts` is not invented for a manual
  probe control; any shortcut follows its own governed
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

Unlike denominators are never added, averaged, or turned
into one packet-loss score. A packet-loss change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 identity, subject, source, target, path,
protocol, sent, received, lost, loss percent, timeout,
interval, sampled-at, freshness, evidence gaps, residual
risk, change, and identity in words, C4 packet-loss
state, consequence, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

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
targets and identity, packet-loss state and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries diagnostics-percent,
underlay-percent, fleet-history, benchmark, source-scan,
failover-threshold, and anti-loss-claim dialects with no
declared identity, subject, source, target, path,
protocol, sent, received, lost, loss percent, timeout,
interval, sampled-at, freshness, evidence gaps, or
residual risk, badge thresholds living in code, a missing
count read as exactly zero, a percent beside no
denominator, and a passed-row table hiding failed
candidates, with zero, partial, total, filtered,
unrecorded, anomalous, missing, unknown, loading, and
failed collapsed into percents, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PKL1 | Manager verdict adopting this packet loss process | Manager, UI/UX |
| PKL2 | One packet-loss family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PKL3 | Identity, subject, source, target, path, protocol, sent, received, lost, loss percent, timeout, interval, sampled-at, freshness, evidence gaps, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| PKL4 | Subject identity and packet loss in words beside the packet-loss-bearing form, never a bare column, badge, or shared label | Frontend #1, QA |
| PKL5 | Zero, partial, total, filtered, unrecorded, anomalous, missing, unknown, loading, and failed packet-loss states named | Frontend #2, Backend |
| PKL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PKL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| PKL8 | Packet-loss labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PKL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PKL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next packet-loss, ping,
latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio,
numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing,
threshold, spike, alert, watchdog, schedule, failover,
fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair,
restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability,
stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, subject, source,
target, path, protocol, sent, received, lost, loss
percent, timeout, interval, sampled-at, freshness,
evidence gaps, and change apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
