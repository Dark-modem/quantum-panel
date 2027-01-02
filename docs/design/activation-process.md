# Activation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (activation presentation,
naming, variants, identity/subject/candidate/prior-state/
actor/authority/scope/activated-at/confirmation/partial-
failure/rollback/deactivation/exclusions/evidence-gap/
residual/refusal presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs activation itself: the governed act of
making a named candidate, configuration, topology, or feature
effective for a named subject at a named time, under a named
authority, with the prior state it replaces, the scope it
covers, the confirmation that the running state actually
changed, the partial failures it leaves behind, and the
rollback or deactivation path that undoes it. It carries a
published identity, subject, candidate, prior state, actor,
authority, scope, activated-at time, confirmation standing,
partial-failure account, rollback and deactivation paths,
exclusions, evidence gaps, the clock and source, residual
risk, and how activation is confirmed, rolled back,
deactivated, superseded, or closes. It is distinct from
staging, a candidate readied and held without yet being made
effective; from an artifact or release, the file or offering
being activated rather than the act; from installing or
updating, fetching and placing bits rather than making them
the running state; from applying, pushing a change whose
effect and confirmation may still be pending; from enabling,
a feature toggle standing rather than a governed act on a
subject; from arming, a confirmation window after apply
rather than the activation itself; from confirming, accepting
a running state rather than causing it; from restarting, a
process cycle that may or may not change what runs; from
tab activation, selecting a panel rather than changing a
subject; from license or key activation, an entitlement act
rather than a subject state change, and a secret is never
rendered to prove activation exists; from active, inactive,
healthy, degraded, down, offline, and disabled, subject
states activation must never imitate; from unknown, a
question the activation state was expected to answer but
presently cannot; from loading, failed, empty, and stale
reads; from no data and unreported, missing inputs that may
or may not mean anything was activated; and from a dash,
zero, blank, or hidden row, renderings that state no
activation. Activation presentation governs the act itself:
identity, subject, candidate, prior state, actor, authority,
scope, activated-at, confirmation, partial failure, rollback,
deactivation, exclusions, evidence gaps, residual risk, and
closure. An Activate button was not a governed activation
record, a success toast was not confirmation of the running
state, a queued request was not an activation, an enabled
toggle was not proof the feature took effect on the subject,
a selected tab was not a subject activation, no activation
listed was not necessarily nothing activated, and silence,
delay, repeated attempts, or an unverified override never
prove a candidate is activated, confirmed, partially
activated, rolled back, or deactivated by themselves; that
judgement is published, never assumed, and activation is
never dressed as healthy alone, active alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no activation, and
claims no sign-off. Open pull requests are pending and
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
| Activation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared activation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Activation identity, subject, candidate, prior state, actor, authority, scope, activated-at, confirmation, partial failure, rollback, deactivation, exclusions, evidence gaps, residual risk, closure, and activation semantics | Backend | Backend | QA |
| Release, server, credential, signing-key and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares activation on its own say-so, and no owner
treats another owner's silence as proof a candidate took
effect, was confirmed running, or may be rolled back. QA only
verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.
Backend publishes the identity, subject, candidate, prior
state, actor, authority, scope, activated-at, confirmation,
partial-failure, rollback, deactivation, exclusions,
evidence gaps, residual, and closure rules; DevOps owns the
release, server, credential, signing-key, and server-token
matters behind publishing and storing the candidate; UI/UX
states how activating, activated, confirmed, partial,
queued, staged, armed, rolled-back, deactivated, unknown,
loading, failed, empty, and stale are presented, named, and
reached. Neither may invent another's half: activation
presentation never states a candidate, effect, confirmation,
or eligibility Backend did not publish, and no surface
presents an Activate button, a success toast, or an empty
activation list as a governed activation record in a way
another surface contradicts. A secret beside an
activation-bearing surface is never activation text, and no
credential, token, private key, signature value, or webhook
secret is ever rendered to prove activation exists; the
signing key is proof material, never the activation.

## 2. Activation on merged `dev` today

