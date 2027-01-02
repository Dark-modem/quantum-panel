# Reactivation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reactivation presentation,
naming, variants, identity/subject/prior-ineffective-state/
actor/authority/scope/reactivated-at/confirmation/partial-
failure/what-remains-ineffective/reactivation/exclusions/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs reactivation itself: the governed act
of making a named subject, candidate, configuration,
topology, or feature effective again after a named
deactivation for a named scope at a
named time, under a named authority, with the prior
ineffective state it ends, the confirmation that the running
state actually became effective again, the partial failures
it leaves behind, what remains ineffective meanwhile, and the
deactivation path that undoes it. It carries a published
identity, subject, prior ineffective state, actor, authority,
scope, reactivated-at time, confirmation standing,
partial-failure account, what-remains-ineffective account,
deactivation path, exclusions, evidence gaps, the clock and
source, residual risk, and how reactivation is confirmed,
deactivated again, superseded, or closes. It is distinct
from activation, making a subject effective for the first
time rather than again after a named deactivation; from
deactivation, ending that effect rather than restoring it;
from enabling, a feature or control toggle standing rather
than a governed act on a subject; from starting or
resuming, launching a process or tunnel that may run
without any reactivation record; from draining or standby,
shedding traffic or waiting to serve rather than restored
to effect; from reinstalling, replacing files or records
rather than restoring effect to a subject that remains;
from rollback, restoring a prior state after an apply
rather than a declared reactivation; from renewal or
reinstatement of an entitlement, a right returning rather
than a subject made effective again, and a secret is never
rendered to prove reactivation exists; from active,
enabled, online, degraded, and not monitored, subject
states reactivation must never imitate; from unknown, a
question the reactivation state was expected to answer but
presently cannot; from loading, failed, empty, and stale
reads; from no data and unreported, missing inputs that
may or may not mean anything was reactivated; and from a
dash, zero, blank, or hidden row, renderings that state no
reactivation.
Reactivation presentation governs the act itself: identity,
subject, prior ineffective state, actor, authority, scope,
reactivated-at, confirmation, partial failure, what remains
ineffective, deactivation, exclusions, evidence gaps, residual
risk, and closure. A Reactivate button was not a governed
reactivation record, a success toast was not confirmation
the running state became effective again, a enabled toggle was not proof
the subject became effective again, a started or resumed process was
not a reactivation, no reactivation listed was not
necessarily nothing reactivated, and silence, delay,
repeated attempts, or an unverified override never prove a
subject is reactivating, reactivated, confirmed effective,
partially reactivated, or deactivated again by themselves; that
judgement is published, never assumed, and reactivation is
never dressed as inactive alone, disabled alone, down
alone, offline alone, degraded alone, unknown alone,
loading alone, failed alone, empty alone, stale alone,
zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no reactivation,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Reactivation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reactivation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reactivation identity, subject, prior ineffective state, actor, authority, scope, reactivated-at, confirmation, partial failure, what remains ineffective, deactivation, exclusions, evidence gaps, residual risk, closure, and reactivation semantics | Backend | Backend | QA |
| Release, server, credential, signing-key and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares reactivation on its own say-so, and no
owner treats another owner's silence as proof a subject
stopped being effective, was confirmed effective, or may be
reactivated. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, prior ineffective state, actor, authority, scope,
reactivated-at, confirmation, partial-failure,
what-remains-ineffective, deactivation, exclusions, evidence gaps,
residual, and closure rules; DevOps owns the release,
server, credential, signing-key, and server-token matters
behind the subject being made effective again; UI/UX states how
reactivating, reactivated, confirmed, partial, disabled,
stopped, draining, rolled-back, deactivated again, unknown,
loading, failed, empty, and stale are presented, named, and
reached. Neither may invent another's half: reactivation
presentation never states a subject, effect, confirmation,
or eligibility Backend did not publish, and no surface
presents a Reactivate button, a success toast, or an empty
reactivation list as a governed reactivation record in a
way another surface contradicts. A secret beside a
reactivation-bearing surface is never reactivation text,
and no credential, token, private key, signature value, or
webhook secret is ever rendered to prove reactivation
exists; the signing key is proof material, never the
reactivation.

## 2. Reactivation on merged `dev` today

