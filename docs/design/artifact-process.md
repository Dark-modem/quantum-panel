# Artifact process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (artifact presentation, naming,
variants, identity/subject/name/version/os/arch/source/size/
signature/checksum/verification/stored-at/replacement/removal/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs an artifact itself: one
governed file object held, staged, offered, or fetched for a
named subject — for example a signed core binary stored for a
named engine, operating system, and architecture, a signed
agent update artifact offered to a named agent, a panel update
artifact verified before install, or a staged channel artifact
whose running version has not been confirmed. It carries a
published identity, subject, file name, version, operating
system and architecture, source and provenance, size, signature
and checksum verification state, stored-at or uploaded-at time,
replacement and removal standing, what remains installed or
downloading, exclusions, evidence gaps, the clock and source,
residual risk, and how the artifact is replaced, removed,
superseded, expires, or closes. It is distinct from a release,
the published offering rather than the file object held; from a
version, the number or label rather than the file; from a
build, what was compiled rather than the governed file stored;
from an asset, a release attachment name rather than the stored
object with its own standing; from a binary, the executable
content rather than the governed record around it; from a
download or upload, the transfer rather than the artifact; from
a backup, a copy of state rather than a signed installable
file; from an export or import, a data movement rather than a
verified file object; from a bundle or package, a grouping
rather than one named artifact; from a signature or checksum,
proof about the file rather than the file itself; from staging,
readying an artifact rather than its standing once stored; from
installing or updating, the act the artifact enables rather
than the artifact; from a credential, token, or signing key,
access or proof material rather than the artifact, and a secret
is never rendered to prove an artifact exists; from unknown, a
question the artifact state was expected to answer but presently
cannot; from healthy, degraded, down, offline, disabled,
revoked, and not installed, subject states an artifact must
never imitate; from loading, failed, empty, and stale reads;
from no data, no samples, and unreported, missing inputs that
may or may not mean an artifact exists; and from a dash, zero,
blank, or hidden row, renderings that state no artifact.
Artifact presentation governs the file object itself: identity,
subject, name, version, os, arch, source, size, verification,
stored-at, replacement, removal, exclusions, evidence gaps,
residual risk, and closure. A file name was not a governed
artifact, an upload form was not proof a signed artifact stands
stored, a staged message was not confirmation the running
version changed, no artifacts listed was not necessarily
nothing published or fetchable, a newer-in-repo chip was not
necessarily an artifact this subject may install, a name beside
a subject was not necessarily an artifact, and silence, delay,
repeated attempts, or an unverified override never prove an
artifact is stored, verified, eligible, current, replaced, or
removed by themselves; that judgement is published, never
assumed, and an artifact is never dressed as healthy alone,
unknown alone, degraded alone, down alone, offline alone,
disabled alone, loading alone, failed alone, empty alone, stale
alone, zero alone, a prediction, recovery, or a cure. It
changes no surface, implements nothing, declares no artifact,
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
| Artifact presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared artifact treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Artifact identity, subject, name, version, os, arch, source, size, signature, checksum, verification, stored-at, replacement, removal, exclusions, evidence gaps, residual risk, closure, and artifact semantics | Backend | Backend | QA |
| Release, server, credential, signing-key and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an artifact on its own say-so, and no owner
treats another owner's silence as proof an artifact is stored,
verified, or eligible. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the identity,
subject, name, version, os, arch, source, size, verification,
stored-at, replacement, removal, exclusions, evidence gaps,
residual, and closure rules; DevOps owns the release, server,
credential, signing-key, and server-token matters behind
publishing, fetching, and storing; UI/UX states how stored,
staged, fetchable, newer-in-repo, replaced, removed,
unverified, unknown, loading, failed, empty, and stale are
presented, named, and reached. Neither may invent another's
half: artifact presentation never states a version, arch match,
verification result, or eligibility Backend did not publish,
and no surface presents a file name, an upload form, a staged
message, or an empty artifact list as a governed artifact in a
way another surface contradicts. A secret beside an
artifact-bearing surface is never artifact text, and no
credential, token, private key, signature value, or webhook
secret is ever rendered to prove an artifact exists; the
signing key is proof material, never the artifact.

## 2. Artifact on merged `dev` today

