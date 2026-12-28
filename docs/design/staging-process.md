# Staging process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (staging presentation, naming,
variants, identity/subject/candidate/source/verification/
staged-at/activation/confirmation/expiry/rollback/what-remains-
running/exclusions/evidence-gap/residual/refusal presentation,
keyboard and touch behaviour, and visual acceptance). Scope:
the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
staging itself: the governed act and standing of readying a
named candidate — a signed artifact, an update, a configuration
change, or a safe-apply transaction — for a named subject,
verified and held ready, without yet activating it, installing
it, applying it, or confirming the running state changed. It
carries a published identity, subject, candidate, source,
verification state, staged-at time, activation path and who may
take it, confirmation window and expiry, rollback standing,
what remains running meanwhile, exclusions, evidence gaps, the
clock and source, residual risk, and how staging is activated,
confirmed, expired, rolled back, superseded, or closes. It is
distinct from an artifact, the file object held rather than the
readying of it; from a release, the published offering rather
than a candidate readied here; from installing, updating, or
applying, the activation staging deliberately has not done;
from a queued update, a request waiting for an agent rather
than a verified candidate held ready; from a pending change, a
change not yet applied rather than a governed staged standing;
from safe-apply arming, a confirmation window after apply
rather than readying before it; from a download, fetch, or
upload, the transfer that may precede staging rather than
staging; from verification, proof about the candidate rather
than its held-ready standing; from a backup or restore, a copy
of state rather than a readied candidate; from a credential,
token, or signing key, access or proof material rather than
staging, and a secret is never rendered to prove staging
exists; from unknown, a question the staging state was expected
to answer but presently cannot; from healthy, degraded, down,
offline, disabled, and not installed, subject states staging
must never imitate; from loading, failed, empty, and stale
reads; from no data and unreported, missing inputs that may or
may not mean anything is staged; and from a dash, zero, blank,
or hidden row, renderings that state no staging. Staging
presentation governs the readying itself: identity, subject,
candidate, source, verification, staged-at, activation,
confirmation, expiry, rollback, what remains running,
exclusions, evidence gaps, residual risk, and closure. A stage
button was not a governed staging record, a staged message was
not confirmation the running version changed, stage only was
not proof nothing will activate later, no staged item listed
was not necessarily nothing readied, a queued request was not a
verified candidate held ready, a name beside a subject was not
necessarily staging, and silence, delay, repeated attempts, or
an unverified override never prove a candidate is staged,
verified, eligible, current, activated, confirmed, expired, or
rolled back by themselves; that judgement is published, never
assumed, and staging is never dressed as healthy alone, unknown
alone, degraded alone, down alone, offline alone, disabled
alone, loading alone, failed alone, empty alone, stale alone,
zero alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no staging, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Staging presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared staging treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Staging identity, subject, candidate, source, verification, staged-at, activation, confirmation, expiry, rollback, what remains running, exclusions, evidence gaps, residual risk, closure, and staging semantics | Backend | Backend | QA |
| Release, server, credential, signing-key and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares staging on its own say-so, and no owner
treats another owner's silence as proof a candidate is staged,
verified, or eligible to activate. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
identity, subject, candidate, source, verification, staged-at,
activation, confirmation, expiry, rollback, what-remains-
running, exclusions, evidence gaps, residual, and closure
rules; DevOps owns the release, server, credential,
signing-key, and server-token matters behind publishing,
fetching, and storing the candidate; UI/UX states how staged,
stage-only, queued, pending, armed, confirmed, expired,
rolled-back, unverified, unknown, loading, failed, empty, and
stale are presented, named, and reached. Neither may invent
another's half: staging presentation never states a candidate,
verification result, activation, or eligibility Backend did not
publish, and no surface presents a stage button, a staged
message, or an empty staging list as a governed staging record
in a way another surface contradicts. A secret beside a
staging-bearing surface is never staging text, and no
credential, token, private key, signature value, or webhook
secret is ever rendered to prove staging exists; the signing
key is proof material, never the staging.

## 2. Staging on merged `dev` today