No reactivation component ships, and whether a subject was
reactivated after a deactivation, merely enabled, started,
resumed, reinstalled, rolled back, or effective for the
first time is rebuilt surface by surface from competing
dialects. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `reactivation`,
`reactivate`, `reactivated`, and `reactivating` appear 0
times, `deactivation` 0, `deactivate` 14, `activation` 2,
`activate` 67, `active` 856, `inactive` 22, `enable` 360,
`enabled` 222, `disable` 510, `disabled` 448, `apply` 281,
`rollback` 45, `restart` 281, `resume` 11, `confirm` 164,
`staging` 3, `staged` 3, `queued` 9, and `pending` 68,
while `forced-colors`, `aria-keyshortcuts`, `escalat`,
`responder`, `on-call`, `cooldown`, `firing`, and
`suppression` appear zero times. The near words that do
appear mean something else: active is mostly a CSS class
and a tunnel state, enable is mostly a form control
standing, and start is mostly a process launch. Whether a
quiet surface means nothing reactivated, a subject enabled
but still ineffective, a tunnel started but not restored
to effect, or a confirmation simply unreported is carried
by adjacency and a local label, and no surface names
identity, subject, prior ineffective state, actor,
authority, scope, reactivated-at, confirmation, partial
failure, what remains ineffective, deactivation path,
exclusions, evidence gaps, residual risk, and closure
together beside the subject.

Topology power is the first dialect, a return to effect
claimed in full and no governed reactivation record stated
at all. The header honestly offers Activate for a pair
whose tunnels are not up and Deactivate for a live pair
(`topology.js:1586-1596`), honestly confirms before
reconfiguring live tunnels, naming the topology and
whether its tunnels will be connected or disconnected
(`topology.js:298-310`), honestly names the tunnels that
did not change state with their errors, and reads Tunnels
connected only otherwise (`topology.js:311-317`), with FA
rendering beside it (`i18n-fa.js:736-738`). Yet no surface
names whether this Activate is a first activation or a
reactivation after a named deactivation, the reactivation
identity, actor, authority, reactivated-at time, the prior
ineffective state ended, which tunnels stand in the
partial account afterwards, what remains ineffective, or
the deactivation path as a record, so a toast reads as the
whole reactivation vocabulary. Those local renderings are
existing presentation, never a reactivation record
invented here; effect and confirmation remain Backend
facts.

Enable toggles are the second dialect, the same return
claimed again under toggle names. Two-factor and metrics
honestly offer Enable beside Disable (`app.js:5459`,
`5481`), the watchdog honestly toggles Enable and Disable
(`app.js:7651`), and engine rows honestly carry Enable
and Start actions with FA rendering beside them
(`meshtabs.js:151`, `155`, `3195`). Yet no surface names
whether an enabled toggle actually restored effect on any
subject, which subjects a feature reactivation covers,
what remains ineffective behind the toggle, or how
enabling differs from a subject made effective again after
deactivation, so one word reads as every reactivation
account at once.

Start and resume are the third dialect, a launch claimed
as a reactivation. Tunnel rows honestly offer Start
(`app.js:1760`, `2153`), a drained cluster member honestly
offers Resume beside Drain (`app.js:11115`), and copy
honestly tells the operator to resume it after the
maintenance (`app.js:11209`, FA `i18n-fa.js:2593`,
`2615`). Yet no surface separates a launched process from
a subject restored to effect, a resumed member from a
reactivated one, or a first start from a return after
deactivation, and none names what a later deactivation
ends, so started, resumed, enabled, and reactivated
collapse into one presence.

Safe-apply confirmation is the fourth dialect, an effect
kept wearing reactivation's clothes. Copy honestly arms a
rollback the operator must confirm within a named window
or the agent rolls back (`mesh.js:104-106`), the banner
honestly offers Confirm and Rollback now
(`mesh.js:2028`, `2036-2037`), and FA rendering stands
beside it (`mesh.js:237`). Yet no surface separates the
reactivation an operator declared from the confirmation
that merely kept an apply, names the prior ineffective
state either one ends, or states what the subject runs
afterwards, so confirmed reads as reactivated and rolled
back reads as deactivated again, with no record closing
either account.

## 3. The reactivation contract

