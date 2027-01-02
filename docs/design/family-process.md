# Family process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (family presentation, naming, variants,
identity, subject, family kind, family, from-family, to-family, member,
membership rule, owner, consumer, derivation, inclusions, exclusions,
compatibility consequence, observed-at, freshness, evidence gap,
residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs family itself: one published, governed account
of the named family that the named subject belongs to, naming
identity, subject, family kind, family, from-family, to-family, member,
membership rule, owner, consumer, derivation, inclusions, exclusions,
compatibility consequence, observed-at, freshness, evidence gap,
residual risk, and change. A family label was not proof of a family
account, a shared word was not proof of shared membership, an IPv4 or
IPv6 value was not proof of a release family, a method family chip was
not proof of compatibility, a version shape was not proof of
same-family membership, a font-family declaration was not a subject
family, and silence, delay, repeated attempts, or an unverified
override never prove family is undeclared, checking, declared, member,
non-member, same-family, cross-family, mixed, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current, partial, or
failed, or absent by themselves; that judgement is published, never
assumed. It changes no surface, implements nothing, declares no family
account, and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts. Family is
distinct from channel, generic update, upgrade, downgrade, reinstall,
repair, rollback, restart, reconnect, version, release, snapshot,
backup, restore, archive, export, download, upload, artifact,
repository, registry, catalog, inventory, manifest, source, provider,
origin, upstream, and downstream relationships, relay or hop, chain
or sequence, ordering, duplicate or retransmission handling, packet
loss, goodput, throughput, traffic, usage, billable, wire, payload,
overhead, ping, latency, jitter, probe, diagnostics, benchmark,
health, unknown, stale, empty, evaluation, acceptance, sign-off,
recommendation, apply, switch, failover, fix, sync, typography, and
dash, zero, or badge presentation. A credential value is never family
text: only a published credential status, source, and destination may
be named, and no token, secret, password, or private key is ever
rendered or copied to prove family membership.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Family presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared family treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Family identity, subject, family kind, family, from-family, to-family, member, membership rule, owner, consumer, derivation, inclusions, exclusions, compatibility consequence, observed-at, freshness, evidence gap, residual risk, and change, and family semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a family account on its own say-so, and no owner
treats another owner's silence as proof family is undeclared,
checking, declared, member, non-member, same-family, cross-family,
mixed, empty, stale, unknown, loading, blocked, legacy, unsupported,
selected, current, partial, or failed. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes identity, subject, family
kind, family, from-family, to-family, member, membership rule, owner,
consumer, derivation, inclusions, exclusions, compatibility
consequence, observed-at, freshness, evidence gap, residual risk, and
change rules; UI/UX states how undeclared, checking, declared,
member, non-member, same-family, cross-family, mixed, empty, stale,
unknown, loading, blocked, legacy, unsupported, selected, current,
partial, and failed family states are presented, named, and reached.
Neither may invent the other's half: presentation never states a
family, member, membership rule, or compatibility rule Backend did
not publish, and no surface presents a label, select, chip, card, or
comment as governed family in a way another surface contradicts. A
secret beside a family-bearing surface is never family text, and no
credential, token, or private key is ever rendered or copied to prove
family. DevOps owns release, server, credential, and server-token
matters; Backend owns family semantics; neither ownership lets a
surface invent the other's published facts.

## 2. Family on merged `dev` today

No governed family component ships, and whether family means a
release family, a Matrix transport family, an address family, a
method or core family, a tunnel family, an engine family, or a
font-family is rebuilt surface by surface from competing dialects.
Across the seventeen non-vendored panel script, markup, and style
files checked on merged `dev`, `family` appears 217 times as a
substring, `families` 3, `font-family` 59, `address family` 5,
`transport family` 6, `release family` 2, خانواده 10, and
`forced-colors` and `aria-keyshortcuts` zero times. No surface names
identity, subject, family kind, family, from-family, to-family,
member, membership rule, owner, consumer, derivation, inclusions,
exclusions, compatibility consequence, observed-at, freshness,
evidence gap, residual risk, and change together beside the subject.

