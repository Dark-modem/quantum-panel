# Probe process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (probe presentation, naming,
probe variants, subject/method/sample/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every probe shown to or acted on by an operator — an active
measurement sent toward a named subject: doctor path, MTU
and throughput probes, tunnel-health data probes, spoof-IP
tester probes, rescue peer probes, and benchmark method probes. It changes
no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Probe presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared probe treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Probe identity, subject, endpoints, method, sample, timeout, consent, cleanup, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes which
subject and endpoints are probed, by what method and sample,
what timeout, consent, and cleanup apply, and what result
was actually measured; UI/UX states
how that probe is presented, named, and reached. Neither
may invent the other's half: a probe never states a subject,
method, sample, or result Backend did not publish, and no
probing, measured, or failed state is derived from a browser
timer, a browser default, or a guess that silence probably
means blocked.

## 2. Probe on merged `dev` today

No probe component ships, and probe meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `probe` appears 48
times, `Probe` 6, `ping` 150, `Ping` 63, `check` 486, and
`test` 340, while `forced-colors` is zero; whether traffic
was actually sent, toward what, with what sample, or merely
read back from cache is carried by adjacency, local labels,
and styling.

The doctor suite is the fullest grammar and still local.
Its cards ship as bare dashes (`index.html:3029-3080`) and
honestly name inside-the-tunnel versus peer-public-IP
targets, received/sent beside loss, and not-measured versus
no-reply (`app.js:8350-8372`) — the honest exception proving
subject and sample can be stated. Yet the warning points
beside those measurements — loss above 15 or 2, jitter
above 25, average RTT above 250, throughput above 50 or
15 Mbps — are decided in the browser (`app.js:8368-8372`,
`8403-8406`), an unreported loss or jitter renders as zero
through `|| 0` (`app.js:8361-8363`), the MTU and throughput
cards collapse untested, no-reply, and unreported into the
same dash rows (`app.js:8378-8406`), and running the suite
is a ticking button label whose completion is a toast score
(`app.js:8814-8833`), with no per-probe progress, sample, or
stop named beside the control.

Tunnel health is a second grammar of the same sending. Its
hint honestly states that Test All Tunnels checks service,
session, and a real data probe through a port
(`index.html:1975`), and rows name service, session, and
data layers beside a verdict (`app.js:8517-8537`). But the
card opens on a cached result (`app.js:8538-8540`), so a
stale probe and a fresh one share one picture apart from a
checked-ago line, a failed cached read is only reported and
leaves the shipped hint standing, and latency appears or
vanishes with no method or sample beside it.

The spoof tester and rescue probe are a third grammar.
The tester honestly names receiver versus sender, protocol,
timeout, packets per IP, and max loss beside its controls
and reports received/sent beside loss for passing IPs
(`app.js:6777-6797`, `6856-6858`), but empty or invalid
timeout, count, and loss are silently replaced by 30, 10,
and 20 on send (`app.js:6806-6812`), poll failures are
swallowed in both load and interval (`app.js:6822-6834`),
only passing IPs are shown so the loss that excluded the
rest is never named, and a stopped test explains only
afterwards that results arrive at timeout (`app.js:6851`).
The rescue probe is one ghost button whose four verdicts —
reachable, one-way block, unreachable, service down — live
only in a toast, and any unknown verdict is read as
unreachable (`app.js:9274`, `9292-9301`).

Benchmark method probes are a fourth grammar. The wizard
honestly requires opted-in probes and cleanup receipts at
both endpoints and names consent, measuring, and cleanup
phases (`app.js:9955`, `10195-10205`), but unprobed,
stopped, and converge-timeout rows share a dim badge whose
explanation lives only in `title` (`app.js:10439`), measured
cells collapse to a bare dash for every non-ok row
(`app.js:10220-10222`), and the board's current method is a
bare name with no sample, timeout, or remaining count
beside it. `title=` appears 114 times across the checked
files, with no declared rule for which signal a probe uses.

## 3. The probe contract

- **A probe must earn its sending.** Probe is presented
  only when it names a real, Backend-published subject and endpoints actually probed and a manager verdict records why that
  variant, rather than a state word, a count, or direct
  labelling, carries the meaning. A probe never creates a
  subject, method, sample, timeout, consent, cleanup, or warning
  point Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational status is
  never carried by probe alone. Inventing a probe dialect
  per section, and calling a passive reading, a health badge, or
  a cached result the same probe without a published
  sending rule, are forbidden.
- **One family, named variants, declared semantics.** Probe
  is exactly one of: path probe (a named tunnel or peer is sent traffic, sample and failure named);
  configured probe (method, timeout, and sample set beside the control, effect timing named); observed probe (result read back from Backend, sample and age named);
  tester probe (candidate subjects probed against a receiver, pass rule named); or method probe (each transport method probed through a named pair, consent and cleanup named). Each variant
  states its subject, endpoints, method, sample,
  timeout or its absence, and consent/cleanup
  consequence in the same declaration and is never a second
  toast, badge, or bare badge in probe clothing.
