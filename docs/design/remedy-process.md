# Remedy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (remedy presentation,
naming, variants, entitled party and provider
identity, completeness, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every remedy relied on by an
operator — what is done, owed, or offered to make a
named subject or party whole after a named failure,
breach, or loss: the triggering harm, the party
entitled to the remedy, the provider who must deliver
it, its form, scope, limits, and deadline, the proof
that it completed, the residual loss it does not
cover, and what happens when the remedy itself fails:
rollback remedy, repair remedy, restore remedy, and
retry, undo, or recovery remedy.
It is distinct from accountability, delegation,
authority, permission, consent, agreement,
attestation, certification, qualification, and
error recovery: accountability governs who must
answer, delegation the transfer of exercise,
authority the right itself, consent a grantor's
agreement to a named act, and error recovery how a
surface returns from a failed read or act, while
remedy governs what the harmed subject or party
actually gets — its exact trigger and harm, entitled
party, provider, subject, form (rollback, restore,
repair, replacement, retry, compensation, or
escalation), scope and quantifier (this one, each,
both, all, or none), limits, conditions, deadline,
evidence, completion proof, residual loss, expiry,
and what it does not cover. A remedy can be genuine
yet partial, delivered yet unproven, and complete
for one subject while silent on another; retrying is
never by itself a remedy, rolling back a version
never by itself undoes the harm done while it ran,
applying a fix never by itself proves the subject
was made whole, and absence of a remedy statement is
never proof that none is owed unless the entitled
party and harm denominator is named. Two remedies
derived from one toast, cache, or push are never
independent remedies. A private key, token, or secret
beside the remedy result is never remedy text and is
never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Remedy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared remedy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Trigger and harm, entitled party, provider, subject, form, scope, limits, conditions, deadline, evidence, completion proof, residual loss, expiry, verification, escalation, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the trigger and harm, entitled
party, provider, subject, form, scope, limits,
conditions, deadline, evidence, completion proof,
residual loss, expiry, verification, and escalation;
UI/UX states how that remedy is presented, named,
and reached. Neither may invent the other's half: the
remedy surface never states remedied, partial,
undetermined, or selected Backend did not publish,
and no remedy is derived from a newer version string,
a recommended tag, a missing row, a primary button,
an enabled control, or a guess that available,
reachable, or relaying means the harmed party was
made whole.

## 2. Remedy on merged `dev` today

No remedy component ships, and what a harmed subject
gets is rebuilt per surface under competing words.
Across the twelve panel script, markup, and style
files checked on merged `dev`, `remedy` appears zero
times and `remedial` zero, `redress` zero,
`compensation` zero, `compensate` zero, `escalat`
zero, and `refund` zero, while `rollback` appears
31, `retry` 112, `restore` 79, `repair` 29, `revert`
11, `recover` 21, `undo` 15, `replace` 194, and
`fix` 262, and `forced-colors` zero; whether the
word is a version rolled back after a failed start, a
profile rolled back on a timer, a repair applied to
a bottleneck, a backup restored over live config, a
loader retried, or a removal undone inside five
seconds is carried by adjacency and local labels, and
no surface names the trigger and harm, the entitled
party, the provider, the subject, the form, the
scope, the limits, the deadline, the evidence, the
completion proof, the residual loss, the expiry, and
what the remedy does not cover beside the control it
stands over.

Rollback remedy is the fullest grammar and still
local. The update review honestly states the
configuration is kept untouched, the previous binary
is kept for rollback, and if the new panel does not
start the previous one is restored on systemd servers
(`app.js:5298-5299`), and a rolled-back panel
honestly says which version did not start, which
version it went back to by itself, and to see the
Logs tab before trying again (`app.js:5086-5090`).
The mesh profile honestly arms the agent's automatic
120 s rollback and asks for confirmation in the
banner to keep it (`mesh.js:104-107`), carries the
timer in the push toast (`mesh.js:1566-1568`), and
offers Confirm (keep) and Rollback now beside the
countdown (`mesh.js:2028-2042`). Yet no surface
names what harm either rollback remedies beyond the
version or profile itself — what ran, relayed, or
was lost while the failed thing stood — who is
entitled to it, what residual loss survives the
return, or what happens when the rollback itself
fails, and the mesh rollback toast reuses the pushed
word (`mesh.js:2036-2042`), so remedied, merely
returned, partially returned, and unreported share
one warn box and one banner grammar and going back
is read as being made whole.

