# Release process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (release presentation, naming,
variants, identity/subject/version/channel/publisher/published-at/
notes/asset/verification/compatibility/eligibility/supersession/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs a release itself: one
published, governed artefact offering for a named subject — for
example a stable panel release offered to this server, a
development prerelease offered on the dev channel, an agent
release offered to a named agent, or a signed core release asset
offered for a named engine and architecture. It carries a
published identity, subject, version and tag, channel,
stable-versus-prerelease standing, publisher and source
repository, published-at time, release notes, the asset or
artefact offered, signature and checksum verification state,
compatibility and eligibility, what remains installed, cache age
and freshness, exclusions, the apply and rollback path,
supersession or withdrawal standing, evidence gaps, the clock
and source, residual risk, and how the release is superseded,
withdrawn, expires from cache, or closes. It is distinct from a
version, the number or label rather than the published offering;
from an update or upgrade, the act of moving rather than the
artefact offered; from a channel, the stream a release is
offered on rather than the release; from a build, what was
compiled rather than what was published; from a tag, a name
pointing at a commit rather than a governed offering; from
release notes, the account of changes rather than the release;
from a release gate, readiness to ship rather than an artefact
already published; from deployment or publishing, the act of
making available rather than the offering named; from rollback,
returning to an earlier release rather than the release itself;
from a downgrade or channel switch, a move the release may
require rather than its standing; from backup and restore,
copies of state rather than published artefacts; from a
credential or token, access to a private release repository
rather than a release; from the focus-trap `release()` that
frees a modal, a code mechanism rather than an offering; from
releasing a suppression, hold, or stay, dispatch or effect
restored rather than an artefact published; from unknown, a
question the release state was expected to answer but presently
cannot; from healthy, degraded, down, offline, disabled,
revoked, and not installed, subject states a release must never
imitate; from loading, failed, empty, and stale reads; from no
data, no samples, and unreported, missing inputs that may or
may not mean a release exists; and from a dash, zero, blank, or
hidden row, renderings that state no offering. Release
presentation governs the offering itself: identity, subject,
version, channel, publisher, published-at, notes, asset,
verification, compatibility, eligibility, what remains
installed, cache age, exclusions, evidence gaps, residual risk,
and closure. A version label was not a governed release, a
channel select was not proof a signed asset exists for this
target, release notes were not verification, no releases listed
was not necessarily nothing published, an update-available
badge was not necessarily an eligible release, a name beside a
subject was not necessarily a release, and silence, delay,
repeated attempts, or an unverified override never prove a
release is available, current, verified, eligible, superseded,
or withdrawn by themselves; that judgement is published, never
assumed, and a release is never dressed as healthy alone,
unknown alone, degraded alone, down alone, offline alone,
disabled alone, loading alone, failed alone, empty alone, stale
alone, zero alone, a prediction, recovery, or a cure. It
changes no surface, implements nothing, declares no release,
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
| Release presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared release treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Release identity, subject, version, channel, publisher, published-at, notes, asset, verification, compatibility, eligibility, supersession, withdrawal, exclusions, evidence gaps, residual risk, closure, and release semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a release on its own say-so, and no owner
treats another owner's silence as proof a release is available,
verified, or eligible. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, version, channel, publisher, published-at, notes,
asset, verification, compatibility, eligibility, supersession,
withdrawal, exclusions, evidence gaps, residual, and closure
rules; DevOps owns the release, server, credential, and
server-token matters behind publishing and applying; UI/UX
states how available, current, newer, older, prerelease,
withdrawn, unverified, unknown, loading, failed, empty, and
stale are presented, named, and reached. Neither may invent
another's half: release presentation never states a version,
channel standing, verification result, or eligibility Backend
did not publish, and no surface presents a version label, a
channel select, release notes, or an empty release list as a
governed release in a way another surface contradicts. A secret
beside a release-bearing surface is never release text, and no
credential, token, private key, or webhook secret is ever
rendered to prove a release exists; the GitHub release-access
token is access, never the release.

## 2. Release on merged `dev` today

