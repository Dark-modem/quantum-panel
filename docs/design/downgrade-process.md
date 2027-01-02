# Downgrade process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (downgrade presentation, naming, variants,
identity, subject, downgrade kind, from-version, to-version, channel and
release family, owner, consumer, artifact, verification, compatibility,
data and configuration migration, inclusions, exclusions, downtime,
re-upgrade path, observed-at, derivation, freshness, evidence gap,
residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs downgrade itself: one published, governed account
of the named move of one named subject to a strictly older version,
naming identity, subject, downgrade kind, from-version, to-version,
channel and release family, owner, consumer, artifact, verification,
compatibility, data and configuration migration, inclusions, exclusions,
downtime, re-upgrade path, observed-at, derivation, freshness, evidence
gap, residual risk, and change. An older version number was not proof of
a downgrade, a specific-version select was not proof its target is older,
an install button was not proof of its consequence, a rollback banner was
not proof a downgrade was chosen, a channel switch was not a downgrade,
an upgrade was not a downgrade, a reinstall of the same version was not
a downgrade, and silence, delay, repeated attempts, or an unverified
override never prove downgrade is undeclared, checking, available,
already-oldest, same-version, channel-switch, upgrade, unverified,
installing, restarting, completed, re-upgraded, partial, failed, stale,
unknown, loading, empty, blocked, legacy, or unsupported, or absent by
themselves; that judgement is published, never assumed. It changes no
surface, implements nothing, declares no downgrade account, and claims no
sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts. Downgrade is distinct from generic update,
upgrade, channel switch, reinstall, repair, rollback, restart,
reconnect, version, release, snapshot, backup, restore, archive, export,
download, upload, artifact, repository, registry, catalog, inventory,
manifest, source, provider, origin, upstream, and downstream
relationships, relay or hop, chain or sequence, ordering, duplicate or
retransmission handling, packet loss, goodput, throughput, traffic,
usage, billable, wire, payload, overhead, ping, latency, jitter, probe,
diagnostics, benchmark, health, unknown, stale, empty, evaluation,
acceptance, sign-off, recommendation, apply, switch, failover, fix, sync,
and dash, zero, or badge presentation. A credential value is never
downgrade text: only a published credential status, source, and
destination may be named, and no token, secret, password, or private key
is ever rendered or copied to prove a downgrade can be fetched.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Downgrade presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared downgrade treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Downgrade identity, subject, downgrade kind, from-version, to-version, channel and release family, owner, consumer, artifact, verification, compatibility, data and configuration migration, inclusions, exclusions, downtime, re-upgrade path, observed-at, derivation, freshness, evidence gap, residual risk, and change, and downgrade semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a downgrade account on its own say-so, and no owner
treats another owner's silence as proof downgrade is undeclared,
checking, available, already-oldest, same-version, channel-switch,
upgrade, unverified, installing, restarting, completed, re-upgraded,
partial, failed, stale, unknown, loading, empty, blocked, legacy, or
unsupported. QA only verifies and does not own a fix. UI/UX does not
implement panel code unless a manager task explicitly expands scope.
Backend publishes identity, subject, downgrade kind, from-version,
to-version, channel and release family, owner, consumer, artifact,
verification, compatibility, data and configuration migration,
inclusions, exclusions, downtime, re-upgrade path, observed-at,
derivation, freshness, evidence gap, residual risk, and change rules;
UI/UX states how undeclared, checking, available, already-oldest,
same-version, channel-switch, upgrade, unverified, installing,
restarting, completed, re-upgraded, partial, failed, stale, unknown,
loading, empty, blocked, legacy, and unsupported downgrade states are
presented, named, and reached. Neither may invent the other's half:
presentation never states a downgrade, owner, artifact, observed-at, or
compatibility rule Backend did not publish, and no surface presents a
hint, count, label, chip, or comment as governed downgrade in a way
another surface contradicts. A secret beside a downgrade-bearing surface
is never downgrade text, and no credential, token, or private key is
ever rendered or copied to prove downgrade. DevOps owns release, server,
credential, and server-token matters; Backend owns downgrade semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Downgrade on merged `dev` today

