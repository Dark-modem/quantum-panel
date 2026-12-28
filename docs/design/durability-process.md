# Durability process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (durability presentation, naming,
durability variants,
identity/subject/state/hazards/horizon/write-point/medium/replication/
retention/loss-window/verification/evidence/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs durability
itself: the published survival of a named subject, state, or record
through named hazards or events over a named horizon — with a
published identity, subject, state or record covered, scope,
hazards survived and hazards not covered, horizon, write or
acknowledgement point, storage medium and replication, retention,
maximum loss window, verification or restore proof, what is
excluded and why, evidence gaps, the clock and source, and residual
loss. It is distinct from reliability, failure-free performance
against eligible demands, which never proves an acknowledged write
survives a crash; from availability, readiness to serve; from
stability, steadiness within a declared tolerance; from uptime,
measured available time, and from downtime and outage, its loss;
from persistence, a storage mechanism that may or may not carry a
durability promise; from backup, a copy whose existence never by
itself proves the copy is complete, current, or restorable; from
restore and rollback, response actions that use a surviving copy
rather than the survival account itself; from retention, how long a
thing is kept, which never proves it survives the hazards inside
that span; from survival and endurance, a subject continuing to
exist or operate, which is not a state-survival account; from
health, score, rating, and recommendation, judgements that may
consume durability but are not the account; from an incident, a
declared operational event; from an episode, course, onset,
prodrome, aura, flare, exacerbation, deterioration, decline,
relapse, recurrence, remission, recovery, convalescence,
rehabilitation, and chronicity, the shape of a condition over time;
from prediction and forecast, likelihood without this subject's
observed survival; from degradation, reduced quality rather than
loss of acknowledged state; and from threshold crossing, spike,
alert, offline label, last-seen age, loss, jitter, and flapping,
none of which by itself proves state survived or was lost.
Durability governs survival of acknowledged state itself: the
identity, subject, covered state, hazards, horizon, write point,
medium, replication, retention, loss window, verification,
exclusions, evidence, residual loss, refusal, and closure. One
saved value was not necessarily durability, one backup was not
necessarily a restorable account, silence after a save was not
necessarily survival, a stored-backups list was not a loss-window
account, a preserved keypair was not preserved configuration, a
browser preference was not server state, a dash for no record was
not zero loss or total durability, an online label was not a
survived write, and silence, delay, repeated attempts, or an
unverified override never prove survival, its end, or its closure
by themselves; that judgement is published, never assumed, and
durability is never dressed as reliability alone, availability
alone, stability alone, persistence alone, a backup alone,
retention alone, health alone, a score alone, an outage alone, an
incident alone, a whole course, a prediction, recovery, or a cure.
It changes no surface, implements nothing, declares no durability,
and claims no sign-off. Open pull requests are pending and receive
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
| Durability presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared durability treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Durability identity, subject, covered state, scope, hazards, horizon, write or acknowledgement point, medium and replication, retention, loss window, verification, exclusions, evidence gaps, residual loss, refusal, closure, and durability eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares durability on its own say-so, and no owner treats
another owner's silence as proof of durability or of its absence.
QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope. Backend
publishes the identity, subject, covered state, hazards, horizon,
write point, medium, replication, retention, loss window,
verification, exclusions, evidence, residual, refusal, and closure
rules; UI/UX states how no-durability, at-risk, durable,
still-durable, lost, closed, refused, and durability-unknown are
presented, named, and reached. Neither may invent the other's
half: durability presentation never states a hazard, horizon,
medium, loss window, exclusion, or durability Backend did not
publish, and no surface presents a save toast, a backup schedule,
a preserved key, or a browser preference as measured durability in
a way another surface contradicts. A secret beside a
durability-bearing surface is never durability text, and no
credential, token, or private key is ever rendered to prove whose
durability it is.

## 2. Durability on merged `dev` today

No durability component ships, and survival of acknowledged state
is rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `durability`, `durable`, `retention`, `reliability`,
`availability`, `incident`, and `forced-colors` appear zero times,
while `persist` appears 15, `backup` 139, `restore` 107,
`preserve` 23, `purge` 7, `uninstall` 12, `survive` 5, `rollback`
45, `stable` 95, `stability` 13, `uptime` 42, `downtime` 8,
`outage` 2, `online` 113, `offline` 82, and `last seen` 7.
Whether a word means an acknowledged write surviving a crash, a
copy existing, a preference kept in one browser, a key preserved
through a purge, or a setting kept after reboot is carried by
adjacency and a local label, and no surface names identity,
subject, covered state, hazards, horizon, write point, medium,
replication, retention, loss window, verification, exclusions,
evidence, residual loss, refusal, and closure together beside the
subject.