No activation component ships, and whether a candidate was
activated, merely staged, queued, applied but unconfirmed,
partially effective, or already rolled back is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `activation` appears 2 times, `activate` 67,
`activated` 1, `activating` 1, `deactivate` 14, `active`
856, `inactive` 22, `enable` 360, `enabled` 222, `disable`
510, `disabled` 448, `staging` 3, `staged` 3, `apply` 281,
`applied` 57, `confirm` 164, `confirmed` 8, `rollback` 45,
`restart` 281, `queued` 9, `pending` 68, `install` 365, and
`update` 358, while `deactivation`, `forced-colors`,
`aria-keyshortcuts`, `escalat`, `responder`, `on-call`,
`cooldown`, `firing`, and `suppression` appear zero times.
The near words that do appear mean something else: active is
mostly a CSS class and a tunnel state, enable is mostly a
form control standing, and apply is also a recommendation.
Whether a quiet surface means nothing activated, a candidate
staged but not effective, a request queued but not taken, a
confirmation window already lapsed into rollback, or a
running version simply unconfirmed is carried by adjacency
and a local label, and no surface names identity, subject,
candidate, prior state, actor, authority, scope,
activated-at, confirmation, partial failure, rollback,
deactivation, exclusions, evidence gaps, residual risk, and
closure together beside the subject.

Topology power is the first dialect, an activation claimed
in full and no governed activation record stated at all. The
header honestly offers Activate for a pair whose tunnels are
not up and Deactivate for a live pair
(`index.html:1738-1739`, `topology.js:1586-1596`), honestly
confirms before reconfiguring live tunnels, naming the
topology and whether its tunnels will be connected or
disconnected (`topology.js:298-310`), honestly names the
tunnels that did not change state with their errors, and
reads Tunnels connected or disconnected only otherwise
(`topology.js:311-317`), with FA rendering beside it
(`i18n-fa.js:730`, `736-738`). Yet no surface names the
activation identity, actor, authority, activated-at time,
the prior state replaced, which tunnels stand in the partial
account afterwards, or the deactivation path as a record, so
a toast reads as the whole activation vocabulary. Those
local renderings are existing presentation, never an
activation record invented here; effect and confirmation
remain Backend facts.

Staged and queued candidates are the second dialect, the
same activation claimed again under readying names. The
channel pane honestly warns Stage only; agents will not be
updated (`app.js:13850-13857`) and honestly refuses a reply
that is not staged, reading Artifact staged; the running
version has not been confirmed only on that proof
(`app.js:13995-14009`), and the agent update honestly
refuses a reply the server did not confirm as queued and
reads Update queued; waiting for the agent to report its
running version, with no optimistic version swap
(`meshtabs.js:3476-3478`). Yet no surface names the moment
the staged or queued candidate actually became the running
state, who or what activated it, what it replaced, or what
happens when the agent never reports, so one subject carries
readying accounts that no surface closes into an activation.

Safe-apply arming is the third dialect, an activation
already applied wearing confirmation's clothes. Copy honestly
arms a rollback the operator must confirm within a named
window or the agent rolls back (`mesh.js:104-106`), and
panel apply honestly requires a pre-armed rollback and a
verified health check, performing no update without them
(`i18n-fa.js:2333`). Yet no surface separates the activation
that already took effect from the confirmation that keeps
it, names the prior state the rollback restores, or states
what the subject runs after the window lapses, so armed
reads as not-yet-active and confirmed reads as the act
itself.

Tab selection and feature toggles are the fourth dialect, a
panel state claimed as a subject activation. Keyboard
navigation honestly names automatic activation, selecting
follows focus (`app.js:522`), the mesh tabs honestly
activate a named section (`meshtabs.js:832`), the failover
toggle honestly stands strictly OFF by default and never
switches a tunnel automatically while OFF
(`app.js:957-961`), and the FA table carries Activating,
Activation Failed, and activate a valid key
(`i18n-fa.js:1754`, `1876`, `1960`). Yet no surface names
whether an enabled toggle took effect on any subject, which
subjects a feature activation covers, or how a selected tab
differs from a subject made effective, so one word reads as
every activation account at once.

## 3. The activation contract