No governed downgrade component ships, and whether downgrade means a
specific-version install, a relationship the classifier cannot name, an
automatic rollback after a failed start, a manual agent version typed
into a form, an older core the repository chip hides, or a peer server
left behind is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files checked on
merged `dev`, standalone `downgrade` appears once, `upgrade` 10 times,
`rollback` 22, `older` 24, `reinstall` once, `outdated` 27, `legacy`
107, `version` 293, `update` 193, and `channel` 147, while بازگشت به
نسخه appears once, نسخه‌ی قبل 4 times, قدیمی‌تر 5 times, تنزل zero
times, and `forced-colors` and `aria-keyshortcuts` appear zero times.
No surface names identity, subject, downgrade kind, from-version,
to-version, channel and release family, owner, consumer, artifact,
verification, compatibility, data and configuration migration,
inclusions, exclusions, downtime, re-upgrade path, observed-at,
derivation, freshness, evidence gap, residual risk, and change together
beside the subject.

The specific-version installer is the first dialect, downgrade as a
select. It honestly labels itself for going back to an older release,
warns to install the same version on the other server too, disables its
button while the installed version is chosen, lists each release with
its date and marks the installed one, and its confirmation names the
target, the version it replaces, that it installs even when older, that
only the panel restarts, and that tunnels keep running
(`index.html:3238-3245`; `app.js:5230-5244`, `5410-5417`), and FA names
it نصب نسخه‌ی مشخص (بازگشت به نسخه‌ی قبل) (`i18n-fa.js:721`), but the
loader behind it is named `loadRollback`, the list also offers newer
releases so the same control silently serves upgrade and downgrade, and
channel and family crossing, artifact verification, compatibility, data
and configuration migration, exclusions, re-upgrade path, observed-at,
and evidence gap beside the selected version are absent, so a select
and a hint stand in for a downgrade account.

The version classifier is the second dialect, downgrade as an unnamed
relationship. It honestly separates a verified same-family upgrade from
a stable switch, a development switch, an unverified relationship whose
action stays disabled, and up-to-date or check-failed, and its comment
explains that family ranking can make a newer development build read as
an update over an older stable release (`app.js:4868-4907`), but it has
no downgrade state at all: a latest release older than the running build
collapses into none, a switch to stable may in fact move backwards
without saying so, and from-version, to-version relation, compatibility,
migration, and residual risk beside the verdict are never named, so a
classification with no word for backwards stands in for a downgrade
account.

The automatic rollback banner is the third dialect, downgrade as a
rescue. It honestly says which version did not start, that the panel
went back to the current version by itself, and to see the Logs tab
before trying again, and the update review promises configuration kept
untouched, the previous binary kept for rollback, and automatic restore
on systemd servers (`app.js:5086-5091`, `5298-5299`), but a chosen
downgrade and an automatic rescue share the rollback name, the systemd
boundary is named only inside the review, and identity, owner, consumer,
artifact, verification, migration consequence, observed-at, and what
trying again would re-attempt are absent beside the banner, so a rescue
sentence stands in for a downgrade account.

The agent manual form is the fourth dialect, downgrade as a typed
version. It honestly prefills the agent's current version, names the
agent beside it in `<bdi>`, keeps manual version-plus-https-URL entry a
separate deliberate action, and reports failure in words
(`meshtabs.js:3496-3540`), but any version may be typed, older included,
under an upgrade-arrow icon and an update label, with no relation
classification beside the field, no compatibility or migration
consequence, no downtime or re-upgrade path, and no observed-at or
freshness, so a form that can move an agent backwards never says
downgrade and an icon stands in for an account.

