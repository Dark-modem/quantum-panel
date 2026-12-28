# Eligibility process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (eligibility
presentation, naming, variants, subject and rule
identity, evidence and outcome presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the
six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document
governs every eligibility claim shown to or acted on by
an operator — whether a named subject may enter, join,
run, apply, or be selected under a named rule:
benchmark topologies, endpoint pairs, and methods;
signed panel, agent, and core release candidates;
tunnel endpoints and pool members; and enrolled agents.
It is distinct from the candidate, permission, consent,
participation, membership, enrolment, successor, and
availability processes: those govern a proposed thing
awaiting selection, who may act, agreement to an act,
actually taking part, being listed, being admitted,
the later thing that would take over, and whether a
thing can be reached or used now; eligibility governs
which published rule admits or refuses a subject, what
evidence was checked, which condition failed, whether
the failure can be remedied, and when the answer stops
being current. A secret beside an eligibility result is
never eligibility text. It changes no surface,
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
| Eligibility presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared eligibility treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, rule, conditions, evidence, evaluator, outcome, remedy, validity, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, rule, conditions, evidence,
evaluator, outcome, remedy, and validity; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: an eligibility
surface never states eligible, ineligible, verified, or
selected Backend did not publish, and no eligibility is
derived from a newer version string, a recommended tag,
a missing row, a primary button, an enabled control, or
a guess that available means eligible.

## 2. Eligibility on merged `dev` today

No eligibility component ships, and meaning is rebuilt
per surface under competing words. Across the eleven
panel script, markup, and style files checked on merged
`dev`, `eligibility` appears once and `eligible` twice,
while `ineligible`, `qualify`, `qualified`, and
`disqualify` are all zero, `requirement` appears 3
times, `required` 61, `support` 28, `supported` 16,
`unsupported` zero, `candidate` 37, `verified` 37,
`unverified` 21, `revoked` 25, `excluded` 6,
`available` 128, `unavailable` 32, `compatible` and
`incompatible` zero, and `forced-colors` is zero;
whether a word names a topology with an Iran/foreign
pair, a method both endpoints report, a signed candidate
matching channel, generation, component, OS,
architecture, and agent, a tunnel endpoint advertising
a capability, a pool member not excluded, or a field
that merely must not be empty is carried by adjacency
and local labels, and no surface names subject, rule,
conditions, evidence, evaluator, outcome, remedy, and
validity beside the control or reading it stands over.

Benchmark eligibility is the most complete grammar and
still local. Step titles honestly state that the Iran
agent must be a member of the selected topology and the
foreign agent must sit in a different datacenter
(`app.js:9948-9951`), a topology without an Iran/foreign
pair is disabled with that reason in words
(`app.js:10002-10010`), active measurement honestly
refuses when both endpoints do not support opted-in
probes and cleanup receipts (`app.js:9955`, `10094`),
and the method rule is stated exactly: only methods
reported by both installed CTunnel versions are eligible
(`app.js:10094`). Yet the only `eligibility` in the
checked files is a code comment about caching member
fetches (`app.js:9984`), a failed member fetch is
swallowed and counts render as a dash (`app.js:9988`),
methods one endpoint reports and the other does not
simply never appear, and no surface lists which
condition failed for which subject, which endpoint
excluded a method, whether re-checking could admit it,
or when the cached answer stops being current, so
ineligible, uninstalled, unreported, and unreadable are
one missing card or dash.

Signed-release eligibility is a second grammar,
validation exact and the rule anonymous. The candidate
check honestly requires matching channel and generation,
the named component, Linux, an admitted architecture
matching the target where one is named, the named agent
or none, a candidate id, version, asset name, and a
64-hex SHA-256 with no URL accepted
(`app.js:4824-4829`), refuses a stale selection in words
(`app.js:4808-4809`), and names an apply blocker when
applying is unsupported (`app.js:4835`, `5082`). Yet the
operator never sees the eligibility rule, the condition
that failed, its generation, or the moment the answer
expires beside the control; a missing candidate, an
invalid candidate, a candidate for another architecture,
and no signed release collapse into "No signed release"
or "Channel unavailable" (`app.js:4811`, `5079-5083`),
so eligible, ineligible, expired, and unreported are
one absence once the toast has gone.

