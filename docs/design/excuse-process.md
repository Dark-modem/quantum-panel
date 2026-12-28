# Excuse process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (excuse presentation,
naming, excuse variants, duty holder/subject/ground/
grantor/scope/expiry/closure presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs excuse
itself: why a duty, check, or rule that would otherwise
bind was not met, who offered that ground, who accepted
or refused it, what it covers, how long it lasts, and
what still remains owed
— a stored core artifact accepted without the usual
verification, an encrypted backup whose restore proof is
deferred, a certificate, key, token, or secret kept past
its rotation or renewal point, and desired state, a
bundle, or a report whose convergence is deferred by an
agent, a peer, or an operator. It is distinct from
neglect, which governs the missed due care itself; from
accountability, which governs who answers for an
outcome; from remedy, which governs what the harmed
party actually receives; and from a reason, an override,
or a justification string, which name a cause or a
manual value, not an accepted ground. Excuse governs
the accepted ground itself: the duty holder, the
subject, the duty or rule not met, the ground offered,
the grantor who accepted or refused it, scope and
limits, start and expiry, evidence, what remains owed,
revocation, and closure. A stated reason is not an
excuse, a manual override is not by itself an excuse,
a kept previous certificate is not by itself an excuse,
and no missed duty is excused by default; that judgement
is published, never assumed. It changes no surface,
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
| Excuse presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared excuse treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Excuse identity, duty holder, subject, duty, ground, grantor, scope, expiry, revocation, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the duty holder, the subject, the duty, the
ground, and the grantor, scope, expiry, and closure
rules; UI/UX states how excused, unexcused, refused, and
excuse-unknown are presented, named, and reached.
Neither may invent the other's half: excuse never
states a ground, a grantor, or a scope Backend did not
publish, and no surface presents a reason, an override,
or silence as an excuse in a way another surface
contradicts. A secret beside an excuse-bearing surface
is never excuse text, and no credential, token, or
private key is ever rendered to prove why a duty was
not met.

## 2. Excuse on merged `dev` today

No excuse component ships, and accepted grounds are
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `excuse`, `excused`,
`exemption`, `exempt`, `waiver`, `waived`, and
`justification` appear zero times, while `reason`
appears 78, `override` 20, `stale` 36, `expired` 18,
`backup` 139, `restore` 107, `schedule` 39, and
`forced-colors` zero. Whether a word means an accepted
ground, a stated cause, a manual value, or a deferred
check is carried by adjacency and a local label, and no
surface names duty holder, subject, duty, ground,
grantor, scope, expiry, evidence, what remains owed,
and closure together beside the subject.

Artifact excuse is the fullest grammar, one source
named and still local, an accepted exception reduced to
keeping a binary available. The cores artifact store
honestly distinguishes its sources in code — the public
quantum-cores repo, downloaded and re-verified with
sha256 and ed25519 before storing, against the unchanged
manual upload (`app.js:13609-13614`) — renders each
stored row with engine, version, OS and architecture,
size, a "From repo" or "Manual upload" badge
(`app.js:13664`), and the upload date, with named
Replace and Delete actions (`app.js:13671-13684`), and
honestly requires a signature for manual uploads
(`app.js:14150`). Yet the badge is the whole excuse
evidence: no surface names who accepted the manual
binary in place of the verified one, on what ground,
for how long, what verification remains owed, or when
the exception expires, and an unknown source value
falls into the same "Manual upload" badge as a real
upload, so excused, unexcused, and excuse-unknown are
one badge apart and a source label reads as an accepted
ground. Equal, older, and unknown against the repo all
render the same bare dash.