The core repository chip is the fifth dialect, downgrade as a dash. It
honestly names Newer in repo with the newer version in `<bdi>` and
explains in a `title` that a newer version is added from the artifact
store (`app.js:13641-13684`), but its own comment states that equal,
older, and unknown all render as a dash, so a stored core newer than the
repository, an exact match, and an unanswerable comparison share one
glyph, and which version a downgrade would return to, channel and
family, artifact identity, verification, compatibility, owner, consumer,
observed-at, and exclusions are absent, so a dash stands in for a
downgrade account and the explanation is reachable only by hover.

The peer-version row is the sixth dialect, downgrade as a parity debt.
It honestly distinguishes not reachable, same with an ok badge, and
different with a warning to update both servers, naming the other
server's version in `<bdi>` (`app.js:5216-5228`), but a peer reporting
no version is labelled an older version, different never says which
side is older or whether parity is restored by upgrading the peer or
downgrading this server, and owner, consumer, compatibility, migration,
observed-at, and freshness beside the badge are absent, so a parity
badge stands in for a downgrade account.

## 3. The downgrade contract

- **Downgrade must earn its authority.** Downgrade is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, downgrade kind, from-version, to-version, channel
  and release family, owner, consumer, artifact, verification,
  compatibility, data and configuration migration, inclusions,
  exclusions, downtime, re-upgrade path, observed-at, derivation,
  freshness, evidence gap, residual risk, and change rules, and a
  manager verdict records why that variant, rather than a downgrade
  label alone, a badge alone, a count value alone, a qualitative claim,
  an empty state, or direct labelling, carries the meaning. Presentation
  never creates a downgrade rule, or completion claim, and never derives
  downgrade from one label, URL, badge, count, or version.

- **No silent downgrade or upgrade.** A downgrade label is never dressed
  as a governed account, a catalogue position is never dressed as
  downgrade identity, a filename is never dressed as verified artifact,
  an ok badge is never dressed as each subject completed, an
  incompatible subject is never dressed as completed, a conditional
  downgrade is never dressed as always available, a partial list is
  never dressed as the whole denominator, a legacy downgrade is never
  dressed as freshly completed, and a stale check is never dressed as
  completed by adjacency. Presenting a fallback claim as an observed
  check, silence as undeclared, a loading read as completed, a neighbour
  subject's downgrade as this subject's downgrade, and a copied list as
  completed are forbidden.

- **One family, named variants.** Every downgrade variant is declared as
  one of: available account (identity, subject, downgrade kind,
  from-version, strictly older to-version, channel and family, owner,
  consumer, artifact and verification rule, incompatible and excluded
  subjects, migration consequence, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change and observed-at named); installing account (identity, subject,
  phase reached so far, subjects completed and re-upgraded so far, and
  completion rule named, never final by adjacency); undeclared account
  (examined subject, candidate channels, and why no downgrade governs
  them named); channel-switch account (from-channel, to-channel, family
  crossing, and stability consequence named, never a downgrade);
  upgrade account (from-version, newer to-version, compatibility
  consequence, and rollback named, never a downgrade); same-version
  account (reinstall consequence named, never a downgrade); rescue
  account (failed version, restored version, trigger, and boundary
  named, never a chosen downgrade); partial account (covered and
  missing subjects or scope named); fallback account (downgrade
  mechanism, artifact and verification rule, and unrun boundary named,
  never an observed check); historical account (identity, observed-at,
  age, subject, from-version, to-version, derivation, and read-only
  boundary named); entry or empty state (which account would appear and
  why none does named); applied consequence (before-account identity,
  change applied, after-account identity, and re-upgrade named, never
  the downgrade account itself); or copied or exported account
  (language, redaction rule, identity, and completeness named). Each
  variant states subject, downgrade kind, from-version, to-version,
  owner, consumer, artifact and verification rule, missing and
  incompatible subjects, scope, derivation, exclusions, position,
  denominator, freshness, and change beside the subject.

