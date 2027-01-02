# Consent scope process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (consent scope
presentation, naming, variants, grantor and subject
identity, bounds, exclusions, and completeness, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs the boundaries of every consent
relied on by an operator — who consented to which acts,
on which named subjects, for which purpose, over which
data, within which numeric, geographic, and temporal
bounds, under which conditions and exclusions, until
when, and how the scope is narrowed, widened, or
withdrawn: benchmark endpoint consent scope, tunnel
capability scope, destructive-action confirmation scope,
update and install consent scope, and agent enrolment
and revocation scope.
It is distinct from consent, agreement, permission,
authorization, attestation, certification,
qualification, eligibility, candidate, participation,
membership, enrolment, successor, and availability:
consent governs permission to act, agreement the
commitment between parties, and permission a standing
entitlement, while consent scope governs the boundary
itself — the grantor and their authority, the exact
acts included and excluded, subjects and quantifier
(this one, each, both, all, or none), purpose, data
classes, bounds and their units, conditions,
duration and renewal, widening and narrowing,
exceedance, and what no one consented to. Consent for
one act is never consent for a neighbouring act,
consent from one endpoint is never consent from both,
and a wider scope is never inferred from a narrower
one, a default, or silence; absence of consent is
never proof of refusal unless the grantor denominator
is named, and two consents derived from one push,
cache, feed, or default are never two grantors. A
private key or secret beside the scope result is never
scope text. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Consent scope presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared scope treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, acts, grantor identities, authority, purpose, data, bounds, exclusions, conditions, duration, widening, narrowing, exceedance, validity, verification, re-check, withdrawal, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, acts, grantor identities,
authority, purpose, data, bounds, exclusions,
conditions, duration, widening, narrowing, exceedance,
validity, verification, re-check, and withdrawal; UI/UX
states how that answer is presented, named, and
reached. Neither may invent the other's half: the scope
surface never states in scope, out of scope,
undetermined, or selected Backend did not publish, and
no scope is derived from a newer version string, a
recommended tag, a missing row, a primary button, an
enabled control, or a guess that available means
consented.

## 2. Consent scope on merged `dev` today

No consent scope component ships, and the boundary of
consent is rebuilt per surface under competing words.
Across the four panel files checked on merged `dev` at
`f662e58` (`app.js`, `index.html`, `meshtabs.js`,
`mesh.js`), `consent` appears 5 times and `scope` 22,
while `allow` appears 29, `permission` 3, `authorize`
5, `grant` and `withdraw` are zero, `revoke` 23,
`opt-in` once, `agree` once, `confirm` 133, and
`forced-colors` zero; whether the boundary comes from
two endpoint receipts, a port range in a hint, a
confirmation dialog, a signed candidate, or an
enrolment flag is carried by adjacency and local
labels, and no surface names the grantor, their
authority, the acts included and excluded, purpose,
data, bounds, conditions, duration, and withdrawal
path beside the control or reading it stands over.

Benchmark endpoint consent is the most complete scope
grammar and still local. The wizard honestly requires
consent from both endpoints with cleanup acknowledged
separately by each (`index.html:3109`), names the
consent, sampling, and cleanup-receipt phases in words
(`app.js:10195`), and honestly says both endpoints
confirmed cleanup only when that fact holds and
otherwise calls cleanup unverified (`app.js:10216`).
Yet no surface names which acts each endpoint
consented to beyond the run, which data sampling may
touch, how long consent stands, whether a late,
partial, or stale receipt still counts, or how one
endpoint narrows or withdraws its scope mid-run, and a
missing peer collapses to a bare dash in the receipt
line (`app.js:10217`), so in scope, one-sided, stale,
and never consented share one hint grammar and "both"
can silently become "one".

Tunnel capability scope is a second grammar, a bound
stated in a hint. The tunnel hint honestly says both
endpoints must advertise the Matrix capability with
1-20 forwarded ports (`app.js:645`), and agent hints
honestly say online agents receive desired state and
relay commands while a revoked agent never reconnects
(`app.js:642`). Yet no surface names who granted the
port bound, whether it covers this tunnel or every
tunnel, what happens at the twenty-first port, or
whether relay consent covers the traffic classes the
tunnel actually carries, so inside the bound, at the
bound, beyond the bound, and never consented share one
hint and a numeric limit reads as the whole scope.

Update and install consent is a third grammar, scope
claimed by a signature. The update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), the signed candidate is validated
field by field including a 64-hex SHA-256 with no URL
accepted (`app.js:4824-4829`), and manual artifact
upload honestly requires a base64 ed25519 signature
and says sha256 and ed25519 are verified before
anything is stored (`app.js:13878`, `14150`, `14166`).
Yet no surface separates what the operator consented
to (this version, this channel, this downtime) from
what the signature binds (these bytes, this signer),
names the grantor or trust anchor, or states whether
consent covers restart, rollback, and the next
version, so in scope, merely signed, digest-matched
but signer-unverified, and never consented share one
review row and vanished toasts.

