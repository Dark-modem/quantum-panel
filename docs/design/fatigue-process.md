# Fatigue process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (fatigue presentation,
naming, variants, subject and burden identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every fatigue relied on by an
operator — accumulated burden on a named subject from
repeated signals, retries, polling, degraded cycles, or
resource pressure, and whether that accumulation has
crossed a named threshold or recovered: the subject
(operator attention, tunnel, agent, core, connection,
process, or data path), the burden source and cycle,
the accumulation window and count or rate, the fatigue
threshold and remaining margin, the recovery or rest
rule and its proof, who owns the remainder, and what
happens when burden is suppressed, acknowledged,
escalated, replaced, or refused. It is distinct from
endurance, chronicity, recurrence, neglect,
stewardship, custody, capacity, quota, limit, budget,
freshness, expiry, notification, acknowledgement,
accountability, delegation, authority, permission,
consent, agreement, attestation, certification, and
error recovery: endurance governs sustained performance,
recurrence a returning episode, notification one
message, and acknowledgement one receipt, while fatigue
governs accumulation itself — its exact subject, burden
source, cycle, window, count or rate, threshold, margin,
recovery rule, quantifier (this one, each, both, all, or
none), proof, owner, acknowledgement, scope and limits,
refusal, exit or deletion, and what it does not cover.
One alert is never by itself fatigue, a minimum gap is
never by itself a recovery rule, dismissing a toast is
never by itself restored attention, a retry is never by
itself proof the subject can absorb another cycle, and
silence after suppression is never by itself recovery.
A subject can be within margin on one path and fatigued
on another, alerted once yet not fatigued, quiet yet
still fatigued, and recovered for the operator while a
resource remains worn; absence of a fatigue statement is
never proof that nothing is fatigued unless the subject,
burden, and window denominator is named. Two fatigue
claims derived from one alert, poll, or push are never
independent claims. A private key, token, or secret
beside the fatigue result is never fatigue text and is
never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Fatigue presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared fatigue treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, burden, accumulation window, fatigue threshold, margin, and recovery rule, proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the subject, burden source and cycle,
accumulation window, threshold, margin, recovery proof,
owner, acknowledgement, scope, limits, residual loss,
refusal, exit, and verification; UI/UX states how that
fatigue is presented, named, and reached. Neither may
invent the other's half: the fatigue surface never
states fatigued, recovered, or failed that Backend did
not publish, and no fatigue is derived from an alert
gap, a dismissed toast, a degraded badge, a retry
button, an enabled control, or a guess that quiet means
the subject recovered.

## 2. Fatigue on merged `dev` today

No fatigue component ships, and accumulated burden is
rebuilt per surface under competing words. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `fatigue`, `fatigued`, `worn`,
`burnout`, `snooze`, `silence`, and `cooldown` are all
zero, `wear` 6, `exhaust` 2, `alert` 212,
`notification` 24, `warn` 490, `degrad` 63, `retry`
112, `poll` 67, `refresh` 396, `dismiss` 12, `mute`
99, `suppress` 7, `repeat` 94, `again` 79,
`threshold` 17, `stale` 36, and `forced-colors` zero;
whether a repeated signal is deduplication, a minimum
gap, a degraded badge, a retry, or a poll is carried by
adjacency and local labels, and no surface names the
subject, burden source and cycle, accumulation window,
count or rate, fatigue threshold, remaining margin,
recovery rule and proof, owner, and what the fatigue
does not cover beside the control it stands over.

Alert spacing is the quietest grammar and still only a
gap. External alerts honestly send only state changes,
never every refresh, with a minimum gap per link so a
flapping tunnel cannot spam the operator
(`index.html:3328`), the gap is honestly named in
seconds per link (`index.html:3333`), degraded-to-healthy
alerting is an explicit opt-in (`index.html:3332`), and
the settings honestly round-trip the degraded flag and
gap (`app.js:5517`, `app.js:5524`). Yet no surface
names how many cycles inside what window make the
operator or link fatigued, what margin remains, or what
quiet period proves recovery, so within margin,
fatigued, merely spaced, suppressed, and unreported
share one setting and a gap is read as fatigue control.