- **Undeclared, checking, available, already-oldest, same-version,
  channel-switch, upgrade, unverified, installing, restarting,
  completed, re-upgraded, partial, failed, stale, unknown, loading,
  empty, blocked, legacy, and unsupported are distinct facts.** No
  downgrade declared, a check in progress, an older target available, no
  older target, a reinstall of the running version, a move across
  channels, a move to a newer version, a relationship that cannot be
  verified, an install in progress, a restart in progress, a completed
  move, a move undone by re-upgrade, a deliberately partial move,
  incomplete coverage, a move that failed, an old account, a question
  presently unanswerable, a read still in flight, no account loaded, an
  account prevented by a named blocker, a legacy downgrade path, and a
  subject with no downgrade mechanism never share one dash, zero, badge,
  label, glyph, or sentence. A state that cannot be returned is named
  unreturned with its owner and next step, never rounded up to completed
  or already-oldest.

- **Identity survives comparison.** One downgrade account keeps one
  declared identity, subject, downgrade kind, from-version, to-version,
  owner, consumer, artifact, observed-at, derivation, inclusions,
  exclusions, verification, missing and incompatible subjects, scope,
  position, denominator, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a fallback claim beside
  an observed run, and a copied account beside the rendered account name
  whether they are one account continued, several accounts, or a
  re-check after new evidence, never an account whose downgrade,
  verification rules, scope, or denominator silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  downgrade value names downgrade, owner, consumer, artifact,
  observed-at, derivation, inclusions, exclusions, verification, missing
  and incompatible subjects, scope, position, denominator, and what was
  excluded: subjects not taken, subjects outside the scope, subjects
  beyond a stated cap, legacy subjects, and subjects the downgrade never
  reported. Position declares its denominator and whether it counts from
  the first shown subject or the first subject overall; a count without
  its denominator is a claim, and an ok badge without its verification
  rule is not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  downgrade, owner, consumer, artifact, observed-at, derivation,
  inclusions, exclusions, verification, missing and incompatible
  subjects, scope, position, denominator, freshness, evidence gap,
  residual risk, and change is named in words and never a bare dash,
  supplied zero, hidden denominator, absent row, swallowed read, or
  label that quietly absorbed the gap. Subjects expected but missing,
  verification rules expected but unsupported, and history expected but
  none recorded are part of the account, and the retry or re-check path
  is named without leaving a stale check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, downgrade kind, from-version,
  to-version, owner, consumer, verification rule, state, artifact or
  observed-at, missing and incompatible subjects, scope, derivation,
  position, denominator, freshness, and actions completed, and
  dashboard, agent, topology, tunnel, core, and benchmark surfaces do
  not each invent a downgrade dialect. A surface with subject,
  downgrade, verification rule, denominator, and scope in words is never
  replaced by a label alone on one surface, a feed row alone on a
  second, and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, downgrade
  added or removed, artifact-and-verification-rule change, observed-at
  change, downgrade change, scope change, derivation change, exclusion
  change, back navigation that reopens a downgrade, reset, or removal is
  a separate, named change with before and after identities, what
  evidence it preserves, what it withdraws, and how re-upgrade or
  re-verification works. A manual re-check control, where one exists, is
  named as manual, names its subject, downgrade, verification rule,
  scope, and denominator before it runs, and never silently spends a
  confirmation window, starts a sync, or replaces the previous account
  without naming the replacement.

- **Copy follows one system.** Downgrade state, subject, downgrade kind,
  from-version, to-version, owner, consumer, artifact, observed-at,
  verification rule, missing and incompatible subjects, denominator,
  scope, derivation, exclusion, empty, loading, failed, stale, blocked,
  and unsupported text follows SC9 and the approved FA/EN copy system;
  no parallel synonym, English-only label, or new hardcoded sentence
  carries downgrade meaning in one language only, and downgrade wording
  is reconciled through that one system. Technical values, method and
  engine names, addresses, URLs, units, and timestamps inside FA
  sentences are isolated with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  downgrade-bearing subject names its subject, downgrade kind,
  from-version, to-version, owner, consumer, verification rule, state,
  downgrade, scope, derivation, position, denominator, and freshness in
  words and never by colour, glyph, numeral, label, ring, or bold weight
  alone, and any action inside or beside a downgrade-bearing surface is
  a real control keeping the 32px fine-pointer and 44px touch floors. No
  downgrade option, subject, downgrade rule, derivation explanation,
  re-check path, or re-upgrade path is reachable only by hover or
  `title`.