No artifact component ships, and whether a file object is a
governed artifact, a stored row, a fetchable release asset, a
staged candidate, or a file for another architecture is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `artifact` appears 100 times, `asset` 18,
`binary` 20, `checksum` 4, `signature` 16, `signed` 49,
`download` 110, `upload` 93, `export` 27, `backup` 139,
`bundle` 610, `package` 3, `file` 146, `stored` 51, `verify`
32, `verified` 37, `hash` 80, and `sha256` 7, while `artefact`,
`archive`, `forced-colors`, `aria-keyshortcuts`, `escalat`,
`responder`, `on-call`, `cooldown`, and `firing` appear zero
times. The near words that do appear mean something else: a
backup is a copy of state, a bundle is largely vendored
plumbing, and a download is a transfer. Whether a quiet surface
means no artifact stored, none for this architecture, a fetch
that failed, a signing key not configured, or a newer artifact
still only in the repo is carried by adjacency and a local
label, and no surface names identity, subject, name, version,
os, arch, source, size, verification, stored-at, replacement,
removal, exclusions, evidence gaps, residual risk, and closure
together beside the subject.

The cores artifact store is the first dialect, a stored signed
binary claimed in full and no governed artifact record stated
at all. Copy honestly names signed core binaries the agents
install, fetched from the quantum-cores repo or uploaded
manually (`index.html:2097-2104`, `app.js:603-605`), honestly
says the panel downloads, re-verifies sha256 and ed25519, and
stores, with provenance operator-facing (`app.js:13609-13614`),
honestly renders engine, version, os and arch, size, source
badge, uploaded date, and a newer-in-repo chip
(`app.js:13662-13680`), and honestly reads No artifacts stored
yet with the signed release asset named, an artifact store
error with retry, and a signing-key-not-configured refusal
(`app.js:13710-13731`). Yet no surface names the artifact
identity, checksum and signature verification result, what
remains downloading it, and replacement standing together, so
a store row and a source badge read as the whole artifact
vocabulary. Those local renderings are existing presentation,
never an artifact record invented here; verification and
eligibility remain Backend and DevOps facts.

The mesh engines page is the second dialect, the same stored
objects claimed again in an older form and the artefact left
thinner. Rows honestly render engine, version, os, arch, a
truncated artifact name carried in `title`, size, and uploaded
date (`mesh.js:1414-1422`), honestly read No artifacts uploaded
yet when none stand (`mesh.js:1423-1428`, `mesh.js:91-92`), and
an upload form honestly requires engine, version, arch, a
base64 ed25519 signature, and the file itself
(`mesh.js:1429-1455`). Yet no surface names source provenance,
verification result, replacement, or removal beside the row,
and the artifact name itself is reachable in full only by
hover, so one subject carries two artifact accounts that
neither surface reconciles.

Agent update artifacts and missing-artifact blocks are the
third dialect, an artifact claimed as a URL and an absence
claimed as a block. Copy honestly requires an https artifact
signed with the pinned update key and built for this agent
architecture, downloaded and verified by the agent before
restart (`meshtabs.js:110-112`), honestly says no artifact
stands until the pipeline publishes one dev-rN per build
(`meshtabs.js:118`), honestly offers stable and prerelease
channel artifacts beside the agent (`meshtabs.js:3355-3357`,
`3383-3387`), and honestly blocks with no signed artifact for
this agent arch in the wizard and mesh surfaces
(`wizard.js:32`, `39`, `54`; `mesh.js:58`, `196`). Yet no
surface names whether the offered artifact is stored, merely
fetchable, verified for this agent, or already superseded, so
a URL and a block reason read as proof the artifact account is
complete.

Panel update verification and channel staging are the fourth
dialect, proof and staging merged with standing. The update
review honestly names artifact verification, checksum manifest
and signature verified before install with a failed check
refusing the update (`app.js:5297`), the add-artifact dialog
honestly separates channel staging, repo fetch, and upload and
verify modes (`app.js:13941-13949`), honestly requires the
signature and the artifact file for manual uploads and says
sha256 and ed25519 are verified before anything is stored
(`app.js:14148-14166`), and honestly reads Artifact staged; the
running version has not been confirmed after channel staging
(`app.js:13995-14007`). Yet no surface separates staged from
stored, stored from installed, and verified from eligible
beside the subject, and deleting an artifact honestly warns
agents still downloading it will fail their integrity pin
(`app.js:14207-14214`) without naming which agents those are,
so one summary reads as every artifact account at once.