Kept-after-reboot and saved-on-disk naming is the first dialect,
survival named in full and the loss account left local. A network
surface honestly asks "Kept after reboot" and answers Yes with
"Saved in sysctl.d" or No with "Lost on the next reboot"
(`app.js:5839-5840`), and traffic copy honestly says data is
"Saved on disk every minute, so it survives restarts, updates and
reboots" (FA at `i18n-fa.js:290`). Yet no surface names which
acknowledged writes the minute cadence can lose, which hazards
beyond restart, update, and reboot are covered, how long the
record is retained, or what verification proves the saved state
reads back, so a one-minute loss window, a total-loss account, and
durability-unknown are one sentence apart and a cadence reads as
the account.

Backup schedule and stored backups are the second dialect, copies
named and restorability left unstated. A settings surface honestly
offers a Backup Schedule with off, every-N-hours, and daily modes
(`index.html:2893-2925`, rendered at `app.js:7754-7762`) and lists
Stored Backups with an honest "No backups yet" empty state
(`index.html:2920-2925`). Yet no surface names which state a
backup covers, the acknowledgement point it is current to, the
maximum loss window between backups, retention of the copies,
whether a copy was verified restorable, or what a restore would
not bring back, so a scheduled copy, a proven account, and
durability-unknown are one list apart and a schedule reads as the
account. Those local schedule modes are existing presentation,
never a durability threshold invented here; loss windows and
verification remain Backend facts.

Preserved keys and deleted files are the third dialect, what
survives a destructive action named case by case. A purge
confirmation honestly says services, units, generated configs, and
firewall rules are removed and the tunnel reset, while "The SSH
keypair is preserved" (`app.js:10766`); a Matrix edit honestly
says "Port edits preserve tunnel keys" (`matrix_edit.js:16`) and
"Keys and node identity preserved" (`matrix_edit.js:92`); and an
engine uninstall honestly warns the engine stops and "its files
and settings are deleted on this agent" (`meshtabs.js:159`,
confirmed at `meshtabs.js:4068-4069`). Yet no surface names the
full covered and excluded state for each action in one declaration,
what acknowledged state is lost, what can be restored afterwards,
or what residual loss remains, so preserved, deleted, restorable,
and durability-unknown are one confirmation apart and a preserved
key reads as proof the whole subject survived.

Browser persistence and rollback copies are the fourth dialect,
local keeping and response copies named in full and server-state
survival left unstated. Theme and language honestly persist in
`localStorage` with blocked storage degrading to not persisting
(`app.js:564-566`, `app.js:1317`), the onboarding dismissal
honestly writes one `quantum_onb_done` flag and hides the card
(`app.js:9370-9377`), tab state honestly survives a refresh via
the URL hash, best-effort only (`app.js:445-450`), network
settings honestly offer Restore Previous Settings
(`app.js:6119`, `app.js:6123`), and the update surface honestly
keeps the previous binary for rollback (`app.js:5298-5299`). Yet
no surface names whether a browser preference, a dismissed card, a
previous-settings copy, or a previous binary is the same durability
promise as acknowledged server state, which hazards each survives,
or what is lost when storage is blocked, so kept, session-only,
restored, rolled back, durability closed, and durability-unknown
are one absence apart and a local flag reads as proof. `title=`
appears 117 times across the checked files.

## 3. The durability contract

- **Durability must earn its authority.** A subject is presented
  with durability only at a strength that names a real,
  Backend-published identity, subject, covered state, hazards,
  horizon, write or acknowledgement point, medium and replication,
  retention, loss window, verification, exclusions, evidence gaps,
  residual loss, and closure rules, and a manager verdict records
  why that variant, rather than a save toast, a backup schedule, a
  preserved-key note, or direct labelling, carries the meaning.
  Durability presentation never creates a hazard, horizon, medium,
  loss window, exclusion, or a durability eligibility Backend did
  not publish, never declares durability from one save, silence,
  delay, or repeated attempts, never extends one account to a
  neighbouring connection, session, cache entry, engine, or record,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting a backup list as measured durability, a
  browser flag as its proven account, silence as proven survival,
  a still-durable account as already closed, no record as zero or
  total durability, and an unknown subject as nobody are forbidden.
- **One family, named variants, declared semantics.** Durability is
  exactly one of: agent durability (published survival of a named
  agent's acknowledged state through named hazards, against its
  write point, medium, loss window, and refusal consequences, with
  revoked permanent refusal declared apart); tunnel durability
  (published survival of a named tunnel's or topology link's
  acknowledged configuration and keys, with preserved-versus-deleted
  state declared apart); credential durability (published survival
  of a named credential through narrowing, expiry pressure, or
  repeated refusal, against its horizon, medium, and refusal
  consequences); engine durability (published survival of a named
  engine's, core's, or service's acknowledged state, against its
  horizon, loss window, and refusal consequences); panel durability
  (published survival of the panel's own acknowledged state,
  expected restart pause declared apart from measured loss); record
  durability (published survival of a named record or subject,
  against its horizon, evidence gaps, and refusal consequences); or
  no durability, declared as such (durability unknown, in words).
  Each variant states its subject, covered state, hazards, horizon,
  write point, medium, replication, retention, loss window,
  verification, and closure in the same declaration and is never a
  second toast, badge, or refresh button in durability clothing.
