# Survival process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (survival presentation,
naming, variants, subject and event identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every survival relied on by an
operator — a named subject enduring a named event and
the degree to which it comes through intact: the subject
(artefact, state, connection, tunnel, agent, process, or
data), the event survived (reload, session end, panel or
service restart, reboot, update, failure, peer loss,
device change, or server loss), whether it survived
intact, degraded, or only in part, how that is proved
after the event, who owns the remainder, and what
happens when it is lost, expired, replaced, or refused.
It is distinct from persistence, chronicity, custody,
stewardship, retention, storage, backup, save, failover,
freshness, expiry, recurrence, neglect, accountability,
delegation, authority, permission, consent, agreement,
attestation, certification, notification, and error
recovery: persistence governs an artefact surviving a
storage boundary, failover a successor taking over, and
recovery the return to service, while survival governs
endurance itself — its exact subject, event, intactness,
damage or residual loss, quantifier (this one, each,
both, all, or none), post-event proof, owner,
acknowledgement, scope and limits, refusal, exit or
deletion, and what it does not cover. A subject can
persist on disk yet not survive as a working connection,
be recovered yet not have survived intact, and fail over
yet leave the original subject lost.
A thing can be saved yet not survive a restart, stored
yet lost with the server, backed up yet unreadable
without its key, and surviving on one device while
absent on another; a "saved" toast is never by itself
survival, a stored token is never by itself survival
across server loss, a previous copy kept for rollback
is never by itself a retention promise, and absence of
a survival statement is never proof that nothing
survives unless the artefact, store, and boundary
denominator is named. Two survival claims derived
from one toast, cache, or push are never independent
claims. A private key, token, or secret beside the
survival result is never survival text and is
never re-shown. It changes no surface, implements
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
| Survival presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared survival treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Artefact, store, boundary, retention, readback, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the artefact or state, store, boundary
survived, retention, readback proof, owner,
acknowledgement, scope, limits, residual loss, refusal,
exit, and verification; UI/UX states how that survival
is presented, named, and reached. Neither may invent the
other's half: the survival surface never states
surviving, ephemeral, lost, or selected Backend did not
publish, and no survival is derived from a saved
toast, a stored badge, a missing row, a primary button,
an enabled control, or a guess that saved, stored, or
kept means the artefact survives the next boundary.

## 2. Survival on merged `dev` today

No survival component ships, and what survives which
boundary is rebuilt per surface under competing words.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `surviv` appears 5
times, `survival` zero, `survives` 3, `survived` zero,
`outlive` 1, `withstand` and `endure` zero,
`resilien` 1, `persist` 15, `stored` 51, `saved` 182,
`backup` 139, `restart` 281, `reboot` 5, `kept` 21,
`lost` 11, and `forced-colors` zero; the five `surviv`
hits are four code comments (tab hash `app.js:445`,
open bundle `app.js:6935`, deep link `meshtabs.js:4319`,
listener `topology.js:2938`) and one traffic-history
string (`i18n-fa.js:290`), never an operator-facing
survival declaration;
whether the word is a browser preference, a server
token, a history file, a rollback copy, or a desired
state is carried by adjacency and local labels, and no
surface names the artefact, the store, the boundary
survived, the retention, the readback proof, the owner,
and what the survival does not cover beside the
control it stands over.

Browser-local survival is the quietest grammar and
still local. Theme choice honestly persists through
`localStorage` and honestly notes that blocked storage
means the theme just will not persist (`app.js:564-566`),
language honestly persists the same way (`app.js:1317`),
and hash state is honestly best-effort (`app.js:450`).
Yet no surface names beside the control that the choice
lives only in this browser, dies with cleared storage,
never reaches another device, or was silently not
written when storage was blocked, so surviving,
this-browser-only, silently ephemeral, and unreported
share one silent write and survival is read from
presence.

Server-disk survival is a second grammar, retention
named only sometimes. Traffic history honestly states
it is saved every minute and retained for seven days
(`app.js:789`), a GitHub token honestly states it is
stored on this server and sent only to github.com
(`app.js:1240`, `index.html:3221`), and network tuning
honestly separates "Kept after reboot", "Saved in
sysctl.d", and "Lost on the next reboot"
(`app.js:5839-5840`). Yet no surface names beside the
artefact which boundaries the store survives — panel
restart, reboot, update, server loss — who can read or
replace it, or how survival was last proved by readback,
so server-surviving, reboot-surviving, merely written,
and unreported share one "saved" toast and the store is
read as the promise.

Backup and rollback copies are a third grammar, a copy
with no survival identity. The previous certificate is
honestly kept as backup (`app.js:727`), the previous
binary is honestly kept for rollback beside untouched
configuration (`app.js:5298`), and backups honestly warn
they are encrypted with a key stored only on this
server, so a downloaded backup cannot be opened if the
server is lost (`index.html:2931`). Yet no surface names
how long the copy is retained, which copy is current,
what a restore overwrites, or who owns proving the copy
still opens, so restorable, merely present, key-orphaned,
and unreported share one secondary label and a copy is
read as survival.

