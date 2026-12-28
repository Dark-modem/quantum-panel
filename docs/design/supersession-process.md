# Supersession process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (supersession
presentation, naming, variants, predecessor and successor
identity, and result presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
supersession claim shown to or acted on by an operator —
a named predecessor that a named successor replaces,
with a named trigger, a named moment the successor
takes over, and a named fate for the predecessor:
release selections and generations, panel, agent, and
core versions, stored artifacts, setup and tunnel
configurations, and legacy surfaces. It is distinct
from the invalidation, rotation, renewal, expiry,
version, and deprecation processes: those govern trust
voided, what replaces what as a credential act, validity
extended, until when a subject stays valid, how a
version is named, and a feature withdrawn on a schedule;
supersession governs which named thing now stands in
place of which named earlier thing, whether the earlier
thing still works, who must move, and what happens to
those who have not. A secret beside supersession is
never supersession text. It changes no surface,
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
| Supersession presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared supersession treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Supersession identity, predecessor, successor, trigger, takeover moment, predecessor fate, consumer migration, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which predecessor is superseded, by which
successor, from when, and what still works; UI/UX states
how that supersession is presented, named, and reached.
Neither may invent the other's half: a supersession
surface never states superseded, current, coexisting, or
retired Backend did not publish, and no supersession is
derived from a newer version string, a missing row, a
greyed card, or a guess that newer means replaced.

## 2. Supersession on merged `dev` today

No supersession component ships, and meaning is rebuilt
per surface under competing words. Across the eleven
panel script, markup, and style files checked,
`supersede`, `superseded`, `supersession`, `successor`,
`predecessor`, `replacement`, and `obsolete` are all
zero, while `replace` appears 173 times, `replaced`
eight, `newer` 29, `latest` 81, `current` 354,
`outdated` 28, `deprecated` twice, `generation` seven,
and `forced-colors` is zero; whether a word names a
release selection a newer generation replaced, a version
a newer release stands over, a setup a new setup
overwrites, an artifact row a saved row retires, or a
legacy surface a newer one stands beside is carried by
adjacency and local labels, and no surface names
predecessor, successor, trigger, takeover moment,
predecessor fate, and consumer migration beside the
control or reading it supersedes.

Release-selection supersession is the most complete
grammar and still local. The channel code honestly
checks freshness against a published expiry and names
the superseded selection in words — "This release
selection is no longer current. Check the channel
again." (`app.js:4809`) — honestly refuses to post a
candidate whose channel or generation no longer matches
(`app.js:4832`), and honestly validates generation as a
positive integer before trusting the catalog
(`app.js:4816`). Yet the successor generation, the
expiry moment, and what the new selection contains are
never named beside the control, so a selection
superseded by time, superseded by a newer generation,
and merely unchecked are one message once the operator
leaves the card, and the re-check that replaces it is
an instruction, not a named successor.

Version supersession is a second grammar, a successor
named as a version and a predecessor named as outdated.
The panel version card honestly classifies its relation
to the target — a strictly newer same-family release, a
stable release over a development build, a development
build over a stable release, an unverified path with the
action disabled, and up to date (`app.js:4890-4905`) —
and honestly separates check failed from up to date in
words (`app.js:5147`). Core cards honestly name the
newer repo version beside the stored one
(`app.js:12957`, `13302-13305`) and count outdated
installations in words (`app.js:12971`). But the agent
channel card renders the same "Up to date" badge when
the agent is not outdated and when no artifact exists to
update to (`meshtabs.js:3329-3331`), so current,
unupdatable, and unchecked are one badge; the core
successor's consequence lives only in a `title`
(`app.js:12957`); and no surface names whether the
predecessor version still works, when it stops being
supported, or which consumers must move, so superseded,
merely older, and abandoned are one chip.

Setup replacement is a third grammar, supersession as
consent with the consequence named and the predecessor
anonymous. The locked form honestly states that a
tunnel already exists, that a new setup makes a new
token, that the foreign servers linked now disconnect,
and that adding one more server is the alternative that
does not replace (`app.js:3832`), and unlocking is
honestly the explicit replace consent with relock
withdrawing it before anything applies
(`app.js:3820-3822`, `3853-3854`). Yet the predecessor
tunnel is never named — its identity, age, or linked
servers — the successor setup is not named beside the
unlock, and no surface states whether the old setup can
be restored, so replacing a working tunnel, replacing a
broken one, and replacing one by accident are one
unlock, separated only by a warning sentence.