Desired-state, peer, and revocation scope is a fourth
grammar, a boundary claimed by a push. The dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands and renders warn with
"mesh unverified" (`app.js:1501-1502`, `3735-3736`),
and three-way counts honestly name "Three-way match"
or "Mismatch" in words (`app.js:14326-14334`). Yet no
surface says which revision each side consented to
receive, which acts a revoked agent's scope still
permits, what `peer_sync_required` demands, since
when, or what clears or terminates it, and an
unreported count or verdict is the same bare dash
(`app.js:14322`, `14331`), so a pinging but diverged
peer, a peer still converging, and an in-scope peer
share one warn badge and connection reads as consent.
`title=` appears over a hundred times across the
checked files, with no declared rule for which scope
explanation a surface uses.

## 3. The consent scope contract

- **Consent scope must earn its place.** The scope
  surface is presented only when it names a real,
  Backend-published subject, acts, grantors, authority,
  purpose, data, bounds, exclusions, conditions,
  verifier, duration, validity, verification, re-check,
  withdrawal, and consequence, and a manager verdict
  records why that variant, rather than a state word, a
  version label, or direct labelling, carries the
  meaning. Scope never creates an in-scope, out-of-scope,
  undetermined, or admitted scope Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by the scope alone. Inventing the scope dialect per
  section, and calling endpoint, capability, update,
  desired-state, and revocation scope the same scope
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Consent scope is exactly one of: endpoint scope
  (consent and cleanup stated by each endpoint itself,
  separately, acts and data named); capability scope
  (advertised capability, numeric bounds with units,
  exceedance named); update scope (version, channel,
  downtime, restart, and rollback named beside the
  signature); desired-state scope (revision each side
  consented to receive, push and receipt separated);
  revocation scope (acts withdrawn, acts surviving,
  effective moment named); or internal material
  declared as not consent scope (a cache or layout
  variable with no operator consent).
  Each variant states its subject, acts, grantors,
  authority, purpose, data, bounds, exclusions,
  conditions, verifier, duration, validity,
  verification, re-check, and withdrawal in the same
  declaration and is never a second badge, toast, or
  bare dash in scope clothing.
- **In scope, out of scope or withdrawn, and never
  consented are three facts.** In scope names acts a
  named grantor consented to for a named subject,
  purpose, and bound inside its validity window under a
  named trust anchor and standard, out of scope or
  withdrawn names consent that no longer stands or an
  exceedance that defeats it, and never consented names
  acts no grantor has consented to; expiring soon,
  unverified, mismatched, conditionally in scope,
  undetermined, unreported, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled
  control, or success signal. An in-scope subject is
  never merely present, running, enrolled, enabled, or
  newer, an out-of-scope subject is never promised from
  absence alone, a qualified or eligible subject is
  never in scope by adjacency, and an in-scope subject
  is never thereby qualified or eligible for a named
  pool or act.