Repair remedy is a second grammar, a fix applied and
completion inferred from a toast. Quick Repair
honestly names what it does before commit — enables
TCP BBR, adds the MSS clamp if missing, turns on
IPv4 forwarding, raises socket limits, restarts a
stopped tunnel service, and brings a missing GRE
interface back, without changing tunnel settings
(`app.js:8838-8841`) — marks the findings it fixes
in words (`app.js:8331-8335`), and honestly lists
what was applied when the backend returns it
(`app.js:8855-8860`). The reverse-path diagnosis
honestly separates Show plan, headed "Plan (nothing
applied)", from Apply fix, headed with before and
after verdicts and each step ok or failed
(`app.js:8492-8516`). Yet no surface names which
harm each repair remedies, who is entitled to it,
what a step that failed leaves unremedied, whether
an unchanged after-verdict is a failed remedy or a
partial one, or what escalation follows when Quick
Repair itself fails beyond a raw error toast
(`app.js:8861-8863`), so remedied, merely attempted,
partially repaired, and unreported share one primary
button and applying is read as remedying.

Restore remedy is a third grammar, a saved state put
back and its cost stated only in the confirm. Network
optimization honestly saves the current settings
first so Restore can bring them back while the tunnel
keeps running (`app.js:6104-6110`), and Restore
Previous Settings honestly says it puts back the
settings saved before Optimize Network ran
(`app.js:6119-6127`). Backup restore honestly states
before commit that it decrypts the backup with the
panel password, overwrites existing FRP configs and
systemd units, and restarts services
(`app.js:8030-8036`), beside rows naming each
backup's name, size, and time (`app.js:7785-7792`).
Yet no surface names which subjects the restore
remedies and which it harms by overwriting, what
state created since the backup is lost, who is
entitled to choose it, what proof shows the restored
state is whole rather than merely written, or what
remedy follows a failed restore beyond "restore
failed" and a raw message, so remedied, merely
overwritten, partially restored, and unreported share
one danger button and putting back is read as making
whole.

Retry, undo, and recovery remedy is a fourth grammar,
another attempt read as redress. Error states
honestly offer a real Retry control that re-runs the
loader that rendered them (`app.js:106-113`,
`132-158`), feed failures honestly keep a Retry
beside the named failure (`app.js:13356`,
`13713`, `14371-14376`), and peer removal honestly
arms for five seconds with an Undo inside the card
and names what goes away before the second click
deletes (`app.js:1574-1593`). Recovery honestly
names its limits where it is a credential: recovery
codes each work once (`app.js:5585`), and a tunnel
that recovers is notified as a state change
(`index.html:3328`). Yet no surface names what harm
a retry remedies when the second attempt also fails,
whether Undo after the window or after downstream
effects still remedies anything, who is entitled to
another attempt, or what escalation replaces the
attempts when they are exhausted, so remedied,
merely retried, undone in time, and never offered
share one secondary button and trying again is read
as redress. `title=` appears 115 times across the
checked files, with no declared rule for which remedy
explanation a surface uses.

## 3. The remedy contract

- **Remedy must earn its place.** The remedy surface
  is presented only when it names a real,
  Backend-published trigger and harm, entitled party,
  provider, subject, form, scope, limits, deadline,
  evidence, completion proof, residual loss, expiry,
  verifier, verification, escalation, and consequence,
  and a manager verdict records why that variant,
  rather than a state word, a version label, or direct
  labelling, carries the meaning. Remedy never creates
  a remedied, partial, undetermined, or admitted
  remedy Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by the remedy
  alone. Inventing the remedy dialect per section, and
  calling rollback, repair, restore, retry, undo, and
  recovery remedy the same remedy without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Remedy is exactly one of: rollback remedy (named
  failed thing, return target, harm covered, residual
  loss, failed-rollback path); repair remedy (named
  harm, plan, applied steps, failed steps, after-state
  proof); restore remedy (named saved state, subjects
  remedied and subjects overwritten, loss since the
  save, completion proof); retry, undo, or recovery
  remedy (named attempt or window, entitled party,
  exhaustion and escalation path); compensation or
  escalation remedy (named entitled party, form,
  limits, deadline); or internal handling declared as
  not remedy (a canvas restore, a focus restore, or a
  string replace with no harmed party). Each variant
  states its trigger and harm, entitled party,
  provider, subject, form, scope, limits, deadline,
  evidence, completion proof, residual loss, expiry,
  verification, and escalation in the same declaration
  and is never a second badge, toast, or bare dash in
  remedy clothing.