## 3. The artifact contract

- **Artifact must earn its publisher.** An artifact is presented
  as effective only at a strength that names a real,
  Backend-published identity, subject, file name, version,
  operating system and architecture, source and provenance,
  size, signature and checksum verification, stored-at time,
  replacement and removal standing, what remains installed or
  downloading, exclusions, evidence gaps, residual risk, and
  closure rules, and a manager verdict records why that variant,
  rather than a file name, an upload form, a staged message, an
  empty state, or direct labelling, carries the meaning.
  Artifact presentation never creates a version, arch match,
  verification result, or eligibility Backend did not publish,
  never declares an artifact from one label, badge, silence,
  delay, or repeated attempts, never extends one artifact
  account to a neighbouring agent, engine, architecture,
  channel, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried by a
  silent push or refresh alone. Presenting a fetchable asset as
  a stored artifact, no artifacts listed as its publication
  account, silence as verification, a staged account as already
  installed, no record as zero or full coverage, and a subject
  with an artifact stored as healthy are forbidden.
- **One family, named variants, declared semantics.** An
  artifact is exactly one of: stored core artifact (signed file
  held in the store for a named engine, os, and arch, with
  source declared apart); agent update artifact (signed file
  offered to a named agent, with reported-versus-running
  version declared apart); panel update artifact (signed file
  verified before install, with restart and rollback declared
  apart); staged artifact, declared as such (fetched and
  verified, running version not confirmed, never dressed as
  installed); fetchable artifact, declared as such (present in
  the repo or channel, not yet stored here, reason named);
  replaced artifact, declared as such (superseded by a named
  successor, removal still an operator decision); removed
  artifact, declared as such (deleted, agents still downloading
  named); not eligible, declared as such (artifact present,
  this subject may not install it, arch or reason named); or no
  artifact, declared as such (no file object for the subject,
  in words). Each variant states its subject, name, version,
  os, arch, source, size, verification, and closure in the same
  declaration and is never a second badge, count, or refresh
  button in artifact clothing.
- **Stored, staged, fetchable, newer-in-repo, replaced,
  removed, unverified, unknown, loading, failed, empty, and
  stale are twelve facts.** A file held in the store, a file
  readied but not confirmed running, a file present upstream
  but not stored here, a strictly newer upstream file, a file
  superseded by a successor, a file deleted, a file whose
  verification has not passed, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  cached answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, queued, waiting,
  remaining, shared, unreported, and unread are distinct further
  facts, an artifact is never dressed as safe or as healthy
  without the published record, and an artifact never masks
  degraded, down, cut, expired, revoked, or not-serving — those
  facts are named beside it, including an alert that was already
  open when the artifact was stored.
- **One file object, one artifact record.** The same artifact
  keeps one declared subject, name, version, os, arch, source,
  size, verification, stored-at, and replacement standing on
  card, table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. An artifact aggregate beside a
  subject judged not covered, a file name beside the artifact
  that holds it never named, an upload form beside its subject,
  and a subject named on one surface and reversed on another
  are forbidden without that declaration; `title` alone is never
  the artifact account, and a truncated artifact name keeps a
  keyboard-reachable path to the full name. Repeated artifacts
  state whether they are one artifact continued, several
  artifacts, or a replacement after a removal, never a count
  whose rule is unstated.
- **Artifact is a Backend and DevOps fact, and says so.** A
  subject, name, version, os, arch, source, size, verification,
  and eligibility run on the exact Backend-published clock,
  samples, and criteria and the exact DevOps-published file,
  never on a browser timer, a toast arrival time, a string
  comparison of version labels, a source enum the browser maps
  to a friendlier word, or an unaccepted offer, and the surface
  names that basis — and what backing up, restoring, rolling
  back, reconnecting, starting, cancelling, purging, or deleting
  the subject does to the artifact record — in words where an
  artifact label could appear to contradict the evidence.
  Versions, arch matches, verification results, eligibility,
  and replacement rules are Backend and DevOps facts and are
  never decided by a browser percent, a list length, a chart
  rescale, or a refresh habit. A newer artifact in the repo is
  never reclassified as stored here, and a staged artifact is
  named as staged with the running version unconfirmed, never
  as a plain install.