- **Probing, measured, and failed are three facts.** Probing
  is a Backend-published probe actually in flight, measured is a completed result with its sample, and
  failed is a probe that ended without a measurement; each is named in
  words and never collapsed into one toast, badge, or success
  signal. A probe never masks down, check failure, or
  not-serving — those facts are named beside it — and an
  unprobed subject is never called measured, blocked, or
  failed without the not-probed word.
- **Subject, endpoints, method, sample, and consequence are stated in
  words, never a bare badge.** Every probe names its subject,
  endpoints, method, sample, timeout,
  and what consent and cleanup do in FA and EN beside the
  control, not only in a toast after it ("probe: inside the tunnel to the peer; 10 sent; results on the receiver"),
  and any badge only reinforces the word. Subject, endpoints, method, sample, timeout, and warning points are Backend facts and
  are never decided by a browser timer or hardcoded
  threshold; `title` alone is never the probe.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable probe, value, method, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale probe dressed as current,
  and a stale result shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit run/stop action, configured tester, or read-only declaration —
  with its keyboard model stated once; the same probe is
  never a hidden cached result on one surface and a named
  button on another without a verdict recording why.
  Reconfiguring a probe states whether it
  applies immediately, on restart, or on expiry, what traffic it sends, and what stop and cleanup do,
  before the operator commits; a destructive action beside a probe
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Probing, measured, failed, stopped, unprobed, serving, down, not applicable, and unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A
  probe parameter is never defaulted or applied silently: the
  typed value and the value that will apply are both named
  before sending, and an empty or invalid field is refused
  in words, never replaced by a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, endpoints, method, sample, and state; a percent is named with its denominator and never silently replaces sent/received, a subject is never shown without its probe state, an aggregate names the subjects it sums,
  and a secret beside a probe is never probe text.
- **Type and colour come from tokens only.** Probe text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Probing, measured, failed, stopped, unprobed, and warning states are never carried by accent colour, badge,
  dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical probe values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses probing and measured, sent and received,
  Iran and foreign, inside and outside the
  tunnel, or sender and receiver.
  Fixed agent order under D4 is never re-sorted by a probe.
- **A probe keeps its identity and actions.** Each probe
  names its subject in words, its endpoints, method, sample, and consequence
  are stated beside it and never by colour
  or glyph alone, and any action inside or beside a probe is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No probe option, subject, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A probe wraps with its
  surface without clipping subject, endpoints, method, sample,
  age, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating probe is a named variant with a
  keyboard-reachable path to the full sample, never an omitted
  row alone. In forced-colors, probe identity and state
  survive in system colours and words; under reduced-motion,
  probe changes still without moving content or implying a
  fresh measurement that did not happen.

## 4. Proposal gate

Every probe change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the probe identity, subject, subject, endpoints, method, sample, timeout,
and consent/cleanup semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the probe takes effect; the variant
and its control pattern and probing/measured/failed
rule; the surfaces and sections affected;
the probe and call-site denominator counted on merged `dev`
before the change, script-injected markup included; probe
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a probe to fake evidence, hide a pending change, widen
method silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven probe
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Probe proof, every change

Proof is per surface, never per probe in isolation, in FA and
EN, light and dark.

- Every probe actually takes effect with its declared
  variant and semantics: the declared subject, subject, endpoints, method, sample, timeout, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The probe is announced with its subject and scope;
  probing, measured, and failed read in words, and empty,
  loading, and failed states are named, never a stale probe,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  probing/measured, sent/received, Iran/foreign, or sender/receiver
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, age, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  probe; removing colour and badge styling loses no information.
- Focus survives update and re-render; probe controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a probe change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, probe
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never probe acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared probe
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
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
  of 62 keys are wired today. Probe state and empty text
  follow the same rule; no probe or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A probe inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No probe change waives either gate; a destructive
  action beside a probe still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no probe labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection probe pattern is
  introduced under D1.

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
one probe score. A probe change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, endpoints, and identity in words, C4 probe,
transitions, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, endpoints and identity,
probe and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a doctor
suite whose cards ship as bare dashes beside browser-decided
warning points, a tunnel-health probe cached beside a fresh
run, a spoof tester that silently defaults its parameters and
swallows poll failures, a rescue probe whose verdict lives
only in a toast with unknown verdicts read as down, and
benchmark method probes whose unprobed rows share a bare dash
and a title-only word, with unknown, loading, and failed
collapsed into dashes or absence and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PRB1 | Manager verdict adopting this probe process | Manager, UI/UX |
| PRB2 | One probe family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRB3 | Subject, subject, endpoints, method, sample, timeout, consent/cleanup, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| PRB4 | Subject identity, endpoints, method, sample, and consequence in words beside the control, never a bare badge | Frontend #1, QA |
| PRB5 | Unknown, loading, and failed probe states named | Frontend #2, Backend |
| PRB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRB7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| PRB8 | Probe state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next path, configured, observed, tester, or method probe change so variant, subject, method, sample, and consequence
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