No staging component ships, and whether a candidate is staged,
merely fetched, queued, pending, armed for confirmation, or
already running is rebuilt surface by surface from competing
dialects. Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `staging` appears 3 times,
`staged` 3, `stage` 16, `artifact` 100, `release` 173,
`install` 365, `update` 358, `rollback` 45, `verify` 32,
`verified` 37, `stored` 51, `pending` 68, `apply` 281,
`confirm` 164, `restart` 281, `channel` 297, `upload` 93, and
`fetch` 74, while `stages`, `forced-colors`,
`aria-keyshortcuts`, `escalat`, `responder`, `on-call`,
`cooldown`, `firing`, and `suppression` appear zero times. The
near words that do appear mean something else: a stage is also
a phase label and a design stage, pending is also a methods
catalog and an offer, and apply is also a recommendation. The
governed staging words themselves stand only in one dialog and
its FA rendering (`i18n-fa.js:2344-2347`). Whether a quiet
surface means nothing staged, a candidate fetched but not
verified, a request queued but not readied, a confirmation
window already expired, or a running version simply
unconfirmed is carried by adjacency and a local label, and no
surface names identity, subject, candidate, source,
verification, staged-at, activation, confirmation, expiry,
rollback, what remains running, exclusions, evidence gaps,
residual risk, and closure together beside the subject.

Channel staging of a signed artifact is the first dialect, a
staged standing claimed in full and no governed staging record
stated at all. The channel pane honestly names release channel,
architecture, and core, honestly warns Stage only; agents will
not be updated (`app.js:13850-13857`), honestly titles the act
Stage signed artifact (`app.js:13945-13946`), and honestly
refuses a reply that is not staged with active status unknown,
reading Artifact staged; the running version has not been
confirmed only on that proof (`app.js:13995-14009`), with FA
rendering beside it (`i18n-fa.js:2344-2347`). Yet no surface
names the staging identity, staged-at time, who may activate
it, expiry, rollback, or what remains running beyond that one
sentence, so a dialog message reads as the whole staging
vocabulary. Those local renderings are existing presentation,
never a staging record invented here; verification and
activation remain Backend and DevOps facts.

Repo fetch and manual upload are the second dialect, the same
readying claimed again under transfer names. The add-artifact
dialog honestly separates channel staging, repo fetch, and
upload and verify modes (`app.js:13941-13949`), honestly
requires the signature and the artifact file for manual uploads
and says sha256 and ed25519 are verified before anything is
stored (`app.js:14148-14166`), and honestly keeps a
manual-upload row on its old form while a repo row enters
signed staging where a catalog exists (`app.js:14071-14073`).
Yet no surface names whether a fetched or uploaded candidate
stands staged, merely stored, or already eligible to activate,
so one subject carries three readying accounts that no surface
reconciles.

Safe-apply arming is the third dialect, a confirmation window
after apply wearing staging's clothes. Copy honestly arms a
rollback the operator must confirm within a named window or
the agent rolls back (`mesh.js:104-106`), and panel apply
honestly requires a pre-armed rollback and a verified health
check, performing no update without them
(`i18n-fa.js:2333`). Yet no surface separates readying before
activation from confirming after it, or names what a staged
candidate becomes when its window lapses unconfirmed, so armed
reads as staged and staged reads as applied.

Queued updates and pending changes are the fourth dialect, a
waiting request claimed as a readied candidate. The agent
update honestly refuses a reply the server did not confirm as
queued and reads Update queued; waiting for the agent to
report its running version (`meshtabs.js:3476-3478`), and a
configuration change is honestly named queued for this agent
and not applied yet beside Pending change
(`i18n-fa.js:3495-3496`). Yet no surface names whether the
queued candidate was verified before queueing, when it expires,
or what remains running if the agent never reports, so one
summary reads as every staging account at once.

## 3. The staging contract

