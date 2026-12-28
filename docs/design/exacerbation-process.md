# Exacerbation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (exacerbation presentation,
naming, variants, subject, underlying-condition, baseline
severity, and worsening identity, acknowledgement,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every exacerbation relied on by an
operator — a named underlying condition of a named
subject becoming worse than its named baseline severity
by a named worsening criterion, and the proof that it is
the same condition worsening rather than a new condition,
a stable chronic state, or noise inside one episode: the
subject (tunnel, agent, core, connection, service,
settings, account access, or data path), the underlying
condition, the baseline severity, the worsened state,
the severity delta and worsening criterion, the
observation window, the trigger if one is published, the
proof, who owns the remainder, and what happens when
exacerbation is partial, refused, repeated, or never
established. It is distinct from relapse, remission,
recurrence, chronicity, escalation, de-escalation,
recovery, rehabilitation, convalescence, error recovery
presentation, remedy, fatigue, endurance, survival,
persistence, readmission, stewardship, custody,
freshness, expiry, notification, acknowledgement,
accountability, delegation, authority, permission,
consent, agreement, attestation, and certification:
relapse governs the same failure returning after proven
recovery, remission the sustained absence of symptoms,
chronicity a condition persisting over time, escalation
raising a matter to a higher owner, and recovery the
return to baseline, while exacerbation governs an
existing condition getting worse — its exact subject,
underlying condition, baseline severity, worsened state,
severity delta, worsening criterion, observation
window, trigger, quantifier (this one, each, both, all,
or none), proof, owner, acknowledgement, scope and
limits, residual loss, refusal, exit or deletion, and
what it does not cover. A second alert is never by
itself exacerbation, a higher badge is never by itself
a worsened condition, flapping inside the observation
window is never by itself exacerbation, a new condition
with a similar symptom is never by itself the same
condition worsening, and silence after an alert is never
by itself a return to baseline. A subject can exacerbate
on one path and stay at baseline on another, exacerbate
in service yet not in settings, and exacerbate for the
operator while a downstream consumer still carries
residual loss; absence of an exacerbation statement is
never proof that nothing worsened or that baseline held
unless the subject, underlying condition, baseline
severity, and observation-window denominator is named.
Two exacerbation claims derived from one alert, poll, or
push are never independent claims. A private key, token,
recovery code, or secret beside the exacerbation result
is never exacerbation text and is never re-shown. It
changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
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
| Exacerbation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared exacerbation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, underlying condition, baseline severity, worsened state, severity delta, worsening criterion, observation window, trigger, proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the subject, underlying condition,
baseline severity, worsened state, severity delta,
worsening criterion, observation window, trigger,
proof, owner, acknowledgement, scope, limits, residual
loss, refusal, exit, and verification; UI/UX states how
that exacerbation is presented, named, and reached.
Neither may invent the other's half: the exacerbation
surface never states exacerbated, partially exacerbated,
or not exacerbated that Backend did not publish, and no
exacerbation is derived from an alert flag, a dismissed
toast, a rollback timer, a retry button, an enabled
control, or a guess that a second alert means the same
condition worsened.

## 2. Exacerbation on merged `dev` today

No exacerbation component ships, and a worsening
condition is rebuilt per surface under competing words.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `exacerb` appears zero
times, `worsen` zero, `deteriorat` zero, `acute` zero,
`chronic` zero, `escalat` zero, `relapse` zero,
`remission` zero, `degrad` 63, `severity` 8, `baseline`
21, `threshold` 17, `stable` 95, `flap` 2, `recover`
21, `again` 79, `repeat` 94, `retry` 112, `rollback`
45, `restore` 107, and `forced-colors` zero; whether a
worse reading is an exacerbation of a named condition,
flapping inside one episode, a new condition, a stable
chronic state, or a repeated alert is carried by
adjacency and local labels, and no surface names the
subject, underlying condition, baseline severity,
worsened state, severity delta, worsening criterion,
observation window, trigger, proof, owner, residual
loss, and what the exacerbation does not cover beside
the control it stands over.