- **Subject and grantors are stated in words, never
  silent scope.** Every surface names its subject, each
  grantor, the acts included and excluded, each
  authority, the purpose, the data, the bounds and
  units, the conditions, the verifier, the duration,
  widening and narrowing paths, exceedance, the
  validity window, the verification, the re-check
  owner, and the withdrawal path, in FA and EN where
  the surface does not already name them ("both
  endpoints consented to sampling and cleanup for this
  run; peer receipt still missing", "1-20 forwarded
  ports consented for this tunnel; the twenty-first is
  out of scope"), and any badge or toast only
  reinforces the word. Grantors, acts, authority,
  purpose, data, bounds, exclusions, conditions,
  duration, exceedance, validity, verification, and
  re-check are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, grantors, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the scope where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what re-check or restore exists, and
  what cannot be restored before the operator commits,
  confirms with focus on Cancel where the act is
  destructive, and never hides fate behind a generic
  confirm; a subject that merely remains in scope
  states its standing with the same prominence, and no
  surface lets the operator discover loss of the scope
  from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, grantor, or scope
  result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review scope, widen or
  narrow, re-check scope, withdraw, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the scope
  states whether it applies immediately or on restart,
  what it interrupts, what survives, and what the
  rollback is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** In
  scope, out of scope, never consented, conditionally
  in scope, undetermined, withdrawn, expired,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. Changed grantors, acts, bounds, or duration
  is never changed silently: the current scope and the
  scope that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-consented, or a
  default lifetime. A bound is never silently clamped
  or defaulted, and clearing a field is rejected in
  words or the filtering it performs is named.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject, acts,
  grantors, authority, purpose, data, bounds,
  exclusions, conditions, duration, exceedance, validity,
  and resulting state; remaining validity is named with
  its clock and never silently replaces the expiry
  moment, the scope result is never shown without its
  subject, acts, and grantors, and a secret beside the
  scope result is never scope text. Card, table, map,
  inspector, and event log carry the same subject, acts,
  grantors, exceedance, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Scope text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. In-scope, out-of-scope,
  never-consented, undetermined, withdrawn, and expired
  states are never carried by accent colour, badge, dot,
  ring, greyed row, or glyph alone; the state reads in
  words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and
  grantor names and values stay one token isolated in
  `<bdi>` under Q4, subject and grantor words stay with
  them, and no mirroring reverses in scope and out of
  scope, subject and grantor, included and excluded,
  Iran and foreign, or remaining and elapsed. Fixed
  agent order under D4 is never re-sorted by scope.
- **Consent scope keeps its identity and actions.**
  Each surface names its subject and grantors in words;
  scope, exceedance, fate, and result are stated beside
  them and never by colour or glyph alone, and any
  action inside or beside the scope result is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No criteria, reason, or result is reachable
  only by hover, `title`, or a toast that has already
  vanished.
- **Size and survival are declared.** The scope result
  wraps with its surface without clipping subject,
  grantors, exceedance, validity, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating history is a named variant with a
  keyboard-reachable path to the full grantor and
  exceedance list, never an omitted row alone. In
  forced-colors, subject and grantor identities and
  state survive in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a pass that did not happen.

## 4. Proposal gate

Every consent scope change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the subject
and grantor identities, subject, acts, authority,
purpose, data, bounds, exclusions, conditions,
validity, verification anchor, re-check, withdrawal,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, exceedance, and rollback and when
the answer takes effect; the variant and its control
pattern and in-scope/expired-or-withdrawn/never-consented
standard; the surfaces and sections affected; the
subject, acts, grantors, and call-site denominator
counted on merged `dev` before the change,
script-injected markup included; scope wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the scope to fake a pass, hide an
out-of-scope subject, widen the scope silently, or
carry state is forbidden. No data, threshold, or effect
is invented here; an out-of-scope claim stays unbuilt.
An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never
moves a tally.

## 5. Consent scope verification, every change

Consent scope is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every scope answer actually takes effect with its
  declared variant and semantics: the declared subject,
  acts, grantors, authority, purpose, data, bounds,
  exclusions, conditions, duration, exceedance, validity,
  and verification are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The result is announced with its subject, grantors,
  exceedance, and validity; in scope, out of scope or
  withdrawn, and never consented read in words, and
  empty, loading, and failed states are named, never a
  standing subject dressed as replaced, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the scope is provably stated
  before commit with focus on Cancel, and an in-scope
  subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no in-scope/out-of-scope, subject/grantor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  grantor, exceedance, validity, consequence, or action
  is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, acts, grantors, exceedance, and validity read
  from words beside the result; removing colour and
  badge styling loses no information.
- Focus survives update and re-render; scope controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and
  the scope change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, scope transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded
up to a pass. Green CI alone is never consent scope
acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared scope
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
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
  keys and exact FA/EN text of #77 are the single party
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Scope state and empty text follow the
  same standard; no scope word is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The scope surface
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No scope change waives either gate; a
  destructive scope action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no scope
  surface labels a subject in scope or out of scope from
  an invented comparison, and no bulk-scope pattern is
  introduced under D1.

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
into one consent scope score. The scope change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, grantors, and identity in words, C4
acts, bounds, exclusions, duration, validity, and named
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
Ownership is the only pass; family and semantics,
grantor and subject identity, bounds, exclusions,
validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
endpoint consent and cleanup receipts are honest per
endpoint while acts, data, duration, and withdrawal
never appear and a missing peer is a bare dash, the
1-20 port bound reads in words while its grantor,
coverage, and exceedance stay anonymous, signature and
checksum verification read in words while what the
operator consented to is never separated from what the
signature binds, and peer state words are honest while
revision, sync demand, scope, and standing time are
absent, with unknown, loading, and failed collapsed
into absences and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CSC1 | Manager verdict adopting this consent scope process | Manager, UI/UX |
| CSC2 | One consent scope family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CSC3 | Subject, acts, grantors, authority, purpose, data, bounds, exclusions, conditions, verifier, duration, validity, verification, re-check, withdrawal, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CSC4 | Subject, acts, grantors, authority, purpose, data, bounds, exclusions, conditions, duration, exceedance, validity, and verification in words beside the subject, never silent scope or vanished toast | Frontend #1, QA |
| CSC5 | Unknown, loading, and failed scope states named, subject standing or not | Frontend #2, Backend |
| CSC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CSC7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| CSC8 | Consent scope state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CSC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CSC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next endpoint, capability,
update, desired-state, or revocation scope change so
variant, subject, acts, grantors, authority, purpose,
data, bounds, exclusions, conditions, duration,
exceedance, validity, verification, and re-check apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
