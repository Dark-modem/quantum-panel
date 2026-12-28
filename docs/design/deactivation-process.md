# Deactivation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (deactivation presentation,
naming, variants, identity/subject/prior-effective-state/
actor/authority/scope/deactivated-at/confirmation/partial-
failure/what-still-runs/reactivation/exclusions/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs deactivation itself: the governed act
of making a named subject, candidate, configuration,
topology, or feature ineffective for a named scope at a
named time, under a named authority, with the prior
effective state it ends, the confirmation that the running
state actually stopped being effective, the partial failures
it leaves behind, what still runs meanwhile, and the
reactivation path that undoes it. It carries a published
identity, subject, prior effective state, actor, authority,
scope, deactivated-at time, confirmation standing,
partial-failure account, what-still-runs account,
reactivation path, exclusions, evidence gaps, the clock and
source, residual risk, and how deactivation is confirmed,
reactivated, superseded, or closes. It is distinct from
activation, making a subject effective rather than ending
that effect; from disabling, a feature or control toggle
standing rather than a governed act on a subject; from
stopping, halting a process or tunnel that may resume
without any deactivation record; from draining, shedding
traffic while the subject stays effective; from standby,
waiting to serve rather than made ineffective; from
uninstalling or deleting, removing files or records rather
than ending effect while the subject remains; from
rollback, restoring a prior state after an apply rather
than a declared deactivation; from revocation or expiry, an
entitlement ending rather than a subject made ineffective,
and a secret is never rendered to prove deactivation
exists; from inactive, disabled, down, offline, degraded,
and not monitored, subject states deactivation must never
imitate; from unknown, a question the deactivation state
was expected to answer but presently cannot; from loading,
failed, empty, and stale reads; from no data and
unreported, missing inputs that may or may not mean
anything was deactivated; and from a dash, zero, blank, or
hidden row, renderings that state no deactivation.
Deactivation presentation governs the act itself: identity,
subject, prior effective state, actor, authority, scope,
deactivated-at, confirmation, partial failure, what still
runs, reactivation, exclusions, evidence gaps, residual
risk, and closure. A Deactivate button was not a governed
deactivation record, a success toast was not confirmation
the running state stopped, a disabled toggle was not proof
the subject stopped being effective, a stopped process was
not a deactivation, no deactivation listed was not
necessarily nothing deactivated, and silence, delay,
repeated attempts, or an unverified override never prove a
subject is deactivating, deactivated, confirmed stopped,
partially deactivated, or reactivated by themselves; that
judgement is published, never assumed, and deactivation is
never dressed as inactive alone, disabled alone, down
alone, offline alone, degraded alone, unknown alone,
loading alone, failed alone, empty alone, stale alone,
zero alone, a prediction, recovery, or a cure. It changes
no surface, implements nothing, declares no deactivation,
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
| Deactivation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared deactivation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Deactivation identity, subject, prior effective state, actor, authority, scope, deactivated-at, confirmation, partial failure, what still runs, reactivation, exclusions, evidence gaps, residual risk, closure, and deactivation semantics | Backend | Backend | QA |
| Release, server, credential, signing-key and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares deactivation on its own say-so, and no
owner treats another owner's silence as proof a subject
stopped being effective, was confirmed stopped, or may be
reactivated. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, prior effective state, actor, authority, scope,
deactivated-at, confirmation, partial-failure,
what-still-runs, reactivation, exclusions, evidence gaps,
residual, and closure rules; DevOps owns the release,
server, credential, signing-key, and server-token matters
behind the subject being made ineffective; UI/UX states how
deactivating, deactivated, confirmed, partial, disabled,
stopped, draining, rolled-back, reactivated, unknown,
loading, failed, empty, and stale are presented, named, and
reached. Neither may invent another's half: deactivation
presentation never states a subject, effect, confirmation,
or eligibility Backend did not publish, and no surface
presents a Deactivate button, a success toast, or an empty
deactivation list as a governed deactivation record in a
way another surface contradicts. A secret beside a
deactivation-bearing surface is never deactivation text,
and no credential, token, private key, signature value, or
webhook secret is ever rendered to prove deactivation
exists; the signing key is proof material, never the
deactivation.

## 2. Deactivation on merged `dev` today