The alert recovery flag is the quietest grammar and
still only a flag. Alert rows honestly distinguish a
recovery row with an OK badge from a warning
(`meshtabs.js:3727-3730`, `mesh.js:1475`), the bell
inbox honestly gives a recovery notification an ok dot
(`app.js:12313`), history honestly says it includes
recoveries (`meshtabs.js:321`), and Telegram alerts
honestly fire when a tunnel drops or recovers with only
state changes sent (`index.html:3328`, `app.js:938`).
Yet no surface names the baseline severity the tunnel
worsened from, how far past it a reading must go before
the condition counts as exacerbated, what proof was
read, or what residual loss remains, so exacerbated,
merely flapping, newly failed, and unreported share one
warning and a second alert is read as worsening.

Rollback is a second grammar, a timer with no worsening
account. Applying a mesh profile honestly arms an
automatic 120 second rollback with Confirm (keep) and
Rollback now beside it (`mesh.js:104-105`,
`mesh.js:1566-1568`, `mesh.js:2028-2037`), the update
flow honestly keeps the previous binary for rollback and
restores it automatically if the new panel does not
start (`app.js:5298-5299`), and a failed carrier swap
honestly reports both servers went back
(`app.js:6575`). Yet no surface names whether a worse
state after keep is the underlying condition
exacerbating, a new condition, or a baseline that never
held, whether downstream consumers worsened with it, or
what happens when the rollback itself fails, so kept,
rolled back, exacerbated, and merely reverted share one
countdown and expiry is read as stability.

Repair and restore are a third grammar, an applied fix
with no worsening account. Quick Repair honestly names
what it enables, restarts, and brings back, and that
tunnel settings are not changed (`app.js:8838`,
`app.js:8331-8335`), reverse-path diagnosis honestly
offers Show plan and Apply fix (`app.js:8495`), Restore
Previous Settings honestly puts back the network
settings saved before Optimize Network ran
(`app.js:6119-6123`, `index.html:1936`), and backup
restore honestly confirms it will decrypt, overwrite
existing configs and units, and restart services before
toasting that services restarted (`app.js:8029-8033`).
Yet no surface names the baseline severity that proved
the subject stable, the observation window after it,
whether the next worse reading is the same condition,
or who owns the remainder when the toast fades, so fix
applied, settings restored, service restarted, and
condition exacerbated share one success toast. `title=`
appears 117 times across the checked files with no
declared rule for which exacerbation explanation a
surface uses.

Retry, undo, and credential recovery are a fourth
grammar, a repeated attempt and a code with no subject
account. Retry honestly re-runs the loader that rendered
it (`app.js:106-113`, `app.js:132`), inline remove
honestly arms for five seconds with Undo before deleting
(`app.js:1574`), and two-factor recovery honestly names
one-time recovery codes, each working once, shown to be
saved now (`app.js:5454`, `app.js:5585`,
`index.html:1487`). Yet no surface names whether a
failed retry is the underlying condition worsening or
only the read failing again, whether undo restored every
downstream effect, or what account state a used code
returns to, so read again, undone, access regained, and
condition exacerbated share one button and repetition is
read as worsening.

## 3. The exacerbation contract

- **Exacerbation must earn its place.** The exacerbation
  surface is presented only when it names a real,
  Backend-published subject or state, underlying
  condition, baseline severity, worsened state, severity
  delta, worsening criterion, observation window,
  trigger, exacerbation proof, owner, acknowledgement,
  scope, limits, residual loss, refusal, exit, verifier,
  verification, and consequence, and a manager verdict
  records why that variant, rather than a state word, a
  save label, or direct labelling, carries the meaning.
  Exacerbation never creates an exacerbated, partially
  exacerbated, lost, or readmitted subject Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never
  carried by the exacerbation alone. Inventing the
  exacerbation dialect per section, and calling acute,
  gradual, partial, downstream, and repeated
  exacerbation, a new condition, and flapping the same
  exacerbation without declared semantics, are
  forbidden.
