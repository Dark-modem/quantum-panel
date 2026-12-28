# Predecessor process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (predecessor
presentation, naming, variants, predecessor identity,
retention and restorability presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
predecessor shown to or acted on by an operator — the
named earlier thing a successor, restore, rollback, or
replacement stands over: previous panel binaries and
settings, previous certificates and tokens, existing
tunnels and setups, legacy cores, tunnels, tokens and
surfaces, stored artifacts and backups, and previous
tests. It is distinct from the supersession, rotation,
renewal, expiry, version, and deprecation processes:
those govern which named thing now stands in place of
which, what replaces what as a credential act, validity
extended, until when a subject stays valid, how a
version is named, and a feature withdrawn on a schedule;
predecessor governs whether the earlier thing is named
at all, whether it still works, is kept, can be
restored, who still consumes it, and when it is finally
gone. A secret beside a predecessor is never predecessor
text. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev`
evidence counts.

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
| Predecessor presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared predecessor treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Predecessor identity, successor, trigger, retention, restorability, consumer, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which predecessor exists, what succeeded it,
whether it still works, is kept, and can be restored;
UI/UX states how that predecessor is presented, named,
and reached. Neither may invent the other's half: a
predecessor surface never states kept, restorable,
retired, or gone Backend did not publish, and no
predecessor is derived from an older version string, a
missing row, a greyed card, or a guess that legacy means
replaced.

## 2. Predecessor on merged `dev` today

No predecessor component ships, and meaning is rebuilt
per surface under competing words. Across the panel
script, markup, and style files checked on merged
`dev`, `predecessor` and `prior` are both zero, while
`previous` appears 25 times, `old` 44, `older` 24,
`legacy` 80, `existing` 34, `current` 116, `newer` 34,
`outdated` 25, `deprecated` four, and `forced-colors`
is zero; whether a word names a previous binary kept
for rollback, a previous certificate kept as backup, a
previous token that stops immediately, an existing
tunnel a new setup would replace, a legacy core still
managed, or merely an older reading is carried by
adjacency and local labels, and no surface names
predecessor, successor, retention, restorability,
consumer, and final removal beside the control or
reading it stands over.

The previous panel binary is the most complete grammar
and still local. The update review honestly states that
configuration is kept untouched and the previous binary
is kept for rollback (`app.js:5298`), that automatic
rollback restores the previous panel if the new one
does not start on systemd servers (`app.js:5299`), and
the restart messages honestly say the previous version
comes back by itself (`app.js:5378`, `5396`). Yet the
predecessor version is never named beside the promise,
no surface states how long it is kept, whether rollback
is still available after a successful start, or which
servers lack the systemd path, so a kept predecessor, a
consumed rollback, and no predecessor at all are one
reassuring sentence once the toast has gone.

Kept predecessors are a second grammar, retention named
and identity anonymous. The certificate hint honestly
states the previous certificate is kept as backup
(`app.js:727`, `index.html:3421`), Restore Previous
Settings honestly names what it puts back — the network
settings saved before Optimize Network ran — and asks
before restoring (`app.js:6119-6123`,
`index.html:1936`), and stored backups honestly state
they are encrypted with a key stored only on this
server (`index.html:2921-2931`). But no surface names
which certificate, settings snapshot, or backup is the
predecessor, when it was taken, whether restoring it
discards the current one, or when the kept copy is
deleted, so a restorable predecessor, a stale snapshot,
and a backup whose key is gone are one button.

The existing tunnel is a third grammar, a predecessor
protected without being named. The locked form honestly
states that a tunnel already exists, that a new setup
makes a new token, that the foreign servers linked now
disconnect, and that adding one more server is the
alternative that does not replace (`app.js:3832`), and
topology honestly offers attaching an existing tunnel
(`app.js:691`). Yet the predecessor tunnel is never
named — its identity, age, or linked servers — and no
surface states whether the old setup can be restored
after replacement, so replacing a working tunnel, a
broken one, and one by accident are one unlock,
separated only by a warning sentence.

Legacy predecessors are a fourth grammar, coexistence
without a removal rule. Legacy cores honestly retain
management of reported installations while never being
offered for a new install (`app.js:12960-12961`),
outdated installations are counted in words
(`app.js:12971`), a legacy token honestly still works
in the bundle hint (`index.html:2456`), and legacy
host-operator pages are honestly hidden unless enabled
(`app.js:2416-2444`). But the same word also names a
pre-rebrand preference key silently read as fallback
(`app.js:553-562`), a legacy toast fallback
(`app.js:28`), and an exact-version repo mode
(`app.js:13842-13845`), and no surface states when a
legacy predecessor stops working, who still consumes
it, or what its successor is, so a supported
predecessor, a silent fallback, and an abandoned surface
are one adjective. `title=` appears 117 times across
the checked files, with no declared rule for which fate
a predecessor surface uses.

## 3. The predecessor contract

- **A predecessor must earn its claim.** A predecessor
  surface is presented only when it names a real,
  Backend-published predecessor, successor, trigger,
  retention, restorability, consumer, and consequence,
  and a manager verdict records why that variant, rather
  than a state word, a version label, or direct
  labelling, carries the meaning. A predecessor never
  creates a kept, restorable, retired, or gone claim
  Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by predecessor alone.
  Inventing a predecessor dialect per section, and
  calling previous binary, kept backup, existing tunnel,
  and legacy coexistence the same old thing without
  declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  A predecessor is exactly one of: rollback predecessor
  (the previous binary or version, how long it is kept,
  and what restores it); kept predecessor (the previous
  certificate, settings, or backup, when taken, and
  what restoring discards); replaced predecessor (the
  existing tunnel, setup, or token, and whether it can
  be restored); legacy predecessor (what still works,
  who still consumes it, and when it stops); or older
  reading declared as not a predecessor (an outdated or
  previous measurement with no retention claim). Each
  variant states its predecessor, successor, retention,
  and consequence in the same declaration and is never
  a second badge, toast, or bare dash in predecessor
  clothing.
- **Kept, restorable, and gone are three facts.** Kept
  names a predecessor still retained, restorable names
  a published path back, and gone names no predecessor
  retained; coexisting, retired, outdated, unreported,
  and not applicable are further distinct facts. Each
  is named in words and never collapsed into one badge,
  toast, dash, or success signal. A kept predecessor is
  never merely outdated, a restorable predecessor is
  never promised from a backup's existence alone, and a
  legacy predecessor is never gone by adjacency.
- **Predecessor and successor are stated in words,
  never a silent swap.** Every surface names its
  predecessor, its successor, what triggered the
  change, whether the predecessor still works, is kept,
  and can be restored, and who still consumes it, in
  FA and EN where the surface does not already name
  them ("the previous binary vX is kept for rollback
  until named", "the previous certificate is kept as
  backup; restoring replaces the current one"), and any
  badge or toast only reinforces the word. Retention,
  restorability, and removal are Backend facts and are
  never decided by a browser timer, a version-string
  comparison, or colour alone; `title` alone is never
  the consequence, and card, table, and inspector never
  disagree about the predecessor, the successor, or the
  result. The result outlives its toast beside the
  subject, without ever re-showing a secret.
- **Fate is stated before commit.** A replacement that
  disconnects, retires, or strands consumers — foreign
  servers on a new setup, agents downloading a replaced
  artifact, installations on a legacy core — states
  that fate, what survives, and what cannot be restored
  before the operator commits, confirms with focus on
  Cancel where the replacement is destructive, and
  never hides fate behind a generic confirm; a
  coexisting predecessor states its coexistence with
  the same prominence, and no surface lets the operator
  discover fate from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable predecessor, retention, or
  restore result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed restore names the failure,
  whether the predecessor still stands, and the retry,
  and never leaves a standing predecessor dressed as
  gone, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — restore predecessor,
  replace configuration, retire predecessor, or
  read-only declaration — with its keyboard model
  stated once; destructive and coexisting replacements
  are never one unlabelled button, and the same fact is
  never a button in one surface and a silent swap in
  another without a verdict recording why. Committing a
  replacement states whether it applies immediately or
  on restart, what it interrupts, what survives, and
  what the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.** Kept,
  restorable, coexisting, retired, outdated,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed retention or removal rule is
  never applied silently: the current rule and the rule
  that will apply are both named before saving, and an
  empty or invalid field is rejected in words, never
  parsed into no predecessor, never-removed, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published predecessor,
  successor, trigger, and resulting state; remaining
  retention is named with its clock and never silently
  replaces the removal moment, a restore result is
  never shown without its predecessor and successor,
  and a secret beside a predecessor is never predecessor
  text. Card, table, map, inspector, and event log
  carry the same predecessor, successor, and result, or
  name why they differ.
- **Type and colour come from tokens only.**
  Predecessor text is set from the declared token at
  or above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired. Kept,
  restorable, coexisting, retired, and outdated states
  are never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical predecessor
  names and values stay one token isolated in `<bdi>`
  under Q4, predecessor and successor words stay with
  them, and no mirroring reverses kept and gone,
  predecessor and successor, old and new, Iran and
  foreign, or remaining and elapsed. Fixed agent order
  under D4 is never re-sorted by predecessor.
- **A predecessor keeps its identity and actions.** Each
  surface names its predecessor and successor in words;
  retention, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside a predecessor is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No fate, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** A predecessor
  wraps with its surface without clipping predecessor,
  successor, fate, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the
  page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to
  the full predecessor list, never an omitted row
  alone. In forced-colors, predecessor identity and
  state survive in system colours and words; under
  reduced-motion, replacement changes still without moving
  content or implying a replacement that did not
  happen.

## 4. Proposal gate

Every predecessor change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the
predecessor identity, predecessor, successor, trigger,
retention moment, predecessor fate, consumer,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, and rollback and when the
predecessor takes effect; the variant and its control
pattern and kept/restorable/gone rule; the
surfaces and sections affected; the predecessor and
call-site denominator counted on merged `dev` before
the change, script-injected markup included;
predecessor wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing
predecessor to fake a replacement, hide a failed
predecessor, widen fate silently, or carry state is
forbidden. No data, threshold, or effect is invented
here; an unproven predecessor stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Predecessor proof, every change

Proof is per surface, never per predecessor in
isolation, in FA and EN, light and dark.

- Every predecessor actually takes effect with its
  declared variant and semantics: the declared
  predecessor, successor, trigger, and resulting state
  are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The predecessor is announced with its predecessor,
  successor, and result; kept, restorable, and
  gone read in words, and empty, loading, and
  failed states are named, never a standing predecessor
  dressed as replaced, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive replacement is provably stated before
  commit with focus on Cancel, and a coexisting
  predecessor provably names its coexistence beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no kept/gone, predecessor/successor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no predecessor,
  successor, fate, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Predecessor and predecessor identity and state read
  from words beside the predecessor; removing colour
  and badge styling loses no information.
- Focus survives update and re-render; predecessor
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and a predecessor change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, retention transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never predecessor acceptance,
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
   predecessor treatment and the pilot surface in one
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
  are wired today. Predecessor state and empty text
  follow the same rule; no predecessor or fate word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A predecessor
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No predecessor change waives either
  gate; a destructive predecessor action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  predecessor surface labels a subject kept,
  restorable, or gone from an invented comparison,
  and no bulk-selection predecessor pattern is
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
into one predecessor score. A predecessor change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 predecessor, successor, and identity in words,
C4 predecessor, retention, result, and named states stated,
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
predecessor identity, retention evidence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because the previous binary is kept for rollback with
no predecessor version or retention named beside the
promise, a kept certificate or settings snapshot is
never identified or dated, a setup replacement names
its consequence but never its predecessor tunnel, and
legacy names a supported core, a silent preference
fallback, and an abandoned surface in one adjective, with unknown, loading, and failed
collapsed into absences and no forced-colors layer,
while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PDC1 | Manager verdict adopting this predecessor process | Manager, UI/UX |
| PDC2 | One predecessor family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PDC3 | Predecessor, successor, trigger, retention moment, predecessor fate, consumer, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| PDC4 | Predecessor and predecessor identity, fate, and result in words beside the subject, never a silent swap or vanished toast | Frontend #1, QA |
| PDC5 | Unknown, loading, and failed predecessor states named, predecessor standing or not | Frontend #2, Backend |
| PDC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PDC7 | One control pattern per variant, fate before commit, focus survival | Frontend #1, QA |
| PDC8 | Predecessor state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PDC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PDC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next rollback, kept,
replaced, or legacy predecessor change
so variant, predecessor, successor, retention, and result
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
