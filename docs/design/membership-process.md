# Membership process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (membership
presentation, naming, membership variants,
member/set/side/role/eligibility/add/remove/state
presentation, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every membership shown to or
performed by an operator, agent, tunnel, server, or
endpoint — a named member belonging to a named set,
with the side or role it holds in that set, the basis
on which it belongs, what belonging makes it eligible
for, and how it is added and removed: an agent on the
Iran or foreign side of a topology, a tunnel listed as
a member of a cluster pool, an agent eligible for a
benchmark because it belongs to the selected topology,
and an agent belonging to no topology at all.
Membership is being on a roster, never by itself being
admitted (enrolment), actually taking part
(participation), granting permission (consent),
leaving participation that was on by default
(opt-out), withdrawing a consent once granted
(withdrawal), the other party ending it (revocation),
membership lapsing on its own (expiry), or proof that
adding or removing took effect (receipt). Being
enrolled, being online, being checked, and being
enabled are never membership unless a published rule
says the member belongs to the named set, and being a
member is never proof the member is participating,
serving, or healthy. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
merged `dev` evidence counts. Bot tokens, webhook
secrets, signatures, and other credentials are never
membership text and never appear in logs, toasts, or
copied reports governed here.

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
| Membership presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared membership treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Membership identity, member, set, side, role, basis, eligibility, add, remove, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who belongs to which set, on what basis, on
which side or in which role, what belonging makes the
member eligible for, and how the member is added and
removed; DevOps owns credential and server-token
matters; UI/UX states how that membership is named and
reached. Neither may invent the other's half: a
membership surface never states a side, role, basis, or
eligibility Backend did not publish, and no member,
non-member, or failed state is derived from a browser
timer, a checked box, an online badge, or a guess about
what the operator probably intended.

## 2. Membership on merged `dev` today

No membership component ships, and belonging to a set
is rebuilt per surface under competing grammars.
Across the ten panel files checked, `membership`
appears twice, both in code comments, and `roster`
zero times, while `member` appears 169 times,
`members` 110, `enroll` 68, `participat` once,
`exclude` and `excluded` six each, `pool` 640,
`cluster` 106, `topology` 846, `revoke` 30, and
`remove` 382, and `forced-colors` is zero; whether a
word means an agent on a topology side, a tunnel
listed in a pool, an agent eligible to be picked, or a
tunnel deliberately kept out is carried by adjacency
and local labels, and no surface names member, set,
side or role, basis, eligibility, and the add/remove
path beside the membership itself. Membership is
distinct from enrolment, participation, and consent:
enrolment admits, membership lists, consent permits,
and participation is actually taking part.

Topology membership is the fullest grammar and still
local: the members card honestly names both sides —
Iran side and foreign side — lists each member with
its status word and datacenter, names the empty side
in words, and offers a named Add agent action per
side (`topology.js:979-997`), and the add wizard
honestly offers only that datacenter's non-members,
so eligibility is a real, stated rule
(`topology.js:1000-1002`, `1018-1020`). But membership
itself is derived in the browser from whether the
topology name appears in the agent's topology list
(`topology.js:983`), removal is an unnamed × glyph
whose only words are an aria-label and `title`
(`topology.js:987`), with no confirmation naming what
removal does to the member's tunnels, a multi-agent
add reports partial failure as one aggregated error
toast without naming which agents joined and which
did not (`topology.js:1130-1134`), and no surface
names, beside the agent, when it joined, who added
it, or whether a removed agent's tunnels keep
running; member, eligible non-member, and
removed-but-still-running are one row grammar apart.

Pool membership is the second grammar, belonging as a
checked row: member rows honestly name health in
words — removed, draining, not serving this port,
service down, up, down — beside connection counts and
a share (`app.js:11089-11105`), standby and full are
named badges (`app.js:11102-11103`), non-members that
serve the port can be added from a named select
(`app.js:11119-11122`), and the pool save honestly
keeps tunnels left out that serve the port from
joining by themselves, recording them as `excluded`
beside the checked members (`app.js:11315-11317`), so
deliberate non-membership is a stored fact, not an
absence. But a member whose tunnel was removed stays
a member row saying only "Tunnel removed"
(`app.js:11092`), a peer whose id now names another
server keeps its row behind a warning badge
(`app.js:11101`), a zero share collapses to a bare
dash (`app.js:11104`), and no surface names, beside
the tunnel, that it belongs to the pool or is excluded
from it, on what basis, who excluded it, or whether
exclusion survives the next pool edit by rule or by
the previous list being carried forward; member,
missing member, standby member, and excluded
non-member are one row grammar apart.

Benchmark-eligible membership is the third grammar,
belonging read as permission to be picked: the wizard
honestly compares methods between two enrolled
topology members (`index.html:3108`), states the Iran
agent must be a member of the selected topology
(`app.js:9948`), and fetches members split by Iran and
foreign side (`app.js:9859-9861`), so eligibility is
sayable. But a member missing from the fetched list
collapses to a bare dash or a bare `#id`
(`app.js:9850-9852`), an unreadable member list
defaults to two empty sides with no named failure
(`app.js:9859`), and no surface names why an enrolled
agent is not on offer — wrong topology, wrong side,
revoked, or unreadable — so member, ineligible, and
unreported are one empty select.

