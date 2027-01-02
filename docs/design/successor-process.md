# Successor process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (successor
presentation, naming, variants, successor identity,
readiness and takeover presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
successor shown to or acted on by an operator — the
named later thing that would stand in place of a
predecessor: target panel and agent releases, newer core
and artifact versions, new setups and tokens, regenerated
certificates, channel-switch targets, and replacement
artifacts. It is distinct from the predecessor,
supersession, rotation, renewal, expiry, version, and
deprecation processes: those govern whether the earlier
thing is named and kept, which named thing now stands in
place of which, what replaces what as a credential act,
validity extended, until when a subject stays valid, how
a version is named, and a feature withdrawn on a
schedule; successor governs whether the later thing is
named at all, whether it is eligible and verified, when
it takes over, who must move to it, and what happens if
it fails to stand. A secret beside a successor is never
successor text. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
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
| Successor presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared successor treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Successor identity, predecessor, trigger, eligibility, verification, takeover, consumer, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which successor exists, what it would replace,
whether it is eligible and verified, and when it takes
over; UI/UX states how that successor is presented,
named, and reached. Neither may invent the other's half:
a successor surface never states ready, verified,
standing, or failed Backend did not publish, and no
successor is derived from a newer version string, a
missing row, a primary button, or a guess that latest
means eligible.

## 2. Successor on merged `dev` today

No successor component ships, and meaning is rebuilt
per surface under competing words. Across the eleven
panel script, markup, and style files checked on merged
`dev`, `successor` and `replacement` are both zero,
while `replace` appears 169 times, `newer` 38, `latest`
95, `current` 401, `next` 195, `upgrade` 17, `update`
295, `migrate` zero, `migration` once, `takeover` zero,
`cutover` twice, and `forced-colors` is zero; whether a
word names a target release verified for install, a
newer repo version merely available, a channel switch
that replaces newer changes, a new token shown once, or
a regenerated certificate is carried by adjacency and
local labels, and no surface names successor,
predecessor, eligibility, verification, takeover moment,
consumer, and failure fate beside the control or reading
it stands over.

The panel update review is the most complete grammar
and still local. It honestly classifies the successor's
relationship to the running build — same family strictly
newer as a verified upgrade, stable over a development
build, development over stable, or unverified with the
action disabled (`app.js:4890-4905`, `5287`) — names
installed and target version and channel beside each
other, states checksum and signature are verified before
install and a failed check refuses the update, and warns
in words that switching may replace newer development
changes (`app.js:4926-4927`, `5298`). Yet no surface
states when the successor actually stands — on restart,
after a health check, or never if it fails to start —
beyond a rollback sentence, which consumers must move,
or whether a reviewed successor stays eligible after
time passes, so a verified successor, a merely newer
one, and a stale review are one primary button once the
toast has gone.

The agent update flow is a second grammar, takeover
honestly awaited and readiness anonymous. It honestly
refuses an optimistic version swap and waits in words
for the agent to report its running version
(`meshtabs.js:3476-3478`), and its channel card names
the release tag and publication date beside the action.
But the same card renders the same "Up to date" badge
when the agent is not outdated and when no artifact
exists to update to (`meshtabs.js:3329-3331`), no surface
names how long takeover may take, what a successor that
never reports means, or which agents still run the
predecessor, so a standing successor, a queued one, and
no successor at all are one badge.

Newer-in-repo chips are a third grammar, availability
dressed as succession. Core and artifact surfaces
honestly name the newer repo version beside the stored
one in words with the version isolated (`app.js:12957`,
`13303-13304`), and replacing a stored artifact honestly
offers retiring the old row as an explicit operator
decision because agents may still be downloading it,
naming engine, version, architecture, and artifact in
the confirmation (`app.js:14178-14187`). Yet the
successor's eligibility — architecture, channel,
verification, who must move — lives only in a `title`,
the repo-ahead indicator renders equal, older, and
unknown as one bare dash (`app.js:13666-13668`), and no
surface states whether the newer version may stand over
the stored one or merely exists, so an eligible
successor, an incompatible newer version, and an
unchecked repo are one chip.

