# Endurance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (endurance presentation,
naming, variants, subject and load identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every endurance relied on by an
operator — a named subject sustaining a named load or
stress for a named duration within a named degradation
budget: the subject (tunnel, agent, core, connection,
process, quota, or data path), the sustained load
(throughput, connections, retries, polling, heat or
resource pressure, or time itself), the duration and
window, how much degradation is allowed before it no
longer counts as enduring, how that is proved over the
whole window rather than at an instant, who owns the
remainder, and what happens when it is exhausted,
throttled, degraded past budget, replaced, or refused.
It is distinct from survival, persistence, chronicity,
recurrence, capacity, throughput, quota, limit, budget,
freshness, expiry, neglect, stewardship, custody,
accountability, delegation, authority, permission,
consent, agreement, attestation, certification,
notification, and error recovery: survival governs
coming through one event, capacity a ceiling at an
instant, throughput a rate, and quota an allowance,
while endurance governs sustained performance itself —
its exact subject, load, duration, window, degradation
budget and curve, quantifier (this one, each, both, all,
or none), whole-window proof, owner, acknowledgement,
scope and limits, refusal, exit or deletion, and what
it does not cover. A subject can survive a restart yet
not endure a day under load, meet a throughput figure
for a minute yet degrade past budget in an hour, and
stay within quota yet exhaust retries, sockets, or the
operator. A thing can be up yet not enduring, fast yet
not sustained, within limit yet wearing out, and
enduring on one path while exhausted on another; an
uptime figure is never by itself endurance, a benchmark
result is never by itself endurance over the window, a
capacity setting is never by itself a degradation
budget, and absence of an endurance statement is never
proof that nothing endures unless the subject, load,
and duration denominator is named. Two endurance claims
derived from one probe, chart, or push are never
independent claims. A private key, token, or secret
beside the endurance result is never endurance text
and is never re-shown. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Endurance presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared endurance treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, load, duration, window, degradation budget and curve, proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the subject, sustained load, duration
and window, degradation budget, whole-window proof,
owner, acknowledgement, scope, limits, residual loss,
refusal, exit, and verification; UI/UX states how that
endurance is presented, named, and reached. Neither may
invent the other's half: the endurance surface never
states enduring, exhausted, failed, or selected Backend
did not publish, and no endurance is derived from an
uptime figure, a throughput chart, a capacity setting,
a primary button, an enabled control, or a guess that
up, fast, or within limit means the subject endures
the window.

## 2. Endurance on merged `dev` today