- **Staging must earn its publisher.** Staging is presented as
  effective only at a strength that names a real,
  Backend-published identity, subject, candidate, source,
  verification, staged-at time, activation path, confirmation
  window and expiry, rollback standing, what remains running,
  exclusions, evidence gaps, residual risk, and closure rules,
  and a manager verdict records why that variant, rather than a
  stage button, a staged message, a queued request, an empty
  state, or direct labelling, carries the meaning. Staging
  presentation never creates a candidate, verification result,
  activation, or eligibility Backend did not publish, never
  declares staging from one label, badge, silence, delay, or
  repeated attempts, never extends one staging account to a
  neighbouring agent, engine, architecture, channel, or record,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting a fetched candidate as staged, no
  staged item listed as its staging account, silence as
  verification, a staged account as already running, no record
  as zero or full coverage, and a subject with a candidate
  staged as healthy are forbidden.
- **One family, named variants, declared semantics.** Staging
  is exactly one of: channel staging (signed candidate readied
  from a named channel for a named subject, agents not updated,
  declared as such); repo staging (exact-version candidate
  fetched and verified, activation still a separate act);
  manual-upload staging (operator-supplied file verified before
  anything is stored, manual origin declared); queued staging,
  declared as such (request accepted and waiting for the
  subject to report, verification standing named apart);
  pending-change staging, declared as such (change readied and
  not applied yet, expiry named); armed staging, declared as
  such (applied under a confirmation window, rollback on
  lapse, never dressed as merely staged); confirmed staging,
  declared as such (running state reported and accepted,
  staging closed in words); expired staging, declared as such
  (window lapsed unactivated, candidate standing named);
  rolled-back staging, declared as such (activation undone,
  what runs now named); or no staging, declared as such
  (nothing readied for the subject, in words). Each variant
  states its subject, candidate, source, verification,
  staged-at, activation, and closure in the same declaration
  and is never a second badge, count, or refresh button in
  staging clothing.
- **Staged, stage-only, fetched, stored, queued, pending,
  armed, confirmed, expired, rolled-back, unverified, unknown,
  loading, failed, empty, and stale are fifteen facts.** A
  candidate held ready, a readying that updates nobody, a
  candidate transferred here, a file held in the store, a
  request waiting for a report, a change not applied yet, an
  applied change inside its confirmation window, a running
  state accepted, a window lapsed, an activation undone, a
  candidate whose verification has not passed, a question
  presently unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing, and an
  old cached answer of known age are each named in words and
  never collapsed into one dash, zero, pill, dot, toast, or
  absence. Planned, unplanned, excluded, partial, total,
  waiting, remaining, shared, unreported, and unread are
  distinct further facts, staging is never dressed as safe or
  as healthy without the published record, and staging never
  masks degraded, down, cut, expired, revoked, or not-serving —
  those facts are named beside it, including an alert that was
  already open when the candidate was staged.
- **One candidate, one staging record.** The same staging keeps
  one declared subject, candidate, source, verification,
  staged-at, activation, expiry, and rollback standing on card,
  table, chart, list, tooltip, and copied report, or the
  difference is a declared variant with its rule named in words
  where the values are compared. A staging aggregate beside a
  subject judged not covered, a stage button beside the staging
  it creates never named, a queued request beside its subject,
  and a subject named on one surface and reversed on another
  are forbidden without that declaration; `title` alone is never
  the staging account, and a truncated candidate name keeps a
  keyboard-reachable path to the full name. Repeated staging
  states whether it is one staging continued, several stagings,
  or a re-staging after an expiry or rollback, never a count
  whose rule is unstated.
- **Staging is a Backend and DevOps fact, and says so.** A
  subject, candidate, source, verification, staged-at,
  activation, expiry, and rollback run on the exact
  Backend-published clock, samples, and criteria and the exact
  DevOps-published file, never on a browser timer, a toast
  arrival time, a string comparison of version labels, a source
  enum the browser maps to a friendlier word, or an unaccepted
  offer, and the surface names that basis — and what backing
  up, restoring, rolling back, reconnecting, starting,
  cancelling, purging, or deleting the subject does to the
  staging record — in words where a staging label could appear
  to contradict the evidence. Candidates, verification results,
  eligibility, activation, and expiry rules are Backend and
  DevOps facts and are never decided by a browser percent, a
  list length, a chart rescale, or a refresh habit. A fetched
  candidate is never reclassified as staged, and a staged
  candidate is named as staged with the running version
  unconfirmed, never as a plain install.