Credential and setup successors are a fourth grammar,
takeover immediate and unnamed. Rotating the metrics
token honestly confirms that the previous token stops
working immediately and the new one is shown once
(`app.js:5476`), regenerating the server certificate
honestly states only the server certificate rotates
while the CA stays trusted (`app.js:8206`), and the
locked setup form honestly states a new setup makes a
new token and the foreign servers linked now disconnect
(`app.js:3832`). But no surface names the successor
before commit — its identity, expiry, or which scrapers,
browsers, or foreign servers must move and by when — or
whether a failed successor leaves the predecessor
standing, so an immediate cutover, a safe overlap, and a
failed replacement are one confirm. `title=` appears 99
times across the checked files, with no declared rule
for which takeover a successor surface uses.

## 3. The successor contract

- **A successor must earn its claim.** A successor
  surface is presented only when it names a real,
  Backend-published successor, predecessor, trigger,
  eligibility, verification, takeover moment, consumer,
  and consequence, and a manager verdict records why
  that variant, rather than a state word, a version
  label, or direct labelling, carries the meaning. A
  successor never creates a ready, verified, standing,
  or failed claim Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by successor
  alone. Inventing a successor dialect per section, and
  calling verified upgrade, newer-in-repo, channel
  switch, and immediate cutover the same new thing
  without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  A successor is exactly one of: verified successor
  (eligible, checksum and signature checked, and what
  refuses it); available successor (newer exists, and
  whether it may stand here); channel successor (a
  switch across families, and what newer changes it
  replaces); cutover successor (the new token,
  certificate, or setup, when the predecessor stops,
  and who must move); or newer reading declared as not
  a successor (a later measurement with no takeover
  claim). Each variant states its successor,
  predecessor, eligibility, and consequence in the same
  declaration and is never a second badge, toast, or
  bare dash in successor clothing.
- **Candidate, ready, and standing are three facts.**
  Candidate names a successor that exists, ready names
  one eligible and verified to take over, and standing
  names one that has taken over and reported so;
  queued, failed, rejected, unreported, and not
  applicable are further distinct facts. Each is named
  in words and never collapsed into one badge, toast,
  dash, or success signal. A candidate successor is
  never merely newer, a ready successor is never
  promised from a version string alone, and a queued
  successor is never standing by adjacency.