- **Durable, at-risk, proven, still-durable, lost, and
  durability-unknown are six facts.** A subject durable now, signs
  yet to meet the durability criteria, a subject proven to survive
  its hazards over its horizon, an account still accruing, an
  account with a proven loss, and a subject whose durability was
  never published are each named in words and never collapsed into
  one dash, zero, pill, dot, toast, or absence. Planned,
  unplanned, excluded, partial, total, open-ended, refused, queued,
  waiting, remaining, recurred, superseded, expired, closed,
  shared, and unreported are distinct further facts, durability is
  never dressed as safe or as lost without the published rule, and
  durability never masks down, cut, expired, revoked, or
  not-serving — those facts are named beside it.
- **One subject, one durability rule.** The same subject keeps one
  declared covered state, hazards, horizon, write point, medium,
  loss window, and exclusion rule on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. A backup schedule beside a subject judged durable, a
  loss window beside the subject it later bounds never named, a
  stored-backups list beside its subject, and a subject named on
  one surface and reversed on another are forbidden without that
  declaration; `title` alone is never the durability.
- **Durability is a Backend fact, and says so.** A subject, covered
  state, hazards, horizon, write point, medium, and loss window run
  on the exact Backend-published clock, storage, and criteria,
  never on a browser timer, a string comparison of loaded reports,
  a source enum the browser maps to a friendlier word, or a
  fallback subject, and the surface names that basis — and what
  backing up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to later
  survival — in words where a durability label could appear to
  contradict the evidence. Hazards, horizons, write points, media,
  replication, retention, loss windows, verification, and
  exclusions are Backend facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh habit.
- **Unknown, loading, and failed are three states.** An unreported
  subject, covered state, hazard, horizon, write point, medium,
  replication, retention, loss window, verification, exclusion, or
  evidence is named in words and never a bare dash, a hidden hint,
  an empty plan, a subject the browser supplies, or a silently
  swallowed fetch; a failed durability read names the failure,
  which part of the account still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text follows
  the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, hazards, and refusal
  consequences reachable, tunnel surface with subject, preserved
  and deleted state declared apart, engine surface with subject,
  medium, and loss window declared, panel surface with expected
  and measured declared apart, or record surface with subject,
  evidence gap, and refusal reachable — with its keyboard model
  stated once; the same subject is never lost on one surface,
  merely offline on another, and absent on a third without a
  verdict recording why. Acting on durability states whether it
  declares, refuses, queues, preserves, bounds, closes, or deletes,
  what evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive refusal or
  closure confirms with focus on Cancel and names the subject it
  keeps out.
- **Durability is a promise kept in words.** A subject, covered
  state, hazard, horizon, write point, medium, loss window, or
  exclusion rule is never changed without the old and new rules
  both named in words before the change; a partial durability
  names which subjects survived and which did not, an empty or
  invalid durability field is refused in words, never parsed as no
  subject, unlimited durability, off, or a default, and a refused,
  failed, or closed durability is a named state, never a silent
  absence. A declared durability is part of the value: card, table,
  chart, list, and copied report carry one subject under one
  declared durability rule, and durability presentation never turns
  a durability-unknown account into a verdict or a pending
  confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, covered state, hazards, horizon,
  write point, medium, loss window, and state; agent durability
  names its subject and hazards, tunnel durability its subject and
  preserved-versus-deleted state apart, credential durability its
  subject and former scope apart, engine durability its subject
  and loss window, panel durability its expected and measured
  apart, record durability its subject and evidence gap, and a
  secret beside a durability-bearing surface is never durability
  text. Durability is never auto-corrected by a decision; forcing
  a durability declaration, refusal, or closure is a separate,
  confirmed operator action on the exact subject and account.
- **Type and colour come from tokens only.** Durability text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes are
  closed. Durable, at-risk, proven, still-durable, lost,
  durability-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical durability values stay one token isolated in
  `<bdi>` under Q4, subject and hazard words stay with them, and
  no mirroring reverses subject and scope, giver and receiver,
  before and after, start and end, preserved and deleted, Iran and
  foreign, inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a durability
  state.