The version classifier is the first dialect, family as a release
relation. It honestly mirrors the server version families in a
comment, derives a family rank from the version shape, separates a
same-family strictly newer upgrade from a channel switch, and names
"Verified upgrade — same release family, strictly newer" in words
with a Persian rendering as همان خانواده‌ی نسخه (`app.js:4867-4906`,
`5287`; `i18n-fa.js:2426`), but the membership rule lives in a client
function and a comment, the subject's family beside ordinary version
rows is absent, from-family and to-family are named only inside the
upgrade verdict, and owner, consumer, inclusions, exclusions,
compatibility consequence, and observed-at are missing, so a
classifier verdict stands in for a family account.

The Matrix transport family is the second dialect, family as a
segmented control. It honestly titles the help "Matrix transport
family", says IPv4/IPv6 chooses the outer tinc server-to-server
transport and not the user service address family, warns the two
network families cannot run in parallel on one server, and offers a
real radiogroup with keyboard movement in both the create and edit
flows (`app.js:1890-1969`, `2013`, `3523`; `matrix_edit.js:12-25`,
`59-77`), but the same bare label "Family" heads the control, the
detail row, and the topology wizard, membership is only the chosen
value, and owner, consumer, inclusions, exclusions, derivation,
observed-at, and freshness beside the value are absent, so a
segmented control stands in for a family account.

The address family is the third dialect, family as a select. It
honestly labels the agent tunnel select "Address family" with its
Persian خانوادهٔ آدرس, keeps IPv4 and IPv6 peer facts as separate
tiles, and names "This server's IPv6 (IPv6 family)" beside its input
(`index.html:3697-3698`; `app.js:658`, `1262`, `1969`;
`meshtabs.js:3051-3054`; `i18n-fa.js:3473`), but which subject the
family governs, whether the value was observed or merely selected,
what a missing IPv6 fact means, and the compatibility consequence of
crossing families beside the select are absent, so a select stands in
for a family account.

The method family is the fourth dialect, family as a chip. It
honestly searches name, title, family, and transport together, offers
"Search method or family…" in both languages, and renders the family
value isolated in `<bdi>` in the table and the detail row
(`app.js:13242`, `13401-13470`, `13549`; `meshtabs.js:1986`;
`i18n-fa.js:3793`), but a missing family renders as a bare dash that
collapses undeclared, unknown, empty, and unsupported into one glyph,
the membership rule and the compatibility consequence of sharing a
family are never named, and owner, consumer, inclusions, exclusions,
and observed-at beside the chip are absent, so a chip stands in for a
family account.

The tunnel overview family is the fifth dialect, family as a derived
tag. It honestly derives the family from the reported value or tunnel
type and the remote or local address, defaults honestly to a dash in
its empty model, and names "Family" in the tunnel details card
(`tunnel_overview.js:18`, `46`, `58-140`), but the derivation rule is
invisible to the reader, a derived family and a reported family read
identically, the dash default collapses undeclared and unknown, and
member, membership rule, owner, consumer, exclusions, observed-at,
and freshness beside the tag are absent, so a derived tag stands in
for a family account.

The topology wizard family is the sixth dialect, family as a default.
It honestly defaults the wizard family to IPv4, shows the IPv6
address input only for the IPv6 family, reviews "Family" in words
before applying, and sends family and address together
(`topology.js:1852`, `2047-2066`, `2143-2144`, `2280-2281`), but the
default silently supplies a family the subject may never have
declared, crossing from IPv4 to IPv6 names no compatibility
consequence or exclusion beside the select, and identity, owner,
consumer, derivation, and observed-at are absent, so a default stands
in for a family account.

The engine and carrier family is the seventh dialect, family as a
comment. It honestly records in comments that a new engine family
starts from its own default transport and that a family with GRE rides
inside another carrier (`app.js:4011`, `6314`), but the account never
reaches the reader, no surface names which engines are members, what
membership excludes, or what crossing families costs, and the same
word meanwhile carries release, transport, address, method, tunnel,
and font meanings a few tabs away with no kind qualifier beside any
of them, so a comment stands in for a family account.

## 3. The family contract

