# Participation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (participation
presentation, naming, participation variants,
participant/subject/basis/scope/role/effect/join/leave/
state presentation, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every participation shown to or
performed by an operator, agent, tunnel, server, or
endpoint — a named participant actually taking part in a
named programme, pool, check, channel, or exposure, with
the basis on which they take part (by default, by
enrolment, by consent, or by standing enrolment), the
scope and role or share they carry, what their taking
part does, and how they join and leave: a tunnel serving
in a cluster pool, an enrolled agent taking Matrix
desired state and relaying commands, a server taking
part in heartbeat health checks, external alerts standing
enabled, a metrics endpoint exposed to scrapers, and
both endpoints taking part in active measurement.
Participation is actually taking part, never by itself
being admitted (enrolment), being on a roster
(membership), granting permission (consent), leaving
participation that was on by default (opt-out),
withdrawing a consent once granted (withdrawal), the
other party ending it (revocation), participation
lapsing on its own (expiry), or proof that joining or
leaving took effect (receipt). Being enrolled, being
listed, being checked, and being enabled are never
participation unless a published rule says the
participant is actually taking part. It changes no
surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. Bot
tokens, webhook secrets, signatures, and other
credentials are never participation text and never appear
in logs, toasts, or copied reports governed here.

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
| Participation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared participation treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Participation identity, participant, subject, basis, scope, role, share, effect, timing, partial participation, join, leave, eligibility, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who participates in what programme, pool,
check, channel, or exposure, on what basis, over what
scope, in what role or share, with what effect, whether
participation can be partial, and how the participant
joins and leaves; DevOps owns credential and
server-token matters; UI/UX states how that participation
is named and reached. Neither may invent the other's
half: a participation surface never states a basis, role,
share, effect, or join/leave path Backend did not
publish, and no participating, not-participating, or
failed state is derived from a browser timer, a checked
box, a roster row, or a guess about what the operator
probably intended.

## 2. Participation on merged `dev` today

No participation component ships, and actually taking
part is rebuilt per surface under competing grammars.
Across the ten panel files checked, `participat` appears
once, in a translation string, `opt-in` once, in a code
comment, and `opt-out`, `opt out`, and `unsubscribe`
zero times, while `enroll` appears 68 times, `member`
169, `join` 603 (mostly the string method), `exclude`
six, `pool` 640, `cluster` 106, `consent` six, `enable`
284, and `disable` 462, and `forced-colors` is zero;
whether a word means a tunnel serving in a pool, an
agent admitted by token, a checkbox standing enabled, or
an endpoint consenting to measurement is carried by
adjacency and local labels, and no surface names
participant, subject, basis, scope, role or share,
effect, and the join/leave path beside the participation
itself. Participation is distinct from enrolment,
membership, consent, and opt-out: enrolment admits,
membership lists, consent permits, opt-out leaves, and
participation is actually taking part.

Pool participation is the fullest grammar and still
local: member rows honestly name health in words —
removed, draining, not serving this port, service down,
up, down — beside connection counts and a share
(`app.js:11089-11105`), standby and full are named
badges (`app.js:11102-11103`), and the pool save honestly
keeps tunnels left out that serve the port from joining
by themselves, recording them as `excluded` beside the
checked members (`app.js:11315-11317`, `11167`), so
non-participation is a stored fact, not an absence. But
a zero share collapses to a bare dash (`app.js:11104`)
while the share bar rounds the same share to a whole
percent in its `title` (`app.js:11085`), no surface
names, in words beside the tunnel, that it participates
in the pool or is excluded from it, on what basis, who
excluded it, whether exclusion survives the next pool
edit by rule or by the previous list being carried
forward, or how it rejoins beyond being checked again;
a participating member, a standby member carrying no
traffic, a draining member, and an excluded tunnel are
one row grammar apart.

Enrolled-agent participation is the second grammar,
admission in participation's clothing: the enrolment
hint honestly states one token enrolls exactly one
endpoint agent and is shown once (`app.js:612`), and the
agents hint honestly states online agents take Matrix
desired state and relay commands while revoked agents
can never connect again (`app.js:642`), so what an
enrolled agent takes part in is sayable. But no surface
names, beside the agent, whether it is actually
participating now — taking desired state, relaying, in
which tunnels or pools — or merely enrolled and
offline, enrolled and never connected, or enrolled and
unreadable; the fleet subtitle counts versions and
revoked agents in words (`app.js:3130`) without counting
participating ones, so enrolled, participating, and
revoked are one card grammar apart and admission is read
as taking part.

Standing channel and exposure participation is the
third grammar, taking part as an enabled control: the
external-alerts card honestly states its contract —
only state changes are sent, a minimum gap per link,
the first reading after restart only a baseline
(`index.html:3328`) — and names both channels, webhook
and Telegram (`index.html:3330-3331`), while the metrics
card honestly names its state in words — disabled, or
enabled for a scraper with a token shown once
(`index.html:3319`) — so participation and
non-participation are both sayable. But taking part is
an Enable alerts checkbox standing checked
(`index.html:3329`) or a token standing generated, with
no word that the panel is participating in the channel
or exposure, what happens to queued alerts or scrapes
when it stops, whether channel credentials or the token
stay stored for rejoining, or who enabled it; and a
failed settings read is swallowed in an empty catch, so
participating, never enrolled, and unreadable are one
checkbox and one card.