- **Artifact, loading, and failed are three states.** An
  unreported subject, name, version, os, arch, source, size,
  verification, stored-at, exclusion, or evidence gap is named
  in words and never a bare dash, a hidden hint, an empty plan,
  a time the browser supplies, or a silently swallowed fetch; a
  failed artifact read names the failure, which part of the
  account still stands, and the retry, and never leaves a stale
  artifact dressed as current. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — store surface with source, replacement,
  and removal reachable, agent surface with reported-versus-
  running declared apart, engine surface with architecture and
  signed file declared, or record surface with subject, evidence
  gap, and unreachable reachable — with its keyboard model
  stated once; the same artifact never has a current record on
  one surface, merely stale on another, and absent on a third
  without a verdict recording why. Acting on an artifact state
  states whether it fetches, stages, installs, replaces, bounds,
  closes, or deletes, what evidence it re-reads, and what stop
  and rollback do to the account, before the operator commits; a
  destructive replace, delete, or install confirms with focus on
  Cancel and names the artifact it applies and what it replaces,
  including agents still downloading it. A manual upload control,
  where one exists, is named as manual and its file is never
  dressed as a condition already met. Applying an artifact that
  changes credentials, server tokens, or irreversible state
  without that confirmation and the Backend safety check is
  forbidden.
- **Artifact is a promise kept in words.** A subject, name,
  version, os, arch, source, size, verification, stored-at,
  replacement, or closure rule is never changed without the old
  and new rules both named in words before the change, and past
  artifacts keep the rule they were stored under; a partial rule
  names which subjects moved and which did not, an empty or
  invalid artifact field is uncovered in words, never parsed as
  no subject, full coverage, accepted, or a default, and a
  removed, failed, expired, or closed artifact account is a
  named state, never a silent absence. A declared artifact
  state is part of the value: card, table, chart, list, and
  copied report carry one file object under one declared
  artifact record, and artifact presentation never turns an
  artifact account into a verdict or a pending confirmation into
  a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, name, version, os, arch,
  source, size, verification, stored-at, and state; stored core
  artifact names its subject, arch, and source, agent update
  artifact its subject and reported-versus-running apart, panel
  update artifact its subject, restart, and rollback apart,
  staged its unconfirmed running version apart from installed,
  removed its still-downloading agents apart, and a secret beside
  an artifact-bearing surface is never artifact text. An artifact
  is never auto-corrected by a decision; forcing an artifact
  declaration, install, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Artifact text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Stored, staged, fetchable,
  newer-in-repo, replaced, removed, unverified, unknown,
  loading, failed, empty, stale, warning, and critical states
  are never carried by accent colour, badge, dot, ring, glyph,
  or disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical artifact values stay one token isolated in
  `<bdi>` under Q4, subject and version words stay with them,
  and no mirroring reverses subject and source, stored and
  fetchable, before and after, publisher and file, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by an
  artifact state.
- **Artifact keeps its identity and actions.** Each
  artifact-bearing subject or verdict names its subject in words,
  its name, version, os, arch, source, size, verification,
  stored-at, and consequence are stated beside it and never by
  colour or glyph alone, and any action inside or beside an
  artifact-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No artifact option,
  subject, source, or removal path is reachable only by hover or
  `title`.
- **Size and survival are declared.** An artifact-bearing subject
  wraps with its surface without clipping subject, name, version,
  os, arch, source, size, verification, stored-at, replacement,
  consequence, closure, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating artifact surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, artifact identity and
  state survive in system colours and words; under
  reduced-motion, an artifact-bearing word still updates in words
  without moving content or implying an account that has not been
  accepted.

## 4. Proposal gate