No deactivation component ships, and whether a subject was
deactivated, merely disabled, stopped, drained, uninstalled,
rolled back, or never effective at all is rebuilt surface
by surface from competing dialects. Across the twenty-one
panel script, markup, and style files checked on merged
`dev`, `deactivation` appears 0 times, `deactivate` 14,
`deactivated` 0, `deactivating` 0, `activation` 2,
`activate` 67, `active` 856, `inactive` 22, `disable` 510,
`disabled` 448, `enable` 360, `enabled` 222, `apply` 281,
`rollback` 45, `restart` 281, `confirm` 164, `staging` 3,
`staged` 3, `queued` 9, and `pending` 68, while
`forced-colors`, `aria-keyshortcuts`, `escalat`,
`responder`, `on-call`, `cooldown`, `firing`, and
`suppression` appear zero times. The near words that do
appear mean something else: active is mostly a CSS class
and a tunnel state, disable is mostly a form control
standing, and stop is mostly a test or process halt.
Whether a quiet surface means nothing deactivated, a
subject disabled but still effective, a tunnel stopped but
not deactivated, or a confirmation simply unreported is
carried by adjacency and a local label, and no surface
names identity, subject, prior effective state, actor,
authority, scope, deactivated-at, confirmation, partial
failure, what still runs, reactivation, exclusions,
evidence gaps, residual risk, and closure together beside
the subject.

Topology power is the first dialect, a deactivation claimed
in full and no governed deactivation record stated at all.
The header honestly offers Deactivate for a live pair and
Activate for a pair whose tunnels are not up
(`index.html:1738-1739`, `topology.js:1586-1596`), honestly
confirms before reconfiguring live tunnels, naming the
topology and whether its tunnels will be disconnected
(`topology.js:298-310`), honestly names the tunnels that
did not change state with their errors, and reads Tunnels
disconnected only otherwise (`topology.js:311-317`), with
FA rendering beside it (`i18n-fa.js:730`, `736-738`), and
the detail actions honestly wire the Deactivate button to
the same power act (`topology.js:2853-2856`). Yet no
surface names the deactivation identity, actor, authority,
deactivated-at time, the prior effective state ended,
which tunnels stand in the partial account afterwards, what
still runs, or the reactivation path as a record, so a
toast reads as the whole deactivation vocabulary. Those
local renderings are existing presentation, never a
deactivation record invented here; effect and confirmation
remain Backend facts.

Disable toggles are the second dialect, the same
deactivation claimed again under toggle names. The terminal
honestly confirms Disable Terminal, naming that the active
shell will be killed and the tab hidden while other tabs
keep working (`app.js:5634`, `5645`), two-factor and
metrics honestly offer Disable beside Enable
(`app.js:5459`, `5481`), the watchdog honestly toggles
Disable and Enable (`app.js:7651`), and engine rows
honestly carry Disable and Uninstall actions
(`meshtabs.js:3194`, `3200`) with FA rendering beside them
(`meshtabs.js:151`). Yet no surface names whether a
disabled toggle actually ended effect on any subject, which
subjects a feature deactivation covers, what still runs
behind the toggle, or how disabling differs from a subject
made ineffective, so one word reads as every deactivation
account at once.

Stop, drain, and uninstall are the third dialect, a halt
claimed as a deactivation. Tunnel rows honestly offer Stop
(`app.js:1759`, `2152`, `6661`), the engine table honestly
names Stop and Uninstall apart, warning that the engine
stops and its files and settings on that agent are deleted
(`meshtabs.js:155-159`), and the disable path honestly
states that uninstall is the disable path, desired off plus
push making the agent stop the engine and delete it with
its files and settings (`meshtabs.js:4055-4058`). Yet no
surface separates a halted process from a subject made
ineffective, a drained member still effective from a
deactivated one, or deleted files from an ended effect
whose subject remains, and none names what a later start
reactivates, so stopped, drained, uninstalled, and
deactivated collapse into one absence.

Safe-apply rollback is the fourth dialect, an effect undone
wearing deactivation's clothes. Copy honestly arms a
rollback the operator must confirm within a named window
or the agent rolls back (`mesh.js:104-106`), the banner
honestly offers Confirm and Rollback now
(`mesh.js:2028`, `2036-2037`), and FA rendering stands
beside it (`mesh.js:237`). Yet no surface separates the
deactivation an operator declared from the rollback a
lapsed window caused, names the prior effective state
either one ends or restores, or states what the subject
runs afterwards, so rolled back reads as deactivated and
confirmed reads as still effective, with no record closing
either account.