Toast deduplication and dismissal are a second grammar,
rate limits with no accumulation account. Error toasts
honestly deduplicate the same error to at most once per
30 seconds and any error toast to at most once per 4
seconds (`app.js:63`, `app.js:74-75`), the toast stack
honestly keeps at most four (`app.js:60`), and dismissal
is a real labelled button (`app.js:56-57`). Yet no
surface names the burden already accumulated before
deduplication, whether dismissal acknowledges, snoozes,
or merely hides, or when repeated distinct errors cross
a fatigue threshold, so acknowledged, hidden, recovered,
still fatigued, and unreported share one vanished toast
and quiet is read as recovery.

Polling, retry, and refresh are a third grammar, effort
with no wear account. The poller honestly pauses while
the tab is hidden and backs off exponentially to a 60
second cap after failures (`app.js:80`, `app.js:84`,
`app.js:88`), retry honestly re-runs the loader that
rendered it (`app.js:132`), and an explicit refresh
honestly restarts the retry threshold (`app.js:13798`).
Yet no surface names the cycle budget over the window,
when retrying or polling itself becomes the burden, or
what rest proves the subject recovered, so within
margin, fatigued by effort, merely retried, and
unreported share one button and effort is read as
harmless. `title=` appears 117 times across the checked
files with no declared rule for which fatigue explanation
a surface uses.

Degraded state and the bell inbox are a fourth grammar,
a state and a queue with no fatigue margin. Health
honestly maps `DEGRADED` to a warn badge (`app.js:1528`,
`app.js:1677`), notifications honestly distinguish
loading, failed, unread, read, and recovery
(`app.js:12304-12316`), and the bell badge honestly caps
its display at `9+` (`app.js:12305`). Yet no surface
names how many degraded cycles or unread signals cross
the threshold, whose attention is the subject, what
deleting or reading restores, or what residual burden
remains, so within margin, fatigued, merely degraded,
merely unread, and unreported share one badge and a
queue is read as fatigue.

## 3. The fatigue contract

- **Fatigue must earn its place.** The fatigue
  surface is presented only when it names a real,
  Backend-published subject or state, burden, accumulation window
  accumulated, fatigue threshold, fatigue proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a save label, or direct labelling, carries
  the meaning. Fatigue never creates a fatigued,
  recovered, lost, or admitted subject Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  the fatigue alone. Inventing the fatigue dialect
  per section, and calling operator-attention, resource-wear,
  degraded-cycle, and retry-or-poll fatigue the same
  fatigue without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Fatigue is exactly one of: operator-attention fatigue
  (named operator or role, signal source, cycle, window,
  threshold, margin, recovery rule); resource-wear
  fatigue (named resource, repeated burden, accumulation,
  threshold, remaining margin, replacement or rest);
  retry-or-poll fatigue (named cycle budget over the
  window, when effort itself becomes the burden);
  degraded-cycle fatigue (named degraded cycles, window,
  threshold, clearing proof); recovered declared as not
  fatigued (named recovery point and proof); or internal
  handling declared as not fatigue (deduplication, a
  minimum gap, or a poll with no fatigue identity). Each
  variant states its subject, burden source, cycle,
  window, threshold, margin, recovery, proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, and verification in the same declaration and is
  never a second badge, toast, or bare dash in fatigue
  clothing.
- **Fatigue never shrinks silently.** Saving again,
  retrying, suppressing a warning, or letting a timer
  expire never by itself discharges the fatigue
  question: every fatigue names what is fatigued, what
  does not, and who still owes the remainder, a partial
  fatigue is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual
  loss early. A fatigue wider than the declared
  accumulation window, an unacknowledged loss, or a subject
  outside the named scope is exceeded or still open,
  named in words, and never silently clamped to the
  matched part.
