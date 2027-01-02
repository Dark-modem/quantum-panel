# Candidate process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (candidate
presentation, naming, variants, candidate identity,
eligibility and selection presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
candidate shown to or acted on by an operator — a named
proposed thing awaiting eligibility, verification, or
selection before it may stand: signed panel, agent, and
core release candidates, eligible benchmark methods,
probed carrier and transport candidates, and recommended
options. It is distinct from the successor, predecessor,
supersession, rotation, renewal, expiry, version, and
deprecation processes: those govern the later thing that
would take over, whether the earlier thing is named and
kept, which named thing now stands in place of which,
what replaces what as a credential act, validity
extended, until when a subject stays valid, how a version
is named, and a feature withdrawn on a schedule;
candidate governs whether a proposed thing is named at
all, what makes it eligible or ineligible, who or what
selects it, how long the proposal stays valid, and what
happens to the candidates not selected. A secret beside
a candidate is never candidate text. It changes no
surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive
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
| Candidate presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared candidate treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Candidate identity, subject, proposer, eligibility, verification, selection, expiry, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which candidate exists, what it proposes,
whether it is eligible and verified, who selects it, and
when the proposal expires; UI/UX states how that
candidate is presented, named, and reached. Neither may
invent the other's half: a candidate surface never states
eligible, verified, selected, or rejected Backend did not
publish, and no candidate is derived from a newer version
string, a recommended tag, a missing row, a primary
button, or a guess that latest means eligible.

## 2. Candidate on merged `dev` today

No candidate component ships, and meaning is rebuilt
per surface under competing words. Across the eleven
panel script, markup, and style files checked on merged
`dev`, `candidate` appears 31 times and `Candidate` 6,
while `eligible` appears twice, `eligibility` once,
`proposed`, `proposal`, `shortlist`, and `nominee` are
all zero, `recommend` appears 15 times, `recommended`
13, `verified` 34, `unverified` 16, `pending` 24,
`rejected` 10, `selected` 78, and `forced-colors` is
zero; whether a word names a signed release candidate
validated field by field, an eligible method both
endpoints report, a probed carrier the tunnel may switch
to, a recommended option, or a chart-axis variable no
operator ever sees is carried by adjacency and local
labels, and no surface names candidate, subject,
proposer, eligibility rule, selector, expiry, and the
fate of the unselected beside the control or reading it
stands over.

The signed channel candidate is the most complete
grammar and still local. It honestly validates the
proposal before trusting it — channel, generation,
component, OS, architecture, agent identity, candidate
id, version, asset name, and a 64-hex SHA-256, with no
URL accepted (`app.js:4824-4829`) — refuses a stale
selection in words when its published expiry has passed
(`app.js:4808-4809`, `4821`), posts only the candidate
id rather than a browser-supplied target
(`app.js:4831-4833`), and reviews installed version,
target version, channel, asset, OS and arch, SHA-256,
and expected downtime with focus on Cancel before
commit (`app.js:5253-5277`). Yet the operator never sees
the word candidate, the eligibility rule that admitted
this proposal, its generation, or the moment it expires
beside the control; the surface says only "Target
release" (`app.js:5053-5054`), a missing candidate
renders a bare dash, and no signed release, an invalid
candidate, and a candidate for another architecture are
one absence once the toast has gone.

Agent and core candidates are a second grammar,
selection honestly awaited and eligibility anonymous.
The agent row honestly reviews only that agent's signed
channel candidate, names target version, OS, arch, and
asset beside the action, and refuses an optimistic
version swap, waiting in words for the agent to report
its running version (`meshtabs.js:3406-3407`,
`3452-3458`, `3475-3478`); staging a core candidate
honestly reports "Artifact staged; the running version
has not been confirmed" rather than claiming takeover
(`app.js:13995-14006`). But a revoked agent and a
missing candidate render the same "No signed release"
sentence (`meshtabs.js:3452-3453`), a ready candidate
leaves the status line blank, a core candidate is
silently only the row whose active status is unknown
(`app.js:13975-13978`), and no surface names why this
candidate was proposed, which candidates were passed
over, or how long the reviewed proposal stays valid, so
an eligible candidate, a revoked subject, and no
candidate at all are one disabled button.