Desired state and ephemeral state are a fourth grammar,
endurance and loss read from adjacency. Online agents
honestly take Matrix desired state while revoked agents
can never connect again (`app.js:642`), turning desired
off honestly deletes the agent engine and its files
(`meshtabs.js:3197-3198`), and killing a terminal
honestly states unsaved command-line state is lost
(`app.js:5739`). Yet no surface names where desired
state is held while an agent is offline, when it
expires, what an unacknowledged push leaves behind, or
which neighbouring state is ephemeral by design, so
held, merely sent, expired, and deliberately ephemeral
share one hint and silence is read as survival.
`title=` appears 117 times across the checked files,
with no declared rule for which survival explanation
a surface uses.

## 3. The survival contract

- **Survival must earn its place.** The survival
  surface is presented only when it names a real,
  Backend-published artefact or state, store, boundary
  survived, retention, readback proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a save label, or direct labelling, carries
  the meaning. Survival never creates a surviving,
  ephemeral, lost, or admitted artefact Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  the survival alone. Inventing the survival dialect
  per section, and calling browser-local, server-disk,
  cross-reboot, backup-copy, and desired-state survival
  the same survival without declared semantics, are
  forbidden.
- **One family, named variants, declared semantics.**
  Survival is exactly one of: browser-local survival
  (named artefact, browser store, cleared-storage fate);
  server-disk survival (named store, boundaries
  survived, retention); cross-restart or cross-reboot
  survival (named boundary, readback after the
  boundary); backup or rollback copy (named copy,
  retention, key holder, restore fate); desired state
  held for an agent (named holder, expiry, acknowledgement
  rule); ephemeral declared as not surviving (named loss
  boundary); or internal handling declared as not
  survival (a cache, a toast, or a hash with no
  survival identity). Each variant states its artefact,
  store, boundary, retention, readback proof, owner,
  acknowledgement, scope, limits, residual loss, refusal,
  exit, and verification in the same declaration and is
  never a second badge, toast, or bare dash in survival
  clothing.
- **Survival never shrinks silently.** Saving again,
  retrying, suppressing a warning, or letting a timer
  expire never by itself discharges the survival
  question: every survival names what survives, what
  does not, and who still owes the remainder, a partial
  survival is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual
  loss early. A survival wider than the declared
  boundary, an unacknowledged loss, or an artefact
  outside the named scope is exceeded or still open,
  named in words, and never silently clamped to the
  matched part.
- **Surviving, ephemeral or lost, and never surviving
  are three facts.** Surviving names the same artefact
  surviving a named boundary inside its scope and limits,
  ephemeral or lost names a state that ends at, or was
  lost at, that boundary, including every downstream
  consumer the loss reaches, and never surviving names
  an artefact no survival rule has established; written
  but unproved, conditionally surviving, undetermined,
  unreported, expired, replaced, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled
  control, or success signal. A surviving artefact is
  never merely saved, stored, kept, enabled, or present,
  survival is never promised from a write alone, and a
  notified party is never the owner by adjacency.