No endurance component ships, and what sustains what
load for how long is rebuilt per surface under
competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`,
`endur`, `withstand`, `sustain`, `sustained`, `soak`,
`stress`, `longevity`, and `fatigue` are all zero,
`capacity` 16, `throughput` 38, `uptime` 42, `degrad`
63, `quota` 33, `limit` 174, `duration` 14, `budget`
1, `throttl` 4, `retry` 112, `stale` 36, and
`forced-colors` zero; whether the word is a rate, a
ceiling, an allowance, a retry count, or a degraded
badge is carried by adjacency and local labels, and no
surface names the subject, the sustained load, the
duration and window, the degradation budget, the
whole-window proof, the owner, and what the endurance
does not cover beside the control it stands over.

Uptime and throughput are the quietest grammar and
still instantaneous. Uptime and connection counts are
honestly labelled (`app.js:746`, `app.js:793`), tunnel
traffic throughput is honestly charted from cumulative
counters to an interval rate (`app.js:748`,
`app.js:2621`), and a mux hint honestly warns it
roughly halves tunnel throughput (`app.js:701`). Yet no
surface names beside the figure over what window the
rate was sustained, how far it degraded inside that
window, or what budget would have failed it, so
enduring, momentarily fast, quietly degrading, and
unreported share one chart and a rate is read as
endurance.

Capacity and quota are a second grammar, a ceiling
with no duration. Capacity is honestly saved and
applied with the tunnel restarted (`app.js:920`,
`app.js:6056`), upload and download capacity are
honestly named in MB/s (`app.js:7364`), and quota is
honestly a volume with a reset rule (`app.js:8690`,
`app.js:8753-8765`). Yet no surface names how long the
subject must hold that capacity, what degradation
inside the window is allowed, or who owns the remainder
when it cannot, so enduring, merely configured, within
allowance, and unreported share one setting and a
ceiling is read as endurance.

Degraded and throttled are a third grammar, a state
with no budget. Health honestly maps `DEGRADED` to a
warn badge (`app.js:1528`, `app.js:1677`), a transport
honestly notes it is for when TCP is throttled
(`app.js:6886`), and stale history honestly greys
rather than alarms (`app.js:2858`). Yet no surface
names how long degraded may persist before endurance
fails, how much throttling the budget allows, or what
proof over the window would clear it, so within budget,
past budget, merely throttled, and unreported share one
badge and a state is read as endurance.

Retry and benchmark are a fourth grammar, effort and
a probe read as stamina. Retry honestly re-runs the
loader that rendered it (`app.js:132`), an explicit
refresh honestly restarts the retry budget
(`app.js:13798`), and benchmark honestly probes each
transport through the real pair (`app.js:707`). Yet no
surface names the retry budget over the window, when
retrying itself becomes the load that exhausts the
subject, or how a short probe relates to the declared
duration, so enduring, merely retried, probed once, and
unreported share one button and effort is read as
endurance. `title=` appears across the checked files
with no declared rule for which endurance explanation
a surface uses.

## 3. The endurance contract

- **Endurance must earn its place.** The endurance
  surface is presented only when it names a real,
  Backend-published subject or state, load, duration
  endured, degradation budget, endurance proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a save label, or direct labelling, carries
  the meaning. Endurance never creates a enduring,
  exhausted, lost, or admitted subject Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  the endurance alone. Inventing the endurance dialect
  per section, and calling sustained-rate, capacity,
  quota, degraded-state, and retry endurance the same
  endurance without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Endurance is exactly one of: sustained-rate endurance
  (named subject, load, duration and window, degradation
  budget); capacity endurance (named ceiling held for a
  named duration, degradation allowed); quota endurance
  (named allowance, window, reset, exhaustion fate);
  degraded-state endurance (named degraded budget, how
  long degraded may persist, clearing proof); retry
  endurance (named retry budget over the window, when
  retrying becomes the load); exhausted declared as not
  enduring (named exhaustion point); or internal handling
  declared as not endurance (a probe, a chart, or a poll
  with no endurance identity). Each variant states its
  subject, load, duration, budget, proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, and verification in the same declaration and is
  never a second badge, toast, or bare dash in endurance
  clothing.
- **Endurance never shrinks silently.** Saving again,
  retrying, suppressing a warning, or letting a timer
  expire never by itself discharges the endurance
  question: every endurance names what endures, what
  does not, and who still owes the remainder, a partial
  endurance is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual
  loss early. A endurance wider than the declared
  duration, an unacknowledged loss, or a subject
  outside the named scope is exceeded or still open,
  named in words, and never silently clamped to the
  matched part.
- **Enduring, exhausted or failed, and never enduring
  are three facts.** Enduring names the same subject
  enduring a named duration inside its scope and limits,
  exhausted or failed names a state that ends at, or was
  lost at, that duration, including every downstream
  consumer the loss reaches, and never enduring names
  a subject no endurance rule has established; written
  but unproved, conditionally enduring, undetermined,
  unreported, expired, replaced, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled
  control, or success signal. A enduring subject is
  never merely up, fast, within limit, enabled, or present,
  endurance is never promised from a write alone, and a
  notified party is never the owner by adjacency.
- **Load and duration are stated in words, never a
  silent endurance.** Every surface names its subject,
  the load, the duration endured, the degradation budget, the
  endurance proof, the owner, the acknowledgement, the
  scope and limits, the residual loss, the verifier, the
  endurance time, the exit, the verification, and who
  owns the subject while acknowledgement is pending, in
  FA and EN where the surface does not already name them
  ("this subject sustains this load for this duration;
  degradation budget and proof named beside it",
  "endurance for this window; residual loss and exit
  named beside it"), and any badge or toast only
  reinforces the word. Subject, load, duration,
  degradation budget, proof, owner, and acknowledgement are
  Backend facts and are never decided by a browser timer,
  a toast comparison, a cached fetch, or colour alone;
  `title` alone is never the criteria, and card, table,
  and inspector never disagree about the load, duration,
  or result. Acting on behalf is disclosed beside the
  act, never dressed as the owner's own act, and the
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  endurance where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  budget spent, a subject replaced, an agent left
  degraded past budget — states that fate, what endures
  downstream, when the prior owner stops, what further
  endurance or escalation exists, and what cannot be
  exited before the operator commits, confirms with focus
  on Cancel where the act is destructive, and never hides
  fate behind a generic confirm; a subject that merely
  remains exhausted states its standing with the same
  prominence, and no surface lets the operator discover
  loss from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, load, duration,
  proof evidence, or endurance result is named in
  words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  endurance read names the failure, whether the subject
  and its downstream consumers still stand and what
  residual loss remains, and the retry or escalation, and
  never leaves a probed subject dressed as enduring,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review endurance, spend
  or reset a budget, acknowledge endurance, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the endurance states
  whether it applies immediately or on restart, what it
  interrupts, what endures, and what the next review
  path is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** Enduring,
  exhausted, lost, never enduring, conditionally
  enduring, undetermined, exceeded, exited, unreported,
  expired, and not applicable are different facts, each
  named in words; none is encoded only as 0, an empty
  field, a missing row, a bare dash, a greyed card, a
  vanished toast, or a default the browser supplies. A
  changed load, duration, degradation budget, or verification is
  never changed silently: the current rule and scope and
  the rule and scope that will apply are both named before
  saving, and an empty or invalid field is rejected in
  words, never parsed into no subject, never-enduring,
  or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, load, duration,
  degradation budget, and resulting state; elapsed degradation budget is
  named with its clock and never silently replaces the
  duration, the endurance result is never shown without
  its subject, load, duration, and budget, and a
  secret beside the endurance result is never
  endurance text. Card, table, map, inspector, and event
  log carry the same subject, load, duration, budget,
  and result, or name why they differ.
- **Type and colour come from tokens only.** Endurance
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Enduring,
  exhausted, lost, undetermined, exceeded, expired, and
  exited states are never carried by accent colour, badge,
  dot, ring, greyed row, or glyph alone; the state reads
  in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject names
  and values stay one token isolated in `<bdi>` under Q4,
  endurance words stay with them, endurance order
  reads start to duration to proof in both directions,
  and no mirroring reverses enduring and exhausted,
  load and duration, upstream and downstream, Iran and
  foreign, or degradation budget and elapsed. Fixed agent order
  under D4 is never re-sorted by endurance.
- **Endurance keeps its identity and actions.** Each
  surface names its load and duration in words;
  endurance, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside the endurance result is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and endurance are declared.** The endurance
  result wraps with its surface without clipping subject,
  load, duration, degradation budget, evidence, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating
  history is a named variant with a keyboard-reachable
  path to the full endurance list, never an omitted row
  alone. In forced-colors, load and duration identity
  and state endure in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a pass that did not happen.

## 4. Proposal gate

Every endurance change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a save label, or direct labelling cannot carry
the meaning as well; the subject, load, duration,
degradation budget, endurance proof, owner, acknowledgement, scope,
limits, residual loss, refusal, exit, verification anchor,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, loss, expiry, replacement, and escalation and
when the endurance takes effect; the variant and its
control pattern and
enduring/exhausted-or-lost/never-enduring standard;
the surfaces and sections affected; the subject, load,
duration, degradation budget, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; endurance wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
the endurance to fake a pass, hide a still-open subject,
widen the endurance silently, shrink the residual loss
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Endurance verification, every change

Endurance is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every endurance answer actually takes effect with its
  declared variant and semantics: the declared subject,
  load, duration, degradation budget, endurance proof, owner,
  acknowledgement, scope, limits, residual loss, and
  verification are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The result is announced with its subject, load,
  duration, and degradation budget; enduring, exhausted or failed,
  and never enduring read in words, and empty, loading,
  and failed states are named, never a probed subject
  dressed as enduring, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive act on the endurance is provably stated
  before commit with focus on Cancel, including the
  downstream residual loss, and a still-exhausted subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  endurance order stays start to duration to proof,
  and no enduring/exhausted, load/duration, or
  degradation budget/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, load,
  duration, degradation budget, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject, load, duration, and degradation budget read from words
  beside the endurance; removing colour and badge
  styling loses no information.
- Focus endures update and re-render; endurance
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the endurance change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, endurance transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never endurance acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   endurance treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Endurance state and empty text follow the same
  standard; no endurance word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The endurance surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No endurance change waives either gate; a
  destructive endurance action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no endurance surface
  labels a subject enduring or not enduring from an
  invented comparison, and no bulk-endurance pattern is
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

Unlike denominators are never added, averaged, or turned
into one endurance score. The endurance change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 load and duration identity in words, C4
subject, load, duration, budget, proof,
acknowledgement, residual loss, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, load
and duration identity, subject, load, duration,
degradation budget, endurance proof, acknowledgement and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because uptime figures, throughput charts,
capacity settings, quota allowances, degraded badges,
throttling hints, retry buttons, and benchmark probes read in words while
subject, load, duration, budget, proof,
owner, acknowledgement, and residual loss never appear
together, with unknown, loading, and failed collapsed
into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| END1 | Manager verdict adopting this endurance process | Manager, UI/UX |
| END2 | One endurance family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| END3 | Subject, load, duration, degradation budget, endurance proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| END4 | Subject, load, duration, and degradation budget in words beside the subject, never a silent endurance or vanished toast | Frontend #1, QA |
| END5 | Unknown, loading, and failed endurance states named, subject and downstream standing or not | Frontend #2, Backend |
| END6 | Direction parity visual/DOM/tab/assistive, start-to-duration-to-proof order both directions | Frontend #2, UI/UX |
| END7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| END8 | Endurance state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| END9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| END10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next sustained-load, capacity,
quota, degraded-state, throttling, retry, benchmark, or
exhaustion change so variant,
subject, load, duration, budget, proof,
owner, acknowledgement, and residual loss apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