- **Staging, loading, and failed are three states.** An
  unreported subject, candidate, source, verification,
  staged-at, activation, expiry, exclusion, or evidence gap is
  named in words and never a bare dash, a hidden hint, an empty
  plan, a time the browser supplies, or a silently swallowed
  fetch; a failed staging read names the failure, which part of
  the account still stands, and the retry, and never leaves a
  stale staging dressed as current. State text follows the
  single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — channel surface with stage-only and
  activation reachable, agent surface with queued-versus-running
  declared apart, engine surface with candidate and verification
  declared, or record surface with subject, evidence gap, and
  unreachable reachable — with its keyboard model stated once;
  the same staging never has a current record on one surface,
  merely stale on another, and absent on a third without a
  verdict recording why. Acting on a staging state states
  whether it stages, activates, confirms, expires, rolls back,
  bounds, closes, or deletes, what evidence it re-reads, and
  what stop and rollback do to the account, before the operator
  commits; a destructive activate, delete, or install confirms
  with focus on Cancel and names the candidate it applies and
  what it replaces, including subjects still running the old
  version. A manual stage control, where one exists, is named
  as manual and its candidate is never dressed as a condition
  already met. Activating a staging that changes credentials,
  server tokens, or irreversible state without that
  confirmation and the Backend safety check is forbidden.
- **Staging is a promise kept in words.** A subject, candidate,
  source, verification, staged-at, activation, expiry, or
  closure rule is never changed without the old and new rules
  both named in words before the change, and past stagings keep
  the rule they were staged under; a partial rule names which
  subjects moved and which did not, an empty or invalid staging
  field is uncovered in words, never parsed as no subject, full
  coverage, accepted, or a default, and an expired, failed,
  rolled-back, or closed staging account is a named state,
  never a silent absence. A declared staging state is part of
  the value: card, table, chart, list, and copied report carry
  one candidate under one declared staging record, and staging
  presentation never turns a staging account into a verdict or
  a pending confirmation into a declared account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, candidate, source,
  verification, staged-at, activation, expiry, and state;
  channel staging names its subject, channel, and stage-only
  standing, queued staging its subject and reported-versus-
  running apart, armed staging its confirmation window and
  rollback apart, expired its lapsed window apart from
  rolled-back, and a secret beside a staging-bearing surface is
  never staging text. Staging is never auto-corrected by a
  decision; forcing a staging declaration, activation, or
  closure is a separate, confirmed operator action on the exact
  subject and account.
- **Type and colour come from tokens only.** Staging text is set
  from the declared token at or above the 12px floor, selected
  geometry comes from spacing tokens, and literal sizes and
  literal state colours are closed. Staged, stage-only, queued,
  pending, armed, confirmed, expired, rolled-back, unverified,
  unknown, loading, failed, empty, stale, warning, and critical
  states are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical staging values stay one token isolated in
  `<bdi>` under Q4, subject and candidate words stay with them,
  and no mirroring reverses subject and source, staged and
  running, before and after, publisher and candidate, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by a
  staging state.
- **Staging keeps its identity and actions.** Each
  staging-bearing subject or verdict names its subject in words,
  its candidate, source, verification, staged-at, activation,
  expiry, and consequence are stated beside it and never by
  colour or glyph alone, and any action inside or beside a
  staging-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No staging option,
  subject, source, or activation path is reachable only by
  hover or `title`.
- **Size and survival are declared.** A staging-bearing subject
  wraps with its surface without clipping subject, candidate,
  source, verification, staged-at, activation, expiry,
  consequence, closure, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating staging surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, staging identity and
  state survive in system colours and words; under
  reduced-motion, a staging-bearing word still updates in words
  without moving content or implying an account that has not
  been accepted.

## 4. Proposal gate