Measurement and health-check participation is the
fourth grammar, the participation with almost no
surface at all: the benchmark wizard honestly compares
methods between two enrolled topology members
(`index.html:3108`) and requires consent from both
endpoints with cleanup acknowledged separately by each
(`index.html:3109`), so taking part in a run is a real,
consented state. But the only `participat` in the panel
is a translation key for heartbeat health checks with
peer Iran servers (`i18n-fa.js:939`) with no matching
operator surface in the checked files, no surface lets
either endpoint take part in or leave future
measurement or health checks as a standing state, names
what participation does, whether partial samples
survive leaving, or which endpoint declined; a missing
peer collapses to a bare dash in the cleanup receipts,
so participating, refused once, unreported, and
unsupported are one hint. `title=` appears 99 times.

## 3. The participation contract

- **Participation must earn its participation claim.** A
  participation surface is presented only when it names
  a real, Backend-published participation fact for a
  named participant, subject, and basis and a manager
  verdict records why that variant, rather than a state
  word, a toast alone, or direct labelling, carries the
  meaning. It never creates a subject, basis, role,
  share, effect, or join/leave path Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by participation alone. Inventing a participation
  dialect per section, and calling a checked box, a
  roster row, and an enrolment the same participation
  without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Participation is exactly one of: pool or programme
  participation (named participant, pool, basis, role or
  share, and how it joins and leaves); enrolled-agent
  participation (named agent, what it actually takes
  part in — desired state, relay, tunnels, pools — and
  what enrolment alone does not prove); standing channel
  or exposure participation (named participant, channel
  or endpoint, what is sent or read, what credentials
  stay stored, and the join/leave path); measurement or
  health-check participation (named subject and both
  endpoints or peers, what taking part does, and the
  fate of partial results); or declared
  non-participation (enrolment, membership, consent,
  opt-out, withdrawal, revocation, and expiry named as
  what they are, never dressed as actually taking part).
  Each variant states its participant, subject, basis,
  scope, role or share, effect, and join/leave path in
  the same declaration and is never a second toast,
  badge, toggle, or bare button in participation
  clothing.
- **Eligible, participating, and not participating are
  three facts.** Eligible is the published participant
  able to take part but not yet doing so, participating
  is the published taking part with its basis, scope,
  and role or share, and not participating is the
  published absence with its reason — excluded, opted
  out, refused, expired, revoked, or never enrolled,
  each named; failed joining — the participant still not
  participating — and failed leaving — the participant
  still participating — are further distinct facts,
  each named in words and never collapsed into one
  toast, badge, glyph, or absence. An enrolled agent is
  never shown as participating without published
  evidence, a standby or draining member is never shown
  as carrying its full share, one endpoint's
  participation is never shown as both, a partial
  participation is never shown as total, and a stale
  participation record is never shown as fresh.