Backup excuse is the second dialect, a deferred restore
proof reduced to an encrypted copy and a schedule. The
panel honestly names its encrypted backups and what
they contain — FRP tomls, panel settings, peers
registry, and systemd units, encrypted with OpenSSL
AES-256-CBC keyed from the panel password
(`app.js:944-945`) — and honestly offers creating a
backup now and a backup schedule in words
(`app.js:946-948`). Yet no surface names who accepted
deferring each backup's restore proof, on what ground,
until when, who holds the password that opens it, or
what proof remains owed when the deferral ends, so
excused, unexcused, and excuse-unknown are one card
apart and encryption reads as an accepted ground. A
backup the operator downloaded, a backup only on this
server, and a backup whose password is lost are the
same grammar.

Credential excuse is the third dialect, deferred
rotation or renewal read as presence. The panel honestly
says a connected token is stored on this server and
sent only to github.com (`app.js:1240`), honestly
requires a matched certificate and key validated before
install with the previous certificate kept as backup
(`app.js:727`), honestly says its own authority signs
for the IP for 825 days and the CA is installed once
(`app.js:726`), honestly warns in a toast that a
certificate is expiring soon and names renewal or
certbot auto-renew (`app.js:8069`), and honestly warns
that a pasted bundle carries the link's keys, so keep
it private (`app.js:7141`). Yet no surface names who
accepted keeping each key, token, or secret past its
rotation or renewal point, on what ground, until when,
or what rotation remains owed, and a secret value can
be placed into a form field (`app.js:5580`) with no
excuse words beside it, so excused, unexcused, and
excuse-unknown are one field apart once the toast is
gone. Presence and an expiring toast read as an
accepted ground, and a kept previous certificate reads
as a declared excuse it never states.

Agent and peer excuse is the fourth dialect, a grantor
almost never named, deferred convergence read as an
override or silence. The panel honestly labels a manual
public IP an "Operator override (unverified)"
(`meshtabs.js:67`) and renders it in `<bdi>` beside the
agent (`meshtabs.js:3056`), honestly says network
apply and rollback run only with an explicit
confirmation step and a justify string (`index.html:3290`),
the agents hint honestly says endpoint servers are
enrolled with a token, online agents take Matrix
desired state and relay commands, and revoked agents
can never connect again (`app.js:642`), and the
dashboard honestly refuses to call a peer connected
while `peer_sync_required` stands, rendering warn and
"mesh unverified" (`app.js:1501-1502`, `3735-3736`).
Yet no surface names who accepted the unverified
override or the deferred convergence, on what ground,
for how long, or what verification remains owed, so
excused, unexcused, and excuse-unknown are one card
grammar apart and an override label, a justify string,
or silence reads as an accepted ground. `title=`
appears 117 times across the checked files.

## 3. The excuse contract

- **Excuse must earn its grantor.** A subject is
  presented as excused only at a strength that names a
  real, Backend-published duty holder, subject, duty,
  ground, and grantor, scope, expiry, and closure
  rules, and a manager verdict records why that
  variant, rather than a reason label, an override
  badge, a justify string, or direct labelling, carries
  the meaning. Excuse never creates a ground, a
  grantor, a scope, or an eligibility Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a
  shared excuse as a sole excuse, a stated reason as a
  grantor, encryption as an accepted ground, and an
  unknown grantor as this panel are forbidden.
- **One family, named variants, declared semantics.**
  Excuse is exactly one of: artifact excuse (a named
  stored binary against its duty holder, ground,
  grantor, and replace and delete consequences); backup
  excuse (a named backup copy against its duty holder,
  opening-key holder, ground, and retention and
  destruction rules); credential excuse (a named
  certificate, key, token, or secret against its duty
  holder, reach, ground, and expiry rule, never its
  value); agent excuse (a named desired state, bundle,
  or report against the agent or peer whose convergence
  was deferred and what revocation does to it); or no
  excuse, declared as such (grantor unknown, in words).
  Each variant states its duty holder, subject, duty,
  ground, grantor, scope, expiry, and closure in the
  same declaration and is never a second toast, badge,
  or refresh button in excuse clothing.