- **One family, named variants, declared semantics.**
  Exacerbation is exactly one of: acute exacerbation
  (same condition crossing the named worsening criterion
  inside the named observation window); gradual
  exacerbation (same condition worsening past baseline
  over the named longer window); partial exacerbation
  (named part of the subject or downstream worsening,
  remainder still at baseline); downstream exacerbation
  (subject holds at baseline, named consumer condition
  worsens); repeated exacerbation (named count and
  window of prior exacerbations); declared not
  exacerbation — new condition (sameness of condition
  not met); declared not exacerbation — stable chronic
  state (condition persists at baseline severity, so
  nothing worsened); or internal handling declared as
  not exacerbation (flapping, a repeated alert, a retry,
  or undo with no exacerbation identity). Each variant
  states its subject, underlying condition, baseline
  severity, worsened state, severity delta, worsening
  criterion, observation window, trigger, proof, owner,
  acknowledgement, scope, limits, residual loss,
  refusal, exit, and verification in the same declaration
  and is never a second badge, toast, or bare dash in
  exacerbation clothing.
- **Exacerbation never shrinks silently.** Retrying,
  suppressing a warning, letting a timer expire, or
  dismissing a toast never by itself discharges the
  exacerbation question: every exacerbation names what
  worsened, what did not, and who still owes the
  remainder, a partial exacerbation is named partial in
  words, and a downstream acknowledgement never
  discharges an upstream residual loss early. An
  exacerbation wider than the declared scope, an
  unacknowledged loss, or a worsened state outside the
  worsening criterion is exceeded or still open, named
  in words, and never silently clamped to the matched
  part.
- **Exacerbated, partially exacerbated, and not
  exacerbated are three facts.** Exacerbated names the
  same subject meeting its named worsening criterion
  against its baseline severity inside its scope and
  limits, including every downstream consumer the
  residual loss reaches; partially exacerbated names
  the part the condition worsened in and the part still
  at baseline; and not exacerbated names a subject whose
  baseline held or whose worsening was never proved.
  Written but unproved, conditionally exacerbated,
  repeatedly exacerbated, new condition, stable chronic
  state, undetermined, unreported, expired, replaced,
  and not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. An
  exacerbated subject is never merely alerting again,
  reachable, restarted, reverted, retried, or present,
  exacerbation is never inferred from a second alert,
  silence, or a timer alone, and a notified party is
  never the owner by adjacency.