- **Reactivation must earn its publisher.** Reactivation is
  presented as effective again only at a strength that names a
  real, Backend-published identity, subject, prior ineffective
  state, actor, authority, scope, reactivated-at time,
  confirmation standing, partial-failure account,
  what-remains-ineffective account, deactivation path, exclusions,
  evidence gaps, residual risk, and closure rules, and a
  manager verdict records why that variant, rather than a
  Reactivate button, a success toast, an enabled toggle, a
  started process, or direct labelling, carries the meaning.
  Reactivation presentation never creates a subject, effect,
  confirmation, or eligibility Backend did not publish,
  never declares reactivation from one label, badge, silence,
  delay, or repeated attempts, never extends one
  reactivation account to a neighbouring agent, engine,
  topology, channel, or record, never substitutes for a
  heading, caption, or empty state, and operational status
  is never carried by a silent push or refresh alone.
  Presenting an enabled toggle as reactivated, no
  reactivation listed as its reactivation account, silence
  as confirmation, a reactivation account as already
  confirmed effective, no record as zero or full coverage, and
  a subject reactivated as merely enabled are forbidden.
- **One family, named variants, declared semantics.**
  Reactivation is exactly one of: topology reactivation
  (named topology made effective again for its named tunnels,
  partial failures named, declared as such); subject
  reactivation (named candidate or configuration restored as
  the running state for a named subject, prior
  effective state named); feature reactivation (named
  feature made effective again for a declared scope of subjects,
  toggle standing named apart); partial reactivation,
  declared as such (some subjects effective again, the rest
  named with their errors and what remains ineffective); confirmed
  reactivation, declared as such (effective state reported
  and accepted, reactivation closed in words); deactivated again,
  declared as such (effect ended again, what remains ineffective named);
  never-effective, declared as such (subject never made
  effective, in words, apart from reactivated); or no
  reactivation, declared as such (nothing made effective again
  for the subject, in words). Each variant states its
  subject, prior ineffective state, actor, authority, scope,
  reactivated-at, confirmation, and closure in the same
  declaration and is never a second badge, count, or refresh
  button in reactivation clothing.
- **Reactivating, reactivated, confirmed, partial,
  disabled, stopped, draining, standby, rolled-back,
  reactivated, never-effective, unknown, loading, failed,
  empty, and stale are fifteen facts.** An act in flight, an
  effect ended, a stopped state accepted, some subjects
  ineffective and others named still running, a toggle
  standing off, a process halted, traffic shed while
  effective, a member waiting to serve, a prior state
  restored after apply, an effect restored, a subject never
  made effective, a question presently unanswerable, a read
  still in flight, a read that ended in error, a successful
  read that found nothing, and an old cached answer of known
  age are each named in words and never collapsed into one
  dash, zero, pill, dot, toast, or absence. Planned,
  unplanned, excluded, total, waiting, remaining, shared,
  unreported, and unread are distinct further facts,
  reactivation is never dressed as safe or as down without
  the published record, and reactivation never masks
  degraded, down, cut, expired, revoked, or not-serving —
  those facts are named beside it, including an alert that
  was already open when the subject was reactivated.
- **One subject, one reactivation record.** The same
  reactivation keeps one declared subject, prior ineffective
  state, actor, authority, scope, reactivated-at,
  confirmation, and partial-failure account on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where
  the values are compared. A reactivation aggregate beside a
  subject judged not covered, a Reactivate button beside the
  reactivation it creates never named, an enabled toggle
  beside its subject, and a subject named reactivated on one
  surface and still running on another are forbidden without
  that declaration; `title` alone is never the reactivation
  account, and a truncated subject name keeps a
  keyboard-reachable path to the full name. Repeated
  reactivation states whether it is one reactivation
  continued, several reactivations, or a re-reactivation
  after a deactivation, never a count whose rule is
  unstated.
- **Reactivation is a Backend and DevOps fact, and says so.**
  A subject, prior ineffective state, actor, authority, scope,
  reactivated-at, confirmation, and partial failure run on
  the exact Backend-published clock, samples, and criteria
  and the exact DevOps-published file, never on a browser
  timer, a toast arrival time, a string comparison of
  version labels, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface
  names that basis — and what backing up, restoring,
  rolling back, reactivating, reconnecting, starting,
  cancelling, purging, or deleting the subject does to the
  reactivation record — in words where a reactivation label
  could appear to contradict the evidence. Subjects,
  effects, eligibility, confirmation, and reactivation rules
  are Backend and DevOps facts and are never decided by a
  browser percent, a list length, a chart rescale, or a
  refresh habit. An enabled toggle is never reclassified as
  reactivated, and a reactivated subject is named as
  reactivated with the effective state unconfirmed until
  confirmation is published, never as a plain start.