No release component ships, and whether an offering is a
governed release, a version label, a channel preference, a
cached answer, or an artefact for another target is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `release` appears 173 times, `prerelease` 11,
`version` 338, `update` 358, `upgrade` 17, `rollback` 45,
`deploy` 8, `publish` 29, `latest` 96, `stable` 95, and
`channel` 297, while `released`, `releasing`, `pre-release`,
`changelog`, `suppression`, `suppressed`, `forced-colors`,
`aria-keyshortcuts`, `escalat`, `responder`, `on-call`,
`cooldown`, and `firing` appear zero times. The near words that
do appear mean something else: `release()` frees a modal focus
trap (`app.js:161`, `176`, `258`), a version is a number, and a
channel is a stream. Whether a quiet surface means no release
published, none eligible for this target, a cached answer, a
fetch that failed, or access not connected is carried by
adjacency and a local label, and no surface names identity,
subject, version, channel, publisher, published-at, notes,
asset, verification, compatibility, eligibility, what remains
installed, cache age, exclusions, evidence gaps, residual risk,
and closure together beside the subject.

The panel update and channel card is the first dialect, an
offering claimed in full for a version comparison and no
release record stated at all. Copy honestly invites review of
the installed version, releases, and update safety
(`index.html:3156-3157`, `app.js:1242`), honestly names an
available stable release (`index.html:3170`, `app.js:1245`),
honestly warns the stable release may carry a lower version
number than a development build and switching may replace newer
development changes (`index.html:3176`, `app.js:1247`,
`4926-4927`), and honestly offers stable and dev channels with
a dev warning that test builds may break and are not for
production tunnels (`index.html:3232-3236`). Yet no surface
names the release identity, publisher, published-at time, asset
for this target, verification state, and supersession standing
together, so a channel preference and a version comparison read
as the whole release vocabulary. Those local renderings are
existing presentation, never a release record invented here;
publisher, verification, and eligibility remain Backend and
DevOps facts.

Release notes and specific-version install are the second
dialect, an account of changes claimed in full and the artefact
left unstated. Notes honestly render as escaped Markdown with
version, date, and a first-line summary (`app.js:4848`,
`5200-5210`), honestly read No release notes available when
none stand (`index.html:3226-3228`, `app.js:1252-1253`), a
specific version is honestly offered for going back to an older
release with the same version installed on the other server too
(`index.html:3238-3242`, `app.js:1256`), and FA honestly renders
the same account (`i18n-fa.js:2381-2386`). Yet no surface names
whether the noted release carries a signed asset for this
target, whether it was withdrawn after the notes were cached,
or which release superseded it, so prose about a release reads
as proof the artefact stands ready.

Core and engine release availability is the third dialect, a
badge claimed in full and the offering behind it left implied.
A core honestly reads Release available or No release available
beside its state (`app.js:12952-12965`), the card honestly says
the panel downloads, verifies, and stores the signed release
asset from the repo (`app.js:13719`, `i18n-fa.js:3695`), a
release channel select honestly stands beside the engine
(`app.js:13843-13851`), and a tunnel honestly uses its own copy
of the official Xray-core release checked by checksum
(`app.js:6957`). Yet no surface names publisher, published-at,
channel standing, architecture match, and withdrawal together
beside the badge, so availability reads as eligibility and a
release for another target is indistinguishable from one this
subject may install.

GitHub release access, cache, and unknown are the fourth
dialect, access and freshness merged with existence. Copy
honestly names GitHub release access and connecting a private
release repository (`index.html:3202-3203`, `app.js:1230-1231`),
honestly says release information is cached for up to ten
minutes and checking again asks GitHub for fresh data at most
once every thirty seconds (`index.html:3181`, `app.js:1251`),
honestly reads Unknown: the release could not be fetched when
the fetch fails (`app.js:5154-5156`), and honestly refuses a
stale selection, an unavailable channel, and no signed release
for this target in the selected channel in separate words
(`app.js:4809-4811`). Yet no surface separates no release
published from none fetched, none eligible, and access not
connected beside the subject, so silence reads as absence and
one summary reads as every release account at once.

## 3. The release contract

