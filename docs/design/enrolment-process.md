# Enrolment process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (enrolment presentation,
naming, enrolment variants, enrollee/role/label/expiry/
token-state/completion presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every enrolment shown to or performed
by an operator: admitting a named endpoint agent into
the panel under a named role, label, country or
datacenter, and expiry, by a single-use credential the
operator mints and carries to the endpoint, until the
panel publishes that the agent is enrolled, the
credential expires or is revoked or used, or enrolment
fails. Enrolment is admission, never by itself
installation, first connection, being online, actually
participating, roster membership, consent to a later
action, or proof of any of those. A minted token is
never an enrolled agent, a copied command is never a
completed enrolment, and an agent appearing in a list
is never, without published words, proof of which
credential admitted it. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts. The enrolment
credential itself, and any command carrying it, is a
secret: it is shown once to the operator who minted it
and never appears in logs, toasts, titles, copied
reports, or enrolment text governed here.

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
| Enrolment presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared enrolment treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Enrolment identity, enrollee, role, label, country, datacenter, expiry, single-use, credential state, completion, failure, re-enrolment, eligibility, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who may enrol, under what role and label, how
long a credential lives, whether it is single-use, when
enrolment is complete, and what expiry, revocation,
reuse, and failure mean; DevOps owns credential and
server-token matters; UI/UX states how that enrolment is
named and reached. Neither may invent the other's half:
an enrolment surface never states a role, expiry,
completion, or failure Backend did not publish, and no
issued, awaiting, enrolled, expired, revoked, or failed
state is derived from a browser timer, a copied command,
a list row appearing, or a guess about what the operator
probably ran on the endpoint.

## 2. Enrolment on merged `dev` today

No enrolment component ships, and admission is rebuilt
per surface under competing grammars. Across the ten
panel files checked, `enroll` appears 68 times,
`enrollment` 16, `enrolled` 19, and `enrolment` zero,
while `register` appears 32 times, `invite` zero,
`revoke` 30, and `token` 429, and `forced-colors` is
zero; whether a word means minting a credential, running
an installer, an agent connecting for the first time, an
agent already on the roster, or a credential that can no
longer admit anyone is carried by adjacency and local
labels, and no surface names enrollee, role, label,
expiry, credential state, and completion beside the
enrolment itself. Enrolment is distinct from
participation, membership, and consent: enrolment
admits, participation is actually taking part,
membership lists, and consent permits a later action.

The guided add-agent dialog is the fullest grammar and
still local: it honestly states one token enrols exactly
one endpoint agent and is shown once (`app.js:612`),
asks role, expiry in days, and server name before
minting (`index.html:3646-3659`), warns the token is
shown only once and cannot be viewed again
(`index.html:3623`, `3660`), separates install-and-enrol
from enroll-only for an already installed agent
(`index.html:3664-3670`), and has waiting and connected
words (`app.js:630-631`), so admission, one-time
display, and completion are all sayable. But the expiry
the operator picks is a day count, never the date the
credential dies beside the token; closing the dialog
leaves no named credential state to return to — issued,
awaiting the agent, used, expired, or revoked; and no
surface beside the agent afterwards names when it
enrolled, under which label or role it was admitted, or
whether the connected word the operator saw was this
enrolment or an agent that was already there, so minted,
copied, awaiting, and enrolled are one dialog apart.

The mesh wizard is the second grammar, enrolment as a
three-step mint: it honestly names the token single-use
and says the agent enrols itself and appears here
(`meshtabs.js:167`, `174`, `193`, `196`), collects name,
role with country and datacenter, and token validity
with day chips (`meshtabs.js:183`, `192`), and confirms
the minted token is valid for a single use
(`meshtabs.js:185`). But its default validity is 365
days where the guided dialog defaults to 7, the typed
day count is silently clamped into range and an unread
value silently becomes the default, an empty label
silently becomes a generated name, and after minting
there is no waiting, connected, expired, or failed state
beside the credential at all — closing the wizard is the
end of the record the operator can see, so a credential
awaiting its agent, a credential lost with the dialog,
and a completed enrolment are one close button apart.

Topology-wizard enrolment is the third grammar, admission
inside server creation: each added server honestly gets
a fresh enrolment token, the exact install command, and
a live waiting-or-connected indicator, with a fixed
seven-day expiry. But the expiry is never named beside
the command, completion is inferred from an agent with
the same name reporting online rather than from a
published enrolment fact for this credential, and a
failed read while waiting is swallowed, so awaiting,
unreadable, enrolled under a colliding name, and failed
are one waiting pill apart; the credential travels inside
a copyable command with no one-time-display warning of
the kind the guided dialog honestly gives.