## 3. The deactivation contract

- **Deactivation must earn its publisher.** Deactivation is
  presented as ineffective only at a strength that names a
  real, Backend-published identity, subject, prior effective
  state, actor, authority, scope, deactivated-at time,
  confirmation standing, partial-failure account,
  what-still-runs account, reactivation path, exclusions,
  evidence gaps, residual risk, and closure rules, and a
  manager verdict records why that variant, rather than a
  Deactivate button, a success toast, a disabled toggle, a
  stopped process, or direct labelling, carries the meaning.
  Deactivation presentation never creates a subject, effect,
  confirmation, or eligibility Backend did not publish,
  never declares deactivation from one label, badge, silence,
  delay, or repeated attempts, never extends one
  deactivation account to a neighbouring agent, engine,
  topology, channel, or record, never substitutes for a
  heading, caption, or empty state, and operational status
  is never carried by a silent push or refresh alone.
  Presenting a disabled toggle as deactivated, no
  deactivation listed as its deactivation account, silence
  as confirmation, a deactivation account as already
  confirmed stopped, no record as zero or full coverage, and
  a subject deactivated as down are forbidden.
- **One family, named variants, declared semantics.**
  Deactivation is exactly one of: topology deactivation
  (named topology made ineffective for its named tunnels,
  partial failures named, declared as such); subject
  deactivation (named candidate or configuration made no
  longer the running state for a named subject, prior
  effective state named); feature deactivation (named
  feature made ineffective for a declared scope of subjects,
  toggle standing named apart); partial deactivation,
  declared as such (some subjects ineffective, the rest
  named with their errors and what still runs); confirmed
  deactivation, declared as such (stopped state reported
  and accepted, deactivation closed in words); reactivated,
  declared as such (effect restored, what runs now named);
  never-effective, declared as such (subject never made
  effective, in words, apart from deactivated); or no
  deactivation, declared as such (nothing made ineffective
  for the subject, in words). Each variant states its
  subject, prior effective state, actor, authority, scope,
  deactivated-at, confirmation, and closure in the same
  declaration and is never a second badge, count, or refresh
  button in deactivation clothing.
- **Deactivating, deactivated, confirmed, partial,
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
  deactivation is never dressed as safe or as down without
  the published record, and deactivation never masks
  degraded, down, cut, expired, revoked, or not-serving —
  those facts are named beside it, including an alert that
  was already open when the subject was deactivated.
- **One subject, one deactivation record.** The same
  deactivation keeps one declared subject, prior effective
  state, actor, authority, scope, deactivated-at,
  confirmation, and partial-failure account on card, table,
  chart, list, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words where
  the values are compared. A deactivation aggregate beside a
  subject judged not covered, a Deactivate button beside the
  deactivation it creates never named, a disabled toggle
  beside its subject, and a subject named deactivated on one
  surface and still running on another are forbidden without
  that declaration; `title` alone is never the deactivation
  account, and a truncated subject name keeps a
  keyboard-reachable path to the full name. Repeated
  deactivation states whether it is one deactivation
  continued, several deactivations, or a re-deactivation
  after a reactivation, never a count whose rule is
  unstated.
- **Deactivation is a Backend and DevOps fact, and says so.**
  A subject, prior effective state, actor, authority, scope,
  deactivated-at, confirmation, and partial failure run on
  the exact Backend-published clock, samples, and criteria
  and the exact DevOps-published file, never on a browser
  timer, a toast arrival time, a string comparison of
  version labels, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface
  names that basis — and what backing up, restoring,
  rolling back, reactivating, reconnecting, starting,
  cancelling, purging, or deleting the subject does to the
  deactivation record — in words where a deactivation label
  could appear to contradict the evidence. Subjects,
  effects, eligibility, confirmation, and reactivation rules
  are Backend and DevOps facts and are never decided by a
  browser percent, a list length, a chart rescale, or a
  refresh habit. A disabled toggle is never reclassified as
  deactivated, and a deactivated subject is named as
  deactivated with the stopped state unconfirmed until
  confirmation is published, never as a plain stop.