Artifact replacement is a fourth grammar, the
predecessor retired by explicit decision and the
successor already saved. Replacing a stored artifact
honestly offers to retire the old row as an explicit
operator decision because agents may still be
downloading it (`app.js:14178-14179`), and the confirm
honestly names the predecessor's engine, version,
architecture, and artifact (`app.js:14183-14187`).
Legacy cores honestly retain management of reported
installations while never being offered for a new
install (`app.js:12960-12961`). But the successor is
named only in a toast that has already vanished before
the confirm, the still-downloading consequence lives
only in a code comment, and the repo-ahead indicator
renders equal, older, and unknown as one bare dash
(`app.js:13641`, `13668`), so current, superseded by an
equal, and never checked are one dash. `title=` appears
114 times across the checked files, with no declared
rule for which fate a supersession surface uses.

## 3. The supersession contract

- **Supersession must earn its claim.** A supersession
  surface is presented only when it names a real,
  Backend-published predecessor, successor, trigger,
  takeover moment, predecessor fate, consumer migration,
  and consequence, and a manager verdict records why
  that variant, rather than a state word, a version
  label, or direct labelling, carries the meaning.
  Supersession never creates a superseded, current,
  coexisting, or retired claim Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  supersession alone. Inventing a supersession dialect
  per section, and calling selection supersession,
  version supersession, setup replacement, artifact
  retirement, and legacy coexistence the same
  replacement without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Supersession is exactly one of: selection
  supersession (the generation or expiry that replaced
  the selection, and the successor selection); version
  supersession (the predecessor version, the successor
  version, and whether the predecessor still works);
  configuration replacement (the predecessor
  configuration, the successor, and what disconnects);
  artifact retirement (the replaced row, the saved
  successor, and who may still consume the predecessor);
  legacy coexistence declared as not supersession (the
  legacy surface, what stands beside it, and what it is
  no longer offered for); or channel switch declared as
  not supersession (stable over development or
  development over stable, with its own consequence).
  Each variant states its predecessor, successor,
  trigger, and consequence in the same declaration and
  is never a second badge, toast, or bare dash in
  supersession clothing.
- **Superseded, current, and coexisting are three
  facts.** Superseded names a named successor standing
  in place, current names no successor published, and
  coexisting names predecessor and successor both
  working; attempted, retired, outdated, unreported,
  and not applicable are further distinct facts. Each
  is named in words and never collapsed into one badge,
  toast, dash, or success signal. A superseded subject
  is never merely outdated, an outdated subject is
  never retired, and a legacy subject is never
  superseded by adjacency.
- **Predecessor and successor are stated in words,
  never a silent swap.** Every surface names its
  predecessor, its successor, what triggered the
  takeover and when, what happens to the predecessor,
  and who must move, in FA and EN where the surface
  does not already name them ("this selection was
  superseded by generation N; check the channel again",
  "vX is superseded by vY; vX still works until named"),
  and any badge or toast only reinforces the word.
  Trigger, takeover moment, and predecessor fate are
  Backend facts and are never decided by a browser
  timer, a version-string comparison, or colour alone;
  `title` alone is never the consequence, and card,
  table, and inspector never disagree about the
  predecessor, the successor, or the result. The result
  of a supersession outlives its toast beside the
  subject, without ever re-showing a secret.
- **Fate is stated before commit.** A replacement that
  disconnects, retires, or strands consumers — foreign
  servers on a new setup, agents downloading a replaced
  artifact, installations on a predecessor version —
  states that fate, what survives, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the replacement is destructive,
  and never hides fate behind a generic confirm; a
  coexisting predecessor states its coexistence with
  the same prominence, and no surface lets the operator
  discover fate from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable successor, takeover moment,
  or supersession result is named in words and never a
  bare dash, a hidden hint, an empty status, or a
  silently swallowed fetch; a failed supersession names
  the failure, whether the predecessor still stands,
  and the retry, and never leaves a standing predecessor
  dressed as replaced, and a state shown before a fresh
  read is labelled with its read time. State text
  follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — re-check selection,
  update to successor, replace configuration, retire
  predecessor, or read-only declaration — with its
  keyboard model stated once; destructive and
  coexisting replacements are never one unlabelled
  button, and the same fact is never a button in one
  surface and a silent swap in another without a
  verdict recording why. Committing a supersession
  states whether it applies immediately or on restart,
  what it interrupts, what survives, and what the
  rollback is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.**
  Superseded, current, coexisting, retired, outdated,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed successor or takeover rule is
  never applied silently: the current rule and the rule
  that will apply are both named before saving, and an
  empty or invalid field is rejected in words, never
  parsed into no successor, never-superseded, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published predecessor,
  successor, trigger, and resulting state; remaining
  support is named with its clock and never silently
  replaces the takeover moment, a supersession result
  is never shown without its predecessor and successor,
  and a secret beside supersession is never
  supersession text. Card, table, map, inspector, and
  event log carry the same predecessor, successor, and
  result, or name why they differ.