- **Excused, unexcused, and excuse-unknown are three
  facts.** A subject whose ground was accepted by a
  named grantor, a subject whose duty was missed with
  no accepted ground, and a subject whose ground or
  grantor was never published are each named in words
  and never collapsed into one dash, zero, badge, dot,
  toast, or absence. Refused, expired, revoked, closed,
  remedied, destroyed, lost, shared, superseded, and
  unreported are distinct further facts, excuse is
  never dressed as safe or as failed without the
  published rule, and excuse never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one excuse rule.** The same subject
  keeps one declared duty holder, duty, ground,
  grantor, and scope rule on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where
  the values are compared. A repo badge beside an
  upload date judged as an excuse, encryption beside a
  grantor never named, a copy beside its grantor, and a
  grantor named on one surface and reversed on another
  are forbidden without that declaration; `title` alone
  is never the excuse.
- **Excuse is a Backend fact, and says so.** A duty
  holder, duty, ground, and grantor, scope, expiry, and
  closure outcome run on the exact Backend-published
  ground, never on a browser timer, a string comparison
  of loaded reports, a source enum the browser maps to
  a friendlier word, or a fallback grantor, and the
  surface names that basis — and what replacing,
  downloading, importing, revoking, or deleting the
  subject does to the excuse — in words where an
  excused label could appear to contradict the
  evidence. Duty holders, duties, grounds, grantors,
  scopes, and expiries are Backend facts and are never
  decided by a browser percent, a meter width, or a
  refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable duty holder, duty, ground,
  grantor, scope, or excuse outcome is named in words
  and never a bare dash, a hidden hint, an empty plan,
  a grantor the browser supplies, or a silently
  swallowed fetch; a failed excuse read names the
  failure, which part of the ground still stands, and
  the retry, and never leaves a stale verdict dressed
  as current. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — artifact surface with grantor
  and replace and delete consequences reachable, backup
  surface with grantor and opening-key holder declared,
  credential surface with grantor and reach declared
  and value never rendered, or agent surface with
  grantor and revocation consequence reachable — with
  its keyboard model stated once; the same subject is
  never excused on one surface, merely stored on
  another, and absent on a third without a verdict
  recording why. Acting on an excuse states whether it
  downloads, uploads, replaces, imports, grants,
  refuses, revokes, closes, or deletes, what evidence
  it re-reads, and what stop and rollback do to the
  ground, before the operator commits; a destructive
  replace, delete, or revocation confirms with focus on
  Cancel and names the excuse it ends.
- **Excuse is a promise kept in words.** A duty holder,
  duty, ground, grantor, or scope is never changed
  without the old and new rules both named in words
  before the change; a partial excuse names which
  subjects were excused and which were not, an empty or
  invalid excuse field is refused in words, never
  parsed as unexcused, off, or a default, and an
  expired or revoked excuse is a named state, never a
  silent absence. Declared excuse is part of the value:
  card, table, chart, meter, and copied report carry
  one subject under one declared excuse rule, and
  excuse never turns an excuse-unknown ground into a
  verdict or a pending confirmation into an accepted
  ground.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published duty holder,
  subject, duty, ground, grantor, scope, and state;
  artifact excuse names its grantor and consequences,
  backup excuse its grantor and opening-key holder,
  credential excuse its grantor and reach, and agent
  excuse its grantor and revocation consequence, and a
  secret beside an excuse-bearing surface is never
  excuse text. Excuse is never auto-corrected by a
  decision; forcing a grant, refusal, or closure is a
  separate, confirmed operator action on the exact
  subject and grantor.
- **Type and colour come from tokens only.** Excuse text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are closed. Excused, unexcused,
  excuse-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical excuse values
  stay one token isolated in `<bdi>` under Q4, grantor
  and ground words stay with them, and no mirroring
  reverses duty holder and subject, giver and receiver,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by an excuse state.
- **Excuse keeps its identity and actions.** Each
  excuse-bearing subject or verdict names its subject
  in words, its duty holder, duty, ground, and grantor
  are stated beside it and never by colour or glyph
  alone, and any action inside or beside an
  excuse-bearing surface is a real control keeping the
  32px fine-pointer and 44px touch floors. No excuse
  option, subject, grantor, or rollback path is
  reachable only by hover or `title`.