- **Reactivation, loading, and failed are three states.** An
  unreported subject, prior ineffective state, actor,
  authority, scope, reactivated-at, confirmation, partial
  failure, exclusion, or evidence gap is named in words and
  never a bare dash, a hidden hint, an empty plan, a time
  the browser supplies, or a silently swallowed fetch; a
  failed reactivation read names the failure, which part of
  the account still stands, and the retry, and never leaves
  a stale reactivation dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — topology surface with partial
  failures reachable, agent surface with enabled-versus-
  effective declared apart, engine surface with started
  and what-remains-ineffective declared, or record surface with
  subject, evidence gap, and unreachable reachable — with
  its keyboard model stated once; the same reactivation
  never has a current record on one surface, merely stale on
  another, and absent on a third without a verdict recording
  why. Acting on a reactivation state states whether it
  reactivates, confirms, deactivates, bounds, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive reactivate, delete, uninstall, or install
  confirms with focus on Cancel and names the subject it
  makes effective again and what remains ineffective, including subjects
  still in the prior ineffective state. A manual reactivate
  control, where one exists, is named as manual and its
  subject is never dressed as a condition already met.
  Reactivating a subject that changes credentials, server
  tokens, or irreversible state without that confirmation
  and the Backend safety check is forbidden.
- **Reactivation is a promise kept in words.** A subject,
  prior ineffective state, actor, authority, scope,
  reactivated-at, confirmation, or closure rule is never
  changed without the old and new rules both named in words
  before the change, and past reactivations keep the rule
  they were reactivated under; a partial rule names which
  subjects became effective again and which did not, an empty or invalid
  reactivation field is uncovered in words, never parsed as
  no subject, full coverage, accepted, or a default, and an
  expired, failed, deactivated again, or closed reactivation
  account is a named state, never a silent absence. A
  declared reactivation state is part of the value: card,
  table, chart, list, and copied report carry one subject
  under one declared reactivation record, and reactivation
  presentation never turns a reactivation account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, prior ineffective
  state, actor, authority, scope, reactivated-at,
  confirmation, and state; topology reactivation names its
  subject and partial failures, subject reactivation its
  subject and reported-versus-running apart, feature
  reactivation its scope and toggle apart, never-effective
  its absence of effect apart from reactivated, and a secret
  beside a reactivation-bearing surface is never
  reactivation text. Reactivation is never auto-corrected by
  a decision; forcing a reactivation declaration,
  confirmation, deactivation, or closure is a separate,
  confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Reactivation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes and literal state colours are closed.
  Reactivating, reactivated, confirmed, partial, disabled,
  stopped, draining, standby, rolled-back, deactivated again,
  never-effective, unknown, loading, failed, empty, stale,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical reactivation values stay one
  token isolated in `<bdi>` under Q4, subject words stay
  with them, and no mirroring reverses subject and scope,
  prior and new, before and after, actor and subject, Iran
  and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted
  by a reactivation state.
- **Reactivation keeps its identity and actions.** Each
  reactivation-bearing subject or verdict names its subject
  in words, its prior ineffective state, actor, authority,
  scope, reactivated-at, confirmation, and consequence are
  stated beside it and never by colour or glyph alone, and
  any action inside or beside a reactivation-bearing
  surface is a real control keeping the 32px fine-pointer
  and 44px touch floors. No reactivation option, subject,
  or deactivation path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A
  reactivation-bearing subject wraps with its surface
  without clipping subject, prior ineffective state, actor,
  authority, scope, reactivated-at, confirmation,
  consequence, closure, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating reactivation surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, reactivation
  identity and state survive in system colours and words;
  under reduced-motion, a reactivation-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every reactivation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
Reactivate button, a success toast, an enabled toggle, a
started process, a reactivation account, an empty state, or
direct labelling cannot carry the meaning as well; the
reactivation identity, subject, prior ineffective state,
actor, authority, scope, reactivated-at, confirmation,
partial failure, what remains ineffective, deactivation, exclusions,
evidence gaps, residual risk, closure, and reactivation
semantics as published by Backend and DevOps, including
what happens on loss, pending, partial rule, refusal,
open-ended exposure, reactivation, and re-verification and
when the reactivation state takes effect; the variant and
its presentation pattern and reactivating/reactivated/
confirmed/partial/disabled/stopped/draining/standby/
rolled-back/deactivated-again/never-effective/unknown/loading/
failed/empty/stale/closed rule; the surfaces and sections
affected; the reactivation and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; reactivation wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners;
the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing
reactivation to fake a declared account, hide a subject,
overwrite an account silently, spend a confirmation window
silently, declare a value without its action path, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unreturned reactivation account stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Reactivation proof, every change

