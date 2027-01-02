# Qualification process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (qualification
presentation, naming, variants, subject and standard
identity, test evidence and outcome presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every qualification claim shown
to or acted on by an operator — whether a named
subject has actually been assessed against a named
standard and met it: a tunnel or pair under Doctor
diagnostics, a benchmark method under a measured run,
a signed release under verification, and an endpoint,
core, or agent under a capability or health standard.
It is distinct from eligibility, candidate, permission,
consent, participation, membership, enrolment,
successor, and availability: eligibility governs which
published rule admits or refuses a subject before or
without assessment, while qualification governs the
assessment itself — what standard was applied, what
test or evidence was run, by whom and when, whether
the subject passed, failed, or was never assessed, how
long that result stands, and what retest or remedy
exists. A subject can be qualified yet not eligible
for a particular pool, and eligible yet never
qualified. A secret beside a qualification result is
never qualification text. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Qualification presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared qualification treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, standard, checks, evidence, assessor, outcome, remedy, validity, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, standard, checks, evidence,
assessor, outcome, remedy, and validity; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: an qualification
surface never states qualified, not qualified, verified, or
selected Backend did not publish, and no qualification is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means qualified.

## 2. Qualification on merged `dev` today

No qualification component ships, and meaning is rebuilt
per surface under competing words. Across the ten panel
script, markup, and style files checked on merged
`dev`, `qualification`, `qualify`, `qualified`, and
`disqualify` are all zero, while `eligible` appears
twice, `eligibility` once, `verified` 37 times,
`unverified` 21, `certif` 86, `doctor` 68, `benchmark`
111, `probe` 53, `receipt` 6, `cleanup` 23, `score` 58,
`grade` 59, `pass` 199, `fail` 529, `threshold` 13,
and `forced-colors` zero; whether a word names a
Doctor rating, a benchmark quality score, a signed
release whose relationship was verified, a certificate
that merely exists, or a method merely reported by
both endpoints is carried by adjacency and local
labels, and no surface names subject, standard, test,
assessor, evidence, outcome, validity, and retest
beside the control or reading it stands over.

Doctor diagnostics are the most complete grammar and
still local. Severity and rating honestly read in
words — Critical, Warning, Minor; Excellent, Good,
Needs attention, Critical, Not set up
(`app.js:8272-8273`) — a fresh install honestly shows
no score and no issues (`app.js:8279`), an empty
finding list honestly says everything checks out and
the tunnel is healthy (`app.js:8293`), and per-tunnel
verdicts honestly separate Working, Failing, and
Unreachable with the reason beside a non-pass
(`app.js:8434-8442`). Yet the score collapses to a
bare dash when unreported (`app.js:8286`), no surface
states which standard or checks the rating was
assessed against, when it was run, how long it stands,
or whether an unrun, stale, partial, or unreadable
diagnosis differs from a passed one, so qualified,
never assessed, and assessment failed share one score
circle.

Benchmark measurement is a second grammar, evidence
real and the standard anonymous. The wizard honestly
requires consent from both endpoints with cleanup
acknowledged separately by each (`index.html:3109`),
active measurement honestly refuses when both
endpoints do not support opted-in probes and cleanup
receipts (`app.js:9955`, `10094`), phases honestly name
consent checking, controlled sampling, and waiting for
cleanup receipts (`app.js:10195`), and passive
historical measurements are honestly not a current
deployment recommendation (`app.js:10359`). Yet the
quality score collapses to a bare dash when unreported
(`app.js:10444`), the recommended mark explains itself
only in `title` (`app.js:10445`), and no surface states
the standard a method qualified against, which samples
passed or failed, when the run expires, or whether an
unprobed method differs from a failed one, so measured
and qualified, measured and failed, and never measured
share one row grammar.

Signed-release verification is a third grammar,
validation exact and qualification unnamed. The
candidate check honestly requires a 64-hex SHA-256
among its field checks (`app.js:4829`), an unverified
relationship honestly keeps the update path disabled
with that reason in words (`app.js:5146`, `5186-5187`),
and the review honestly names the SHA-256 before
commit (`app.js:5267`). Yet no surface says the
release qualified against a named standard, which
checks passed, who assessed it, or when that result
expires; unverified, check failed, and up to date are
neighbouring states of one update card
(`app.js:5147`), so qualified, unassessed, and failed
assessment collapse once the toast has gone.

Certificate and standing words are a fourth grammar,
existence read as qualification. The panel honestly
states a self-signed certificate's 825-day life and
one-time CA installation (`app.js:726`), honestly
names no certificate, days left, issuer, and expiry
(`app.js:8047-8069`), and mesh chips honestly separate
connected, service running but mesh unverified, and
service stopped (`app.js:3225`, `3519`). Yet a
certificate that exists, an agent that is enrolled, or
a service that runs is nowhere stated to have
qualified against a named standard, and no surface
names the assessor, evidence, failed check, or retest
path, so present, running, verified, and qualified are
read as one card fact. `title=` appears 99 times across
the checked files, with no declared rule for which
qualification explanation a surface uses.

## 3. The qualification contract