Endpoint and pool eligibility are a third grammar,
conditions stated once and outcomes local. The tunnels
hint honestly states that each tunnel pairs one Iran
hub agent with one foreign node agent, both endpoints
must advertise the Matrix capability, and 1-20 forwarded
ports are required (`app.js:645`); pool member rows
honestly name removed, draining, not serving this port,
service down, up, and down beside connection count and
share (`app.js:11092-11105`), and pool saving honestly
keeps serving tunnels left out from joining by
themselves by recording them as `excluded`
(`app.js:11315-11317`). Yet no surface beside an agent
says whether it is eligible for a tunnel, which
capability or port condition it fails, or how to remedy
it, and no surface beside a tunnel says whether it is
eligible for the pool, excluded by rule or by operator,
or what re-admits it; a zero share collapses to a bare
dash (`app.js:11104`), so eligible, excluded, draining,
standby, and unreadable share one row grammar.

Enrolled-agent eligibility is a fourth grammar,
admission read as standing. The agents hint honestly
states that endpoint servers are enrolled with a token,
online agents take Matrix desired state and relay
commands, and revoked agents can never connect again
(`app.js:642`), and the fleet subtitle counts versions
and revoked agents in words (`app.js:3130`). Yet no
surface beside an agent names whether it is eligible to
connect, receive desired state, join a topology or
tunnel, or be benchmarked, which condition a revoked,
offline, never-connected, or unreadable agent fails, or
what remedy or re-enrolment path exists, so enrolled,
eligible, participating, and revoked are read as one
card fact. `title=` appears 114 times across the
checked files, with no declared rule for which
eligibility explanation a surface uses.

## 3. The eligibility contract

- **Eligibility must earn its claim.** An eligibility
  surface is presented only when it names a real,
  Backend-published subject, rule, conditions, evidence,
  evaluator, outcome, remedy, validity, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. Eligibility never
  creates an eligible, ineligible, verified, or admitted
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by eligibility alone.
  Inventing an eligibility dialect per section, and
  calling benchmark pair, method, signed release, pool
  membership, and enrolled standing the same rule
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Eligibility is exactly one of: pair eligibility (the
  two subjects, membership, place, capability, and port
  conditions); method eligibility (what each endpoint
  reports, consent and cleanup support, and which
  methods the rule excludes); release eligibility
  (channel, generation, component, OS, architecture,
  agent, verification, and apply support); membership
  eligibility (pool or topology rule, exclusion basis,
  and re-admission); standing eligibility (enrolment,
  revocation, connection, and remedy); or internal
  eligibility declared as not eligibility (a cache or
  layout variable with no operator claim). Each variant
  states its subject, rule, conditions, evidence,
  outcome, remedy, and validity in the same declaration
  and is never a second badge, toast, or bare dash in
  eligibility clothing.
- **Eligible, ineligible, and unassessed are three
  facts.** Eligible names a subject the published rule
  admits on checked evidence, ineligible names one a
  named condition refuses, and unassessed names one no
  evaluator has checked; conditionally eligible,
  unverified, expired, revoked, excluded, unreported,
  and not applicable are further distinct facts. Each
  is named in words and never collapsed into one badge,
  toast, dash, disabled control, or success signal. An
  eligible subject is never merely newer, available,
  recommended, enrolled, or enabled, an ineligible
  subject is never promised from absence alone, and an
  admitted subject is never eligible by adjacency.