- **Basis, role, effect, and join/leave are stated in
  words, never a bare toggle.** Every participation
  surface names its participant, subject, basis, scope,
  role or share, what taking part does, what stays
  stored or running when it stops, and how the
  participant joins and leaves, in FA and EN where the
  surface does not already name them ("pool 443:
  participating by enrolment, share 40%, excluded by
  the operator, rejoins when checked again"), and any
  badge or dot only reinforces the word. Basis, role,
  share, effect, partial-participation, and warning
  points are Backend facts and are never decided by a
  browser timer, markup constant, or hardcoded
  preference; `title` alone is never the participation.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable participant, basis, role,
  share, or participation state is named in words and
  never a bare dash, a bare `?`, a hidden hint, an
  empty status, or a silently swallowed fetch; a failed
  join names the failure, what was attempted, that the
  participant is still not participating, and the
  retry, a failed leave states the participant is still
  participating, and a stale record shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — pool membership with
  named basis and share, enrolled-agent participation
  with named scope, channel toggle with named effect,
  or measurement participation with named fate of
  partial results — with its keyboard model stated
  once; the same participation is never an unnamed
  glyph on one surface and a named pair on another
  without a verdict recording why. Joining and leaving
  state the basis, scope, role or share, what starts or
  stops, what stays, and how the participant rejoins,
  before the participant commits; a destructive or
  irreversible leave confirms with focus on Cancel,
  never on the danger button.
- **Defaults and absence keep their meaning.** Eligible,
  participating, standby, draining, excluded, opted
  out, refused, expired, revoked, never-enrolled,
  unavailable, not applicable, and unreported are
  different facts, each named in words; none is encoded
  only as a check, a cross, a zero, an empty field, a
  missing row, or a bare dash. A changed scope, role,
  or share is never applied silently: the typed value
  and the value that will apply, in the same unit, are
  both named before saving, a limit is never silently
  defaulted, clamped, or converted, and emptying a
  field is rejected in words or named as the joining or
  leaving it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published participant,
  subject, basis, scope, role or share, and
  participation state; a converted or truncated value
  is named as transformed beside the published spelling
  and never silently replaces it, participation is
  never shown without its participant, subject, and
  basis, a count names the population and period it
  counts over, and a credential is never participation
  text. Card, table, list, and copied report carry the
  same state at the same declared meaning, or name why
  they differ.
- **Type and colour come from tokens only.**
  Participation text is set from the declared token at
  or above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired.
  Eligible, participating, standby, draining, excluded,
  failed, and warning states are never carried by
  accent colour, badge, dot, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical participation
  values stay one token isolated in `<bdi>` under Q4,
  subject and scope words stay with them, and no
  mirroring reverses participating and not
  participating, participating and excluded, participant
  and subject, Iran and foreign endpoint, or join and
  leave. Fixed agent order under D4 is never re-sorted
  by participation.
- **Participation keeps its identity and actions.**
  Each participation surface names its participant in
  words; its subject, basis, scope, role or share,
  effect, state, and join/leave path are stated beside
  it and never by colour or glyph alone, and any action
  inside or beside it is a real control keeping the
  32px fine-pointer and 44px touch floors. No
  participation option, scope, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Participation
  wraps with its surface without clipping participant,
  subject, basis, scope, role or share, effect, state,
  join/leave, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll,
  and a truncating participation surface is a named
  variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, participation identity and state
  survive in system colours and words; under
  reduced-motion, participation changes still without
  moving content or implying a joining or leaving that
  did not happen.

## 4. Proposal gate

Every participation change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a toast alone, or direct
labelling cannot carry the meaning as well; the
participation identity, participant, subject, basis,
scope, role, share, effect, timing, partial
participation, join, leave, eligibility, and persistence
semantics as published by Backend, including what
happens on failure, leaving mid-action, expiry racing
participation, and rollback and when the participation
takes effect; the variant and its control pattern and
eligible/participating/not-participating rule; the
surfaces and sections affected; the participation and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; participation
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is
returned, not measured. Repurposing participation to
fake taking part, hide a participant not participating,
widen a scope silently, or carry state is forbidden. No
data, threshold, or effect is invented here; an unproven
participation stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit;
a pending pull request never moves a tally.

## 5. Participation proof, every change

Proof is per surface, never per participation in
isolation, in FA and EN, light and dark.

- Every participation surface actually takes effect
  with its declared variant and semantics: the declared
  participant, subject, basis, scope, role or share,
  effect, state, and join/leave path are present at that
  call site, verified in the rendered layout, not
  assumed from the control name.
- Participation is announced with its participant and
  basis; eligible, participating, and not participating
  read in words, a failed join states the participant
  is still not participating, a failed leave states the
  participant is still participating, and empty,
  loading, and failed states are named, never a stale
  record, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no participating/not-participating,
  participating/excluded, participant/subject, or
  Iran/foreign endpoint pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no participant,
  subject, basis, scope, role or share, effect, state,
  join/leave, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  participation; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; participation
  controls are reachable by keyboard with effect
  announced, a destructive leave confirms with focus on
  Cancel, and a participation change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, participation transitions still
  without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never participation acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX
   states the variant, control pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   participation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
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
  keys and exact FA/EN text of #77 are the single
  source for state text. No parallel system, synonymous
  key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption,
  with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance;
  QA verifies. Zero of 62 keys are wired today.
  Participation state and empty text follow the same
  rule; no participation or basis word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a totaled form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Participation
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No participation change waives
  either gate; a destructive leave still confirms with
  focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  participation labels a surface eligible, participating,
  or not participating from an invented comparison, and
  no bulk-selection participation pattern is introduced
  under D1.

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
into one participation score. A participation change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 participant, subject, and identity in words, C4
participation basis, role or share, join/leave, and
named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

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
participant and identity, participation basis/role/
join/leave and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
one meaning carries pool participation with a bare-dash
zero share and exclusion recorded without words beside
the tunnel, enrolled-agent participation read from
admission, standing channel and exposure participation
as a silent checked box and token, and measurement and
health-check participation with almost no surface at
all, with unknown, loading, and failed collapsed into
unchecked boxes and swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PAR1 | Manager verdict adopting this participation process | Manager, UI/UX |
| PAR2 | One participation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PAR3 | Participant, subject, basis, scope, role, share, effect, timing, partial participation, join, leave, eligibility, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| PAR4 | Participant identity, subject, basis, scope, role or share, effect, state, and join/leave in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| PAR5 | Unknown, loading, and failed participation states named, still-participating and still-not-participating stated | Frontend #2, Backend |
| PAR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PAR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| PAR8 | Participation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PAR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PAR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next pool participation,
enrolled-agent participation, standing channel or
exposure participation, measurement or health-check
participation, or declared non-participation change so
variant, participant, subject, basis, scope, role or
share, effect, and join/leave apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