- **Deactivation, loading, and failed are three states.** An
  unreported subject, prior effective state, actor,
  authority, scope, deactivated-at, confirmation, partial
  failure, exclusion, or evidence gap is named in words and
  never a bare dash, a hidden hint, an empty plan, a time
  the browser supplies, or a silently swallowed fetch; a
  failed deactivation read names the failure, which part of
  the account still stands, and the retry, and never leaves
  a stale deactivation dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — topology surface with partial
  failures reachable, agent surface with disabled-versus-
  ineffective declared apart, engine surface with stopped
  and what-still-runs declared, or record surface with
  subject, evidence gap, and unreachable reachable — with
  its keyboard model stated once; the same deactivation
  never has a current record on one surface, merely stale on
  another, and absent on a third without a verdict recording
  why. Acting on a deactivation state states whether it
  deactivates, confirms, reactivates, bounds, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive deactivate, delete, uninstall, or install
  confirms with focus on Cancel and names the subject it
  makes ineffective and what still runs, including subjects
  still running the prior state. A manual deactivate
  control, where one exists, is named as manual and its
  subject is never dressed as a condition already met.
  Deactivating a subject that changes credentials, server
  tokens, or irreversible state without that confirmation
  and the Backend safety check is forbidden.
- **Deactivation is a promise kept in words.** A subject,
  prior effective state, actor, authority, scope,
  deactivated-at, confirmation, or closure rule is never
  changed without the old and new rules both named in words
  before the change, and past deactivations keep the rule
  they were deactivated under; a partial rule names which
  subjects stopped and which did not, an empty or invalid
  deactivation field is uncovered in words, never parsed as
  no subject, full coverage, accepted, or a default, and an
  expired, failed, reactivated, or closed deactivation
  account is a named state, never a silent absence. A
  declared deactivation state is part of the value: card,
  table, chart, list, and copied report carry one subject
  under one declared deactivation record, and deactivation
  presentation never turns a deactivation account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, prior effective
  state, actor, authority, scope, deactivated-at,
  confirmation, and state; topology deactivation names its
  subject and partial failures, subject deactivation its
  subject and reported-versus-running apart, feature
  deactivation its scope and toggle apart, never-effective
  its absence of effect apart from deactivated, and a secret
  beside a deactivation-bearing surface is never
  deactivation text. Deactivation is never auto-corrected by
  a decision; forcing a deactivation declaration,
  confirmation, reactivation, or closure is a separate,
  confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Deactivation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes and literal state colours are closed.
  Deactivating, deactivated, confirmed, partial, disabled,
  stopped, draining, standby, rolled-back, reactivated,
  never-effective, unknown, loading, failed, empty, stale,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, glyph, or disabled styling
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical deactivation values stay one
  token isolated in `<bdi>` under Q4, subject words stay
  with them, and no mirroring reverses subject and scope,
  prior and new, before and after, actor and subject, Iran
  and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted
  by a deactivation state.
- **Deactivation keeps its identity and actions.** Each
  deactivation-bearing subject or verdict names its subject
  in words, its prior effective state, actor, authority,
  scope, deactivated-at, confirmation, and consequence are
  stated beside it and never by colour or glyph alone, and
  any action inside or beside a deactivation-bearing
  surface is a real control keeping the 32px fine-pointer
  and 44px touch floors. No deactivation option, subject,
  or reactivation path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A
  deactivation-bearing subject wraps with its surface
  without clipping subject, prior effective state, actor,
  authority, scope, deactivated-at, confirmation,
  consequence, closure, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating deactivation surface is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, deactivation
  identity and state survive in system colours and words;
  under reduced-motion, a deactivation-bearing word still
  updates in words without moving content or implying an
  account that has not been accepted.

## 4. Proposal gate

Every deactivation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
Deactivate button, a success toast, a disabled toggle, a
stopped process, a deactivation account, an empty state, or
direct labelling cannot carry the meaning as well; the
deactivation identity, subject, prior effective state,
actor, authority, scope, deactivated-at, confirmation,
partial failure, what still runs, reactivation, exclusions,
evidence gaps, residual risk, closure, and deactivation
semantics as published by Backend and DevOps, including
what happens on loss, pending, partial rule, refusal,
open-ended exposure, reactivation, and re-verification and
when the deactivation state takes effect; the variant and
its presentation pattern and deactivating/deactivated/
confirmed/partial/disabled/stopped/draining/standby/
rolled-back/reactivated/never-effective/unknown/loading/
failed/empty/stale/closed rule; the surfaces and sections
affected; the deactivation and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; deactivation wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners;
the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing
deactivation to fake a declared account, hide a subject,
overwrite an account silently, spend a confirmation window
silently, declare a value without its action path, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unreturned deactivation account stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Deactivation proof, every change

