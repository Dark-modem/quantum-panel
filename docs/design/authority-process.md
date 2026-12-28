# Authority process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (authority
presentation, naming, variants, holder and grantor
identity, act, scope, delegation, and completeness, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every authority relied on by an operator — who may perform or decide a named act over a named subject, granted by whom, from what source of right, through what delegation chain, inside what scope and limits, and until when: signing authority, operator and session authority, token and credential authority, and agent, desired-state, or peer authority.
It is distinct from permission, consent, agreement,
attestation, certification, qualification, eligibility,
candidate, participation, membership, enrolment,
successor, and availability: permission governs whether
an act is allowed, consent a grantor's agreement to a
named act, and certification an identity or key binding,
while authority governs the right itself — its exact
holder, grantor, source, delegation chain, subject, act,
scope and quantifier (this one, each, both, all, or none),
limits, conditions, granted time, freshness, validity,
renewal, revocation, accountability, and what it does not
cover. Authority can be genuine yet exceeded, current yet
self-asserted, and complete for one scope while silent on
another; absence of an authority statement is never proof
of no authority unless the holder denominator is named,
and two grants derived from one token, cache, or push are
never independent authority. A private key, token, or
secret beside the authority result is never authority
text and is never re-shown. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Authority presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared authority treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Holder, grantor, source of right, delegation chain, subject, act, scope, limits, conditions, validity, verification, renewal, revocation, accountability, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the holder, grantor, source of right, delegation chain, subject, act, scope, limits,
conditions, validity, verification, renewal, and revocation; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: the authority
surface never states authorized, revoked, undetermined, or
selected Backend did not publish, and no authority is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means authorized.

## 2. Authority on merged `dev` today

No authority component ships, and who may act is rebuilt per surface under competing words.
Across the fifteen panel script, markup, and style
files checked on merged `dev`, `authority` appears 5
times, `authorize` 12, `authorized` 11, `authorization`
9, `permission` 5, `consent` 6, `issuer` once, `signed`
49, `signature` 15, `revoke` 38, `revoked` 25, `admin`
11, `owner` 29, `grant` and `mandate` zero, `delegate`
3 and `delegation` 3 (event-handler comments, never a
grant of right), `credential` 4, `token` 478, `session`
98, `login` 93, and `forced-colors` zero; whether the
right is a certificate authority, a signed release, a
login session, a scoped token, an enrolled agent, or a
peer is carried by adjacency and local labels, and no
surface names holder, grantor, source of right,
delegation chain, subject, act, scope, limits, granted
time, validity, renewal, revocation, and what the
authority does not cover beside the control it stands over.

Certificate and signing authority is the only named
authority grammar and still local. The panel honestly
says it creates its own authority, signs a certificate
for the IP for 825 days, and the CA is installed once
(`app.js:726`, `index.html:3411`), honestly names no
certificate, days left, and source
(`app.js:8047-8052`), and the update review honestly
states a checksum manifest and signature are verified
before install and a failed check refuses the update
(`app.js:5297`), while a legacy release response
honestly never authorizes an explicit POST
(`app.js:4791`). Yet no surface names the signing
holder, who granted it, what acts and subjects the
signature covers, when the right was granted, how it is
renewed or revoked, or what a compromised or superseded
authority would look like, so authorized, merely signed,
signature-present-but-unverified, and never authorized
share one review row and vanished toasts.

Token and credential authority is a second grammar,
scope stated for one token and inferred for the rest.
The GitHub token field honestly names its required
permission in words, "Contents — Read-only", isolated in
`<bdi>` (`index.html:3215`, `app.js:1238-1239`), and a
403, 404, or rate limit honestly reads "Permission
insufficient" rather than success (`app.js:4947`).
Yet no surface beside the other tokens names holder,
grantor, included and excluded acts, subject, limits,
expiry, or revocation path, and insufficient,
not-found, and rate-limited collapse into one phrase, so
authorized, exceeded, expired, and never authorized
share one hint grammar and a wider scope can silently
be read from a narrower one.

Operator and session authority is a third grammar,
presence read as right. Session and unauthorized
failures honestly return the operator to the login
screen rather than dressing a dead session as standing
(`app.js:71`), and access changes honestly state that
only the panel web service restarts and tunnels keep
running. Yet no surface names which operator holds
which acts over which subjects, who granted them, what
a session may and may not do, when it expires, or how
it is revoked, so authorized, merely logged in,
expired, and never authorized share one topbar.

Agent, desired-state, and peer authority is a fourth
grammar, command read as right. Agent hints honestly
say online agents take Matrix desired state and relay
commands while a revoked agent can never connect again
(`app.js:642`), the fleet subtitle honestly counts
revoked agents in words (`app.js:3130`), and the
dashboard honestly refuses to call a peer connected
while `peer_sync_required` stands, rendering warn and
"mesh unverified" (`app.js:1501-1502`, `3735-3736`).
Yet no surface beside an agent or peer names who
granted command authority, over what acts and subjects,
through what delegation, inside what limits, or what
revocation leaves standing, so authorized,
self-asserted, stale, and unreported are read as one
card fact. `title=` appears 115 times across the
checked files, with no declared rule for which
authority explanation a surface uses.

## 3. The authority contract

