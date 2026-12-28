# Recurrence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (recurrence presentation,
naming, variants, prior and current episode identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every recurrence relied on by an
operator — the declared return of the same named harm,
failure, or condition for the same named subject after a
named clearing, closure, remedy, or de-escalation: the
prior episode, the identity match, the clearing proof,
the quiet interval, the current episode, the recurrence
count and window, the reopening or new-episode rule, the
owner, the acknowledgement, the residual harm, and what
happens when identity is undetermined or the harm returns
again: same-harm recurrence, flapping recurrence,
post-remedy recurrence, and manual reopening or a new
episode.
It is distinct from escalation, de-escalation, remedy,
accountability, delegation, authority, permission,
consent, agreement, attestation, certification,
notification, freshness, and error recovery: escalation
governs the move up, de-escalation the move back, remedy
what the harmed subject or party gets, accountability who
must answer, notification that someone was told, freshness
how old a reading is, and error recovery how a surface
returns from a failed read or act, while recurrence
governs sameness across time — its exact subject, harm,
prior episode, clearing condition and proof, quiet
interval and clock, identity rule and quantifier (this
one, each, both, all, or none), current episode, count
and window, reopening rule, owner, acknowledgement,
scope and limits, residual harm, refusal, expiry, and
what it does not cover. A harm can return yet be a new
episode, recur for one subject while another stays clear,
and be counted yet unacknowledged; a second warning is
never by itself recurrence, a retry is never by itself a
return of the harm, a reopened page is never by itself a
reopened episode, and absence of a recurrence statement
is never proof that none occurred unless the subject,
harm, and episode denominator is named. Two recurrences
derived from one toast, cache, or push are never
independent recurrences. A private key, token, or secret
beside the recurrence result is never recurrence text and
is never re-shown. It changes no surface, implements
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
| Recurrence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared recurrence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, harm, prior and current episode, identity rule, clearing proof, quiet interval, count, window, reopening rule, owner, acknowledgement, scope, limits, residual harm, refusal, expiry, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the subject, harm, prior and current
episode, identity rule, clearing proof, quiet interval,
count, window, reopening rule, owner, acknowledgement,
scope, limits, residual harm, refusal, expiry, and
verification; UI/UX states how that recurrence is
presented, named, and reached. Neither may invent the
other's half: the recurrence surface never states same,
new, undetermined, or selected Backend did not publish,
and no recurrence is derived from a repeated badge, a
returning toast, a missing row, a primary button, an
enabled control, or a guess that offline, stale, or
unverified means the same harm returned.

## 2. Recurrence on merged `dev` today