- **Qualification must earn its claim.** An qualification
  surface is presented only when it names a real,
  Backend-published subject, standard, checks, evidence,
  assessor, outcome, remedy, validity, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Qualification never
  creates a qualified, not qualified, verified, or admitted
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by qualification alone.
  Inventing an qualification dialect per section, and
  calling Doctor diagnosis, benchmark measurement,
  signed-release verification, and certificate standing
  the same standard
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Qualification is exactly one of: diagnostic
  qualification (Doctor checks, severity, rating, and
  findings); measurement qualification (benchmark
  samples, consent, cleanup, score, and recommendation
  basis); verification qualification (signed-release
  channel, generation, component, OS, architecture,
  agent, checksum, and signature checks); standing
  qualification (certificate, capability, health, or
  enrolment standard actually assessed); or internal
  qualification declared as not qualification (a cache
  or layout variable with no operator claim). Each variant
  states its subject, standard, checks, evidence,
  outcome, remedy, and validity in the same declaration
  and is never a second badge, toast, or bare dash in
  qualification clothing.
- **Qualified, not qualified, and unassessed are three
  facts.** Qualified names a subject the published standard
  admits on checked evidence, not qualified names one a
  named check refuses, and unassessed names one no
  assessor has checked; checkally qualified,
  unverified, expired, revoked, excluded, unreported,
  and not applicable are further distinct facts. Each
  is named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. An
  qualified subject is never merely newer, available,
  recommended, enrolled, or enabled, an not qualified
  subject is never promised from absence alone, and an
  admitted or eligible subject is never qualified by
  adjacency, and a qualified subject is never thereby
  eligible for a named pool or act.
- **Subject and standard are stated in words, never a silent
  verdict.** Every surface names its subject, the standard,
  each check checked, the evidence and assessor,
  the outcome, the failed check where one failed,
  the remedy or that none exists, and when the answer
  expires, in FA and EN where the surface does not
  already name them ("qualified for this pool until the
  next health check", "only methods both endpoints
  report are qualified; two methods were excluded by the
  foreign endpoint"), and any badge or toast only
  reinforces the word. Standard, evidence, outcome, and
  remedy are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, standard, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  qualification where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what remedy exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains qualified states its standing with
  the same prominence, and no surface lets the operator
  discover inqualification from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, standard, or
  qualification result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review qualification,
  remedy a failed check, re-check qualification, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on qualification states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Qualified, not qualified, unassessed, checkally qualified, revoked,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed qualification
  standard is never applied silently: the current standard and
  the standard that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-qualified, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  standard, checks, evidence, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, an qualification result is
  never shown without its subject and standard, and a
  secret beside an qualification result is never qualification text.
  Card, table, map, inspector, and event log carry the
  same subject, standard, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Qualification
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Qualified, not qualified, unassessed, revoked, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and standard names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and standard words stay with them, and
  no mirroring reverses qualified and not qualified,
  subject and standard, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by qualification.
- **Qualification keeps its identity and actions.** Each
  surface names its subject and standard in words;
  qualification, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside an qualification result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** An qualification result wraps
  with its surface without clipping subject, standard,
  evidence, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full qualification list, never an omitted row alone.
  In forced-colors, subject and standard identity and state survive
  in system colours and words; under reduced-motion,
  outcome changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every qualification change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and standard identity,
subject, standard, checks, evidence,
assessor, outcome, remedy, validity, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
qualified/not qualified/unassessed standard; the surfaces and
sections affected; the subject, standard, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; qualification wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing qualification to fake a pass,
hide an not qualified subject, widen qualification
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
qualification stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Qualification proof, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every qualification answer actually takes effect with its
  declared variant and semantics: the declared
  subject, standard, evidence, and outcome are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  standard, and outcome; qualified, not qualified, and unassessed
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on qualification is provably stated before
  commit with focus on Cancel, and a qualified subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no qualified/not qualified, subject/standard, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  standard, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, standard, and outcome read from words beside
  the qualification; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; qualification
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and an qualification change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, qualification transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never qualification acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   qualification treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Qualification state and empty text follow
  the same standard; no qualification word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An qualification
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No qualification change waives either
  gate; a destructive qualification action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no qualification
  surface labels a subject qualified or
  not qualified from an invented comparison, and no
  bulk-qualification pattern is introduced under
  D1.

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
into one qualification score. An qualification change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, standard, and identity in words, C4
checks, evidence, outcome, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
subject and standard identity, qualification evidence and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because Doctor ratings and findings read
in words while the standard, run time, and validity
never appear, benchmark consent, cleanup, and phases
are honest while the qualifying standard, failed
samples, and expiry stay anonymous, signed-release
verification is exact while the qualification result
stays unnamed, and certificate or service existence is
read as qualification, with
unknown, loading, and failed collapsed into absences and
no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| QLF1 | Manager verdict adopting this qualification process | Manager, UI/UX |
| QLF2 | One qualification family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| QLF3 | Subject, standard, checks, evidence, assessor, outcome, remedy, validity, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| QLF4 | Subject, standard, evidence, and outcome in words beside the subject, never a silent assessment or vanished toast | Frontend #1, QA |
| QLF5 | Unknown, loading, and failed qualification states named, subject standing or not | Frontend #2, Backend |
| QLF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| QLF7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| QLF8 | Qualification state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| QLF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| QLF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next diagnostic,
measurement, verification, or standing qualification
change so variant, subject, standard, evidence,
outcome, and remedy apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