Every artifact change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a file name, an
upload form, a staged message, an artifact account, an empty
state, or direct labelling cannot carry the meaning as well; the
artifact identity, subject, file name, version, operating system
and architecture, source and provenance, size, signature and
checksum verification, stored-at, replacement and removal
standing, what remains installed or downloading, exclusions,
evidence gaps, residual risk, closure, and artifact semantics as
published by Backend and DevOps, including what happens on loss,
pending, partial rule, refusal, open-ended exposure, rollback,
and re-verification and when the artifact state takes effect; the
variant and its presentation pattern and stored/staged/fetchable/
newer-in-repo/replaced/removed/unverified/unknown/loading/failed/
empty/stale/closed rule; the surfaces and sections affected; the
artifact and call-site denominator counted on merged `dev` before
the change, script-injected markup included; artifact wording in
FA and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing an artifact to fake a
declared account, hide a file object, overwrite an account
silently, spend a confirmation window silently, declare a value
without its action path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned artifact
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Artifact proof, every change

Proof is per surface, never per artifact state in isolation, in
FA and EN, light and dark.

- Every artifact state actually takes effect with its declared
  variant and semantics: the declared subject, name, version, os,
  arch, source, size, verification, stored-at, and replacement
  standing are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The artifact state is announced with its subject and state;
  subject, name, version, arch, stored, staged, fetchable,
  newer-in-repo, replaced, removed, unverified, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a hidden
  hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the arch edge, at the version edge, at the size edge,
  at the verification and eligibility edges, planned, unplanned,
  excluded, unread, no samples, a source unreachable, an artifact
  removed while agents still download it, a staged artifact
  beside an installed one, a newer-in-repo artifact beside an
  older stored one, a manual upload beside a governed artifact,
  a signing key not configured, an alert already open when the
  artifact is stored, and across a recurrence render the declared
  state, verdict, and label, an artifact claim follows exactly
  the declared rule, a partial rule names every subject's
  outcome, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one file
  object keeps one artifact record wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no publisher/file,
  stored/fetchable, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, name, version,
  os, arch, source, size, verification, stored-at, replacement,
  consequence, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the artifact
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; artifact controls are
  reachable by keyboard with effect announced, a destructive
  replace, delete, or install confirms with focus on Cancel, and
  an artifact change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  artifact-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never artifact acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared artifact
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
  are wired today. Artifact state and empty text follow the same
  rule; no artifact or state word is baked into markup in one
  language only, and the existing FA rendering of artifact,
  store, and staged is reconciled through that one system, never
  by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. An artifact for a subject inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No artifact change
  waives either gate; a destructive action beside an
  artifact-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no artifact label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection artifact pattern is introduced
  under D1. `aria-keyshortcuts` is not invented for a manual
  upload control; any shortcut follows its own governed process.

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
one artifact score. An artifact change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, file name, version, operating system and architecture,
source and provenance, size, signature and checksum verification,
stored-at, replacement and removal standing, what remains
installed or downloading, exclusions, evidence gaps, residual
risk, closure, and identity in words, C4 artifact state,
consequence, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and arch and identity,
artifact state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries cores-artifact-store, mesh-engines-page,
agent-update-artifacts-and-missing-artifact-blocks, and
panel-update-verification-and-channel-staging dialects with no
declared identity, subject, name, version, os, arch, source,
size, verification, stored-at, replacement, removal, exclusions,
evidence gaps, or residual risk, an artifact name reachable in
full only by `title`, a store row with no verification result, a
URL merged with artifact standing, and a staged summary that
reads as proof the running version changed, with stored, staged,
fetchable, newer-in-repo, replaced, removed, unverified, loading,
and failed collapsed into dashes, absence, unknown conditions,
or swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ART1 | Manager verdict adopting this artifact process | Manager, UI/UX |
| ART2 | One artifact family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ART3 | Identity, subject, file name, version, operating system and architecture, source and provenance, size, signature and checksum verification, stored-at, replacement and removal standing, what remains installed or downloading, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| ART4 | Subject identity, arch, version, and source in words beside the artifact-bearing form, never a bare name or badge | Frontend #1, QA |
| ART5 | Stored, staged, fetchable, newer-in-repo, replaced, removed, unverified, loading, and failed artifact states named | Frontend #2, Backend |
| ART6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ART7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ART8 | Artifact labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ART9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ART10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next artifact, release, version, update,
upgrade, channel, prerelease, publish, deploy, rollback,
downgrade, agent-state, tunnel-state, certificate, alerting,
repair, restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
name, version, os, arch, source, size, verification, stored-at,
replacement, removal, what remains installed or downloading, and
exclusions apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