- **Type and colour come from tokens only.**
  Supersession text is set from the declared token at
  or above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired.
  Superseded, current, coexisting, retired, and
  outdated states are never carried by accent colour,
  badge, dot, ring, greyed row, or glyph alone; the
  state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical supersession
  names and values stay one token isolated in `<bdi>`
  under Q4, predecessor and successor words stay with
  them, and no mirroring reverses superseded and
  current, predecessor and successor, old and new, Iran
  and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by supersession.
- **Supersession keeps its identity and actions.** Each
  surface names its predecessor and successor in words;
  trigger, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside supersession is a real control keeping the
  32px fine-pointer and 44px touch floors. No fate,
  reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and survival are declared.** Supersession
  wraps with its surface without clipping predecessor,
  successor, fate, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full supersession list, never an omitted row
  alone. In forced-colors, supersession identity and
  state survive in system colours and words; under
  reduced-motion, takeover changes still without moving
  content or implying a supersession that did not
  happen.

## 4. Proposal gate

Every supersession change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the
supersession identity, predecessor, successor, trigger,
takeover moment, predecessor fate, consumer migration,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, and rollback and when the
supersession takes effect; the variant and its control
pattern and superseded/current/coexisting rule; the
surfaces and sections affected; the supersession and
call-site denominator counted on merged `dev` before
the change, script-injected markup included;
supersession wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing
supersession to fake a replacement, hide a failed
supersession, widen fate silently, or carry state is
forbidden. No data, threshold, or effect is invented
here; an unproven supersession stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Supersession proof, every change

Proof is per surface, never per supersession in
isolation, in FA and EN, light and dark.

- Every supersession actually takes effect with its
  declared variant and semantics: the declared
  predecessor, successor, trigger, and resulting state
  are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The supersession is announced with its predecessor,
  successor, and result; superseded, current, and
  coexisting read in words, and empty, loading, and
  failed states are named, never a standing predecessor
  dressed as replaced, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive replacement is provably stated before
  commit with focus on Cancel, and a coexisting
  predecessor provably names its coexistence beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no superseded/current, predecessor/successor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no predecessor,
  successor, fate, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Predecessor and successor identity and state read
  from words beside the supersession; removing colour
  and badge styling loses no information.
- Focus survives update and re-render; supersession
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a supersession change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, takeover transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never supersession acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   supersession treatment and the pilot surface in one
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
  are wired today. Supersession state and empty text
  follow the same rule; no supersession or fate word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A supersession
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No supersession change waives either
  gate; a destructive supersession action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  supersession surface labels a subject superseded,
  current, or coexisting from an invented comparison,
  and no bulk-selection supersession pattern is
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
into one supersession score. A supersession change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 predecessor, successor, and identity in words,
C4 supersession, fate, result, and named states stated,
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
successor identity, fate evidence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because a release selection is superseded with
no successor generation or expiry moment named beside
the control, an agent channel card reads up to date
when no artifact exists to update to, a setup
replacement names its consequence but never its
predecessor tunnel, and an artifact retirement names
the predecessor in a confirm while the successor lives
in a vanished toast and equal, older, and unknown
render as one dash, with unknown, loading, and failed
collapsed into absences and no forced-colors layer,
while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SUP1 | Manager verdict adopting this supersession process | Manager, UI/UX |
| SUP2 | One supersession family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SUP3 | Predecessor, successor, trigger, takeover moment, predecessor fate, consumer migration, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SUP4 | Predecessor and successor identity, fate, and result in words beside the subject, never a silent swap or vanished toast | Frontend #1, QA |
| SUP5 | Unknown, loading, and failed supersession states named, predecessor standing or not | Frontend #2, Backend |
| SUP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SUP7 | One control pattern per variant, fate before commit, focus survival | Frontend #1, QA |
| SUP8 | Supersession state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SUP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SUP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next selection, version,
configuration, artifact, or legacy supersession change
so variant, predecessor, successor, trigger, and result
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