No recurrence component ships, and what happens when a
harm that cleared returns is rebuilt per surface under
competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`,
`recurr` and `relapse` each appear zero times, while
`reopen` appears 14, `flap` 2, `again` 79, `repeat` 94,
`retry` 112, `rollback` 45, `restore` 107, `repair` 29,
and `forced-colors` zero; whether the word is a panel
reopened at a new address, a terminal reopened after
loss, a tunnel flapping against a notification gap, or a
loader retried is carried by adjacency and local labels,
and no surface names the subject, the harm, the prior
episode, the clearing proof, the quiet interval, the
identity rule, the current episode, the count and
window, the reopening rule, and what the recurrence does
not cover beside the control it stands over.

Same-harm recurrence is the fullest grammar and still
local. The peer that needs synchronisation honestly
carries a warn badge and the words "mesh unverified"
beside it (`app.js:1501-1502`, `3735-3736`), the update
review honestly states the previous binary is kept for
rollback and restored if the new panel does not start
(`app.js:5298-5299`), and a rolled-back panel honestly
says which version did not start and to see the Logs tab
before trying again (`app.js:5086-5090`). Yet no surface
names whether a later warning is the same episode
returning or a new one, what clearing proof separated
them, how long the subject stayed clear, or who owns the
return, so recurred, merely repeated, newly failed, and
unreported share one badge grammar and a second warning
is read as sameness.

Flapping recurrence is a second grammar, suppression
named only in prose. Tunnel notifications honestly send
only state changes with a minimum gap per link so a
flapping tunnel cannot spam the operator
(`index.html:3328`), the mesh profile honestly arms the
agent's automatic 120 s rollback and asks for
confirmation in the banner to keep it (`mesh.js:104-107`),
carries the timer in the push toast
(`mesh.js:1566-1568`), and offers Confirm (keep) and
Rollback now beside the countdown (`mesh.js:2028-2042`).
Yet no surface names the flap count, the window, the
quiet interval that ends flapping, whether suppressed
changes still count, or who owns the subject while the
gap runs, so flapping, merely noisy, recovered, and
unreported share one notification rule and silence is
read as stability.

Post-remedy recurrence is a third grammar, a repair with
no return rule. Quick Repair honestly names what it does
before commit and lists what was applied when the backend
returns it (`app.js:8838-8841`, `8855-8860`), the
reverse-path diagnosis honestly separates Show plan from
Apply fix with before and after verdicts
(`app.js:8492-8516`), and backup restore honestly states
before commit that it overwrites existing configs and
restarts services (`app.js:8030-8036`). Yet no surface
names how soon the same harm must return to reopen the
remedy, what proof separated the episodes, what residual
harm survived, or who receives the recurrence, beyond a
raw error toast (`app.js:8861-8863`), so recurred, merely
unfixed, newly broken, and unreported share one primary
button and improvement is read as permanence.

Manual reopening and new episodes are a fourth grammar,
another attempt read as identity. Error states honestly
offer a real Retry control that re-runs the loader that
rendered them (`app.js:106-113`, `132-158`), feed
failures honestly keep a Retry beside the named failure
(`app.js:13356`, `13713`, `14371-14376`), peer removal
honestly arms for five seconds with an Undo inside the
card (`app.js:1574-1593`), and credential surfaces
honestly name an 825-day issuing authority (`app.js:726`)
and a read-only contents scope in `<bdi>`
(`index.html:3215`), while permission failures collapse
403, 404, and rate-limit into one "Permission
insufficient" (`app.js:4947`). Yet no surface names who
may reopen an episode manually, what identity evidence
links it to the prior one, when it is instead a new
episode, or how the count changes, so reopened, merely
retried, undone in time, and never offered share one
secondary button and trying again is read as return.
`title=` appears 117 times across the checked files, with
no declared rule for which recurrence explanation a
surface uses.

## 3. The recurrence contract

- **Recurrence must earn its place.** The recurrence
  surface is presented only when it names a real,
  Backend-published subject, harm, prior episode,
  clearing proof, quiet interval, identity rule, current
  episode, count, window, reopening rule, owner,
  acknowledgement, scope, limits, residual harm, refusal,
  expiry, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a count, or direct labelling, carries the
  meaning. Recurrence never creates a same, new,
  undetermined, or admitted recurrence Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  the recurrence alone. Inventing the recurrence dialect
  per section, and calling same-harm, flapping,
  post-remedy, and manual recurrence the same recurrence
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Recurrence is exactly one of: same-harm recurrence
  (named subject, harm, prior episode, identity rule,
  quiet interval); flapping recurrence (named count,
  window, suppression rule, quiet interval that ends it);
  post-remedy recurrence (named completed remedy,
  clearing proof, reopening window, receiving owner);
  manual reopening or new episode (named actor, identity
  evidence, count effect); continued episode declared as
  not recurrence (the harm never cleared); or internal
  handling declared as not recurrence (a retry, a
  repeated notification, or a reopened page with no
  episode identity). Each variant states its subject,
  harm, prior and current episode, clearing proof, quiet
  interval, identity rule, count, window, reopening rule,
  owner, acknowledgement, scope, limits, residual harm,
  refusal, expiry, and verification in the same
  declaration and is never a second badge, toast, or bare
  dash in recurrence clothing.
- **Recurrence never shrinks silently.** Repeating a
  warning, retrying, suppressing notifications, or
  letting a timer expire never by itself discharges the
  identity question: every recurrence names what returned,
  what stayed clear, and who still owes the remainder, a
  partial recurrence is named partial in words, and a
  downstream acknowledgement never discharges an upstream
  residual harm early. A recurrence wider than the
  identity rule, an unacknowledged return, or a subject
  outside the named scope is exceeded or still open,
  named in words, and never silently clamped to the
  matched part.
- **Recurred, new or expired, and never cleared are three
  facts.** Recurred names the same subject and harm
  returning after a named clearing proof and quiet
  interval inside its scope and limits, new or expired
  names an episode Backend does not link to the prior one
  or a recurrence claim that no longer stands, including
  every downstream subject the residual harm reaches, and
  never cleared names a harm no clearing has established;
  returning soon, unverified, mismatched, conditionally
  matched, undetermined, unreported, flapping, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or success signal. A recurred subject
  is never merely present, running, enrolled, relaying,
  enabled, or newer, a new episode is never promised from
  absence alone, and a notified party is never the owner
  by adjacency.
- **Prior and current episode are stated in words, never
  a silent recurrence.** Every surface names its subject,
  the harm, the prior episode, the clearing proof and
  quiet interval, the identity rule, the current episode,
  the count and window, the reopening rule, the owner,
  the acknowledgement, the scope and limits, the residual
  harm, the verifier, the recurrence time, the expiry,
  the verification, and who owns the subject while
  acknowledgement is pending, in FA and EN where the
  surface does not already name them ("this harm returned
  for this subject after this clearing and this quiet
  interval; episode and count named beside it",
  "recurrence for these findings; residual harm and
  reopening named beside it"), and any badge or toast only
  reinforces the word. Subject, harm, episode, clearing
  proof, quiet interval, identity, count, window, owner,
  and acknowledgement are Backend facts and are never
  decided by a browser timer, a warning comparison, a
  cached fetch, or colour alone; `title` alone is never
  the criteria, and card, table, and inspector never
  disagree about the prior episode, current episode, or
  result. Acting on behalf is disclosed beside the act,
  never dressed as the owner's own act, and the result
  outlives its toast beside the subject, without ever
  re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  recurrence where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  reopened agent, a subject handed to an owner who cannot
  act, a peer left holding residual harm — states that
  fate, what survives downstream, when the prior owner
  stops, what further recurrence or escalation exists,
  and what cannot be reopened before the operator
  commits, confirms with focus on Cancel where the act is
  destructive, and never hides fate behind a generic
  confirm; a subject that merely remains clear states its
  standing with the same prominence, and no surface lets
  the operator discover loss of standing from a
  disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, harm, episode,
  identity evidence, or recurrence result is named in
  words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  recurrence read names the failure, whether the prior
  and current episodes and their downstream subjects still
  stand and what residual harm remains, and the retry or
  escalation, and never leaves a standing subject dressed
  as recurred, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review recurrence, reopen
  or declare new episode, acknowledge recurrence, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the recurrence states
  whether it applies immediately or on restart, what it
  interrupts, what survives, and what the next recurrence
  path is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** Recurred,
  new, never cleared, conditionally matched, undetermined,
  exceeded, expired, unreported, flapping, and not
  applicable are different facts, each named in words;
  none is encoded only as 0, an empty field, a missing
  row, a bare dash, a greyed card, a vanished toast, or a
  default the browser supplies. A changed identity rule,
  count, window, or verification is never changed
  silently: the current rule and scope and the rule and
  scope that will apply are both named before saving, and
  an empty or invalid field is rejected in words, never
  parsed into no subject, never-cleared, or a default
  lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, harm, prior and
  current episode, clearing proof, quiet interval,
  identity rule, and resulting state; elapsed quiet time
  is named with its clock and never silently replaces the
  interval, the recurrence result is never shown without
  its subject, harm, prior episode, and current episode,
  and a secret beside the recurrence result is never
  recurrence text. Card, table, map, inspector, and event
  log carry the same subject, harm, prior episode, current
  episode, and result, or name why they differ.
- **Type and colour come from tokens only.** Recurrence
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Recurred, new, never cleared,
  undetermined, exceeded, flapping, and expired states are
  never carried by accent colour, badge, dot, ring, greyed
  row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical episode names and values
  stay one token isolated in `<bdi>` under Q4, episode
  words stay with them, recurrence order reads prior to
  current in both directions, and no mirroring reverses
  recurred and new, prior and current episode, upstream
  and downstream, Iran and foreign, or quiet and elapsed.
  Fixed agent order under D4 is never re-sorted by
  recurrence.
- **Recurrence keeps its identity and actions.** Each
  surface names its prior and current episode in words;
  recurrence, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside or
  beside the recurrence result is a real control keeping
  the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and survival are declared.** The recurrence
  result wraps with its surface without clipping subject,
  harm, prior episode, current episode, evidence, quiet
  interval, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating history is a named variant with
  a keyboard-reachable path to the full recurrence list,
  never an omitted row alone. In forced-colors, prior and
  current episode identity and state survive in system
  colours and words; under reduced-motion, state changes
  still without moving content or implying a pass that did
  not happen.

## 4. Proposal gate

Every recurrence change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a count, or direct labelling cannot carry the
meaning as well; the subject, harm, prior and current
episode identity, clearing proof, quiet interval, identity
rule, count, window, reopening rule, owner,
acknowledgement, scope, limits, residual harm, refusal,
expiry, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
refusal, failure, compromise, expiry, further recurrence,
and escalation and when the recurrence takes effect; the
variant and its control pattern and
recurred/new-or-expired/never-cleared standard; the
surfaces and sections affected; the subject, harm, prior
episode, current episode, and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; recurrence wording in FA and EN;
truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing the recurrence to fake a pass, hide
a still-open subject, widen the recurrence silently,
shrink the residual harm silently, or carry state is
forbidden. No data, threshold, or effect is invented here;
a still-open claim stays unbuilt. An assessment without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Recurrence verification, every change

Recurrence is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every recurrence answer actually takes effect with its
  declared variant and semantics: the declared subject,
  harm, prior and current episode, clearing proof, quiet
  interval, identity rule, count, window, reopening rule,
  owner, acknowledgement, scope, limits, residual harm,
  and verification are present at that call site, verified
  in the rendered layout, not assumed from the control
  name.
- The result is announced with its subject, harm, prior
  episode, current episode, and quiet interval; recurred,
  new or expired, and never cleared read in words, and
  empty, loading, and failed states are named, never a
  standing subject dressed as recurred, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the recurrence is provably stated
  before commit with focus on Cancel, including the
  downstream residual harm, and a still-clear subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  recurrence order stays prior to current, and no
  recurred/new, prior/current-episode, or quiet/elapsed
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, harm,
  prior episode, current episode, evidence, quiet
  interval, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject, harm, prior episode, current episode, and quiet
  interval read from words beside the recurrence; removing
  colour and badge styling loses no information.
- Focus survives update and re-render; recurrence controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and the
  recurrence change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  recurrence transitions still without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never recurrence acceptance,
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
   recurrence treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Recurrence state and empty text follow the same
  standard; no recurrence word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The recurrence surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No recurrence change waives either gate; a
  destructive recurrence action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no recurrence surface
  labels a subject recurred or not recurred from an
  invented comparison, and no bulk-recurrence pattern is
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
into one recurrence score. The recurrence change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 prior and current episode identity in words, C4
subject, harm, clearing proof, quiet interval, identity
rule, count, window, reopening rule, acknowledgement,
residual harm, and named states stated, C5 direction and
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

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, prior
and current episode identity, subject, harm, clearing
proof, quiet interval, identity rule, count, window,
reopening rule, acknowledgement and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because warn badges, notification gaps, rollback
timers, repair plans and applied steps, restore overwrite
warnings, retry controls, and undo windows read in words
while subject, harm, prior episode, clearing proof, quiet
interval, identity rule, current episode, count, window,
reopening rule, acknowledgement, and residual harm never
appear, with unknown, loading, and failed collapsed into
absences and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RCR1 | Manager verdict adopting this recurrence process | Manager, UI/UX |
| RCR2 | One recurrence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RCR3 | Subject, harm, prior and current episode, clearing proof, quiet interval, identity rule, count, window, reopening rule, owner, acknowledgement, scope, limits, residual harm, refusal, expiry, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RCR4 | Subject, harm, prior episode, current episode, clearing proof, quiet interval, identity rule, and count in words beside the subject, never a silent recurrence or vanished toast | Frontend #1, QA |
| RCR5 | Unknown, loading, and failed recurrence states named, subject and downstream standing or not | Frontend #2, Backend |
| RCR6 | Direction parity visual/DOM/tab/assistive, prior-to-current order both directions | Frontend #2, UI/UX |
| RCR7 | One control pattern per variant, consequence and reopening before commit, focus survival | Frontend #1, QA |
| RCR8 | Recurrence state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RCR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RCR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next same-harm, flapping,
post-remedy, manual-reopening, or new-episode change so
variant, subject, harm, prior episode, clearing proof,
quiet interval, identity rule, current episode, count,
window, reopening rule, acknowledgement, and residual
harm apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update
remains last, after a recount.
