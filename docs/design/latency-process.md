# Latency process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (latency presentation, naming,
latency variants, method/sample/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every latency shown to or acted on by an operator — a measured
round trip or session delay between named endpoints: dashboard
and peer ping, tunnel and topology latency, doctor latency and
jitter, link-history averages, and cluster and benchmark probe
latency. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Latency presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared latency treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Latency identity, subject, endpoints, method, sample, age, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each latency measures, between which endpoints, by which
method, over what sample, how old it is, and what warning
point or consequence applies; UI/UX states how that latency
is presented, named, and reached. Neither may invent the
other's half: a latency never states a value, method, sample,
age, or warning point Backend did not publish, and no
measured, stale, or unmeasured state is derived from a
browser timer, a browser minimum, or a guess about what
probably answered.

## 2. Latencies on merged `dev` today

No latency component ships, and latency meaning is rebuilt per
surface under competing words. Across the eleven panel script,
markup, and style files checked, `latency` appears 105 times,
`Latency` 42, `ping` 150, `Ping` 63, `RTT` 19, `jitter` 9,
`Jitter` 10, and `latency_ms` 56, while `forced-colors` is
zero; whether a value is an ICMP round trip, a TCP session
measurement, a minimum across peers, a history average, or a
benchmark probe is carried by adjacency, local labels, and
styling.

The dashboard hero is the fullest grammar and still local. It
ships a bare dash (`index.html:1838-1840`), then chooses the
smallest value across peers, falling back from ICMP ping to a
healthy session `latency_ms`, then to Bagher, then to matrix
(`app.js:3252-3262`), so the subject whose latency is shown
changes silently and a minimum is dressed as the latency. Its
Good/Fair/High badge points at 150 and 300 ms are decided in
the browser (`app.js:1532-1535`), while the honest exception
beside it names ICMP filtering and keeps the TCP value rather
than saying "no ping" (`app.js:3645-3655`) — proof the rule is
local. The Bagher card repeats the same fact as "Latency /
Ping" shipping `-- ms` (`index.html:1883-1884`) and later a
one-decimal value or dash (`app.js:3322`), with no method,
sample, or age in either grammar.

Tunnel and topology rows are a second grammar. Agent tunnel
rows honestly treat a stored 0 as no measurement, not zero
RTT (`meshtabs.js:1658-1668`, `3231-3236`), then colour the
rounded value ok/warn/bad at browser-decided 80 and 200 ms
and render absence as a bare dash; topology rows repeat the
same 80/200 colour points and dash (`topology.js:1560`), its
tooltip shows a rounded value even at 0 (`topology.js:2893`),
and the mesh table and tunnel detail print `latency_ms` or a
dash with no method or age (`mesh.js:1022`, `1282`). One
measurement therefore has three absence rules and two warning
dialects before it leaves the tunnel family.

The doctor probe is a third, more honest grammar with its own
points. Its card ships dashes (`index.html:3024-3037`), then
names Not measured, No reply, inside-the-tunnel target or
outside peer public IP, packet loss with received/sent,
jitter, and min/max (`app.js:8350-8364`) — the exception that
proves subject and method can be stated. Yet its Good,
Unstable, and High latency badge points — loss over 2 or 15,
jitter over 25, average RTT over 250 — are decided in the
browser (`app.js:8366-8372`), and unmeasured jitter, loss,
and min/max collapse back to bare dashes. Link history is a
fourth grammar: the chart is labelled only "Latency history"
(`index.html:3314`), average and maximum are computed in the
browser over returned points with `n/a` for no latency points
(`app.js:5500-5509`), and a failed history fetch is swallowed
in an empty catch, so stale, unmeasured, and unread history
are one picture.

Cluster and benchmark values are a fifth grammar of bare
milliseconds. Cluster latency is rounded or a dash by one
helper (`app.js:11010`) and reused in member, link, and peer
rows and detail pairs (`app.js:11110`, `11808-11827`) with no
method, endpoints beyond adjacency, sample, or age; benchmark
latency is isolated in `<bdi>` and rounded to two decimals or
a dash (`app.js:10441`), the honest direction exception,
while its reachability word can still be a raw token explained
only in `title`. `title=` appears 114 times across the checked
files, with no declared rule for which signal a latency uses.

## 3. The latency contract

- **A latency must earn its method.** A latency is presented only
  when it names a real, Backend-published measurement between
  named endpoints and a manager verdict records why that variant,
  rather than a state word, a count, or direct labelling, carries
  the meaning. A latency never creates a value, method, sample,
  age, or warning point Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational status
  is never carried by a latency alone. Inventing a latency dialect
  per section, and calling an ICMP ping, a TCP session age, or a
  browser minimum the same latency without a published method,
  are forbidden.
- **One family, named variants, declared semantics.** A latency
  is exactly one of: probe latency (ICMP or TCP round trip to a
  named target, sent/received and jitter named); session latency
  (control-session or tunnel measurement, endpoints and age
  named); aggregate latency (minimum, average, or maximum over a
  named population and window); history latency (sampled series,
  cadence and retained window named); or benchmark latency (one
  method probed through a named pair, run state named). Each
  variant states its subject, endpoints, method, sample, age,
  and filtering/expiry consequence in the same declaration and
  is never a second toast, badge, or bare millisecond value in
  latency clothing.