- **Subject and rule are stated in words, never a silent
  verdict.** Every surface names its subject, the rule,
  each condition checked, the evidence and evaluator,
  the outcome, the failed condition where one failed,
  the remedy or that none exists, and when the answer
  expires, in FA and EN where the surface does not
  already name them ("eligible for this pool until the
  next health check", "only methods both endpoints
  report are eligible; two methods were excluded by the
  foreign endpoint"), and any badge or toast only
  reinforces the word. Rule, evidence, outcome, and
  remedy are Backend facts and are never decided by a
  browser timer, a version-string comparison, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never
  disagree about the subject, rule, or result. The
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on
  eligibility where admission or refusal disconnects,
  retires, excludes, or strands consumers — a pool
  exclusion, a revoked agent, a replaced artifact —
  states that fate, what survives, when the current
  thing stops, what remedy exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains eligible states its standing with
  the same prominence, and no surface lets the operator
  discover ineligibility from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, rule, or
  eligibility result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed evaluation or act names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review eligibility,
  remedy a failed condition, re-check eligibility, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on eligibility states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Eligible, ineligible, unassessed, conditionally eligible, revoked,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed eligibility or admission
  rule is never applied silently: the current rule and
  the rule that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no subject, never-eligible, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  rule, conditions, evidence, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, an eligibility result is
  never shown without its subject and rule, and a
  secret beside an eligibility result is never eligibility text.
  Card, table, map, inspector, and event log carry the
  same subject, rule, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Eligibility
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Eligible, ineligible, unassessed, revoked, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject and rule names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and rule words stay with them, and
  no mirroring reverses eligible and ineligible,
  subject and rule, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by eligibility.
- **Eligibility keeps its identity and actions.** Each
  surface names its subject and rule in words;
  eligibility, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside an eligibility result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** An eligibility result wraps
  with its surface without clipping subject, rule,
  evidence, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full eligibility list, never an omitted row alone.
  In forced-colors, subject and rule identity and state survive
  in system colours and words; under reduced-motion,
  outcome changes still without moving content or
  implying an admission that did not happen.

## 4. Proposal gate

Every eligibility change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the subject and rule identity,
subject, rule, conditions, evidence,
evaluator, outcome, remedy, validity, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
eligible/ineligible/unassessed rule; the surfaces and
sections affected; the subject, rule, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; eligibility wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing eligibility to fake admission,
hide an ineligible subject, widen eligibility
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
eligibility stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Eligibility proof, every change

Proof is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every eligibility answer actually takes effect with its
  declared variant and semantics: the declared
  subject, rule, evidence, and outcome are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its subject,
  rule, and outcome; eligible, ineligible, and unassessed
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act on eligibility is provably stated before
  commit with focus on Cancel, and an eligible subject provably names its standing beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no eligible/ineligible, subject/rule, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  rule, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject, rule, and outcome read from words beside
  the eligibility; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; eligibility
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and an eligibility change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, admission transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never eligibility acceptance, and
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
   eligibility treatment and the pilot surface in one pull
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
  are wired today. Eligibility state and empty text follow
  the same rule; no eligibility word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An eligibility
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No eligibility change waives either
  gate; a destructive eligibility action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no eligibility
  surface labels a subject eligible or
  ineligible from an invented comparison, and no
  bulk-eligibility pattern is introduced under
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
into one eligibility score. An eligibility change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, rule, and identity in words, C4
conditions, evidence, outcome, and named states stated,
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
subject and rule identity, eligibility evidence and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because benchmark pair and method rules are stated while
failed conditions, excluded methods, and cache validity
never appear, signed-release validation is exact while
the failed condition and expiry stay anonymous, endpoint
and pool conditions are stated once while subject
outcomes and remedies stay local, and enrolled standing
is read as eligibility, with
unknown, loading, and failed collapsed into absences and
no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ELG1 | Manager verdict adopting this eligibility process | Manager, UI/UX |
| ELG2 | One eligibility family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ELG3 | Subject, rule, conditions, evidence, evaluator, outcome, remedy, validity, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ELG4 | Subject, rule, evidence, and outcome in words beside the subject, never a silent assessment or vanished toast | Frontend #1, QA |
| ELG5 | Unknown, loading, and failed eligibility states named, subject standing or not | Frontend #2, Backend |
| ELG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ELG7 | One control pattern per variant, consequence before commit, focus survival | Frontend #1, QA |
| ELG8 | Eligibility state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ELG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ELG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next pair, method, release,
membership, or standing eligibility change so variant,
subject, rule, evidence, outcome, and remedy apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