The enrolled roster is the fourth grammar, admission read
backwards from presence: the agents hint honestly states
endpoint servers are enrolled with a token, online agents
take Matrix desired state and relay commands, and
revoked agents can never connect again (`app.js:642`),
the fleet subtitle counts versions and revoked agents in
words and names the empty state (`app.js:3130`), empty
states honestly say to enrol an agent first
(`app.js:10342`, `13064`), the benchmark honestly
requires two enrolled topology members
(`index.html:3108`), and the revoked-token sentence
honestly states a revoked token can never enrol an
agent even if unused and unexpired (`i18n-fa.js:3488`).
But no surface beside an agent names enrolled-at,
enrolled-by, the admitting credential's fate, or the
re-enrolment path beside a revoked or never-connected
agent, and enrolled, online, participating, and revoked
share one card grammar, so admission, presence, and
taking part are read as one fact. `title=` appears 99
times.

## 3. The enrolment contract

- **Enrolment must earn its enrolment claim.** An
  enrolment surface is presented only when it names a
  real, Backend-published enrolment fact for a named
  enrollee, role, and expiry and a manager verdict
  records why that variant, rather than a state word, a
  toast alone, or direct labelling, carries the meaning.
  It never creates an enrollee, role, label, expiry,
  credential state, or completion Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by enrolment alone. Inventing an enrolment dialect per
  section, and calling minting, installing, connecting,
  and being listed the same enrolment without a
  published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Enrolment is exactly one of: credential mint (named
  enrollee or label, role, country or datacenter where
  published, expiry as a date, and single-use stated
  before minting); guided add-agent enrolment (the mint
  plus install-and-enrol and enroll-only paths, each
  named, with waiting and completion states); wizard
  enrolment (the same facts collected in steps, with
  the same defaults and the same completion words as
  every other variant); re-enrolment (a named previous
  enrolment, why it no longer admits or connects, what
  the new credential replaces, and what happens to the
  old identity, tunnels, and desired state); or declared
  non-enrolment (installation, first connection, online,
  participation, membership, consent, revocation, and
  expiry named as what they are, never dressed as
  admission). Each variant states its enrollee, role,
  label, expiry, credential state, and completion rule
  in the same declaration and is never a second toast,
  badge, toggle, or bare button in enrolment clothing.
- **Issued, awaiting, and enrolled are three facts.**
  Issued is the published credential minted and not yet
  presented, awaiting is the published credential still
  able to admit its named enrollee while no completion
  is published, and enrolled is the published admission
  of that enrollee under that role; used, expired,
  revoked, refused, and failed are further distinct
  facts, each named in words and never collapsed into
  one toast, badge, glyph, or absence. A minted token is
  never shown as an enrolled agent, a copied command is
  never shown as a completed enrolment, one endpoint's
  enrolment is never shown as both endpoints', an
  expired or revoked credential is never shown as merely
  awaiting, and a stale enrolment record is never shown
  as fresh.