Every staging change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a stage
button, a staged message, a queued request, a staging account,
an empty state, or direct labelling cannot carry the meaning as
well; the staging identity, subject, candidate, source,
verification, staged-at, activation, confirmation, expiry,
rollback, what remains running, exclusions, evidence gaps,
residual risk, closure, and staging semantics as published by
Backend and DevOps, including what happens on loss, pending,
partial rule, refusal, open-ended exposure, rollback, and
re-verification and when the staging state takes effect; the
variant and its presentation pattern and staged/stage-only/
fetched/stored/queued/pending/armed/confirmed/expired/
rolled-back/unverified/unknown/loading/failed/empty/stale/
closed rule; the surfaces and sections affected; the staging
and call-site denominator counted on merged `dev` before the
change, script-injected markup included; staging wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing staging to fake a
declared account, hide a candidate, overwrite an account
silently, spend a confirmation window silently, declare a value
without its action path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned staging
account stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Staging proof, every change

Proof is per surface, never per staging state in isolation, in
FA and EN, light and dark.

- Every staging state actually takes effect with its declared
  variant and semantics: the declared subject, candidate,
  source, verification, staged-at, activation, and expiry are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The staging state is announced with its subject and state;
  subject, candidate, source, staged, stage-only, queued,
  pending, armed, confirmed, expired, rolled-back, unverified,
  unknown, loading, failed, empty, stale, and current read in
  words, and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the channel edge, at the version edge, at the
  verification and eligibility edges, planned, unplanned,
  excluded, unread, no samples, a source unreachable, a staging
  expired while subjects still run the old version, a staged
  candidate beside a running one, a queued request beside a
  verified candidate, a manual upload beside a governed staging,
  a signing key not configured, an alert already open when the
  candidate is staged, and across a recurrence render the
  declared state, verdict, and label, a staging claim follows
  exactly the declared rule, a partial rule names every
  subject's outcome, confirmation expiry rolls back in words, a
  failed read names which part of the account still stands, and
  one candidate keeps one staging record wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no publisher/candidate,
  staged/running, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, candidate,
  source, verification, staged-at, activation, expiry,
  consequence, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the staging
  state; removing colour and badge styling loses no information.
- Focus preserves update and re-render; staging controls are
  reachable by keyboard with effect announced, a destructive
  activate, delete, or install confirms with focus on Cancel,
  and a staging change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  staging-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never staging acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared staging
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
  are wired today. Staging state and empty text follow the same
  rule; no staging or state word is baked into markup in one
  language only, and the existing FA rendering of stage, staged,
  and stage only is reconciled through that one system, never by
  a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. Staging for a subject inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No staging change
  waives either gate; a destructive action beside a
  staging-bearing surface still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no staging label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection staging pattern is introduced
  under D1. `aria-keyshortcuts` is not invented for a manual
  stage control; any shortcut follows its own governed process.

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
one staging score. A staging change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
subject, candidate, source, verification, staged-at, activation,
confirmation, expiry, rollback, what remains running, exclusions,
evidence gaps, residual risk, closure, and identity in words, C4
staging state, consequence, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and candidate and
identity, staging state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries channel-staging, repo-fetch-and-manual-upload,
safe-apply-arming, and queued-updates-and-pending-changes
dialects with no declared identity, subject, candidate, source,
verification, staged-at, activation, confirmation, expiry,
rollback, what remains running, exclusions, evidence gaps, or
residual risk, a staged message with no activation path, a
fetched candidate merged with staged standing, and a queued
summary that reads as proof the candidate was verified, with
staged, stage-only, queued, pending, armed, confirmed, expired,
rolled-back, unverified, loading, and failed collapsed into
dashes, absence, unknown conditions, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| STG1 | Manager verdict adopting this staging process | Manager, UI/UX |
| STG2 | One staging family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| STG3 | Identity, subject, candidate, source, verification, staged-at, activation, confirmation, expiry, rollback, what remains running, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend, DevOps |
| STG4 | Subject identity, candidate, and source in words beside the staging-bearing form, never a bare name or badge | Frontend #1, QA |
| STG5 | Staged, stage-only, queued, pending, armed, confirmed, expired, rolled-back, unverified, loading, and failed staging states named | Frontend #2, Backend |
| STG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| STG7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| STG8 | Staging labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| STG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next staging, artifact, release, version,
update, upgrade, channel, prerelease, publish, deploy, rollback,
downgrade, agent-state, tunnel-state, certificate, alerting,
repair, restore, backup, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject,
candidate, source, verification, staged-at, activation,
confirmation, expiry, rollback, what remains running, and
exclusions apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