- **Release must earn its publisher.** A release is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, version and tag, channel,
  stable-versus-prerelease standing, publisher and source
  repository, published-at time, notes, asset, signature and
  checksum verification, compatibility, eligibility, what
  remains installed, cache age, apply and rollback path,
  supersession or withdrawal standing, exclusions, evidence
  gaps, residual risk, and closure rules, and a manager verdict
  records why that variant, rather than a version label, a
  channel select, release notes, an empty state, or direct
  labelling, carries the meaning. Release presentation never
  creates a version, channel standing, verification result, or
  eligibility Backend did not publish, never declares a release
  from one label, badge, silence, delay, or repeated attempts,
  never extends one release account to a neighbouring agent,
  engine, architecture, channel, or record, never substitutes
  for a heading, caption, or empty state, and operational status
  is never carried by a silent push or refresh alone. Presenting
  a cached answer as a current release, no releases listed as
  its publication account, silence as verification, a loading
  account as already available, no record as zero or full
  coverage, and a subject with a release offered as healthy are
  forbidden.
- **One family, named variants, declared semantics.** A release
  is exactly one of: panel release (published offering for the
  panel itself, with channel, restart consequence, and rollback
  declared apart); agent release (published offering for a named
  agent, with reported-versus-running version declared apart);
  core or engine release (published offering for a named engine
  and architecture, with signed asset and not-installed declared
  apart); tunnel-component release (published offering for a
  named tunnel component, with checksum and own-copy standing
  declared apart); prerelease, declared as such (published
  offering whose standing may break, never dressed as stable);
  withdrawn release, declared as such (published once, no longer
  offered, reason named); not eligible, declared as such
  (release present, this subject may not apply it, reason
  named); or no release, declared as such (no offering for the
  subject, in words). Each variant states its subject, version,
  channel, publisher, published-at, asset, verification, and
  closure in the same declaration and is never a second badge,
  count, or refresh button in release clothing.
- **Available, current, newer, older, prerelease, withdrawn,
  unverified, unknown, loading, failed, empty, and stale are
  eleven facts.** An offering ready to apply, the release
  already installed, a strictly newer offering, an older offering
  reached by downgrade or channel switch, a prerelease standing,
  an offering withdrawn, an asset whose verification has not
  passed, a question presently unanswerable, a read still in
  flight, a read that ended in error, a successful read that
  found nothing, and an old cached answer of known age are each
  named in words and never collapsed into one dash, zero, pill,
  dot, toast, or absence. Planned, unplanned, excluded, partial,
  total, queued, waiting, remaining, shared, unreported, and
  unread are distinct further facts, a release is never dressed
  as safe or as healthy without the published record, and a
  release never masks degraded, down, cut, expired, revoked, or
  not-serving — those facts are named beside it, including an
  alert that was already open when the release was offered.
- **One offering, one release record.** The same offering keeps
  one declared subject, version, channel, publisher,
  published-at, asset, verification, compatibility, eligibility,
  and supersession standing on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. A release aggregate beside a subject judged not
  covered, an asset beside the release that offered it never
  named, a channel select beside its subject, and a subject
  named on one surface and reversed on another are forbidden
  without that declaration; `title` alone is never the release
  account. Repeated offerings state whether they are one release
  continued, several releases, or a supersession after a
  withdrawal, never a count whose rule is unstated.
- **Release is a Backend and DevOps fact, and says so.** A
  subject, version, channel, publisher, published-at, asset,
  verification, compatibility, and eligibility run on the exact
  Backend-published clock, samples, and criteria and the exact
  DevOps-published artefact, never on a browser timer, a toast
  arrival time, a string comparison of version labels, a source
  enum the browser maps to a friendlier word, or an unaccepted
  offer, and the surface names that basis — and what backing up,
  restoring, rolling back, reconnecting, starting, cancelling,
  purging, or deleting the subject does to the release record —
  in words where a release label could appear to contradict the
  evidence. Versions, channel standings, verification results,
  eligibility, and supersession rules are Backend and DevOps
  facts and are never decided by a browser percent, a list
  length, a chart rescale, or a refresh habit. A development
  build newer by channel is never reclassified as newer by
  stability, and a stable release with a lower version number is
  named as a switch that may replace newer development changes,
  never as a plain upgrade.