Eligible benchmark methods are a third grammar,
eligibility stated and the ineligible invisible. The
wizard honestly states the rule in words — only methods
reported by both installed CTunnel versions are eligible
— and honestly refuses active measurement when both
endpoints do not support opted-in probes and cleanup
receipts (`app.js:10094-10097`). Yet a method one
endpoint reports and the other does not simply never
appears: no surface lists the excluded candidates, which
endpoint excluded them, or whether re-checking could
admit them, so an ineligible method, an uninstalled
method, and a method never probed are one missing card.

Probed and recommended candidates are a fourth grammar,
selection claimed without its criteria. The carrier
honestly counts "candidates probed" and its failover
text honestly names switching to the best candidate when
packet loss exceeds a threshold, and the benchmark board
honestly marks a recommended method beside its measured
rows (`app.js:1172`, `10445`; `i18n-fa.js:701`). But
"recommended" is also a dial option, a pool toggle, a
protocol, an engine, and a TCP MSS value with no shared
rule (`index.html:2451`, `2690`, `3056`; `app.js:6317`,
`7237`, `12742-12743`), the board's recommendation
reason lives only in a `title`, and no surface names the
score, threshold, or selector that made one candidate
best, or what happens to the probed candidates not
chosen, so a measured winner, a default, and a habit are
one tag. `title=` appears 99 times across the checked
files, with no declared rule for which selection a
candidate surface uses.

## 3. The candidate contract

- **A candidate must earn its claim.** A candidate
  surface is presented only when it names a real,
  Backend-published candidate, subject, proposer,
  eligibility rule, verification, selector, expiry, and
  consequence, and a manager verdict records why that
  variant, rather than a state word, a version label, or
  direct labelling, carries the meaning. A candidate
  never creates an eligible, verified, selected, or
  rejected claim Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by candidate
  alone. Inventing a candidate dialect per section, and
  calling signed release, eligible method, probed
  carrier, and recommended option the same proposal
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  A candidate is exactly one of: signed candidate
  (identity, generation, verification, and what refuses
  it); eligible candidate (the rule that admits it, and
  which candidates the rule excludes); probed candidate
  (what was measured, the score or threshold, and who
  selects); recommended candidate (who recommends, on
  what evidence, and that recommendation is not
  selection); or internal candidate declared as not a
  candidate (a chart or layout variable with no
  operator claim). Each variant states its candidate,
  subject, eligibility, and consequence in the same
  declaration and is never a second badge, toast, or
  bare dash in candidate clothing.
- **Proposed, eligible, and selected are three facts.**
  Proposed names a candidate that exists, eligible
  names one the published rule admits, and selected
  names one a named selector has chosen; ineligible,
  unverified, expired, rejected, unreported, and not
  applicable are further distinct facts. Each is named
  in words and never collapsed into one badge, toast,
  dash, or success signal. A proposed candidate is
  never merely newer, an eligible candidate is never
  promised from a version string or a recommended tag
  alone, and a selected candidate is never standing by
  adjacency.