- **Measured, stale, and unmeasured are three facts.** Measured
  is a value from the declared method and sample, stale is that
  value past its Backend-published age, and unmeasured is no
  value from that method; each is named in words and never
  collapsed into one toast, badge, or success signal. A minimum
  across peers is never shown as one peer's latency, a filtered
  ICMP path is never shown as no answer when a session value
  exists, and an aggregate names its population and window.
- **Subject, method, sample, and age are stated in words, never
  a bare millisecond value.** Every latency names its subject,
  endpoints, value with unit, method, sample count or window,
  and age, and what happens on filtering, expiry, or failure in
  FA and EN where the surface does not already name them
  ("tunnel latency: 84 ms by TCP session to the foreign server;
  sampled just now"), and any badge only reinforces the word.
  Method, sample, age, and warning points are Backend facts and
  are never decided by a browser timer or hardcoded millisecond
  threshold; `title` alone is never the latency.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable latency, value, method, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale latency dressed as current,
  and a stale sample shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit probe action, read-only declaration, or history-window selection —
  with its keyboard model stated once; the same latency is
  never an unnamed minimum on one surface and a named probe
  on another without a verdict recording why.
  Re-measuring or reclassifying a latency states whether it
  applies immediately, on restart, or on expiry, what sample it will
  replace or retain, and what the rollback is,
  before the operator commits; a destructive action beside latency
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Measured, stale,
  unmeasured, ICMP-filtered, down, not applicable, and
  unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A
  changed method is never applied silently: the current
  method and the method that will apply are both named
  before saving, and changing a probe states its endpoints and sample scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published value, unit, endpoints, method, sample, and age; a rounded value is named as rounded beside
  the published precision and never silently replaces it, a
  value is never shown without its subject and method, an aggregate names the population it sums,
  and a secret beside a latency is never latency text.
- **Type and colour come from tokens only.** Latency text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Measured, stale, unmeasured, filtered, and
  warning states are never carried by accent colour, badge,
  dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical latency values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses measured and stale, value and
  method, Iran and foreign, inside and outside the tunnel, or sample and aggregate.
  Fixed agent order under D4 is never re-sorted by latency.
- **A latency keeps its identity and actions.** Each latency
  names its subject in words, its subject, method, sample, and age,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a latency is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No latency option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A latency wraps with its
  surface without clipping subject, method, sample,
  age, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating latency is a named variant with a
  keyboard-reachable path to the full sample window, never an omitted
  row alone. In forced-colors, latency identity and state
  survive in system colours and words; under reduced-motion,
  latency changes still without moving content or implying a
  fresh measurement that did not happen.

## 4. Proposal gate

Every latency change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the latency identity, subject, subject, method, sample, and age, drop,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the latency takes effect; the variant
and its control pattern and measured/stale/unmeasured
rule; the surfaces and sections affected;
the latency and call-site denominator counted on merged `dev`
before the change, script-injected markup included; latency
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a latency to fake evidence, hide a pending change, widen
method silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven latency
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Latency proof, every change

Proof is per surface, never per latency in isolation, in FA and
EN, light and dark.

- Every latency actually takes effect with its declared
  variant and semantics: the declared subject, subject, method, sample, and age, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The latency is announced with its subject and scope;
  measured, stale, and unmeasured read in words, and empty,
  loading, and failed states are named, never a stale latency,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  measured/stale, value/method, Iran/foreign, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, age, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  latency; removing colour and badge styling loses no information.
- Focus survives update and re-render; latency controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a latency change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, latency
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never latency acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared latency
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
  of 62 keys are wired today. Latency state and empty text
  follow the same rule; no latency or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A latency inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No latency change waives either gate; a destructive
  latency action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no latency labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection latency pattern is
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
one latency score. A latency change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, method, and identity in words, C4 latency,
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
the only pass; family and semantics, method and identity,
latency and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a
dashboard minimum across peers with browser-decided 150/300 ms
badge points, tunnel and topology colour points at 80/200 ms,
a doctor probe honestly naming inside/outside target, loss,
jitter, and min/max beside browser-decided 250 ms and jitter
points, history averages computed in the browser with a silent
fetch failure, and benchmark and cluster bare millisecond
values or dashes, with unknown, loading, and failed collapsed
into dashes and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| LTP1 | Manager verdict adopting this latency process | Manager, UI/UX |
| LTP2 | One latency family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LTP3 | Subject, endpoints, method, sample, age, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| LTP4 | Subject identity, endpoints, method, sample, age, and consequence in words, never a bare millisecond value | Frontend #1, QA |
| LTP5 | Unknown, loading, and failed latency states named | Frontend #2, Backend |
| LTP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LTP7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| LTP8 | Latency state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LTP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LTP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next probe, session, aggregate, history, or benchmark latency change so variant, value, method,
and age
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