- **Family must earn its authority.** Family is presented as effective
  only at a strength that names a real, Backend-published identity,
  subject, family kind, family, from-family, to-family, member,
  membership rule, owner, consumer, derivation, inclusions,
  exclusions, compatibility consequence, observed-at, freshness,
  evidence gap, residual risk, and change rules, and a manager verdict
  records why that variant, rather than a family label alone, a select
  alone, a chip alone, a comment alone, an empty state, or direct
  labelling, carries the meaning. Presentation never creates a family
  rule, or completion claim, and never derives family from one label,
  value, chip, default, or version shape.

- **No silent family or crossing.** A family label is never dressed as
  a governed account, a select position is never dressed as membership,
  a default is never dressed as a declared family, a derived value is
  never dressed as a reported one, a shared word is never dressed as
  shared membership, a partial member list is never dressed as the
  whole denominator, a legacy family is never dressed as a declared
  family, and a stale value is never dressed as current by adjacency.
  Presenting a fallback claim as an observed check, silence as
  undeclared, a loading read as member, a neighbour subject's family
  as this subject's family, and a copied list as current are forbidden.

- **One family, named variants.** Every family variant is declared as
  one of: declared account (identity, subject, family kind, family,
  member, membership rule, owner, consumer, derivation, inclusions,
  exclusions, compatibility consequence, observed-at, freshness,
  evidence gap, residual risk, and change named); membership account
  (subject, family, member or non-member verdict, and membership rule
  named, never membership by adjacency); relation account (from-family,
  to-family, same-family or cross-family relation, and compatibility
  consequence named, never an upgrade, downgrade, or channel switch by
  itself); undeclared account (examined subject, candidate families,
  and why no family governs them named); empty account (family,
  subject, and why no member exists named); legacy account (legacy
  family, declared-family relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects or
  members named); fallback account (family mechanism, membership rule,
  and unrun boundary named, never an observed check); historical
  account (identity, observed-at, age, subject, family, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence
  (before-account identity, change applied, after-account identity,
  and rollback named, never the family account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, family kind,
  family, from-family, to-family, member, membership rule, owner,
  consumer, missing and excluded subjects, scope, derivation,
  exclusions, position, denominator, freshness, and change beside the
  subject.

- **Undeclared, checking, declared, member, non-member, same-family,
  cross-family, mixed, empty, stale, unknown, loading, blocked,
  legacy, unsupported, selected, current, partial, and failed are
  distinct facts.** No family declared, a check in progress, a family
  published for the subject, a subject inside the family, a subject
  outside it, two subjects in one family, two subjects across
  families, a set spanning families, a family with no member, an old
  value, a question presently unanswerable, a read still in flight, an
  account prevented by a named blocker, a legacy family, a subject
  with no family mechanism, a family chosen in a select, the family
  governing the subject now, deliberately partial coverage, incomplete
  coverage, and a check that failed never share one dash, zero, badge,
  label, glyph, or sentence. A state that cannot be returned is named
  unreturned with its owner and next step, never rounded up to member
  or current.

- **Identity survives comparison.** One family account keeps one
  declared identity, subject, family kind, family, from-family,
  to-family, member, membership rule, owner, consumer, derivation,
  inclusions, exclusions, compatibility consequence, observed-at,
  missing and excluded subjects, scope, position, denominator,
  freshness, evidence gap, residual risk, and change rule wherever it
  is compared. A release family beside a transport family, an address
  family beside a method family, a before-check beside an after-check,
  and a copied account beside the rendered account name whether they
  are one account continued, several accounts, or a re-check after new
  evidence, never an account whose family kind, membership rules,
  scope, or denominator silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  family value names family, member, membership rule, owner, consumer,
  derivation, inclusions, exclusions, compatibility consequence,
  observed-at, missing and excluded subjects, scope, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the family never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  claim, and a family chip without its membership rule is not an
  account.

- **Absence is stated, never implied.** An unreported identity,
  subject, family, member, membership rule, owner, consumer,
  derivation, inclusions, exclusions, compatibility consequence,
  observed-at, missing and excluded subjects, scope, position,
  denominator, freshness, evidence gap, residual risk, and change is
  named in words and never a bare dash, supplied zero, hidden
  denominator, absent row, swallowed read, or label that quietly
  absorbed the gap. Subjects expected but missing, members expected
  but unsupported, and history expected but none recorded are part of
  the account, and the retry or re-check path is named without leaving
  a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, family kind, family, from-family,
  to-family, member, membership rule, owner, consumer, state,
  observed-at, missing and excluded subjects, scope, derivation,
  position, denominator, freshness, and actions completed, and
  dashboard, agent, topology, tunnel, core, and benchmark surfaces do
  not each invent a family dialect. A surface with subject, family,
  membership rule, denominator, and scope in words is never replaced
  by a label alone on one surface, a chip alone on a second, and
  absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, member
  added or removed, membership-rule change, family change, scope
  change, derivation change, exclusion change, back navigation that
  reopens a family, reset, or removal is a separate, named change with
  before and after identities, what evidence it preserves, what it
  withdraws, and how rollback or re-verification works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, family, membership rule, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  crossing, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Family state, subject, family kind,
  family, from-family, to-family, member, membership rule, owner,
  consumer, derivation, compatibility consequence, observed-at,
  missing and excluded subjects, denominator, scope, exclusion,
  empty, loading, failed, stale, blocked, and unsupported text follows
  SC9 and the approved FA/EN copy system; no parallel synonym,
  English-only label, or new hardcoded sentence carries family meaning
  in one language only, and family wording is reconciled through that
  one system. Technical values, method and engine names, addresses,
  URLs, units, and timestamps inside FA sentences are isolated with
  `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  family-bearing subject names its subject, family kind, family,
  from-family, to-family, member, membership rule, owner, consumer,
  state, scope, derivation, position, denominator, and freshness in
  words and never by colour, glyph, numeral, label, ring, or bold
  weight alone, and any action inside or beside a family-bearing
  surface is a real control keeping the 32px fine-pointer and 44px
  touch floors. No family option, subject, membership rule, derivation
  explanation, re-check path, or rollback path is reachable only by
  hover or `title`.

- **Size and survival are declared.** A family-bearing subject wraps
  with its surface without clipping identity, subject, family kind,
  family, from-family, to-family, member, membership rule, owner,
  consumer, derivation, inclusions, exclusions, compatibility
  consequence, observed-at, missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a truncating
  surface is a named variant with a keyboard-completed path to the
  full declaration, never an omitted row alone. In forced-colors,
  identity and state survive in system colours and words; under
  reduced-motion, a family-bearing word still updates in words without
  moving content, replaying checks, or implying agreement that is not
  published.

## 4. Proposal gate

Every family change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a family label alone, a
select alone, a chip alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the family
identity, subject, family kind, family, from-family, to-family,
member, membership rule, owner, consumer, derivation, inclusions,
exclusions, compatibility consequence, observed-at, freshness,
evidence gap, residual risk, and change, and family semantics as
published by Backend, including what happens on partial coverage,
excluded subject, missing family, unsupported condition, stale
evidence, open-ended exposure, crossing, rollback, and re-verification
and when the state takes effect; the variant and its presentation
pattern and undeclared, checking, declared, member, non-member,
same-family, cross-family, mixed, empty, stale, unknown, loading,
blocked, legacy, unsupported, selected, current, partial, and failed
rule; the surfaces and sections affected; the family and call-site
count counted on merged `dev` before the change, script-injected
markup included; wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing family to fake a
declared account, hide an excluded subject, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned account stays
unbuilt. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Family proof, every change

Proof is per surface, never per family state in isolation, in FA and
EN, light and dark.

- Every family state actually takes effect with its declared variant
  and semantics: the declared identity, subject, family kind, family,
  from-family, to-family, member, membership rule, owner, consumer,
  derivation, inclusions, exclusions, compatibility consequence,
  observed-at, missing and excluded subjects, scope, exclusions,
  position, denominator, freshness, evidence gap, residual risk, and
  change are present at that call site, completed in the rendered
  layout, not assumed from the control name.

- The state is announced with its subject and state; subject, family
  kind, family, from-family, to-family, member, membership rule,
  owner, consumer, undeclared, checking, declared, member, non-member,
  same-family, cross-family, mixed, empty, stale, unknown, loading,
  blocked, legacy, unsupported, selected, current, partial, and failed
  read in words, and empty, loading, and failed states are named,
  never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared family, an empty family beside a declared family, every
  subject covered, exactly one subject excluded, exactly one
  membership rule unmeasured, zero subjects, exactly one subject, two
  families offered from one predecessor, a legacy family beside a
  declared family, a subject excluded after verification, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account, family
  label beside a completed check, a select beside a family account,
  FA beside EN, a fallback claim beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while family checks, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside a family crossing, a downgrade beside a family crossing, a
  font family beside a release family, an IPv6 family beside an
  IPv4-only pair, a method family beside a transport family, and
  across a re-check render the declared state, verdict, and label, a
  family claim follows exactly the declared rule, a partial account
  names every missing subject or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one family account keeps one membership rule wherever it
  is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, family
  kind, family, from-family, to-family, member, membership rule,
  owner, consumer, derivation, inclusions, exclusions, compatibility
  consequence, observed-at, missing and excluded subjects, scope,
  exclusions, position, denominator, freshness, evidence gap, residual
  risk, and change, or action control is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.

- Subject identity and state read from words beside the family state;
  removing colour, badge, label, glyph, and bold styling loses no
  information.

- Focus preserves update and re-render; family controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a family change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, family-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never family acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the family call sites
   counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared family treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface
   now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; family never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same family accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Family state and empty
  text follow the same rule; no family or state word is baked into
  markup in one language only, and existing family wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Family
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No family change waives either gate; a
  destructive action beside a family-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no family label
  calls an account current, stale, online, or offline from an invented
  comparison, no bulk-selection family pattern is introduced under D1,
  no agent sorting is introduced under D4, and the wizard-only weight
  edit keeps its declared steps rather than gaining a parallel path.
  `aria-keyshortcuts` is not invented for a manual family control; any
  shortcut follows its own governed process.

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

Unlike denominators are never added, averaged, or turned into one
family score. A family change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
family, member, membership rule, owner, consumer, derivation,
inclusions, exclusions, compatibility consequence, observed-at,
freshness, evidence gap, residual risk, and change, and identity in
words, C4 family state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and membership and identity,
family state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries release-classifier, Matrix-segmented-control, address-select,
method-chip, tunnel-derived-tag, wizard-default, and engine-comment
dialects with no declared identity, subject, family kind, family,
from-family, to-family, member, membership rule, owner, consumer,
derivation, inclusions, exclusions, compatibility consequence,
observed-at, freshness, evidence gap, residual risk, and change, a
family word shared between a classifier, a segmented control, a
select, a chip, a derived tag, a default, and a comment, values
carried without their membership rule or compatibility consequence,
excluded subjects with no place beside the family subject, and family
carried only by verdicts, controls, selects, chips, tags, defaults,
and comments, with undeclared, checking, declared, member,
non-member, same-family, cross-family, mixed, empty, stale, unknown,
loading, blocked, legacy, unsupported, selected, current, partial,
and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FML1 | Manager verdict adopting this family process | Manager, UI/UX |
| FML2 | One governed family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FML3 | Identity, subject, family kind, family, from-family, to-family, member, membership rule, owner, consumer, derivation, inclusions, exclusions, compatibility consequence, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| FML4 | Subject identity and family in words beside the family-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| FML5 | Undeclared, checking, declared, member, non-member, same-family, cross-family, mixed, empty, stale, unknown, loading, blocked, legacy, unsupported, selected, current, partial, and failed family states named | Frontend #2, Backend |
| FML6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FML7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| FML8 | Family labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FML9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FML10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next family, channel, downgrade, upgrade, version,
snapshot, archive, repository, registry, catalog, inventory, manifest,
artifact, source, provider, origin, downstream, upstream, relay, hop,
chain, sequence, ordering, duplicate, retransmission, goodput,
benchmark, diagnostics, ping, packet-loss, latency, jitter, speed,
rate, throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so variant,
identity, subject, family kind, family, from-family, to-family,
member, membership rule, owner, consumer, derivation, inclusions,
exclusions, compatibility consequence, observed-at, freshness,
evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