- **Candidate and subject are stated in words, never a
  silent proposal.** Every surface names its candidate,
  its subject, what proposed it, whether it is eligible
  and verified, who or what selects it, when the
  proposal expires, and what happens to the unselected,
  in FA and EN where the surface does not already name
  them ("signed candidate vX for this agent, reviewed
  until the channel generation changes", "only methods
  both endpoints report are eligible; two methods were
  excluded by the foreign endpoint"), and any badge or
  toast only reinforces the word. Eligibility,
  verification, and selection are Backend facts and are
  never decided by a browser timer, a version-string
  comparison, or colour alone; `title` alone is never
  the criteria, and card, table, and inspector never
  disagree about the candidate, the subject, or the
  result. The result outlives its toast beside the
  subject, without ever re-showing a secret.
- **Selection is stated before commit.** A candidate
  whose selection disconnects, retires, or strands
  consumers — foreign servers on a new setup, scrapers
  on a rotated token, agents downloading a replaced
  artifact — states that fate, what survives, when the
  current thing stops, and what cannot be restored
  before the operator commits, confirms with focus on
  Cancel where the selection is destructive, and never
  hides fate behind a generic confirm; a candidate that
  merely coexists states its coexistence with the same
  prominence, and no surface lets the operator discover
  selection from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable candidate, eligibility, or
  selection result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed selection names the failure,
  whether the current thing still stands, and the
  retry, and never leaves a standing subject dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review candidate,
  select candidate, re-check eligibility, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting selections are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Committing a
  candidate states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Proposed, eligible, ineligible, selected, rejected,
  expired, unreported, and not applicable are different
  facts, each named in words; none is encoded only as
  0, an empty field, a missing row, a bare dash, a
  greyed card, a vanished toast, or a default the
  browser supplies. A changed eligibility or selection
  rule is never applied silently: the current rule and
  the rule that will apply are both named before saving,
  and an empty or invalid field is rejected in words,
  never parsed into no candidate, never-eligible, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published candidate,
  subject, proposer, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, a selection result is
  never shown without its candidate and subject, and a
  secret beside a candidate is never candidate text.
  Card, table, map, inspector, and event log carry the
  same candidate, subject, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Candidate
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Proposed,
  eligible, selected, rejected, and expired states are
  never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical candidate names
  and values stay one token isolated in `<bdi>` under
  Q4, candidate and subject words stay with them, and
  no mirroring reverses proposed and selected,
  candidate and subject, eligible and ineligible, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by candidate.
- **A candidate keeps its identity and actions.** Each
  surface names its candidate and subject in words;
  eligibility, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside a candidate is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** A candidate wraps
  with its surface without clipping candidate, subject,
  eligibility, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full candidate list, never an omitted row alone.
  In forced-colors, candidate identity and state survive
  in system colours and words; under reduced-motion,
  selection changes still without moving content or
  implying a selection that did not happen.

## 4. Proposal gate

Every candidate change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a version label, or direct labelling cannot
carry the meaning as well; the candidate identity,
candidate, subject, proposer, eligibility rule,
verification, selector, expiry, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the candidate takes
effect; the variant and its control pattern and
proposed/eligible/selected rule; the surfaces and
sections affected; the candidate and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; candidate wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing candidate to fake a selection,
hide an ineligible candidate, widen eligibility
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven
candidate stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Candidate proof, every change

Proof is per surface, never per candidate in isolation,
in FA and EN, light and dark.

- Every candidate actually takes effect with its
  declared variant and semantics: the declared
  candidate, subject, proposer, and resulting state are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The candidate is announced with its candidate,
  subject, and result; proposed, eligible, and selected
  read in words, and empty, loading, and failed states
  are named, never a standing subject dressed as
  replaced, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive selection is provably stated before
  commit with focus on Cancel, and a coexisting
  candidate provably names its coexistence beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no proposed/selected, candidate/subject, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no candidate,
  subject, eligibility, consequence, or action is
  hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Candidate identity and state read from words beside
  the candidate; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; candidate
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a candidate change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, selection transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never candidate acceptance, and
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
   candidate treatment and the pilot surface in one pull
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
  are wired today. Candidate state and empty text follow
  the same rule; no candidate or eligibility word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A candidate
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No candidate change waives either
  gate; a destructive candidate action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no candidate
  surface labels a subject proposed, eligible, or
  selected from an invented comparison, and no
  bulk-selection candidate pattern is introduced under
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
into one candidate score. A candidate change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 candidate, subject, and identity in words, C4
candidate, eligibility, result, and named states stated,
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
candidate identity, eligibility evidence and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because a signed candidate is validated
field by field with no eligibility rule, generation, or
expiry named beside the target label, an agent candidate
is awaited in words while revoked and missing share one
sentence, an eligible method rule is stated while the
excluded methods never appear, and a recommended
candidate never names its criteria beside the tag, with
unknown, loading, and failed collapsed into absences and
no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CND1 | Manager verdict adopting this candidate process | Manager, UI/UX |
| CND2 | One candidate family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CND3 | Candidate, subject, proposer, eligibility rule, selector, expiry, candidate fate, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CND4 | Candidate identity, eligibility, and result in words beside the subject, never a silent proposal or vanished toast | Frontend #1, QA |
| CND5 | Unknown, loading, and failed candidate states named, subject standing or not | Frontend #2, Backend |
| CND6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CND7 | One control pattern per variant, selection before commit, focus survival | Frontend #1, QA |
| CND8 | Candidate state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CND9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CND10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next signed, eligible,
probed, or recommended candidate change so variant,
candidate, subject, eligibility, and result apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