- **Size and survival are declared.** A downgrade-bearing subject wraps
  with its surface without clipping identity, subject, downgrade kind,
  from-version, to-version, owner, consumer, artifact, observed-at,
  verification rule, missing and incompatible subjects, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll, and a
  truncating surface is a named variant with a keyboard-completed path
  to the full declaration, never an omitted row alone. In
  forced-colors, identity and state survive in system colours and words;
  under reduced-motion, a downgrade-bearing word still updates in words
  without moving content, replaying checks, or implying agreement that
  is not published.

## 4. Proposal gate

Every downgrade change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a downgrade label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the downgrade
identity, subject, downgrade kind, from-version, to-version, channel and
release family, owner, consumer, artifact, verification, compatibility,
data and configuration migration, inclusions, exclusions, downtime,
re-upgrade path, observed-at, derivation, freshness, evidence gap,
residual risk, and change, and downgrade semantics as published by
Backend, including what happens on partial coverage, incompatible
subject, missing downgrade, unsupported condition, stale evidence,
open-ended exposure, sync, re-upgrade, and re-verification and when the
state takes effect; the variant and its presentation pattern and
undeclared, checking, available, already-oldest, same-version,
channel-switch, upgrade, unverified, installing, restarting, completed,
re-upgraded, partial, failed, stale, unknown, loading, empty, blocked,
legacy, and unsupported rule; the surfaces and sections affected; the
downgrade and call-site count counted on merged `dev` before the change,
script-injected markup included; wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing downgrade to
fake a declared account, hide an incompatible subject, overwrite an
account silently, spend a confirmation window silently, declare
agreement without its evidence path, or carry state is forbidden. No
data, state, rule, or effect is invented here; an unreturned account
stays unbuilt. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Downgrade proof, every change

Proof is per surface, never per downgrade state in isolation, in FA and
EN, light and dark.

- Every downgrade state actually takes effect with its declared variant
  and semantics: the declared identity, subject, downgrade kind,
  from-version, to-version, owner, consumer, artifact and verification
  rule, missing and incompatible subjects, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change are present at that call site, completed in the rendered
  layout, not assumed from the control name.

- The state is announced with its subject and state; subject, downgrade
  kind, from-version, to-version, owner, consumer, verification rule,
  undeclared, checking, available, already-oldest, same-version,
  channel-switch, upgrade, unverified, installing, restarting,
  completed, re-upgraded, partial, failed, stale, unknown, loading,
  empty, blocked, legacy, and unsupported read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator, or a
  silently swallowed read.

- Boundary cases are proven at the boundary: no account beside an
  available target, an already-oldest subject beside an available
  target, every subject completed, exactly one subject incompatible,
  exactly one verification rule unmeasured, zero subjects, exactly one
  subject, two channels offered from one predecessor, a channel switch
  beside a verified downgrade, a subject incompatible after
  verification, a value at its denominator bound, one subject beyond a
  stated cap, a partial scope beside a complete scope, an incompatible
  subject beside a completed account, a stale account beside the
  previous account, downgrade label beside a completed check, a URL
  beside a downgrade account, FA beside EN, a fallback claim beside an
  observed run, an unsupported condition beside a supported condition, a
  copied account beside the rendered account, subjects expected but none
  completed, a subject added while downgrade checks, monitoring off
  beside a completed subject, a manual re-check beside an automatic
  check, an upgrade beside a downgrade, a same-version reinstall beside
  a downgrade, a rescue rollback beside a chosen downgrade, a peer left
  behind beside a parity badge, and across a re-check render the
  declared state, verdict, and label, a downgrade claim follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one downgrade
  account keeps one downgrade verification wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, downgrade
  kind, from-version, to-version, owner, consumer, artifact, observed-at,
  verification rule, missing and incompatible subjects, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the 32/44
  floors.