Agent non-membership is the fourth grammar, belonging
with almost no surface at all: the agents list
honestly badges an agent with no topology in words —
"No topology" (`meshtabs.js:138`, `2724`) — and the
detail names the fuller fact, "Not a member of any
topology" (`meshtabs.js:65`), while topology cards
count members in words beside the count
(`meshtabs.js:150`, `3110`). But no surface beside the
agent names which topologies it belongs to with side
and role, whether belonging to none is a problem or a
choice, or how it joins one from where the badge
sits, and the member count is derived from peers plus
one when no member list is reported
(`meshtabs.js:3089`), so member, non-member by choice,
non-member by failure, and unreported count are one
badge and one number. `title=` appears 99 times.

## 3. The membership contract

- **Membership must earn its membership claim.** A
  membership surface is presented only when it names
  a real, Backend-published membership fact for a
  named member, set, and side or role and a manager
  verdict records why that variant, rather than a
  state word, a toast alone, or direct labelling,
  carries the meaning. It never creates a set, side,
  role, basis, or eligibility Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  membership alone. Inventing a membership dialect per
  section, and calling a checked box, an online badge,
  and an enrolment the same membership without a
  published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Membership is exactly one of: topology membership
  (named agent, topology, Iran or foreign side,
  datacenter basis, and how it is added and removed);
  pool membership (named tunnel, pool, weight or
  priority role, standby or draining state, and how it
  joins and leaves); eligibility membership (named
  member, the set that makes it eligible, and what it
  is eligible for); or declared non-membership
  (excluded, removed, revoked, never enrolled, and
  belonging to no set named as what they are, never
  dressed as belonging). Each variant states its
  member, set, side or role, basis, eligibility, and
  add/remove path in the same declaration and is never
  a second toast, badge, toggle, or bare button in
  membership clothing.
- **Eligible, member, and non-member are three
  facts.** Eligible is the published candidate able to
  belong but not yet belonging, member is the
  published belonging with its side or role, and
  non-member is the published absence with its reason
  — excluded, removed, revoked, never enrolled, or
  belonging to no set, each named; failed adding — the
  candidate still not a member — and failed removal —
  the member still belonging — are further distinct
  facts, each named in words and never collapsed into
  one toast, badge, glyph, or absence. A member is
  never shown as participating or serving without
  published evidence, a missing or stale member is
  never shown as a healthy member, one side's
  membership is never shown as both, a partial add is
  never shown as total, and a stale membership record
  is never shown as fresh.