- **Role, expiry, and completion are stated in words,
  never a bare command.** Every enrolment surface names
  its enrollee or label, role, country or datacenter
  where published, expiry date, single-use rule, what
  presenting the credential does, what happens when it
  expires, is revoked, or is presented twice, and how
  completion will be known, in FA and EN where the
  surface does not already name them ("Frankfurt edge:
  foreign node, credential expires 2027-01-04, single
  use, awaiting the agent"), and any badge or dot only
  reinforces the word. Role, expiry, single-use,
  completion, and warning points are Backend facts and
  are never decided by a browser timer, markup constant,
  or hardcoded preference; `title` alone is never the
  enrolment.
- **One-time display means one-time display.** The
  credential and any command carrying it are shown once,
  to the operator who minted them, with that rule stated
  before minting and again beside the value; closing,
  copying, or navigating away never silently destroys
  the only copy without the surface first naming that
  consequence and the recovery, which is minting again
  under a named rule, never viewing again. The
  credential never appears in a toast, log, title,
  copied report, screenshot caption, or error text, and
  a copied confirmation names what was copied without
  echoing the secret.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable enrollee, role, expiry,
  credential state, or completion is named in words and
  never a bare dash, a bare `?`, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed mint
  names the failure and that no credential was issued, a
  failed or refused presentation states the enrollee is
  still not enrolled and whether the credential remains
  usable, and a stale record shown before fresh data is
  never shown as fresh. State text follows the single
  copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — mint with named expiry,
  guided add with named paths, wizard with named steps,
  or re-enrolment with named predecessor — with its
  keyboard model stated once; the same enrolment is
  never a guided dialog on one surface and a silent mint
  on another without a verdict recording why. Minting,
  revoking, and re-enrolling state enrollee, role,
  expiry, single-use, what starts or stops, what stays,
  and how the operator recovers, before the operator
  commits; a destructive or irreversible revoke or
  re-enrolment confirms with focus on Cancel, never on
  the danger button.
- **Defaults and absence keep their meaning.** Issued,
  awaiting, enrolled, used, expired, revoked, refused,
  failed, never-enrolled, unavailable, not applicable,
  and unreported are different facts, each named in
  words; none is encoded only as a check, a cross, a
  zero, an empty field, a missing row, or a bare dash. A
  changed role, label, or expiry is never applied
  silently: the typed value and the value that will
  apply, in the same unit, are both named before saving,
  an expiry is never silently defaulted, clamped, or
  converted, an empty label is rejected in words or the
  generated label is named before minting, and the same
  enrolment never carries a seven-day default on one
  surface and a 365-day default on another without a
  verdict recording why.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published enrollee, role,
  label, expiry, and enrolment state; a converted or
  truncated value is named as transformed beside the
  published spelling and never silently replaces it,
  enrolment is never shown without its enrollee, role,
  and expiry, a count names the population and period it
  counts over, and a credential is never enrolment text
  beyond its one-time display. Card, table, list, and
  copied report carry the same state at the same
  declared meaning, or name why they differ.
- **Type and colour come from tokens only.** Enrolment
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Issued,
  awaiting, enrolled, expired, revoked, failed, and
  warning states are never carried by accent colour,
  badge, dot, or glyph alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical enrolment values
  stay one token isolated in `<bdi>` under Q4, enrollee
  and role words stay with them, and no mirroring
  reverses issued and enrolled, awaiting and expired,
  enrollee and role, Iran and foreign endpoint, or mint
  and revoke. Fixed agent order under D4 is never
  re-sorted by enrolment.
- **Enrolment keeps its identity and actions.** Each
  enrolment surface names its enrollee in words; its
  role, label, expiry, credential state, completion
  rule, and recovery path are stated beside it and never
  by colour or glyph alone, and any action inside or
  beside it is a real control keeping the 32px
  fine-pointer and 44px touch floors. No enrolment
  option, expiry, or exact value is reachable only by
  hover or `title`.
- **Size and survival are declared.** Enrolment wraps
  with its surface without clipping enrollee, role,
  label, expiry, credential state, completion, recovery,
  or actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating enrolment surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, enrolment
  identity and state survive in system colours and
  words; under reduced-motion, enrolment changes still
  without moving content or implying a completion that
  did not happen.

## 4. Proposal gate

Every enrolment change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the enrolment identity,
enrollee, role, label, country, datacenter, expiry,
single-use, credential state, completion, failure,
re-enrolment, eligibility, and persistence semantics as
published by Backend, including what happens on failure,
closing mid-display, expiry racing presentation, reuse,
and rollback and when the enrolment takes effect; the
variant and its control pattern and
issued/awaiting/enrolled rule; the surfaces and sections
affected; the enrolment and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; enrolment wording in FA and EN;
truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
measured. Repurposing enrolment to fake admission, hide
an enrollee not enrolled, widen a role or expiry
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
enrolment stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Enrolment proof, every change

Proof is per surface, never per enrolment in isolation,
in FA and EN, light and dark.

- Every enrolment surface actually takes effect with its
  declared variant and semantics: the declared enrollee,
  role, label, expiry, credential state, completion
  rule, and recovery path are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- Enrolment is announced with its enrollee and role;
  issued, awaiting, and enrolled read in words, a failed
  mint states no credential was issued, a failed
  presentation states the enrollee is still not enrolled,
  and empty, loading, and failed states are named, never
  a stale record, a bare dash, a bare `?`, a hidden hint,
  or a silently swallowed read.
- The credential is shown once, only where declared,
  and appears in no toast, log, title, copied report, or
  error text; closing the display names the consequence
  and the mint-again recovery before the only copy is
  gone.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no issued/enrolled, awaiting/expired, enrollee/role, or
  Iran/foreign endpoint pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no enrollee, role,
  label, expiry, credential state, completion, recovery,
  or action control is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  enrolment; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; enrolment
  controls are reachable by keyboard with effect
  announced, a destructive revoke or re-enrolment
  confirms with focus on Cancel, and an enrolment change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, enrolment transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never enrolment acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   enrolment treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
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
  are wired today. Enrolment state and empty text follow
  the same rule; no enrolment or expiry word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a totaled form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Enrolment inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No enrolment change waives either
  gate; a destructive revoke still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no enrolment
  labels a surface issued, awaiting, or enrolled from an
  invented comparison, and no bulk-selection enrolment
  pattern is introduced under D1.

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
into one enrolment score. An enrolment change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 enrollee, role, and identity in words, C4
enrolment expiry, credential state, completion, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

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
enrollee and identity, enrolment expiry/credential
state/completion and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a guided dialog with a day-count expiry
and no credential state after closing, a mesh wizard
with a different default, silently clamped days and a
silently generated label, topology-wizard enrolment
completed by a same-name agent reporting online, and an
enrolled roster with no enrolled-at, admitting
credential, or re-enrolment path beside the agent, with
unknown, loading, and failed collapsed into waiting
pills and swallowed reads and no forced-colors layer,
while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ENR1 | Manager verdict adopting this enrolment process | Manager, UI/UX |
| ENR2 | One enrolment family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ENR3 | Enrollee, role, label, country, datacenter, expiry, single-use, credential state, completion, failure, re-enrolment, eligibility, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| ENR4 | Enrollee identity, role, label, expiry date, credential state, completion, and recovery in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| ENR5 | Unknown, loading, and failed enrolment states named, still-not-enrolled and no-credential-issued stated | Frontend #2, Backend |
| ENR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ENR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| ENR8 | Enrolment state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ENR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ENR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next credential mint,
guided add-agent, wizard enrolment, re-enrolment, or
declared non-enrolment change so variant, enrollee, role,
label, expiry, credential state, and completion apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
