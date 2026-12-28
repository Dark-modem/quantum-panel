# Channel process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (channel presentation, naming, variants,
identity, subject, channel kind, channel, from-channel, to-channel,
release family, owner, consumer, candidate, generation, expiry,
observed-at, derivation, inclusions, exclusions, verification,
stability consequence, freshness, evidence gap, residual risk, and
change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs channel itself: one published, governed account
of the named release channel that governs one named subject, naming
identity, subject, channel kind, channel, from-channel, to-channel,
release family, owner, consumer, candidate, generation, expiry,
observed-at, derivation, inclusions, exclusions, verification,
stability consequence, freshness, evidence gap, residual risk, and
change. A channel label was not proof of a channel account, a select
option was not proof a signed candidate exists, a stable badge was not
proof of stability, a development warning was not proof which subject
it governs, a channel switch was not an upgrade or a downgrade, a
traffic wire/payload toggle was not a release channel, and silence,
delay, repeated attempts, or an unverified override never prove
channel is undeclared, checking, available, unavailable, empty, stale,
unknown, loading, blocked, legacy, unsupported, selected, current,
switch-available, switching, switched, partial, or failed, or absent
by themselves; that judgement is published, never assumed. It changes
no surface, implements nothing, declares no channel account, and claims
no sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts. Channel is distinct from generic
update, upgrade, downgrade, channel switch as an action, reinstall,
repair, rollback, restart, reconnect, version, release, snapshot,
backup, restore, archive, export, download, upload, artifact,
repository, registry, catalog, inventory, manifest, source, provider,
origin, upstream, and downstream relationships, relay or hop, chain
or sequence, ordering, duplicate or retransmission handling, packet
loss, goodput, throughput, traffic, usage, billable, wire, payload,
overhead, ping, latency, jitter, probe, diagnostics, benchmark,
health, unknown, stale, empty, evaluation, acceptance, sign-off,
recommendation, apply, switch, failover, fix, sync, and dash, zero, or
badge presentation. A credential value is never channel text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove a channel candidate can be fetched.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Channel presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared channel treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Channel identity, subject, channel kind, channel, from-channel, to-channel, release family, owner, consumer, candidate, generation, expiry, observed-at, derivation, inclusions, exclusions, verification, stability consequence, freshness, evidence gap, residual risk, and change, and channel semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a channel account on its own say-so, and no owner
treats another owner's silence as proof channel is undeclared,
checking, available, unavailable, empty, stale, unknown, loading,
blocked, legacy, unsupported, selected, current, switch-available,
switching, switched, partial, or failed. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes identity, subject, channel
kind, channel, from-channel, to-channel, release family, owner,
consumer, candidate, generation, expiry, observed-at, derivation,
inclusions, exclusions, verification, stability consequence, freshness,
evidence gap, residual risk, and change rules; UI/UX states how
undeclared, checking, available, unavailable, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current,
switch-available, switching, switched, partial, and failed channel
states are presented, named, and reached. Neither may invent the
other's half: presentation never states a channel, owner, candidate,
generation, expiry, or stability rule Backend did not publish, and no
surface presents a label, select, chip, card, or comment as governed
channel in a way another surface contradicts. A secret beside a
channel-bearing surface is never channel text, and no credential,
token, or private key is ever rendered or copied to prove channel.
DevOps owns release, server, credential, and server-token matters;
Backend owns channel semantics; neither ownership lets a surface invent
the other's published facts.

## 2. Channel on merged `dev` today

No governed channel component ships, and whether channel means a
signed catalog lane, a panel release select, a legacy GitHub switch, a
classifier relationship, an agent stable/prerelease card, a core
artifact lane, or a traffic wire/payload toggle is rebuilt surface by
surface from competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, standalone `channel`
appears 130 times, `channels` 8, `stable` 76, `development` 33,
`prerelease` 6, `beta` 6, `alpha` once, `nightly` zero, `release`
114, `version` 257, `upgrade` 10, `downgrade` once, and `switch` 160,
while کانال appears 19 times, پایدار 26, توسعه 16, پیش‌انتشار 3, and
`forced-colors` and `aria-keyshortcuts` appear zero times. No surface
names identity, subject, channel kind, channel, from-channel,
to-channel, release family, owner, consumer, candidate, generation,
expiry, observed-at, derivation, inclusions, exclusions, verification,
stability consequence, freshness, evidence gap, residual risk, and
change together beside the subject.