- **Remedy never shrinks silently.** Rolling back,
  repairing, restoring, retrying, or undoing never by
  itself discharges the whole harm: every remedy names
  what it covers, what residual loss remains, and who
  still owes that remainder, a partial remedy is named
  partial in words, and a downstream success never
  discharges an upstream harm early. A remedy wider
  than the harm, an unaccepted remedy, or a subject
  outside the named scope is exceeded or unremedied,
  named in words, and never silently clamped to the
  covered part.
- **Remedied, partial or expired, and never offered
  are three facts.** Remedied names a subject or party
  made whole for a named harm inside its scope,
  limits, and deadline, partial or expired names a
  remedy that covered only part of the harm or no
  longer stands, including every downstream subject
  the shortfall reaches, and never offered names a
  harm no remedy has established; expiring soon,
  unverified, mismatched, conditionally remedied,
  undetermined, unreported, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled
  control, or success signal. A remedied subject is
  never merely present, running, enrolled, relaying,
  enabled, or newer, an unremedied subject is never
  promised from absence alone, and a qualified or
  eligible subject is never remedied by adjacency.
- **Entitled party and provider are stated in words,
  never a silent remedy.** Every surface names its
  trigger and harm, the entitled party, the provider,
  the subject, the form, the scope and limits, the
  deadline, the evidence and completion proof, the
  residual loss, the verifier, the remedy time, the
  expiry, the verification, the escalation owner, and
  who provides the remedy when the actor who caused
  the harm and the provider differ, in FA and EN where
  the surface does not already name them ("this panel
  rolls this subject back to the named version; loss
  while it ran is named beside it", "repair remedy for
  these findings; failed steps and escalation named
  beside it"), and any badge or toast only reinforces
  the word. Trigger, harm, entitled party, provider,
  form, scope, limits, deadline, evidence, completion
  proof, residual loss, and escalation are Backend
  facts and are never decided by a browser timer, a
  version-string comparison, a cached fetch, or colour
  alone; `title` alone is never the criteria, and card,
  table, and inspector never disagree about the
  entitled party, provider, or result. Acting on behalf
  is disclosed beside the act, never dressed as the
  provider's own act, and the result outlives its
  toast beside the subject, without ever re-showing a
  secret.
- **Consequence is stated before commit.** Acting on
  the remedy where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers
  — a rolled-back agent, a restored backup over live
  config, a peer left holding unremedied state — states
  that fate, what survives downstream, when the current
  thing stops, what further remedy or restore exists,
  and what cannot be restored before the operator
  commits, confirms with focus on Cancel where the act
  is destructive, and never hides fate behind a generic
  confirm; a subject that merely remains unremedied
  states its standing with the same prominence, and no
  surface lets the operator discover loss of remedy
  from a disconnection.
- **Unknown, loading, and failed are three states.**
  An unreported or unavailable harm, entitled party,
  evidence link, or remedy result is named in words and
  never a bare dash, a hidden hint, an empty status, or
  a silently swallowed fetch; a failed remedy names the
  failure, whether the current thing and its downstream
  subjects still stand and what harm remains, and the
  retry or escalation, and never leaves a standing
  subject dressed as remedied, and a state shown before
  a fresh read is labelled with its read time. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review remedy, apply or
  decline remedy, re-check remedy, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in another
  without a verdict recording why. Acting on the remedy
  states whether it applies immediately or on restart,
  what it interrupts, what survives, and what the
  rollback is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.**
  Remedied, partial, never offered, conditionally
  remedied, undetermined, exceeded, expired,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed entitled party, provider, scope,
  or verification is never changed silently: the
  current party and scope and the party and scope that
  will apply are both named before saving, and an empty
  or invalid field is rejected in words, never parsed
  into no subject, never-offered, or a default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published trigger and
  harm, entitled party, provider, subject, form, scope,
  limits, and resulting state; remaining remedy time is
  named with its clock and never silently replaces the
  deadline, the remedy result is never shown without its
  harm, entitled party, provider, and subject, and a
  secret beside the remedy result is never remedy text.
  Card, table, map, inspector, and event log carry the
  same harm, entitled party, provider, subject, and
  result, or name why they differ.
- **Type and colour come from tokens only.** Remedy
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Remedied,
  partial, never offered, undetermined, exceeded, and
  expired states are never carried by accent colour,
  badge, dot, ring, greyed row, or glyph alone; the
  state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical entitled party
  and provider names and values stay one token isolated
  in `<bdi>` under Q4, entitled party and provider words
  stay with them, remedy order reads harm to remedy in
  both directions, and no mirroring reverses remedied
  and partial, entitled party and provider, upstream
  and downstream, Iran and foreign, or remaining and
  elapsed. Fixed agent order under D4 is never re-sorted
  by remedy.
- **Remedy keeps its identity and actions.** Each
  surface names its entitled party and provider in
  words; remedy, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the remedy result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** The remedy result
  wraps with its surface without clipping harm, entitled
  party, provider, evidence, deadline, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating history is a named variant with a
  keyboard-reachable path to the full remedy list, never
  an omitted row alone. In forced-colors, entitled party
  and provider identity and state survive in system
  colours and words; under reduced-motion, state changes
  still without moving content or implying a pass that
  did not happen.

## 4. Proposal gate

Every remedy change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
a state word, a version label, or direct labelling
cannot carry the meaning as well; the trigger and harm,
entitled party and provider identity, subject, form,
scope, limits, deadline, evidence, completion proof,
residual loss, expiry, verification anchor, escalation,
and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, and rollback and when the remedy
takes effect; the variant and its control pattern and
remedied/partial-or-expired/never-offered standard; the
surfaces and sections affected; the harm, entitled
party, provider, subject, and call-site denominator
counted on merged `dev` before the change,
script-injected markup included; remedy wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the remedy to fake a pass, hide an
unremedied subject, widen the remedy silently, shrink
the harm silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unremedied
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Remedy verification, every change

Remedy is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every remedy answer actually takes effect with its
  declared variant and semantics: the declared trigger
  and harm, entitled party, provider, subject, form,
  scope, limits, deadline, evidence, completion proof,
  residual loss, and verification are present at that
  call site, verified in the rendered layout, not assumed
  from the control name.
- The result is announced with its harm, entitled party,
  provider, subject, and deadline; remedied, partial or
  expired, and never offered read in words, and empty,
  loading, and failed states are named, never a standing
  subject dressed as remedied, a bare dash, a hidden
  hint, or a silently swallowed read.
- A destructive act on the remedy is provably stated
  before commit with focus on Cancel, including the
  downstream shortfall, and an unremedied subject provably
  names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  remedy order stays harm to remedy, and no
  remedied/partial, entitled-party/provider, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no harm, entitled
  party, provider, subject, evidence, deadline,
  consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the
  32/44 floors.
- Harm, entitled party, provider, subject, and deadline
  read from words beside the remedy; removing colour and
  badge styling loses no information.
- Focus survives update and re-render; remedy controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and the
  remedy change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, remedy transitions still without moving
  content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded
up to a pass. Green CI alone is never remedy acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared remedy
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Remedy state and empty text follow the same standard; no
  remedy word is baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The remedy surface inside that drawer
  follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No remedy change waives either gate; a
  destructive remedy action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no remedy
  surface labels a subject remedied or not remedied from
  an invented comparison, and no bulk-remedy pattern is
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
into one remedy score. The remedy change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 entitled party, provider, and identity in words,
C4 harm, scope, limits, deadline, evidence, completion
proof, residual loss, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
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
entitled party and provider identity, harm, scope,
limits, evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
rollback return words, repair plan and applied steps,
restore overwrite warnings, retry controls, and undo
windows read in words while trigger and harm, entitled
party, provider, deadline, completion proof, residual
loss, and escalation never appear, with unknown, loading,
and failed collapsed into absences and no forced-colors
layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RMD1 | Manager verdict adopting this remedy process | Manager, UI/UX |
| RMD2 | One remedy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RMD3 | Trigger and harm, entitled party, provider, subject, form, scope, limits, deadline, evidence, completion proof, residual loss, expiry, verification, escalation, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RMD4 | Harm, entitled party, provider, subject, form, scope, limits, deadline, evidence, completion proof, and residual loss in words beside the subject, never a silent remedy or vanished toast | Frontend #1, QA |
| RMD5 | Unknown, loading, and failed remedy states named, subject and downstream standing or not | Frontend #2, Backend |
| RMD6 | Direction parity visual/DOM/tab/assistive, harm-to-remedy order both directions | Frontend #2, UI/UX |
| RMD7 | One control pattern per variant, consequence and residual loss before commit, focus survival | Frontend #1, QA |
| RMD8 | Remedy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RMD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RMD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next rollback, repair,
restore, retry, undo, or recovery remedy change so
variant, trigger and harm, entitled party, provider,
subject, form, scope, limits, deadline, evidence,
completion proof, residual loss, and escalation apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