- **Authority must earn its place.** The authority
  surface is presented only when it names a real,
  Backend-published holder, grantor, source, subject, act, scope, limits, delegation chain, verifier,
  validity, verification, renewal, revocation, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Authority never
  creates an authorized, exceeded, undetermined, or admitted
  authority Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by the authority alone.
  Inventing the authority dialect per section, and
  calling signing, token, operator,
  agent, and peer authority the same
  authority
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Authority is exactly one of: signing authority
(certificate authority or signed release or artifact,
covered acts and subjects, refusal on failed check);
token authority (named holder, included and excluded
acts, limits, expiry, revocation); operator authority
(session holder, acts, subjects, expiry, revocation);
agent or peer authority (command grantor, delegation,
scope, revocation consequence); or internal handling
declared as not authority (an event-handler delegation
or layout variable with no operator right).
Each variant states its holder, grantor, source, subject, act, scope, limits, delegation chain, verifier,
  validity, verification, renewal, and revocation in
  the same declaration and is never a second badge,
  toast, or bare dash in authority clothing.
- **Authorized, revoked or expired, and never authorized
  are three facts.** Authorized names an act a named holder may perform over a named
  subject inside its scope, limits, and validity window under a named
  grantor and source, revoked or expired names authority that
  no longer stands, and never authorized names an act no
  grant has established; expiring soon, unverified,
  mismatched, conditionally authorized, undetermined, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. An
  authorized holder is never merely present, running,
  enrolled, enabled, or newer, an unauthorized subject
  is never promised from absence alone, and a qualified
  or eligible subject is never authorized by adjacency,
  and an authorized holder is never thereby qualified
  or eligible for a named pool or act.
- **Holder and grantor are stated in words, never a silent
  authority.** Every surface names its holder, the grantor, the source,
  the subject, the act, the scope and limits, the delegation chain, the verifier, the granted time,
  the validity window,
  the verification, the renewal owner, and the
  revocation path, in FA and EN where the surface does not
  already name them ("signed authority verified for this
  artifact; authority, act, and standard named beside it",
  "token authority for this subject until the named time;
  excluded acts named beside it"), and any badge or toast only
  reinforces the word. Holder, grantor, source, act, scope, limits, delegation, validity, verification, and
  renewal are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the holder, grantor, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the authority where acting on the result disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what renewal or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains authorized states its standing with
  the same prominence, and no surface lets the operator
  discover loss of the authority from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable holder, grantor, or
  authority result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review authority,
  renew or replace, re-check authority, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the authority states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Authorized, revoked, never authorized, conditionally authorized, undetermined, exceeded,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed holder,
  grantor, scope, or verification is never changed silently: the current
  holder and scope and the holder and scope that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-authorized, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published holder, grantor, subject,
  act, scope, limits, delegation, validity, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, the authority result is
  never shown without its holder, subject, act, and grantor, and a
  secret beside the authority result is never authority text.
  Card, table, map, inspector, and event log carry the
  same holder, subject, act, grantor, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Authority
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Authorized, revoked, never authorized, undetermined, exceeded, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical holder and grantor names
  and values stay one token isolated in `<bdi>` under
  Q4, holder and grantor words stay with them, and
  no mirroring reverses authorized and revoked,
  holder and grantor, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by authority.
- **Authority keeps its identity and actions.** Each
  surface names its holder and grantor in words;
  authority, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the authority result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** The authority result wraps
  with its surface without clipping holder, grantor,
  validity, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full authority list, never an omitted row alone.
  In forced-colors, holder and grantor identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every authority change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the holder and grantor identity,
source, subject, act, scope, limits, delegation, validity,
verification anchor, renewal, revocation, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
authorized/expired-or-revoked/never-authorized standard; the surfaces and
sections affected; the holder, subject, act, grantor, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; authority wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the authority to fake a pass,
hide an unauthorized subject, widen the authority
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unauthorized
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Authority verification, every change

Authority is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every authority answer actually takes effect with its
  declared variant and semantics: the declared
  holder, grantor, source, subject, act, scope, limits, delegation, validity, and verification are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its holder, subject,
  grantor, and validity; authorized, revoked or expired, and never authorized
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on the authority is provably stated before
  commit with focus on Cancel, and an authorized holder provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no authorized/revoked, holder/grantor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no holder, subject,
  grantor, validity, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Holder, subject, act, grantor, and validity read from words beside
  the authority; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; authority
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the authority change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, authority transitions still without
  moving content.

A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a
pass. Green CI alone is never authority acceptance, and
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
   authority treatment and the pilot surface in one pull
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
  are wired today. Authority state and empty text follow
  the same standard; no authority word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The authority
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No authority change waives either
  gate; a destructive authority action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no authority
  surface labels a subject authorized or
  not authorized from an invented comparison, and no
  bulk-authority pattern is introduced under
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
into one authority score. The authority change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 holder, grantor, and identity in words, C4
scope, limits, delegation, validity, trust, and named states stated,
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
holder and grantor identity, scope,
limits, validity and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
the certificate authority and signature/checksum verification read in words while
holder, grantor, source, scope, and granted time never appear,
one token permission is honest in words
while other tokens state no scope, session presence and
revoked counts read in words while acts and expiry
stay anonymous, and peer words are honest while
delegation, limits, scope, and standing time are absent, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| AUT1 | Manager verdict adopting this authority process | Manager, UI/UX |
| AUT2 | One authority family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| AUT3 | Holder, grantor, source, subject, act, scope, limits, delegation chain, verifier, validity, verification, renewal, revocation, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| AUT4 | Holder, grantor, source, subject, act, scope, limits, delegation, validity, and verification in words beside the subject, never a silent authority or vanished toast | Frontend #1, QA |
| AUT5 | Unknown, loading, and failed authority states named, subject standing or not | Frontend #2, Backend |
| AUT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| AUT7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| AUT8 | Authority state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| AUT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| AUT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signing, token, operator,
agent, or peer authority
change so variant, holder, grantor, source, subject, act, scope, limits,
validity, verification, renewal, and revocation apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