The signed catalog chooser is the first dialect, channel as a label
map. It honestly shares one `stable`/`beta`/`dev` label set across the
three explicit choosers, refuses a legacy response as a catalog,
validates that the returned channel, generation, and expiry match the
request, rejects stale selections in words, and names unavailable and
no-signed-release states (`app.js:4790-4844`), but generation and
expiry stay internal checks rather than a reader-facing account, the
catalog's owner and consumer are never named, inclusions and
exclusions per lane are absent, and a label map stands in for a
channel account.

The panel release-channel card is the second dialect, channel as a
select. It honestly names Release channel and Update channel, warns
that the dev channel is test builds not for production tunnels, says
checking a channel does not change server settings, and distinguishes
checking, channel unavailable, update available, and no update
available (`index.html:3232-3236`; `app.js:5002-5094`), but selected
channel, installed channel, and current channel are rebuilt from
separate state, candidate identity and generation beside the status
are absent, and what the lane includes or excludes is never named, so
a select and a status sentence stand in for a channel account.

The legacy GitHub switch is the third dialect, channel as a toast. It
honestly keeps the legacy stable/dev switch separate in code, posts
the chosen value, and reports success or failure in words
(`app.js:5013-5022`), but it offers only two lanes where the signed
chooser offers three including beta, names no candidate, generation,
expiry, verification, or stability consequence beside the toast, and
never says whether the legacy lane and the signed lane are one channel
continued or two accounts, so a toast stands in for a channel account.

The version classifier is the fourth dialect, channel as a
relationship. It honestly separates a verified same-family upgrade
from a stable switch and a development switch, says the development
build is newer by channel not by stability, and its review names
installed channel and target channel before any switch
(`app.js:4885-4945`, `5251-5315`), but the relationship is derived in
the client from version shapes, from-channel and to-channel beside
ordinary rows are absent, a switch that also moves backwards is not
named as such beside the label, and owner, consumer, inclusions,
exclusions, and observed-at are missing, so a classifier verdict
stands in for a channel account.

The agent update cards are the fifth dialect, channel as a card pair.
They honestly name latest stable and latest prerelease separately,
say when a channel has no release, keep the signed chooser's update
channel select with a current-version row, and default that select to
stable with focus moved to it (`meshtabs.js:3297-3396`, `3406-3491`),
but stable/prerelease here is a two-lane dialect beside the signed
three-lane map, bulk outdated updates silently use the discovery
channel or stable, and which lane governs each agent after the action,
candidate generation, expiry, and exclusions beside the card are
absent, so a card pair stands in for a channel account.

The core artifact lane is the sixth dialect, channel as a repo mode.
It honestly labels the release-channel select, distinguishes checking,
unavailable, stale, no cores for this channel and architecture, and
no signed release, and stages only a fresh candidate
(`app.js:13844-13994`), but the mode button for the signed channel
reads From repo, the same words as the public repository mode, the
lane's owner, consumer, inclusions, and exclusions beside the select
are absent, and architecture is named while channel identity is not,
so a mode button stands in for a channel account.

The traffic toggle is the seventh dialect, channel as a data series.
It honestly toggles wire bytes against payload bytes only when the
backend recorded payload, and re-renders cached data without a
refetch (`meshtabs.js:1484`, `1533`, `1641`, `1760-1789`), but the
same word channel now means a measurement series a few tabs away from
release lanes, with no qualifier beside either use, so one word
carries a release account and a traffic account and neither names its
kind beside the subject.

## 3. The channel contract

- **Channel must earn its authority.** Channel is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, channel kind, channel, from-channel, to-channel,
  release family, owner, consumer, candidate, generation, expiry,
  observed-at, derivation, inclusions, exclusions, verification,
  stability consequence, freshness, evidence gap, residual risk, and
  change rules, and a manager verdict records why that variant, rather
  than a channel label alone, a select alone, a badge alone, a toast
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates a channel rule, or completion claim, and
  never derives channel from one label, option, badge, card, or
  version.