- **Durability keeps its identity and actions.** Each
  durability-bearing subject or verdict names its subject in words,
  its covered state, hazards, horizon, write point, medium, and
  loss window are stated beside it and never by colour or glyph
  alone, and any action inside or beside a durability-bearing
  surface is a real control keeping the 32px fine-pointer and 44px
  touch floors. No durability option, subject, scope, or rollback
  path is reachable only by hover or `title`.
- **Size and survival are declared.** A durability-bearing subject
  wraps with its surface without clipping subject, covered state,
  hazards, horizon, write point, medium, loss window, closure,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  durability surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row alone. In
  forced-colors, durability identity and state survive in system
  colours and words; under reduced-motion, a durability-bearing
  word still updates in words without moving content or implying
  an account that has not been accepted.

## 4. Proposal gate

Every durability change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a save toast, a
backup schedule, a preserved-key note, a durability account, a
browser flag, a health score, or direct labelling cannot carry the
meaning as well; the durability identity, subject, covered state,
scope, hazards, horizon, write or acknowledgement point, medium
and replication, retention, loss window, verification, exclusions,
evidence gaps, residual loss, refusal, closure, and coverage
semantics as published by Backend, including what happens on loss,
pending, partial durability, refusal, open-ended exposure,
rollback, and re-verification and when the durability takes
effect; the variant and its presentation pattern and
no-durability/at-risk/durable/still-durable/lost/closed/refused/
durability-unknown rule; the surfaces and sections affected; the
durability and call-site denominator counted on merged `dev`
before the change, script-injected markup included; durability
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing durability
to fake a declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its loss window, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unproven durability
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never moves
a tally.

## 5. Durability proof, every change

Proof is per surface, never per durability in isolation, in FA and
EN, light and dark.

- Every durability actually takes effect with its declared variant
  and semantics: the declared subject, covered state, hazards,
  horizon, write point, medium, and loss window are present at that
  call site, verified in the rendered layout, not assumed from the
  control name.
- The durability is announced with its subject and state; subject,
  covered state, durable, still-durable, lost, and
  durability-unknown read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects durable, at
  the write point, at the loss-window edge, planned, unplanned,
  excluded, still-durable, no record, and across a recurrence
  render the declared state, verdict, and label, a durability claim
  follows exactly the declared rule, a partial durability names
  every subject's outcome, confirmation expiry rolls back in words,
  a failed read names which part of the account still stands, and
  one subject keeps one durability rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no durable/lost,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, covered state,
  hazard, horizon, write point, medium, loss window, closure,
  consequence, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the durability;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; durability controls are
  reachable by keyboard with effect announced, a destructive
  durability or closure confirms with focus on Cancel, and a
  durability change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  durability-bearing updates still read in words without moving
  content.

A surface that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never durability acceptance, and code reading alone never passes
an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared durability
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys are wired
  today. Durability state and empty text follow the same rule; no
  durability or state word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A subject durable inside that drawer follows
  this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:259`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No durability change
  waives either gate; a destructive action beside a
  durability-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no durability labels a surface
  fresh, stale, online, or offline from an invented comparison,
  and no bulk-selection durability pattern is introduced under D1.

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
durability score. A durability change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, covered state, scope, hazards, horizon, write point,
medium and replication, retention, loss window, verification,
exclusions, evidence, residual loss, refusal, closure, and identity
in words, C4 durability, outcome, consequence, and named states
stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and scope and identity,
durability and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries kept-after-reboot-saved-on-disk,
backup-schedule-stored-backups, preserved-keys-deleted-files, and
browser-persistence-rollback-copies dialects with no declared
identity, subject, covered state, hazards, horizon, write point,
medium, replication, retention, loss window, verification,
exclusions, evidence, or residual loss, a backup schedule with no
loss window or restorability beside an honest empty list, a
preserved keypair with no covered-state declaration beside it, a
browser flag with no server-state rule, and unreported counterparts
rendered as the same absence as no subject durable, with unknown,
loading, and failed collapsed into dashes, absence, fallback
parties, or swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DRB1 | Manager verdict adopting this durability process | Manager, UI/UX |
| DRB2 | One durability family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DRB3 | Identity, subject, covered state, scope, hazards, horizon, write point, medium and replication, retention, loss window, verification, exclusions, evidence, residual loss, refusal, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| DRB4 | Subject identity, scope, and hazards in words beside the durability-bearing form, never a bare number or toast | Frontend #1, QA |
| DRB5 | Unknown, loading, and failed durability states named | Frontend #2, Backend |
| DRB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DRB7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| DRB8 | Durability state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DRB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DRB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next backup, restore, rollback, purge,
uninstall, credential, engine-purge, traffic-history, onboarding,
preference-persistence, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, subject, covered state, hazards, horizon, write point,
medium, replication, retention, loss window, verification, and
exclusions apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last,
after a recount.