- **Activation must earn its publisher.** Activation is
  presented as effective only at a strength that names a
  real, Backend-published identity, subject, candidate, prior
  state, actor, authority, scope, activated-at time,
  confirmation standing, partial-failure account, rollback
  and deactivation paths, exclusions, evidence gaps,
  residual risk, and closure rules, and a manager verdict
  records why that variant, rather than an Activate button, a
  success toast, a queued request, an enabled toggle, or
  direct labelling, carries the meaning. Activation
  presentation never creates a candidate, effect,
  confirmation, or eligibility Backend did not publish, never
  declares activation from one label, badge, silence, delay,
  or repeated attempts, never extends one activation account
  to a neighbouring agent, engine, topology, channel, or
  record, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a silent
  push or refresh alone. Presenting a staged candidate as
  activated, no activation listed as its activation account,
  silence as confirmation, an activation account as already
  confirmed running, no record as zero or full coverage, and
  a subject with a candidate activated as healthy are
  forbidden.
- **One family, named variants, declared semantics.**
  Activation is exactly one of: topology activation (named
  topology made effective for its named tunnels, partial
  failures named, declared as such); candidate activation
  (staged or queued candidate made the running state for a
  named subject, prior state named); configuration
  activation (named change made effective under a
  confirmation window, rollback on lapse named); feature
  activation (named feature made effective for a declared
  scope of subjects, toggle standing named apart); partial
  activation, declared as such (some subjects effective,
  the rest named with their errors); confirmed activation,
  declared as such (running state reported and accepted,
  activation closed in words); rolled-back activation,
  declared as such (effect undone, what runs now named);
  deactivation, declared as such (subject made ineffective
  under the same record discipline); or no activation,
  declared as such (nothing made effective for the subject,
  in words). Each variant states its subject, candidate,
  prior state, actor, authority, scope, activated-at,
  confirmation, and closure in the same declaration and is
  never a second badge, count, or refresh button in
  activation clothing.
- **Activating, activated, confirmed, partial, queued,
  staged, armed, rolled-back, deactivated, unverified,
  unknown, loading, failed, empty, and stale are fifteen
  facts.** An act in flight, an effect taken, a running
  state accepted, some subjects effective and others named
  failed, a request waiting for a report, a candidate held
  ready, an applied change inside its confirmation window,
  an effect undone, a subject made ineffective, a candidate
  whose verification has not passed, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  cached answer of known age are each named in words and
  never collapsed into one dash, zero, pill, dot, toast, or
  absence. Planned, unplanned, excluded, total, waiting,
  remaining, shared, unreported, and unread are distinct
  further facts, activation is never dressed as safe or as
  healthy without the published record, and activation never
  masks degraded, down, cut, expired, revoked, or
  not-serving — those facts are named beside it, including
  an alert that was already open when the candidate was
  activated.
- **One candidate, one activation record.** The same
  activation keeps one declared subject, candidate, prior
  state, actor, authority, scope, activated-at, confirmation,
  and partial-failure account on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. An activation aggregate beside a subject judged
  not covered, an Activate button beside the activation it
  creates never named, a queued request beside its subject,
  and a subject named activated on one surface and reversed
  on another are forbidden without that declaration; `title`
  alone is never the activation account, and a truncated
  candidate name keeps a keyboard-reachable path to the full
  name. Repeated activation states whether it is one
  activation continued, several activations, or a
  re-activation after a rollback or deactivation, never a
  count whose rule is unstated.
- **Activation is a Backend and DevOps fact, and says so.**
  A subject, candidate, prior state, actor, authority,
  scope, activated-at, confirmation, and partial failure run
  on the exact Backend-published clock, samples, and criteria
  and the exact DevOps-published file, never on a browser
  timer, a toast arrival time, a string comparison of
  version labels, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface
  names that basis — and what backing up, restoring, rolling
  back, deactivating, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the activation
  record — in words where an activation label could appear
  to contradict the evidence. Candidates, effects,
  eligibility, confirmation, and rollback rules are Backend
  and DevOps facts and are never decided by a browser
  percent, a list length, a chart rescale, or a refresh
  habit. A staged candidate is never reclassified as
  activated, and an activated candidate is named as activated
  with the running version unconfirmed until confirmation is
  published, never as a plain install.