- **Successor and predecessor are stated in words,
  never a silent swap.** Every surface names its
  successor, its predecessor, what triggered the
  change, whether the successor is eligible and
  verified, when it takes over, and who must move, in
  FA and EN where the surface does not already name
  them ("target vX replaces installed vY after restart;
  agents keep running", "the new token is shown once;
  scrapers must move before the old one stops"), and
  any badge or toast only reinforces the word.
  Eligibility, verification, and takeover are Backend
  facts and are never decided by a browser timer, a
  version-string comparison, or colour alone; `title`
  alone is never the consequence, and card, table, and
  inspector never disagree about the successor, the
  predecessor, or the result. The result outlives its
  toast beside the subject, without ever re-showing a
  secret.
- **Takeover is stated before commit.** A successor
  that disconnects, retires, or strands consumers —
  foreign servers on a new setup, scrapers on a rotated
  token, agents downloading a replaced artifact —
  states that fate, what survives, when the predecessor
  stops, and what cannot be restored before the
  operator commits, confirms with focus on Cancel where
  the takeover is destructive, and never hides fate
  behind a generic confirm; a coexisting successor
  states its coexistence with the same prominence, and
  no surface lets the operator discover takeover from a
  disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable successor, eligibility, or
  takeover result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed takeover names the failure,
  whether the predecessor still stands, and the retry,
  and never leaves a standing predecessor dressed as
  replaced, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — install successor,
  switch channel, cut over credential, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting takeovers are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent swap in another
  without a verdict recording why. Committing a
  successor states whether it applies immediately or on
  restart, what it interrupts, what survives, and what
  the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Candidate, ready, queued, standing, failed, rejected,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed eligibility or takeover rule is
  never applied silently: the current rule and the rule
  that will apply are both named before saving, and an
  empty or invalid field is rejected in words, never
  parsed into no successor, never-takes-over, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published successor,
  predecessor, trigger, and resulting state; remaining
  eligibility is named with its clock and never
  silently replaces the takeover moment, a takeover
  result is never shown without its successor and
  predecessor, and a secret beside a successor is never
  successor text. Card, table, map, inspector, and
  event log carry the same successor, predecessor, and
  result, or name why they differ.
- **Type and colour come from tokens only.**
  Successor text is set from the declared token at or
  above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired.
  Candidate, ready, queued, standing, and failed states
  are never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical successor names
  and values stay one token isolated in `<bdi>` under
  Q4, successor and predecessor words stay with them,
  and no mirroring reverses candidate and standing,
  successor and predecessor, old and new, Iran and
  foreign, or remaining and elapsed. Fixed agent order
  under D4 is never re-sorted by successor.
- **A successor keeps its identity and actions.** Each
  surface names its successor and predecessor in words;
  eligibility, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside a successor is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No fate, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** A successor
  wraps with its surface without clipping successor,
  predecessor, fate, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full successor list, never an omitted row alone.
  In forced-colors, successor identity and state survive
  in system colours and words; under reduced-motion,
  takeover changes still without moving content or
  implying a takeover that did not happen.

## 4. Proposal gate

Every successor change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the
successor identity, successor, predecessor, trigger,
takeover moment, successor fate, consumer, and
consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, and rollback and when the successor
takes effect; the variant and its control pattern and
candidate/ready/standing rule; the surfaces and
sections affected; the successor and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; successor wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing successor to fake a takeover,
hide a failed successor, widen fate silently, or carry
state is forbidden. No data, threshold, or effect is
invented here; an unproven successor stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Successor proof, every change

Proof is per surface, never per successor in isolation,
in FA and EN, light and dark.

- Every successor actually takes effect with its
  declared variant and semantics: the declared
  successor, predecessor, trigger, and resulting state
  are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The successor is announced with its successor,
  predecessor, and result; candidate, ready, and
  standing read in words, and empty, loading, and
  failed states are named, never a standing predecessor
  dressed as replaced, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive takeover is provably stated before
  commit with focus on Cancel, and a coexisting
  successor provably names its coexistence beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  and no candidate/standing, successor/predecessor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no successor,
  predecessor, fate, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Successor identity and state read from words beside
  the successor; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; successor
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a successor change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, takeover transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never successor acceptance, and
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
   successor treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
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
  are wired today. Successor state and empty text follow
  the same rule; no successor or fate word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A successor
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No successor change waives either
  gate; a destructive successor action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no successor
  surface labels a subject candidate, ready, or standing
  from an invented comparison, and no bulk-selection
  successor pattern is introduced under D1.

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
into one successor score. A successor change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 successor, predecessor, and identity in words,
C4 successor, eligibility, result, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7
P0 gate closed, C8 screenshot evidence.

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
successor identity, eligibility evidence and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because the panel successor is classified
and verified with no takeover moment or consumer named
beside the promise, an agent successor is awaited in
words while no artifact and up-to-date share one badge,
a newer repo version is named while its eligibility
lives only in a title, and a cutover successor is never
named before the predecessor stops, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SUC1 | Manager verdict adopting this successor process | Manager, UI/UX |
| SUC2 | One successor family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SUC3 | Successor, predecessor, trigger, takeover moment, successor fate, consumer, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SUC4 | Successor identity, fate, and result in words beside the subject, never a silent swap or vanished toast | Frontend #1, QA |
| SUC5 | Unknown, loading, and failed successor states named, predecessor standing or not | Frontend #2, Backend |
| SUC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SUC7 | One control pattern per variant, takeover before commit, focus survival | Frontend #1, QA |
| SUC8 | Successor state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SUC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SUC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next verified, available,
channel, or cutover successor change so variant,
successor, predecessor, eligibility, and result apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