- **Store and boundary are stated in words, never a
  silent survival.** Every surface names its artefact,
  the store, the boundary survived, the retention, the
  readback proof, the owner, the acknowledgement, the
  scope and limits, the residual loss, the verifier, the
  survival time, the exit, the verification, and who
  owns the artefact while acknowledgement is pending, in
  FA and EN where the surface does not already name them
  ("this artefact is stored here and survives this
  boundary; retention and readback named beside it",
  "survival for these settings; residual loss and exit
  named beside it"), and any badge or toast only
  reinforces the word. Artefact, store, boundary,
  retention, readback, owner, and acknowledgement are
  Backend facts and are never decided by a browser timer,
  a toast comparison, a cached fetch, or colour alone;
  `title` alone is never the criteria, and card, table,
  and inspector never disagree about the store, boundary,
  or result. Acting on behalf is disclosed beside the
  act, never dressed as the owner's own act, and the
  result outlives its toast beside the artefact, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  survival where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  store cleared, a copy replaced, an agent left holding
  expired desired state — states that fate, what survives
  downstream, when the prior owner stops, what further
  survival or escalation exists, and what cannot be
  exited before the operator commits, confirms with focus
  on Cancel where the act is destructive, and never hides
  fate behind a generic confirm; an artefact that merely
  remains ephemeral states its standing with the same
  prominence, and no surface lets the operator discover
  loss from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable artefact, store, boundary,
  readback evidence, or survival result is named in
  words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  survival read names the failure, whether the artefact
  and its downstream consumers still stand and what
  residual loss remains, and the retry or escalation, and
  never leaves a written artefact dressed as surviving,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review survival, clear
  or replace a store, acknowledge survival, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the survival states
  whether it applies immediately or on restart, what it
  interrupts, what survives, and what the next review
  path is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** Surviving,
  ephemeral, lost, never surviving, conditionally
  surviving, undetermined, exceeded, exited, unreported,
  expired, and not applicable are different facts, each
  named in words; none is encoded only as 0, an empty
  field, a missing row, a bare dash, a greyed card, a
  vanished toast, or a default the browser supplies. A
  changed store, boundary, retention, or verification is
  never changed silently: the current rule and scope and
  the rule and scope that will apply are both named before
  saving, and an empty or invalid field is rejected in
  words, never parsed into no artefact, never-surviving,
  or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published artefact, store, boundary,
  retention, and resulting state; elapsed retention is
  named with its clock and never silently replaces the
  boundary, the survival result is never shown without
  its artefact, store, boundary, and retention, and a
  secret beside the survival result is never
  survival text. Card, table, map, inspector, and event
  log carry the same artefact, store, boundary, retention,
  and result, or name why they differ.
- **Type and colour come from tokens only.** Survival
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Surviving,
  ephemeral, lost, undetermined, exceeded, expired, and
  exited states are never carried by accent colour, badge,
  dot, ring, greyed row, or glyph alone; the state reads
  in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical artefact names
  and values stay one token isolated in `<bdi>` under Q4,
  survival words stay with them, survival order
  reads write to boundary to readback in both directions,
  and no mirroring reverses surviving and ephemeral,
  store and boundary, upstream and downstream, Iran and
  foreign, or retention and elapsed. Fixed agent order
  under D4 is never re-sorted by survival.
- **Survival keeps its identity and actions.** Each
  surface names its store and boundary in words;
  survival, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside the survival result is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and survival are declared.** The survival
  result wraps with its surface without clipping artefact,
  store, boundary, retention, evidence, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating
  history is a named variant with a keyboard-reachable
  path to the full survival list, never an omitted row
  alone. In forced-colors, store and boundary identity
  and state survive in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a pass that did not happen.

## 4. Proposal gate

Every survival change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a save label, or direct labelling cannot carry
the meaning as well; the artefact, store, boundary,
retention, readback proof, owner, acknowledgement, scope,
limits, residual loss, refusal, exit, verification anchor,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, loss, expiry, replacement, and escalation and
when the survival takes effect; the variant and its
control pattern and
surviving/ephemeral-or-lost/never-surviving standard;
the surfaces and sections affected; the artefact, store,
boundary, retention, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; survival wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
the survival to fake a pass, hide a still-open artefact,
widen the survival silently, shrink the residual loss
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Survival verification, every change

Survival is per surface, never per artefact in
isolation, in FA and EN, light and dark.

- Every survival answer actually takes effect with its
  declared variant and semantics: the declared artefact,
  store, boundary, retention, readback proof, owner,
  acknowledgement, scope, limits, residual loss, and
  verification are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The result is announced with its artefact, store,
  boundary, and retention; surviving, ephemeral or lost,
  and never surviving read in words, and empty, loading,
  and failed states are named, never a written artefact
  dressed as surviving, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive act on the survival is provably stated
  before commit with focus on Cancel, including the
  downstream residual loss, and a still-ephemeral artefact
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  survival order stays write to boundary to readback,
  and no surviving/ephemeral, store/boundary, or
  retention/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no artefact, store,
  boundary, retention, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Artefact, store, boundary, and retention read from words
  beside the survival; removing colour and badge
  styling loses no information.
- Focus survives update and re-render; survival
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the survival change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, survival transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never survival acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   survival treatment and the pilot surface in one pull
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
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Survival state and empty text follow the same
  standard; no survival word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The survival surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No survival change waives either gate; a
  destructive survival action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no survival surface
  labels an artefact surviving or not surviving from an
  invented comparison, and no bulk-survival pattern is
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
into one survival score. The survival change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 store and boundary identity in words, C4
artefact, store, boundary, retention, readback proof,
acknowledgement, residual loss, and named states stated,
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
Ownership is the only pass; family and semantics, store
and boundary identity, artefact, store, boundary,
retention, readback proof, acknowledgement and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because browser-local writes, saved toasts,
stored-token hints, retained histories, kept-after-reboot
rows, rollback copies, backup-key warnings, desired-state
hints, and unsaved-state warnings read in words while
artefact, store, boundary, retention, readback proof,
owner, acknowledgement, and residual loss never appear
together, with unknown, loading, and failed collapsed
into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SVV1 | Manager verdict adopting this survival process | Manager, UI/UX |
| SVV2 | One survival family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SVV3 | Artefact, store, boundary, retention, readback proof, owner, acknowledgement, scope, limits, residual loss, refusal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SVV4 | Artefact, store, boundary, and retention in words beside the artefact, never a silent survival or vanished toast | Frontend #1, QA |
| SVV5 | Unknown, loading, and failed survival states named, artefact and downstream standing or not | Frontend #2, Backend |
| SVV6 | Direction parity visual/DOM/tab/assistive, write-to-boundary-to-readback order both directions | Frontend #2, UI/UX |
| SVV7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| SVV8 | Survival state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SVV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SVV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next reload, restart, reboot, update,
failure, peer-loss, server-loss, backup-copy,
desired-state, or ephemeral-state change so variant,
artefact, store, boundary, retention, readback proof,
owner, acknowledgement, and residual loss apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