Proof is per surface, never per reactivation state in
isolation, in FA and EN, light and dark.

- Every reactivation state actually takes effect with its
  declared variant and semantics: the declared subject,
  prior ineffective state, actor, authority, scope,
  reactivated-at, and confirmation are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The reactivation state is announced with its subject and
  state; subject, prior ineffective state, reactivating,
  reactivated, confirmed, partial, disabled, stopped,
  draining, standby, rolled-back, deactivated again,
  never-effective, unknown, loading, failed, empty, stale,
  and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a
  bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  inside the rule, at the topology edge, at the version
  edge, at the verification and eligibility edges, planned,
  unplanned, excluded, unread, no samples, a source
  unreachable, a reactivation confirmed while subjects still
  sit in the prior ineffective state, a reactivated subject beside an
  ineffective one, an enabled toggle beside a verified
  subject, a partial reactivation beside a full one, a
  signing key not configured, an alert already open when the
  subject is reactivated, and across a recurrence render the
  declared state, verdict, and label, a reactivation claim
  follows exactly the declared rule, a partial rule names
  every subject's outcome, confirmation expiry deactivates
  or rolls back in words, a failed read names which part of
  the account still stands, and one subject keeps one
  reactivation record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  actor/subject, prior/new, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, prior
  effective state, actor, authority, scope, reactivated-at,
  confirmation, consequence, closure, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  reactivation state; removing colour and badge styling
  loses no information.
- Focus preserves update and re-render; reactivation
  controls are reachable by keyboard with effect announced,
  a destructive reactivate, delete, uninstall, or install
  confirms with focus on Cancel, and a reactivation change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  reactivation-bearing updates still read in words without
  moving content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never reactivation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   reactivation treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Reactivation state and empty text follow the same rule; no
  reactivation or state word is baked into markup in one
  language only, and the existing FA rendering of
  reactivate, enable, start, and resume is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections.
  Reactivation for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No reactivation change waives either gate; a
  destructive action beside a reactivation-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no reactivation
  label calls a surface fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection
  reactivation pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual
  reactivate control; any shortcut follows its own governed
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
into one reactivation score. A reactivation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 identity, subject, prior ineffective state, actor,
authority, scope, reactivated-at, confirmation, partial
failure, what remains ineffective, deactivation, exclusions,
evidence gaps, residual risk, closure, and identity in
words, C4 reactivation state, consequence, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, subject and prior
effective state and identity, reactivation state and named
states, direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries topology-power,
enable-toggles, start-and-resume, and
safe-apply-confirmation dialects with no declared identity,
subject, prior ineffective state, actor, authority, scope,
reactivated-at, confirmation, partial failure, what remains
ineffective, deactivation, exclusions, evidence gaps, or residual
risk, a success toast with no reactivation record, an
enabled toggle merged with reactivated standing, and a
started process that reads as proof the subject became
effective again, with reactivating, reactivated, confirmed,
partial, disabled, stopped, draining, rolled-back,
reactivated, never-effective, loading, and failed collapsed
into dashes, absence, unknown conditions, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RAC1 | Manager verdict adopting this reactivation process | Manager, UI/UX |
| RAC2 | One reactivation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RAC3 | Identity, subject, prior ineffective state, actor, authority, scope, reactivated-at, confirmation, partial failure, what remains ineffective, deactivation, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| RAC4 | Subject identity and prior ineffective state in words beside the reactivation-bearing form, never a bare name or badge | Frontend #1, QA |
| RAC5 | Reactivating, reactivated, confirmed, partial, disabled, stopped, draining, rolled-back, deactivated again, never-effective, loading, and failed reactivation states named | Frontend #2, Backend |
| RAC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RAC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RAC8 | Reactivation labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RAC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RAC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next reactivation, activation,
staging, artifact, release, version, update, upgrade,
channel, prerelease, publish, deploy, rollback, downgrade,
agent-state, tunnel-state, certificate, alerting, repair,
restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
prior ineffective state, actor, authority, scope,
reactivated-at, confirmation, partial failure, what remains
ineffective, deactivation, and exclusions apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