- **Release, loading, and failed are three states.** An
  unreported subject, version, channel, publisher, published-at,
  asset, verification, eligibility, exclusion, or evidence gap
  is named in words and never a bare dash, a hidden hint, an
  empty plan, a time the browser supplies, or a silently
  swallowed fetch; a failed release read names the failure,
  which part of the account still stands, and the retry, and
  never leaves a stale offering dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — panel surface with channel, restart,
  and rollback reachable, agent surface with reported-versus-
  running declared apart, engine surface with architecture and
  signed asset declared, or record surface with subject,
  evidence gap, and unreachable reachable — with its keyboard
  model stated once; the same offering never has a current
  record on one surface, merely stale on another, and absent on
  a third without a verdict recording why. Acting on a release
  state states whether it installs, switches channel, rolls
  back, bounds, closes, or deletes, what evidence it re-reads,
  and what stop and rollback do to the account, before the
  operator commits; a destructive install, downgrade, or channel
  switch confirms with focus on Cancel and names the release it
  applies and what it replaces. A manual install-now control,
  where one exists, is named as manual and its offering is never
  dressed as a condition already met. Applying a release that
  changes credentials, server tokens, or irreversible state
  without that confirmation and the Backend safety check is
  forbidden.
- **Release is a promise kept in words.** A subject, version,
  channel, publisher, published-at, asset, verification,
  eligibility, supersession, or closure rule is never changed
  without the old and new rules both named in words before the
  change, and past releases keep the rule they were published
  under; a partial rule names which subjects moved and which did
  not, an empty or invalid release field is uncovered in words,
  never parsed as no subject, full coverage, accepted, or a
  default, and a withdrawn, failed, expired, or closed release
  account is a named state, never a silent absence. A declared
  release state is part of the value: card, table, chart, list,
  and copied report carry one offering under one declared
  release record, and release presentation never turns an
  offering account into a verdict or a pending confirmation into
  a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, version, channel, publisher,
  published-at, asset, verification, compatibility, eligibility,
  and state; panel release names its subject, channel, and
  restart consequence, agent release its subject and
  reported-versus-running apart, engine release its subject,
  architecture, and signed asset apart, prerelease its standing
  apart from stable, withdrawn its reason apart, and a secret
  beside a release-bearing surface is never release text. A
  release is never auto-corrected by a decision; forcing a
  release declaration, install, or closure is a separate,
  confirmed operator action on the exact subject and account.
- **Type and colour come from tokens only.** Release text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Available, current, newer,
  older, prerelease, withdrawn, unverified, unknown, loading,
  failed, empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical release values stay one token isolated in
  `<bdi>` under Q4, subject and version words stay with them,
  and no mirroring reverses subject and channel, current and
  offered, before and after, publisher and asset, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by a
  release state.
- **Release keeps its identity and actions.** Each
  release-bearing subject or verdict names its subject in words,
  its version, channel, publisher, published-at, asset,
  verification, eligibility, and consequence are stated beside
  it and never by colour or glyph alone, and any action inside
  or beside a release-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No release
  option, subject, channel, or rollback path is reachable only
  by hover or `title`.
- **Size and survival are declared.** A release-bearing subject
  wraps with its surface without clipping subject, version,
  channel, publisher, published-at, notes, asset, verification,
  compatibility, eligibility, cache age, consequence, closure,
  or actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating release
  surface is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, release identity and state survive in system
  colours and words; under reduced-motion, a release-bearing
  word still updates in words without moving content or implying
  an account that has not been accepted.

## 4. Proposal gate

Every release change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a version
label, a channel select, release notes, a release account, an
empty state, or direct labelling cannot carry the meaning as
well; the release identity, subject, version and tag, channel,
stable-versus-prerelease standing, publisher and source
repository, published-at, notes, asset, verification,
compatibility, eligibility, what remains installed, cache age,
apply and rollback path, supersession or withdrawal standing,
exclusions, evidence gaps, residual risk, closure, and release
semantics as published by Backend and DevOps, including what
happens on loss, pending, partial rule, refusal, open-ended
exposure, rollback, and re-verification and when the release
state takes effect; the variant and its presentation pattern and
available/current/newer/older/prerelease/withdrawn/unverified/
unknown/loading/failed/empty/stale/closed rule; the surfaces
and sections affected; the release and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; release wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing a release to fake a declared
account, hide an offering, overwrite an account silently, spend
a confirmation window silently, declare a value without its
action path, or carry state is forbidden. No data, state, rule,
or effect is invented here; an unreturned release account stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Release proof, every change