- **Activation, loading, and failed are three states.** An
  unreported subject, candidate, prior state, actor,
  authority, scope, activated-at, confirmation, partial
  failure, exclusion, or evidence gap is named in words and
  never a bare dash, a hidden hint, an empty plan, a time the
  browser supplies, or a silently swallowed fetch; a failed
  activation read names the failure, which part of the
  account still stands, and the retry, and never leaves a
  stale activation dressed as current. State text follows
  the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — topology surface with partial
  failures reachable, agent surface with queued-versus-
  running declared apart, engine surface with candidate and
  confirmation declared, or record surface with subject,
  evidence gap, and unreachable reachable — with its keyboard
  model stated once; the same activation never has a current
  record on one surface, merely stale on another, and absent
  on a third without a verdict recording why. Acting on an
  activation state states whether it activates, confirms,
  rolls back, deactivates, bounds, closes, or deletes, what
  evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive
  activate, deactivate, delete, or install confirms with
  focus on Cancel and names the candidate it makes effective
  and what it replaces, including subjects still running the
  prior state. A manual activate control, where one exists,
  is named as manual and its candidate is never dressed as a
  condition already met. Activating a candidate that changes
  credentials, server tokens, or irreversible state without
  that confirmation and the Backend safety check is
  forbidden.
- **Activation is a promise kept in words.** A subject,
  candidate, prior state, actor, authority, scope,
  activated-at, confirmation, or closure rule is never
  changed without the old and new rules both named in words
  before the change, and past activations keep the rule they
  were activated under; a partial rule names which subjects
  moved and which did not, an empty or invalid activation
  field is uncovered in words, never parsed as no subject,
  full coverage, accepted, or a default, and an expired,
  failed, rolled-back, deactivated, or closed activation
  account is a named state, never a silent absence. A
  declared activation state is part of the value: card,
  table, chart, list, and copied report carry one candidate
  under one declared activation record, and activation
  presentation never turns an activation account into a
  verdict or a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, candidate, prior
  state, actor, authority, scope, activated-at, confirmation,
  and state; topology activation names its subject and
  partial failures, candidate activation its subject and
  reported-versus-running apart, configuration activation
  its confirmation window and rollback apart, deactivation
  its prior effective state apart from never-activated, and
  a secret beside an activation-bearing surface is never
  activation text. Activation is never auto-corrected by a
  decision; forcing an activation declaration, confirmation,
  rollback, or closure is a separate, confirmed operator
  action on the exact subject and account.
- **Type and colour come from tokens only.** Activation text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Activating,
  activated, confirmed, partial, queued, staged, armed,
  rolled-back, deactivated, unverified, unknown, loading,
  failed, empty, stale, warning, and critical states are
  never carried by accent colour, badge, dot, ring, glyph,
  or disabled styling alone; the state reads in words and in
  its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical activation values stay one
  token isolated in `<bdi>` under Q4, subject and candidate
  words stay with them, and no mirroring reverses subject
  and candidate, prior and new, before and after, actor and
  subject, Iran and foreign, inside and outside the tunnel,
  or download and upload. Fixed agent order under D4 is
  never re-sorted by an activation state.
- **Activation keeps its identity and actions.** Each
  activation-bearing subject or verdict names its subject in
  words, its candidate, prior state, actor, authority,
  scope, activated-at, confirmation, and consequence are
  stated beside it and never by colour or glyph alone, and
  any action inside or beside an activation-bearing surface
  is a real control keeping the 32px fine-pointer and 44px
  touch floors. No activation option, subject, candidate, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** An activation-bearing
  subject wraps with its surface without clipping subject,
  candidate, prior state, actor, authority, scope,
  activated-at, confirmation, consequence, closure, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating
  activation surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, activation identity
  and state survive in system colours and words; under
  reduced-motion, an activation-bearing word still updates
  in words without moving content or implying an account
  that has not been accepted.

## 4. Proposal gate

Every activation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why an
Activate button, a success toast, a queued request, an
enabled toggle, an activation account, an empty state, or
direct labelling cannot carry the meaning as well; the
activation identity, subject, candidate, prior state, actor,
authority, scope, activated-at, confirmation, partial
failure, rollback, deactivation, exclusions, evidence gaps,
residual risk, closure, and activation semantics as
published by Backend and DevOps, including what happens on
loss, pending, partial rule, refusal, open-ended exposure,
rollback, and re-verification and when the activation state
takes effect; the variant and its presentation pattern and
activating/activated/confirmed/partial/queued/staged/armed/
rolled-back/deactivated/unverified/unknown/loading/failed/
empty/stale/closed rule; the surfaces and sections affected;
the activation and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
activation wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing activation to fake a declared
account, hide a candidate, overwrite an account silently,
spend a confirmation window silently, declare a value
without its action path, or carry state is forbidden. No
data, state, rule, or effect is invented here; an unreturned
activation account stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Activation proof, every change