Proof is per surface, never per deactivation state in
isolation, in FA and EN, light and dark.

- Every deactivation state actually takes effect with its
  declared variant and semantics: the declared subject,
  prior effective state, actor, authority, scope,
  deactivated-at, and confirmation are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The deactivation state is announced with its subject and
  state; subject, prior effective state, deactivating,
  deactivated, confirmed, partial, disabled, stopped,
  draining, standby, rolled-back, reactivated,
  never-effective, unknown, loading, failed, empty, stale,
  and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a
  bare question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  inside the rule, at the topology edge, at the version
  edge, at the verification and eligibility edges, planned,
  unplanned, excluded, unread, no samples, a source
  unreachable, a deactivation confirmed while subjects still
  run the prior state, a deactivated subject beside an
  effective one, a disabled toggle beside a verified
  subject, a partial deactivation beside a full one, a
  signing key not configured, an alert already open when the
  subject is deactivated, and across a recurrence render the
  declared state, verdict, and label, a deactivation claim
  follows exactly the declared rule, a partial rule names
  every subject's outcome, confirmation expiry reactivates
  or rolls back in words, a failed read names which part of
  the account still stands, and one subject keeps one
  deactivation record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  actor/subject, prior/new, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, prior
  effective state, actor, authority, scope, deactivated-at,
  confirmation, consequence, closure, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  deactivation state; removing colour and badge styling
  loses no information.
- Focus preserves update and re-render; deactivation
  controls are reachable by keyboard with effect announced,
  a destructive deactivate, delete, uninstall, or install
  confirms with focus on Cancel, and a deactivation change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  deactivation-bearing updates still read in words without
  moving content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never deactivation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   deactivation treatment and the pilot surface in one pull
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
  Deactivation state and empty text follow the same rule; no
  deactivation or state word is baked into markup in one
  language only, and the existing FA rendering of
  deactivate, disable, and stop is reconciled through that
  one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections.
  Deactivation for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No deactivation change waives either gate; a
  destructive action beside a deactivation-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no deactivation
  label calls a surface fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection
  deactivation pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual
  deactivate control; any shortcut follows its own governed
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
into one deactivation score. A deactivation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 identity, subject, prior effective state, actor,
authority, scope, deactivated-at, confirmation, partial
failure, what still runs, reactivation, exclusions,
evidence gaps, residual risk, closure, and identity in
words, C4 deactivation state, consequence, and named states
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
effective state and identity, deactivation state and named
states, direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries topology-power,
disable-toggles, stop-drain-and-uninstall, and
safe-apply-rollback dialects with no declared identity,
subject, prior effective state, actor, authority, scope,
deactivated-at, confirmation, partial failure, what still
runs, reactivation, exclusions, evidence gaps, or residual
risk, a success toast with no deactivation record, a
disabled toggle merged with deactivated standing, and a
stopped process that reads as proof the subject stopped
being effective, with deactivating, deactivated, confirmed,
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
| DAC1 | Manager verdict adopting this deactivation process | Manager, UI/UX |
| DAC2 | One deactivation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DAC3 | Identity, subject, prior effective state, actor, authority, scope, deactivated-at, confirmation, partial failure, what still runs, reactivation, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| DAC4 | Subject identity and prior effective state in words beside the deactivation-bearing form, never a bare name or badge | Frontend #1, QA |
| DAC5 | Deactivating, deactivated, confirmed, partial, disabled, stopped, draining, rolled-back, reactivated, never-effective, loading, and failed deactivation states named | Frontend #2, Backend |
| DAC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DAC7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DAC8 | Deactivation labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DAC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DAC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next deactivation, activation,
staging, artifact, release, version, update, upgrade,
channel, prerelease, publish, deploy, rollback, downgrade,
agent-state, tunnel-state, certificate, alerting, repair,
restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
prior effective state, actor, authority, scope,
deactivated-at, confirmation, partial failure, what still
runs, reactivation, and exclusions apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