- **No silent channel or switch.** A channel label is never dressed as
  a governed account, a select position is never dressed as channel
  identity, a stable badge is never dressed as proven stability, a dev
  warning is never dressed as a named subject, a conditional lane is
  never dressed as always available, a partial lane list is never
  dressed as the whole denominator, a legacy lane is never dressed as
  a signed lane, and a stale selection is never dressed as current by
  adjacency. Presenting a fallback claim as an observed check, silence
  as undeclared, a loading read as available, a neighbour subject's
  channel as this subject's channel, and a copied list as current are
  forbidden.

- **One family, named variants.** Every channel variant is declared as
  one of: available account (identity, subject, channel kind, channel,
  release family, owner, consumer, candidate and verification rule,
  generation, expiry, scope, exclusions, position, denominator,
  derivation, freshness, evidence gap, residual risk, and change and
  observed-at named); selected account (subject, selected channel,
  installed channel, and whether selection changes anything named,
  never current by adjacency); switch account (from-channel,
  to-channel, family crossing, version relation, and stability
  consequence named, never an upgrade or downgrade by itself);
  undeclared account (examined subject, candidate lanes, and why no
  channel governs them named); empty account (lane, subject, and why
  no candidate exists named); legacy account (legacy lane, signed-lane
  relation, and unrun boundary named, never a signed check); partial
  account (covered and missing subjects or lanes named); fallback
  account (channel mechanism, candidate and verification rule, and
  unrun boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, channel, derivation, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the channel account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, channel kind, channel,
  from-channel, to-channel, owner, consumer, candidate and verification
  rule, missing and excluded subjects, scope, derivation, exclusions,
  position, denominator, freshness, and change beside the subject.

- **Undeclared, checking, available, unavailable, empty, stale,
  unknown, loading, blocked, legacy, unsupported, selected, current,
  switch-available, switching, switched, partial, and failed are
  distinct facts.** No channel declared, a check in progress, a lane
  with a candidate, a lane that cannot be reached, a lane with no
  candidate, an old selection, a question presently unanswerable, a
  read still in flight, an account prevented by a named blocker, a
  legacy lane, a subject with no channel mechanism, a lane chosen in a
  select, the lane governing the subject now, a switch that may be
  taken, a switch in progress, a completed switch, a deliberately
  partial coverage, incomplete coverage, and a switch that failed
  never share one dash, zero, badge, label, glyph, or sentence. A
  state that cannot be returned is named unreturned with its owner and
  next step, never rounded up to available or current.

- **Identity survives comparison.** One channel account keeps one
  declared identity, subject, channel kind, channel, from-channel,
  to-channel, owner, consumer, candidate, generation, expiry,
  observed-at, derivation, inclusions, exclusions, verification,
  missing and excluded subjects, scope, position, denominator,
  freshness, evidence gap, residual risk, and change rule wherever it
  is compared. A signed lane beside a legacy lane, a panel lane beside
  an agent lane, a before-check beside an after-check, and a copied
  account beside the rendered account name whether they are one
  account continued, several accounts, or a re-check after new
  evidence, never an account whose channel, verification rules, scope,
  or denominator silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  channel value names channel, owner, consumer, candidate, generation,
  expiry, observed-at, derivation, inclusions, exclusions,
  verification, missing and excluded subjects, scope, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the channel never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a stable badge without its verification rule is not an
  account.

- **Absence is stated, never implied.** An unreported identity,
  subject, channel, owner, consumer, candidate, generation, expiry,
  observed-at, derivation, inclusions, exclusions, verification,
  missing and excluded subjects, scope, position, denominator,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, lanes expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or re-check path is named without leaving a stale selection
  dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, channel kind, channel, from-channel,
  to-channel, owner, consumer, verification rule, state, candidate or
  observed-at, missing and excluded subjects, scope, derivation,
  position, denominator, freshness, and actions completed, and
  dashboard, agent, topology, tunnel, core, and benchmark surfaces do
  not each invent a channel dialect. A surface with subject, channel,
  verification rule, denominator, and scope in words is never replaced
  by a label alone on one surface, a card alone on a second, and
  absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, lane added
  or removed, candidate-and-verification-rule change, generation or
  expiry change, channel change, scope change, derivation change,
  exclusion change, back navigation that reopens a channel, reset, or
  removal is a separate, named change with before and after identities,
  what evidence it preserves, what it withdraws, and how rollback or
  re-verification works. A manual re-check control, where one exists,
  is named as manual, names its subject, channel, verification rule,
  scope, and denominator before it runs, and never silently spends a
  confirmation window, starts a switch, or replaces the previous
  account without naming the replacement.

- **Copy follows one system.** Channel state, subject, channel kind,
  channel, from-channel, to-channel, owner, consumer, candidate,
  generation, expiry, observed-at, verification rule, missing and
  excluded subjects, denominator, scope, derivation, exclusion, empty,
  loading, failed, stale, blocked, and unsupported text follows SC9
  and the approved FA/EN copy system; no parallel synonym,
  English-only label, or new hardcoded sentence carries channel
  meaning in one language only, and channel wording is reconciled
  through that one system. Technical values, method and engine names,
  addresses, URLs, units, and timestamps inside FA sentences are
  isolated with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  channel-bearing subject names its subject, channel kind, channel,
  from-channel, to-channel, owner, consumer, verification rule, state,
  scope, derivation, position, denominator, and freshness in words and
  never by colour, glyph, numeral, label, ring, or bold weight alone,
  and any action inside or beside a channel-bearing surface is a real
  control keeping the 32px fine-pointer and 44px touch floors. No
  channel option, subject, channel rule, derivation explanation,
  re-check path, or rollback path is reachable only by hover or
  `title`.

- **Size and survival are declared.** A channel-bearing subject wraps
  with its surface without clipping identity, subject, channel kind,
  channel, from-channel, to-channel, owner, consumer, candidate,
  generation, expiry, observed-at, verification rule, missing and
  excluded subjects, scope, exclusions, position, denominator,
  derivation, freshness, evidence gap, residual risk, and change, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating surface is a named variant
  with a keyboard-completed path to the full declaration, never an
  omitted row alone. In forced-colors, identity and state survive in
  system colours and words; under reduced-motion, a channel-bearing
  word still updates in words without moving content, replaying
  checks, or implying agreement that is not published.

## 4. Proposal gate

Every channel change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a channel label alone, a
select alone, a stable badge alone, a qualitative claim, an empty
state, or direct labelling cannot carry the meaning as well; the
channel identity, subject, channel kind, channel, from-channel,
to-channel, release family, owner, consumer, candidate, generation,
expiry, observed-at, derivation, inclusions, exclusions, verification,
stability consequence, freshness, evidence gap, residual risk, and
change, and channel semantics as published by Backend, including what
happens on partial coverage, excluded subject, missing channel,
unsupported condition, stale evidence, open-ended exposure, switch,
rollback, and re-verification and when the state takes effect; the
variant and its presentation pattern and undeclared, checking,
available, unavailable, empty, stale, unknown, loading, blocked,
legacy, unsupported, selected, current, switch-available, switching,
switched, partial, and failed rule; the surfaces and sections
affected; the channel and call-site count counted on merged `dev`
before the change, script-injected markup included; wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing channel to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Channel proof, every change

Proof is per surface, never per channel state in isolation, in FA and
EN, light and dark.

- Every channel state actually takes effect with its declared variant
  and semantics: the declared identity, subject, channel kind, channel,
  from-channel, to-channel, owner, consumer, candidate and verification
  rule, missing and excluded subjects, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change are present at that call site, completed in the rendered
  layout, not assumed from the control name.

- The state is announced with its subject and state; subject, channel
  kind, channel, from-channel, to-channel, owner, consumer,
  verification rule, undeclared, checking, available, unavailable,
  empty, stale, unknown, loading, blocked, legacy, unsupported,
  selected, current, switch-available, switching, switched, partial,
  and failed read in words, and empty, loading, and failed states are
  named, never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside an
  available lane, an empty lane beside an available lane, every subject
  covered, exactly one subject excluded, exactly one verification rule
  unmeasured, zero subjects, exactly one subject, two lanes offered
  from one predecessor, a legacy lane beside a signed lane, a subject
  excluded after verification, a value at its denominator bound, one
  subject beyond a stated cap, a partial scope beside a complete
  scope, an excluded subject beside a completed account, a stale
  selection beside the previous account, channel label beside a
  completed check, a select beside a channel account, FA beside EN, a
  fallback claim beside an observed run, an unsupported condition
  beside a supported condition, a copied account beside the rendered
  account, subjects expected but none covered, a subject added while
  channel checks, monitoring off beside a covered subject, a manual
  re-check beside an automatic check, an upgrade beside a channel
  switch, a downgrade beside a channel switch, a traffic channel beside
  a release channel, a beta lane beside a stable/dev pair, and across
  a re-check render the declared state, verdict, and label, a channel
  claim follows exactly the declared rule, a partial account names
  every missing subject or condition, confirmation expiry rolls back
  in words, a failed read names which part of the account still stands,
  and one channel account keeps one channel verification wherever it is
  compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, channel
  kind, channel, from-channel, to-channel, owner, consumer, candidate,
  generation, expiry, observed-at, verification rule, missing and
  excluded subjects, scope, exclusions, position, denominator,
  derivation, freshness, evidence gap, residual risk, and change, or
  action control is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the channel state;
  removing colour, badge, label, glyph, and bold styling loses no
  information.

- Focus preserves update and re-render; channel controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a channel change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, channel-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never channel acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the channel call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared channel treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; channel never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same channel accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Channel state and empty
  text follow the same rule; no channel or state word is baked into
  markup in one language only, and existing channel wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Channel
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No channel change waives either gate; a
  destructive action beside a channel-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no channel label
  calls an account current, stale, online, or offline from an invented
  comparison, no bulk-selection channel pattern is introduced under
  D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual channel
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

Unlike denominators are never added, averaged, or turned into one
channel score. A channel change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
channel, owner, consumer, candidate, generation, expiry, observed-at,
derivation, inclusions, exclusions, verification, freshness, evidence
gap, residual risk, and change, and identity in words, C4 channel
state, consequence, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and refusal and identity, channel
state and named states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries signed-label-map,
panel-select, legacy-toast, classifier-relationship, agent-card-pair,
core-repo-mode, and traffic-toggle dialects with no declared identity,
subject, channel kind, channel, from-channel, to-channel, release
family, owner, consumer, candidate, generation, expiry, observed-at,
derivation, inclusions, exclusions, verification, stability
consequence, freshness, evidence gap, residual risk, and change, a
channel word shared between a label map, a select, a toast, a
classifier, a card pair, a repo mode, and a traffic toggle, values
carried without their candidate, generation, expiry, or verification,
excluded subjects with no place beside the channel subject, and
channel carried only by labels, selects, toasts, classifiers, cards,
mode buttons, and toggles, with undeclared, checking, available,
unavailable, empty, stale, unknown, loading, blocked, legacy,
unsupported, selected, current, switch-available, switching, switched,
partial, and failed collapsed into labels, numerals, dashes, absence,
or swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CHL1 | Manager verdict adopting this channel process | Manager, UI/UX |
| CHL2 | One channel family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CHL3 | Identity, subject, channel kind, channel, from-channel, to-channel, release family, owner, consumer, candidate, generation, expiry, observed-at, derivation, inclusions, exclusions, verification, stability consequence, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| CHL4 | Subject identity and channel in words beside the channel-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| CHL5 | Undeclared, checking, available, unavailable, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, switch-available, switching, switched, partial, and failed channel states named | Frontend #2, Backend |
| CHL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CHL7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| CHL8 | Channel labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CHL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CHL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next channel, downgrade, upgrade, version, snapshot,
archive, repository, registry, catalog, inventory, manifest, artifact,
source, provider, origin, downstream, upstream, relay, hop, chain,
sequence, ordering, duplicate, retransmission, goodput, benchmark,
diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability, uptime,
downtime, agent-status, or tunnel-alerting change so variant, identity,
subject, channel kind, channel, from-channel, to-channel, release
family, owner, consumer, candidate, generation, expiry, observed-at,
derivation, inclusions, exclusions, verification, stability
consequence, freshness, evidence gap, residual risk, and change apply
from the start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