Proof is per surface, never per activation state in
isolation, in FA and EN, light and dark.

- Every activation state actually takes effect with its
  declared variant and semantics: the declared subject,
  candidate, prior state, actor, authority, scope,
  activated-at, and confirmation are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The activation state is announced with its subject and
  state; subject, candidate, prior state, activating,
  activated, confirmed, partial, queued, staged, armed,
  rolled-back, deactivated, unverified, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied zero,
  a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside
  the rule, at the topology edge, at the version edge, at
  the verification and eligibility edges, planned, unplanned,
  excluded, unread, no samples, a source unreachable, an
  activation confirmed while subjects still run the prior
  state, an activated candidate beside a staged one, a
  queued request beside a verified candidate, a partial
  activation beside a full one, a signing key not
  configured, an alert already open when the candidate is
  activated, and across a recurrence render the declared
  state, verdict, and label, an activation claim follows
  exactly the declared rule, a partial rule names every
  subject's outcome, confirmation expiry rolls back in
  words, a failed read names which part of the account still
  stands, and one candidate keeps one activation record
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  actor/subject, prior/new, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, candidate,
  prior state, actor, authority, scope, activated-at,
  confirmation, consequence, closure, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  activation state; removing colour and badge styling loses
  no information.
- Focus preserves update and re-render; activation controls
  are reachable by keyboard with effect announced, a
  destructive activate, deactivate, delete, or install
  confirms with focus on Cancel, and an activation change
  never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  activation-bearing updates still read in words without
  moving content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never activation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared activation
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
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
  Activation state and empty text follow the same rule; no
  activation or state word is baked into markup in one
  language only, and the existing FA rendering of activate,
  deactivate, activating, and activation failed is
  reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections.
  Activation for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No activation change waives either gate; a
  destructive action beside an activation-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no activation
  label calls a surface fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection
  activation pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual activate
  control; any shortcut follows its own governed process.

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
into one activation score. An activation change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 identity, subject, candidate, prior state, actor,
authority, scope, activated-at, confirmation, partial
failure, rollback, deactivation, exclusions, evidence gaps,
residual risk, closure, and identity in words, C4
activation state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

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
candidate and identity, activation state and named states,
direction, and keyboard/touch/RTL/forced-colors are partial
because one meaning carries topology-power,
staged-and-queued-candidates, safe-apply-arming, and
tab-selection-and-feature-toggles dialects with no declared
identity, subject, candidate, prior state, actor, authority,
scope, activated-at, confirmation, partial failure,
rollback, deactivation, exclusions, evidence gaps, or
residual risk, a success toast with no activation record, a
staged candidate merged with activated standing, and an
enabled toggle that reads as proof the feature took effect,
with activating, activated, confirmed, partial, queued,
staged, armed, rolled-back, deactivated, unverified,
loading, and failed collapsed into dashes, absence, unknown
conditions, or swallowed reads and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ACT1 | Manager verdict adopting this activation process | Manager, UI/UX |
| ACT2 | One activation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ACT3 | Identity, subject, candidate, prior state, actor, authority, scope, activated-at, confirmation, partial failure, rollback, deactivation, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| ACT4 | Subject identity, candidate, and prior state in words beside the activation-bearing form, never a bare name or badge | Frontend #1, QA |
| ACT5 | Activating, activated, confirmed, partial, queued, staged, armed, rolled-back, deactivated, unverified, loading, and failed activation states named | Frontend #2, Backend |
| ACT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ACT7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ACT8 | Activation labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ACT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next activation, staging,
artifact, release, version, update, upgrade, channel,
prerelease, publish, deploy, rollback, downgrade,
agent-state, tunnel-state, certificate, alerting, repair,
restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
candidate, prior state, actor, authority, scope,
activated-at, confirmation, partial failure, rollback,
deactivation, and exclusions apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