- **Baseline and worsened state are stated in words,
  never a silent exacerbation.** Every surface names its
  subject, the underlying condition, the baseline
  severity, the worsened state, the severity delta, the
  worsening criterion, the observation window, the
  trigger, the exacerbation proof, the owner, the
  acknowledgement, the scope and limits, the residual
  loss, the verifier, the exacerbation time, the exit,
  the verification, and who owns the subject while
  acknowledgement is pending, in FA and EN where the
  surface does not already name them ("this subject's
  condition stood at this baseline severity and worsened
  to this state; delta, criterion, proof and residual
  loss named beside it", "exacerbation for this window;
  criterion, proof, and exit named beside it"), and any
  badge or toast only reinforces the word. Subject,
  underlying condition, baseline severity, worsened
  state, severity delta, worsening criterion, proof,
  owner, and acknowledgement are Backend facts and are
  never decided by a browser timer, a toast comparison,
  a cached fetch, or colour alone; `title` alone is
  never the criteria, and card, table, and inspector
  never disagree about the underlying condition,
  baseline severity, worsened state, or result. Acting
  on behalf is disclosed beside the act, never dressed
  as the owner's own act, and the result outlives its
  toast beside the subject, without ever re-showing a
  secret.
- **Consequence is stated before commit.** Acting on the
  exacerbation where acting overwrites, restarts,
  excludes, disconnects, or strands consumers — a backup
  restore over live configs, a rollback that drops a
  newer state, a repair that restarts a tunnel service —
  states that fate, what loss remains downstream, when
  the prior owner stops, what further recovery or
  escalation exists, and what cannot be exited before
  the operator commits, confirms with focus on Cancel
  where the act is destructive, and never hides fate
  behind a generic confirm; a subject that merely
  remains at baseline states its standing with the same
  prominence, and no surface lets the operator discover
  loss from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, underlying
  condition, baseline severity, worsened state, severity
  delta, proof evidence, or exacerbation result is named
  in words and never a bare dash, a hidden hint, an
  empty status, or a silently swallowed fetch; a failed
  exacerbation read names the worsened state, whether
  the subject and its downstream consumers still stand
  and what residual loss remains, and the retry or
  escalation, and never leaves a quiet subject dressed
  as at baseline or a second alert dressed as
  exacerbation, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — acknowledge
  exacerbation, start recovery, escalate, confirm keep,
  roll back now, or read-only declaration — with its
  keyboard model stated once; destructive and coexisting
  acts are never one unlabelled button, and the same
  fact is never a button in one surface and a silent
  switch in another without a verdict recording why.
  Acting on the exacerbation states whether it applies
  immediately or on restart, what it interrupts, what
  loss remains, and what the next review path is or that
  none exists, before the operator commits.
- **Defaults and absence keep their meaning.**
  Exacerbated, partially exacerbated, lost, not
  exacerbated, conditionally exacerbated, repeatedly
  exacerbated, new condition, stable chronic state,
  undetermined, exceeded, exited, unreported, expired,
  and not applicable are different facts, each named in
  words; none is encoded only as 0, an empty field, a
  missing row, a bare dash, a greyed card, a vanished
  toast, or a default the browser supplies. A changed
  baseline severity, observation window, worsening
  criterion, or verification is never changed silently:
  the current rule and scope and the rule and scope that
  will apply are both named before saving, and an empty
  or invalid field is rejected in words, never parsed
  into no subject, not-exacerbated, or a default
  exacerbation rule.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, underlying
  condition, baseline severity, worsened state, severity
  delta, worsening criterion, and resulting state;
  elapsed observation window is named with its clock and
  never silently replaces the exacerbation window, the
  exacerbation result is never shown without its
  subject, underlying condition, baseline severity,
  worsened state, and criterion, and a secret beside the
  exacerbation result is never exacerbation text. Card,
  table, map, inspector, and event log carry the same
  subject, underlying condition, baseline severity,
  worsened state, and result, or name why they differ.
- **Type and colour come from tokens only.** Exacerbation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Exacerbated,
  partially exacerbated, lost, undetermined, exceeded,
  expired, and exited states are never carried by accent
  colour, badge, dot, ring, greyed row, or glyph alone;
  the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject names
  and values stay one token isolated in `<bdi>` under
  Q4, exacerbation words stay with them, exacerbation
  order reads baseline severity to worsened state in
  both directions, and no mirroring reverses exacerbated
  and at-baseline, baseline and worsened state, upstream
  and downstream, Iran and foreign, or criterion and
  elapsed observation window. Fixed agent order under D4
  is never re-sorted by exacerbation.
- **Exacerbation keeps its identity and actions.** Each
  surface names its baseline and worsened state in
  words; exacerbation, fate, and result are stated
  beside them and never by colour or glyph alone, and
  any action inside or beside the exacerbation result is
  a real control keeping the 32px fine-pointer and 44px
  touch floors. No criteria, reason, or result is
  reachable only by hover, `title`, or a toast that has
  already vanished.
- **Size and exacerbation are declared.** The
  exacerbation result wraps with its surface without
  clipping subject, underlying condition, baseline
  severity, worsened state, exacerbation criterion,
  evidence, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating history is a named variant
  with a keyboard-reachable path to the full exacerbation
  list, never an omitted row alone. In forced-colors,
  baseline and worsened-state identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or implying
  a pass that did not happen.

## 4. Proposal gate

Every exacerbation change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a save label, or direct
labelling cannot carry the meaning as well; the subject,
underlying condition, baseline severity, worsened state,
severity delta, worsening criterion, observation
window, trigger, exacerbation proof, owner,
acknowledgement, scope, limits, residual loss, refusal,
exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
refusal, failure, compromise, loss, expiry, replacement,
repeated exacerbation, and escalation and when the
exacerbation takes effect; the variant and its control
pattern and exacerbated/partially-exacerbated/
not-exacerbated standard; the surfaces and sections
affected; the subject, underlying condition, baseline
severity, worsened state, severity delta, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; exacerbation wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the exacerbation to fake a pass,
hide a still-open subject, widen the exacerbation
silently, shrink the residual loss silently, or carry
state is forbidden. No data, threshold, or effect is
invented here; a still-open claim stays unbuilt. An
assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Exacerbation verification, every change

Exacerbation is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every exacerbation answer actually takes effect with
  its declared variant and semantics: the declared
  subject, underlying condition, baseline severity,
  worsened state, severity delta, worsening criterion,
  observation window, trigger, exacerbation proof,
  owner, acknowledgement, scope, limits, residual loss,
  and verification are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The result is announced with its subject, underlying
  condition, baseline severity, worsened state, and
  exacerbation criterion; exacerbated, partially
  exacerbated, and not exacerbated read in words, and
  empty, loading, and failed states are named, never a
  quiet subject dressed as at baseline or a second alert
  dressed as exacerbation, a bare dash, a hidden hint,
  or a silently swallowed read.
- A destructive act on the exacerbation is provably
  stated before commit with focus on Cancel, including
  the downstream residual loss, and a still-at-baseline
  subject provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  exacerbation order stays baseline severity to worsened
  state, and no exacerbated/at-baseline, baseline/
  worsened-state, or criterion/elapsed pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  underlying condition, baseline severity, worsened
  state, exacerbation criterion, evidence, consequence,
  or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject, underlying condition, baseline severity,
  worsened state, and exacerbation criterion read from
  words beside the exacerbation; removing colour and
  badge styling loses no information.
- Focus survives update and re-render; exacerbation
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the exacerbation change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, exacerbation transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded
up to a pass. Green CI alone is never exacerbation
acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   exacerbation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Variant,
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
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Exacerbation state and empty text
  follow the same standard; no exacerbation word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The exacerbation
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No exacerbation change waives either
  gate; a destructive exacerbation action still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  exacerbation surface labels a subject exacerbated or
  not exacerbated from an invented severity-delta or
  worsening-criterion comparison, and no
  bulk-exacerbation pattern is introduced under D1.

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
into one exacerbation score. The exacerbation change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 baseline and worsened-state identity in words,
C4 subject, underlying condition, baseline severity,
worsened state, severity delta, worsening criterion,
trigger, proof, acknowledgement, residual loss, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
baseline and worsened-state identity, subject,
underlying condition, baseline severity, worsened state,
severity delta, worsening criterion, trigger, proof,
acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
alert recovery flags, rollback timers, Quick Repair,
restores, retries, undo, and credential codes read in
words while subject, underlying condition, baseline
severity, worsened state, severity delta, worsening
criterion, trigger, proof, owner, acknowledgement, and
residual loss never appear together, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EXB1 | Manager verdict adopting this exacerbation process | Manager, UI/UX |
| EXB2 | One exacerbation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EXB3 | Subject, underlying condition, baseline severity, worsened state, severity delta, worsening criterion, observation window, trigger, proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| EXB4 | Subject, underlying condition, baseline severity, worsened state, and criterion in words beside the subject, never a silent exacerbation or vanished toast | Frontend #1, QA |
| EXB5 | Unknown, loading, and failed exacerbation states named, subject and downstream standing or not | Frontend #2, Backend |
| EXB6 | Direction parity visual/DOM/tab/assistive, baseline-severity-to-worsened-state order both directions | Frontend #2, UI/UX |
| EXB7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| EXB8 | Exacerbation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EXB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EXB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next alert, rollback,
repair, restore, backup, retry, undo, reconnect, or
credential-recovery change so variant, subject,
underlying condition, baseline severity, worsened state,
severity delta, worsening criterion, trigger, proof,
owner, acknowledgement, and residual loss apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