- **Fatigued, recovered, and never fatigued are three
  facts.** Fatigued names the same subject crossing its
  named threshold inside its scope and limits, recovered
  names the same subject meeting its named recovery rule
  with proof, including every downstream consumer the
  residual burden reaches, and never fatigued names a
  subject no fatigue rule has established; written but
  unproved, conditionally fatigued, undetermined,
  unreported, expired, replaced, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled
  control, or success signal. A fatigued subject is never
  merely alerted, degraded, unread, retried, or present,
  recovery is never promised from silence or dismissal
  alone, and a notified party is never the owner by
  adjacency.
- **Burden and window are stated in words, never a
  silent fatigue.** Every surface names its subject,
  the burden, the accumulation window, the fatigue threshold, the
  fatigue proof, the owner, the acknowledgement, the
  scope and limits, the residual loss, the verifier, the
  fatigue time, the exit, the verification, and who
  owns the subject while acknowledgement is pending, in
  FA and EN where the surface does not already name them
  ("this subject accumulated this burden in this window;
  threshold, margin, recovery, and proof named beside it",
  "fatigue for this window; residual loss and exit
  named beside it"), and any badge or toast only
  reinforces the word. Subject, burden, accumulation window,
  fatigue threshold, proof, owner, and acknowledgement are
  Backend facts and are never decided by a browser timer,
  a toast comparison, a cached fetch, or colour alone;
  `title` alone is never the criteria, and card, table,
  and inspector never disagree about the burden, accumulation window,
  or result. Acting on behalf is disclosed beside the
  act, never dressed as the owner's own act, and the
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  fatigue where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  threshold crossed, a subject replaced, an agent left
  degraded past threshold — states that fate, what burden remains
  downstream, when the prior owner stops, what further
  fatigue or escalation exists, and what cannot be
  exited before the operator commits, confirms with focus
  on Cancel where the act is destructive, and never hides
  fate behind a generic confirm; a subject that merely
  remains fatigued states its standing with the same
  prominence, and no surface lets the operator discover
  loss from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, burden, accumulation window,
  proof evidence, or fatigue result is named in
  words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  fatigue read names the failure, whether the subject
  and its downstream consumers still stand and what
  residual loss remains, and the retry or escalation, and
  never leaves a quiet subject dressed as recovered,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review fatigue, reset
  accumulation, acknowledge fatigue, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the fatigue states
  whether it applies immediately or on restart, what it
  interrupts, what burden remains, and what the next review
  path is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** Fatigued,
  recovered, lost, never fatigued, conditionally
  fatigued, undetermined, exceeded, exited, unreported,
  expired, and not applicable are different facts, each
  named in words; none is encoded only as 0, an empty
  field, a missing row, a bare dash, a greyed card, a
  vanished toast, or a default the browser supplies. A
  changed burden, accumulation window, fatigue threshold, or verification is
  never changed silently: the current rule and scope and
  the rule and scope that will apply are both named before
  saving, and an empty or invalid field is rejected in
  words, never parsed into no subject, never-fatigued,
  or a default recovery rule.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, burden, accumulation window,
  fatigue threshold, and resulting state; elapsed accumulation is
  named with its clock and never silently replaces the
  accumulation window, the fatigue result is never shown without
  its subject, burden, accumulation window, and threshold, and a
  secret beside the fatigue result is never
  fatigue text. Card, table, map, inspector, and event
  log carry the same subject, burden, accumulation window, threshold,
  and result, or name why they differ.
- **Type and colour come from tokens only.** Fatigue
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Fatigued,
  recovered, lost, undetermined, exceeded, expired, and
  exited states are never carried by accent colour, badge,
  dot, ring, greyed row, or glyph alone; the state reads
  in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject names
  and values stay one token isolated in `<bdi>` under Q4,
  fatigue words stay with them, fatigue order
  reads source to window to recovery in both directions,
  and no mirroring reverses fatigued and recovered,
  burden and accumulation window, upstream and downstream, Iran and
  foreign, or threshold and elapsed accumulation. Fixed agent order
  under D4 is never re-sorted by fatigue.
- **Fatigue keeps its identity and actions.** Each
  surface names its burden and window in words;
  fatigue, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside the fatigue result is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and fatigue are declared.** The fatigue
  result wraps with its surface without clipping subject,
  burden, accumulation window, fatigue threshold, evidence, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating
  history is a named variant with a keyboard-reachable
  path to the full fatigue list, never an omitted row
  alone. In forced-colors, burden and window identity
  and state survive in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a pass that did not happen.

## 4. Proposal gate

Every fatigue change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a save label, or direct labelling cannot carry
the meaning as well; the subject, burden, accumulation window,
fatigue threshold, fatigue proof, owner, acknowledgement, scope,
limits, residual loss, refusal, exit, verification anchor,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, loss, expiry, replacement, and escalation and
when the fatigue takes effect; the variant and its
control pattern and
fatigued/recovered/never-fatigued standard;
the surfaces and sections affected; the subject, burden,
accumulation window, fatigue threshold, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; fatigue wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
the fatigue to fake a pass, hide a still-open subject,
widen the fatigue silently, shrink the residual loss
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Fatigue verification, every change

Fatigue is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every fatigue answer actually takes effect with its
  declared variant and semantics: the declared subject,
  burden, accumulation window, fatigue threshold, fatigue proof, owner,
  acknowledgement, scope, limits, residual loss, and
  verification are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The result is announced with its subject, burden,
  accumulation window, and fatigue threshold; fatigued, recovered,
  and never fatigued read in words, and empty, loading,
  and failed states are named, never a quiet subject
  dressed as recovered, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive act on the fatigue is provably stated
  before commit with focus on Cancel, including the
  downstream residual loss, and a still-fatigued subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  fatigue order stays source to window to recovery,
  and no fatigued/recovered, burden/accumulation window, or
  fatigue threshold/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, burden,
  accumulation window, fatigue threshold, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject, burden, accumulation window, and fatigue threshold read from words
  beside the fatigue; removing colour and badge
  styling loses no information.
- Focus survives update and re-render; fatigue
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the fatigue change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, fatigue transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never fatigue acceptance,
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
   fatigue treatment and the pilot surface in one pull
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
  today. Fatigue state and empty text follow the same
  standard; no fatigue word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The fatigue surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No fatigue change waives either gate; a
  destructive fatigue action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no fatigue surface
  labels a subject fatigued or not fatigued from an
  invented comparison, and no bulk-fatigue pattern is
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
into one fatigue score. The fatigue change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 burden and window identity in words, C4
subject, burden, accumulation window, threshold, proof,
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
Ownership is the only pass; family and semantics, burden
and accumulation window identity, subject, burden, accumulation window,
fatigue threshold, fatigue proof, acknowledgement and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because alert gaps, toast deduplication,
dismissal, polling, retry, degraded badges, and the bell
queue read in words while
subject, burden, accumulation window, threshold, proof,
owner, acknowledgement, and residual loss never appear
together, with unknown, loading, and failed collapsed
into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FTG1 | Manager verdict adopting this fatigue process | Manager, UI/UX |
| FTG2 | One fatigue family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FTG3 | Subject, burden, accumulation window, fatigue threshold, fatigue proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| FTG4 | Subject, burden, accumulation window, and fatigue threshold in words beside the subject, never a silent fatigue or vanished toast | Frontend #1, QA |
| FTG5 | Unknown, loading, and failed fatigue states named, subject and downstream standing or not | Frontend #2, Backend |
| FTG6 | Direction parity visual/DOM/tab/assistive, source-to-window-to-recovery order both directions | Frontend #2, UI/UX |
| FTG7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| FTG8 | Fatigue state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FTG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FTG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next alert-spacing, toast,
polling, retry, degraded-cycle, notification, or
recovery change so variant,
subject, burden, accumulation window, threshold, proof,
owner, acknowledgement, and residual loss apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