- **Size and survival are declared.** An excuse-bearing
  subject wraps with its surface without clipping
  subject, duty holder, duty, ground, grantor, scope,
  expiry, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating excuse
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, excuse identity and state
  survive in system colours and words; under
  reduced-motion, an excuse-bearing word still updates
  in words without moving content or implying a ground
  that has not been accepted.

## 4. Proposal gate

Every excuse change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
reason label, an override badge, a justify string, or
direct labelling cannot carry the meaning as well; the
excuse identity, duty holder, subject, duty, ground,
grantor, scope, expiry, closure, and coverage semantics
as published by Backend, including what happens on
failure, pending, partial excuse, conflict, confirmation
expiry, rollback, and re-measurement and when the excuse
takes effect; the variant and its presentation pattern
and excused/unexcused/excuse-unknown rule; the surfaces
and sections affected; the excuse and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; excuse wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing excuse to fake an accepted
ground, hide a grantor, overwrite a ground silently,
spend a confirmation window silently, hold a value, or
carry state is forbidden. No data, state, rule, or
effect is invented here; an unproven excuse stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Excuse proof, every change

Proof is per surface, never per excuse in isolation, in
FA and EN, light and dark.

- Every excuse actually takes effect with its declared
  variant and semantics: the declared duty holder,
  subject, duty, ground, and grantor are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The excuse is announced with its subject and scope;
  excused, unexcused, and excuse-unknown read in words,
  and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: subjects
  at grant, at refusal, at expiry, and across excuse
  render the declared state, verdict, and label, an
  excused claim follows exactly the declared rule, a
  partial excuse names every subject's outcome,
  confirmation expiry rolls back in words, a failed
  read names which part of the ground still stands, and
  one subject keeps one excuse rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  duty holder/subject, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, duty
  holder, duty, ground, grantor, scope, expiry,
  closure, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  excuse; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; excuse controls
  are reachable by keyboard with effect announced, a
  destructive replace, delete, or revocation confirms
  with focus on Cancel, and an excuse change never
  strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, excuse-bearing updates still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never excuse acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared excuse
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both plans; the denominator never silently
   shrinks, and a removed dialect needs scripted proof
   of no consumption on the merged tree, including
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
  keys and exact FA/EN text of #77 are the single basis
  for state text. No parallel system, synonymous key,
  or new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend
  #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of
  62 keys are wired today. Excuse state and empty text
  follow the same rule; no excuse or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An excused
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No excuse change waives either gate;
  a destructive action beside an excuse-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  excuse labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection excuse pattern is introduced under D1.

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
into one excuse score. An excuse change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, duty holder, duty, ground, grantor,
scope, expiry, closure, and identity in words, C4
excuse, what remains owed, consequence, and named
states stated, C5 direction and values honest in FA/RTL
and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, duty
holder and ground and identity, excuse and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries artifact,
backup, credential, and agent dialects with no declared
duty holder, duty, ground, grantor, scope, expiry, or
closure, a source badge with no grantor beside it, an
encrypted backup with no deferral grantor beside it, a
stored token with no reach beside the result, and
unreported counterparts rendered as the same dash as a
mismatch, with unknown, loading, and failed collapsed
into dashes, absence, fallback grantors, or swallowed
reads and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EXC1 | Manager verdict adopting this excuse process | Manager, UI/UX |
| EXC2 | One excuse family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EXC3 | Subject, duty holder, duty, ground, grantor, scope, expiry, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| EXC4 | Subject identity, duty holder, and ground in words beside the excuse-bearing form, never a bare silence or badge | Frontend #1, QA |
| EXC5 | Unknown, loading, and failed excuse states named | Frontend #2, Backend |
| EXC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EXC7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| EXC8 | Excuse state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EXC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EXC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next artifact, backup,
credential, or agent change so variant, subject, duty
holder, duty, ground, grantor, scope, and expiry apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