Proof is per surface, never per release state in isolation, in
FA and EN, light and dark.

- Every release state actually takes effect with its declared
  variant and semantics: the declared subject, version, channel,
  publisher, published-at, asset, verification, compatibility,
  eligibility, and supersession standing are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The release state is announced with its subject and state;
  subject, version, channel, available, current, newer, older,
  prerelease, withdrawn, unverified, unknown, loading, failed,
  empty, stale, and current read in words, and empty, loading,
  and failed states are named, never an exact value, a bare
  dash, a bare question mark, a supplied zero, a hidden hint, or
  a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the channel edge, at the version edge, at the cache
  edge, at the verification and eligibility edges, planned,
  unplanned, excluded, unread, no samples, a source unreachable,
  a release withdrawn while cached, a prerelease beside a stable
  release, a development build newer by channel beside a lower
  stable release, a manual install beside a governed release, an
  alert already open when the release is offered, and across a
  recurrence render the declared state, verdict, and label, a
  release claim follows exactly the declared rule, a partial
  rule names every subject's outcome, confirmation expiry rolls
  back in words, a failed read names which part of the account
  still stands, and one offering keeps one release record
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no publisher/asset,
  current/offered, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, version,
  channel, publisher, published-at, notes, asset, verification,
  compatibility, eligibility, cache age, consequence, closure,
  or action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the release
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; release controls are
  reachable by keyboard with effect announced, a destructive
  install, downgrade, or channel switch confirms with focus on
  Cancel, and a release change never strands focus or removes
  its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  release-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never release acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared release
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may
  be created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Release state and empty text follow the same
  rule; no release or state word is baked into markup in one
  language only, and the existing FA rendering of release,
  channel, and notes is reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A release for a subject inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No release change
  waives either gate; a destructive action beside a
  release-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no release label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection release pattern is introduced
  under D1. `aria-keyshortcuts` is not invented for a manual
  install-now control; any shortcut follows its own governed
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

Unlike denominators are never added, averaged, or turned into
one release score. A release change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, version and tag, channel, stable-versus-prerelease
standing, publisher and source repository, published-at, notes,
asset, verification, compatibility, eligibility, what remains
installed, cache age, apply and rollback path, supersession or
withdrawal standing, exclusions, evidence gaps, residual risk,
closure, and identity in words, C4 release state, consequence,
and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and channel and
identity, release state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries panel-update-and-channel-card, release-notes-and-
specific-version-install, core-and-engine-release-availability,
and GitHub-release-access-cache-and-unknown dialects with no
declared identity, subject, version, channel, publisher,
published-at, notes, asset, verification, compatibility,
eligibility, what remains installed, cache age, exclusions,
evidence gaps, or residual risk, a release word that also frees
a modal focus trap, a channel select with no governed offering,
notes merged with artefact readiness, an availability badge with
no eligibility, and an unknown summary that reads as proof
nothing was published, with available, current, newer, older,
prerelease, withdrawn, unverified, loading, and failed collapsed
into dashes, absence, unknown conditions, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RLS1 | Manager verdict adopting this release process | Manager, UI/UX |
| RLS2 | One release family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RLS3 | Identity, subject, version and tag, channel, stable-versus-prerelease standing, publisher and source repository, published-at, notes, asset, verification, compatibility, eligibility, what remains installed, cache age, apply and rollback path, supersession or withdrawal standing, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| RLS4 | Subject identity, channel, version, and publisher in words beside the release-bearing form, never a bare number or badge | Frontend #1, QA |
| RLS5 | Available, current, newer, older, prerelease, withdrawn, unverified, loading, and failed release states named | Frontend #2, Backend |
| RLS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RLS7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RLS8 | Release labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RLS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RLS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next release, version, update, upgrade,
channel, prerelease, publish, deploy, rollback, downgrade,
agent-state, tunnel-state, certificate, alerting, repair,
restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
version, channel, publisher, published-at, notes, asset,
verification, compatibility, eligibility, what remains
installed, cache age, and exclusions apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