- Subject identity and state read from words beside the downgrade state;
  removing colour, badge, label, glyph, and bold styling loses no
  information.

- Focus preserves update and re-render; downgrade controls are completed
  by keyboard with effect announced, a destructive removal confirms with
  focus on Cancel, and a downgrade change never strands focus or removes
  its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, downgrade-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
downgrade acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the downgrade call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared downgrade treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; downgrade never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager
   gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same downgrade accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Downgrade state and empty
  text follow the same rule; no downgrade or state word is baked into
  markup in one language only, and existing downgrade wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Downgrade
  for a subject inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a decision, not
  an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No downgrade change waives either gate; a
  destructive action beside a downgrade-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no downgrade label
  calls an account completed, stale, online, or offline from an invented
  comparison, no bulk-selection downgrade pattern is introduced under
  D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual downgrade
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
downgrade score. A downgrade change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
downgrade, owner, consumer, artifact, observed-at, derivation,
inclusions, exclusions, verification, freshness, evidence gap, residual
risk, and change, and identity in words, C4 downgrade state,
consequence, and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and refusal and identity, downgrade
state and named states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries specific-version-select,
unnamed-classifier, rescue-banner, typed-agent-version,
repository-dash, and parity-badge dialects with no declared identity,
subject, downgrade kind, from-version, to-version, channel and release
family, owner, consumer, artifact, verification, compatibility, data and
configuration migration, inclusions, exclusions, downtime, re-upgrade
path, observed-at, derivation, freshness, evidence gap, residual risk,
and change, a downgrade word shared between a select hint, a classifier
with no backwards state, a rollback banner, an upgrade icon, a dash, and
a parity badge, values carried without their from-version, artifact,
observed-at, or verification, incompatible and excluded subjects with no
place beside the downgrade subject, and downgrade carried only by
selects, hints, banners, icons, dashes, and badges, with undeclared,
checking, available, already-oldest, same-version, channel-switch,
upgrade, unverified, installing, restarting, completed, re-upgraded,
partial, failed, stale, unknown, loading, empty, blocked, legacy, and
unsupported collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DWG1 | Manager verdict adopting this downgrade process | Manager, UI/UX |
| DWG2 | One downgrade family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DWG3 | Identity, subject, downgrade kind, from-version, to-version, channel and release family, owner, consumer, artifact, verification, compatibility, data and configuration migration, inclusions, exclusions, downtime, re-upgrade path, observed-at, derivation, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| DWG4 | Subject identity and downgrade in words beside the downgrade-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| DWG5 | Undeclared, checking, available, already-oldest, same-version, channel-switch, upgrade, unverified, installing, restarting, completed, re-upgraded, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported downgrade states named | Frontend #2, Backend |
| DWG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DWG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DWG8 | Downgrade labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DWG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DWG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next downgrade, upgrade, version, snapshot, archive,
repository, registry, catalog, inventory, manifest, artifact, source,
provider, origin, downstream, upstream, relay, hop, chain, sequence,
ordering, duplicate, retransmission, goodput, benchmark, diagnostics,
ping, packet-loss, latency, jitter, speed, rate, throughput, traffic,
usage, billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, downgrade kind,
from-version, to-version, channel and release family, owner, consumer,
artifact, verification, compatibility, data and configuration migration,
inclusions, exclusions, downtime, re-upgrade path, observed-at,
derivation, freshness, evidence gap, residual risk, and change apply from
the start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