- **Side, role, eligibility, and add/remove are
  stated in words, never a bare glyph.** Every
  membership surface names its member, set, side or
  role, basis, what belonging makes the member
  eligible for, what stays stored or running when it
  is removed, and how the member is added and removed,
  in FA and EN where the surface does not already name
  them ("topology mesh-1, Iran side: member since
  added by the operator, removal keeps its tunnels
  running"), and any badge or dot only reinforces the
  word. Side, role, basis, eligibility, and warning
  points are Backend facts and are never decided by a
  browser timer, markup constant, or hardcoded
  preference; `title` alone is never the membership.
- **Unknown, loading, and failed are three states.**
  An unreported or unavailable member, set, side,
  role, or membership state is named in words and
  never a bare dash, a bare `?`, a hidden hint, an
  empty status, or a silently swallowed fetch; a
  failed add names the failure, what was attempted,
  that the candidate is still not a member, and the
  retry, a failed removal states the member still
  belongs, a partial add names which candidates joined
  and which did not, and a stale record shown before
  fresh data is never shown as fresh. State text
  follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — topology membership
  with named side and datacenter basis, pool
  membership with named role and exclusion, or
  eligibility membership with named set — with its
  keyboard model stated once; the same membership is
  never an unnamed glyph on one surface and a named
  pair on another without a verdict recording why.
  Adding and removing state the side or role, what
  starts or stops, what stays, and how the member
  rejoins, before the operator commits; a destructive
  or irreversible removal confirms with focus on
  Cancel, never on the danger button.
- **Defaults and absence keep their meaning.**
  Eligible, member, standby, draining, excluded,
  removed, revoked, never-enrolled, belonging to no
  set, unavailable, not applicable, and unreported are
  different facts, each named in words; none is encoded
  only as a check, a cross, a zero, an empty field, a
  missing row, or a bare dash. A changed side, role, or
  weight is never applied silently: the typed value
  and the value that will apply, in the same unit, are
  both named before saving, a limit is never silently
  defaulted, clamped, or converted, and emptying a
  field is rejected in words or named as the adding or
  removing it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published member, set,
  side or role, basis, and membership state; a
  converted or truncated value is named as transformed
  beside the published spelling and never silently
  replaces it, membership is never shown without its
  member, set, and side or role, a count names the
  population it counts over and is never derived from
  a neighbouring count, and a credential is never
  membership text. Card, table, list, and copied
  report carry the same state at the same declared
  meaning, or name why they differ.
- **Type and colour come from tokens only.**
  Membership text is set from the declared token at
  or above the 12px floor, selected geometry comes
  from spacing tokens, and literal sizes are retired.
  Eligible, member, standby, draining, excluded,
  removed, failed, and warning states are never
  carried by accent colour, badge, dot, or glyph
  alone; the state reads in words and in its pressed
  or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical membership
  values stay one token isolated in `<bdi>` under Q4,
  set and side words stay with them, and no mirroring
  reverses member and non-member, member and excluded,
  member and set, Iran and foreign side, or add and
  remove. Fixed agent order under D4 is never
  re-sorted by membership.
- **Membership keeps its identity and actions.** Each
  membership surface names its member in words; its
  set, side or role, basis, eligibility, state, and
  add/remove path are stated beside it and never by
  colour or glyph alone, and any action inside or
  beside it is a real control keeping the 32px
  fine-pointer and 44px touch floors. No membership
  option, side, or exact value is reachable only by
  hover or `title`.
- **Size and survival are declared.** Membership
  wraps with its surface without clipping member, set,
  side or role, basis, eligibility, state, add/remove,
  or actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating membership surface is a named variant with
  a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors,
  membership identity and state survive in system
  colours and words; under reduced-motion, membership
  changes still without moving content or implying an
  adding or removing that did not happen.

## 4. Proposal gate

Every membership change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a toast alone, or direct
labelling cannot carry the meaning as well; the
membership identity, member, set, side, role, basis,
eligibility, add, remove, and persistence semantics as
published by Backend, including what happens on
failure, removal mid-action, revocation racing
membership, and rollback and when the membership takes
effect; the variant and its control pattern and
eligible/member/non-member rule; the surfaces and
sections affected; the membership and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; membership wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
measured. Repurposing membership to fake belonging,
hide a non-member, widen eligibility silently, or carry
state is forbidden. No data, threshold, or eligibility
is invented here; an unproven membership stays unbuilt.
A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never
moves a tally.

## 5. Membership proof, every change

Proof is per surface, never per membership in
isolation, in FA and EN, light and dark.

- Every membership surface actually takes effect with
  its declared variant and semantics: the declared
  member, set, side or role, basis, eligibility,
  state, and add/remove path are present at that call
  site, verified in the rendered layout, not assumed
  from the control name.
- Membership is announced with its member and set;
  eligible, member, and non-member read in words, a
  failed add states the candidate is still not a
  member, a failed removal states the member still
  belongs, a partial add names who joined and who did
  not, and empty, loading, and failed states are
  named, never a stale record, a bare dash, a bare
  `?`, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no member/non-member, member/excluded,
  member/set, or Iran/foreign side pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no member, set,
  side or role, basis, eligibility, state, add/remove,
  or action control is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Set identity and state read from words beside the
  membership; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; membership
  controls are reachable by keyboard with effect
  announced, a destructive removal confirms with focus
  on Cancel, and a membership change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, membership transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never membership acceptance,
and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX
   states the variant, control pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   membership treatment and the pilot surface in one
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
  Membership state and empty text follow the same
  rule; no membership or basis word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a totaled form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Membership
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No membership change waives either
  gate; a destructive removal still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  membership labels a surface eligible, member, or
  non-member from an invented comparison, and no
  bulk-selection membership pattern is introduced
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
into one membership score. A membership change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 member, set, and identity in words, C4
membership side or role, basis, eligibility,
add/remove, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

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
member and identity, membership side/role/basis/
eligibility/add/remove and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
one meaning carries topology membership derived in the
browser with an unnamed removal glyph and aggregated
partial-add failure, pool membership with missing and
stale members keeping their rows and exclusion recorded
without words beside the tunnel, benchmark eligibility
collapsing to a bare dash and empty sides, and agent
non-membership as one badge with a derived count, with
unknown, loading, and failed collapsed into empty
selects and swallowed reads and no forced-colors layer,
while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| MEM1 | Manager verdict adopting this membership process | Manager, UI/UX |
| MEM2 | One membership family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| MEM3 | Member, set, side, role, basis, eligibility, add, remove, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| MEM4 | Member identity, set, side or role, basis, eligibility, state, and add/remove in words, never a bare glyph, dash, or `?` | Frontend #1, QA |
| MEM5 | Unknown, loading, and failed membership states named, still-member and still-non-member and partial-add stated | Frontend #2, Backend |
| MEM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| MEM7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| MEM8 | Membership state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| MEM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MEM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next topology membership,
pool membership, eligibility membership, or declared
non-membership change so variant, member, set, side or
role, basis, eligibility, and add/remove apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
