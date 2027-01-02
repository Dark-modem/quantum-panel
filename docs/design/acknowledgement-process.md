# Acknowledgement process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (acknowledgement presentation,
naming, acknowledgement variants, actor/subject/scope/
consequence/reversibility/expiry/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every acknowledgement shown to or requested from an
operator — a named actor's published act or decision
consenting to, confirming, accepting, reading, applying,
refusing, or dismissing a named subject: benchmark
endpoint consent and cleanup acknowledgement, the
in-panel notification read acknowledgement, toast and
onboarding dismissal, confirmation and replace-consent
decisions, desired-state and configuration acknowledgement
from agents, update acceptance and running-version
reports, and any future aggregate acknowledgement claim.
An acknowledgement is the actor's act and its scope,
never by itself the evidence record (receipt), the
handover (delivery), payload movement (transfer), the
link it travelled (connection), or proof the actor acted
correctly. Dismissal is never acknowledgement unless a
published rule says so. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
merged `dev` evidence counts. Bot tokens, webhook
secrets, signatures, and other credentials are never
acknowledgement text and never appear in logs, toasts, or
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
| Acknowledgement presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared acknowledgement treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Acknowledgement identity, subject, acknowledging actor, channel, payload, attempt, acknowledgement meaning, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes what subject was acknowledged, by whom, over
which channel, on which attempt, what the acknowledgement
proves — received, accepted, applied, read, verified,
reported, or cleaned up — when it takes effect and
persists, and what warning point or consequence applies;
DevOps owns credential and server-token matters; UI/UX
states how that acknowledgement is presented, named, and reached.
Neither may invent the other's half: a acknowledgement surface
never states acknowledging actor, channel, attempt, or meaning
Backend did not publish, and no received, accepted,
applied, read, verified, reported, or cleaned-up state is
derived from a browser timer, a toast, a started request,
or a guess about what probably arrived.

## 2. Acknowledgement on merged `dev` today

No acknowledgement component ships, and the act is rebuilt
per surface under competing grammars. Across the nine
panel files checked, `acknowledge` appears twice,
`acknowledgement` zero, `acknowledged` twice, and
`consent` five times, while `confirm` appears 125 times,
`dismiss` 11, `accept` 20, `reject` 24, and `decline`
zero, and `forced-colors` is zero; whether a word means
both endpoints consented and separately acknowledged
cleanup, an operator marked a message read, a toast was
dismissed, a form was unlocked as replace consent, a
configuration accepts UDP, or an agent applied a desired
state is carried by adjacency and local labels, and no
surface names actor, subject, scope, consequence,
reversibility, and expiry beside the act it colours.
Acknowledgement is distinct from acknowledgement: acknowledgement
is the named actor's act or decision, acknowledgement is the
evidence that act happened and its limits.

Benchmark consent is the fullest grammar and still local:
the wizard honestly requires consent from both endpoints
and cleanup acknowledged separately by each
(`index.html:3109`), names checking endpoint consent and
waiting for endpoint cleanup acknowledgements as separate phases,
and renders both-endpoints-confirmed only on the published
flag, otherwise cleanup unverified with per-method,
per-peer words (`app.js:10195-10217`) — the honest
exception proving a two-party acknowledgement is sayable.
But no surface names who consented for each endpoint, what
scope or expiry the consent carries, whether it can be
withdrawn, or which endpoint refused or never answered; a
missing peer collapses to a bare dash, so consented,
refused, unreported, and unsupported are one hint.

The notification inbox and dismissal are the second
grammar, acknowledgement conflated with disappearance:
the inbox honestly separates loading, failed, read, and
unread, offers Mark as read only while unread, and
confirms "Message marked as read" only after the save
(`app.js:12315`, `12353`). But `read_at` is never shown,
who acknowledged is never named, deletion shares the
grammar, and a toast's Dismiss (`app.js:52-61`) and the
onboarding card's stored dismissal (`app.js:9370-9372`)
make a message vanish without stating whether the
operator read, accepted, deferred, or merely hid it, so
acknowledged, dismissed, and never seen are one absence.

Agent acknowledgement is the third grammar, acceptance
without an actor's word: the cores grammar honestly
refuses to call a wish running — desired enablement beside
the live word, an offline agent's report as history, and
an unread agent Unknown, never Not installed
(`app.js:12886-12905`) — and the channel update flow
honestly refuses an optimistic version swap and waits in
words for the agent to report its running version
(`meshtabs.js:3476-3478`). But no surface names when the
agent received, accepted, refused, or applied a desired
change, or how long acknowledgement has waited; the FRP
sync indicator reduces the same fact to Applied or Not
applied yet with detail only in `title`
(`app.js:5890-5894`), and GitHub and manual update paths
close on an "Update started" toast, so queued, accepted,
refused, applied, and reported-running are one success
word depending on the door.

Confirmation and consent-by-unlock are the fourth grammar,
a decision reduced to a control: unlocking a form is
honestly named the explicit replace consent in code
(`app.js:3821`, `3934`), and configuration words such as
accept-UDP honestly name a protocol choice
(`index.html:2365`, `app.js:2521`). But the operator is
never shown, in words beside the control, what unlocking
acknowledges, what it replaces, whether refusal leaves
the old value intact, or when consent expires; a
confirmation's acceptance, a dismissal, and a protocol
setting share one click grammar, and the danger-focus P0
means the destructive acknowledgement can be the
pre-focused act. `title=` appears 98 times.

## 3. The acknowledgement contract

- **Acknowledgement must earn its acknowledgement claim.** A acknowledgement
  surface is presented only when it names a real,
  Backend-published acknowledgement fact for a named subject and
  recipient and a manager verdict records why that
  variant, rather than a state word, a toast alone, or
  direct labelling, carries the meaning. It never creates
  an acknowledging actor, recipient, channel, attempt, or
  acknowledgement Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by acknowledgement alone.
  Inventing a acknowledgement dialect per section, and calling a
  sent toast, a stored notification, and an applied
  desired state the same acknowledgement without a published
  meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Acknowledgement is exactly one of: endpoint consent and cleanup acknowledgement
  (named subject and both endpoints, each actor, scope,
  and expiry named); operator read acknowledgement
  (stored message, actor, read state and time named,
  external copy never implied); confirmation or
  replace-consent decision (named subject, consequence,
  refusal result, and reversibility); dismissal
  (named subject and whether it acknowledges, defers, or
  merely hides); desired-state acknowledgement (named
  agent, desired change, and the agent's acceptance,
  refusal, or absence); or update acceptance (queued,
  accepted, applied, and reported-running named as
  separate facts). Each variant states
  its subject, acknowledging actor, recipient, channel, payload,
  attempt, acknowledgement, and failure consequence in
  the same declaration and is never a second toast, badge,
  or bare button in acknowledgement clothing.
- **Awaited, received, and acknowledged are three facts.**
  Awaited is a subject handed over or requested with its
  acknowledging actor named but no acknowledgement yet, received is the
  recipient's published arrival fact, and acknowledged is
  the stronger published acceptance, application, read,
  verification, report, or cleanup fact, each with its
  consequence; each is named in words and never collapsed
  into one toast, badge, glyph, or success signal. A
  started request is never shown as received, a sent alert
  is never shown as acknowledged, a stored notification is
  never shown as read, a desired state is never shown as
  applied, a verified artifact is never shown as running,
  one endpoint's cleanup is never shown as both, and a
  stale acknowledgement record is never shown as fresh.
- **Acknowledging actor, recipient, channel, and acknowledgement are
  stated in words, never a bare check.** Every acknowledgement
  surface names its subject, acknowledging actor, recipient, channel,
  payload, attempt, retry rule,
  acknowledgement state, and what happens on refusal,
  or failure in FA and EN where the surface
  does not already name them ("cleanup: Iran endpoint confirmed,
  foreign endpoint awaited, attempt 1"), and any badge or dot only reinforces
  the word. Attempt, retry, acknowledgement
  meaning, effect, and warning points are Backend facts
  and are never decided by a browser timer, markup
  constant, or hardcoded preference; `title` alone is
  never the acknowledgement.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable acknowledging actor, recipient, channel,
  attempt, or acknowledgement is named in words and never
  a bare dash, a bare `?`, a hidden hint, an empty status,
  or a silently swallowed fetch; a failed acknowledgement names
  the failure, what was attempted, and the retry and never
  leaves a refused or unacknowledged acknowledgement
  dressed as acknowledged, and a stale record shown before
  fresh data is never shown as fresh. State text follows
  the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — explicit acknowledgement or read
  action with named result, read-only declaration, or
  inbox list with named read actions — with its keyboard
  model stated once; the same acknowledgement is never an unnamed
  glyph on one surface and a named pair on another without
  a verdict recording why. Acknowledging states whether it can
  be undone, what refusal leaves behind, what it will
  replace or retain, and what the retry is, before the
  operator commits; a destructive action beside
  acknowledgement confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Awaited,
  received, accepted, applied, read, verified, reported,
  cleaned up, failed, refused, never-acknowledged,
  unavailable, not
  applicable, and unreported are different facts, each
  named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed gap, attempt limit, or threshold is
  never applied silently: the typed value and the value
  that will apply, in the same unit, are both named before
  saving, a limit is never silently defaulted, clamped, or
  converted, and an emptied field is rejected in words
  rather than read back as a browser default or as zero
  attempts.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published acknowledging actor, recipient, channel,
  payload, attempt, and acknowledgement state; a converted
  or truncated value is named as transformed beside the
  published spelling and never silently replaces it, a
  acknowledgement is never shown without its subject, recipient,
  and channel, a count names the population and period it
  counts over, and a credential is never acknowledgement text.
  Card, table, list, and copied report carry the same
  state at the same declared meaning, or name why they
  differ.
- **Type and colour come from tokens only.** Acknowledgement text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Awaited, received, accepted,
  applied, read, verified, reported, cleaned up, failed,
  and warning states are
  never carried by accent colour, badge, dot, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical acknowledgement values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses awaited
  and received, received and acknowledged, acknowledging actor and
  recipient, Iran and foreign endpoint, or read and
  unread. Fixed agent order under D4 is never re-sorted by
  acknowledgement.
- **Acknowledgement keeps its identity and actions.** Each
  acknowledgement surface names its subject in words, its acknowledging actor,
  recipient, channel, payload, attempt, acknowledgement,
  state, and consequence are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and
  44px touch floors. No acknowledgement option, attempt, or exact
  value is reachable only by hover or `title`.
- **Size and survival are declared.** Acknowledgement wraps with
  its surface without clipping subject, acknowledging actor, recipient,
  channel, payload, attempt, acknowledgement, state,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating acknowledgement surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, acknowledgement identity
  and state survive in system colours and words; under
  reduced-motion, acknowledgement changes still without moving
  content or implying an acknowledgement that did not happen.

## 4. Proposal gate

Every acknowledgement change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the acknowledgement identity, subject,
evidence, acknowledging actor, recipient, channel, payload, attempt,
acknowledgement, effect, and persistence semantics as
published by Backend, including what happens on failure,
refusal, retry exhaustion, and rollback and
when the acknowledgement takes effect; the variant and its
control pattern and awaited/received/acknowledged rule; the
surfaces and sections affected; the acknowledgement and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; acknowledgement wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
acknowledgement to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven acknowledgement
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Acknowledgement proof, every change

Proof is per surface, never per acknowledgement in isolation, in
FA and EN, light and dark.

- Every acknowledgement surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, acknowledging actor, recipient, channel, payload, attempt,
  acknowledgement, state, and consequence are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- Acknowledgement is announced with its subject and scope;
  awaited, received, and acknowledged read in words, and empty,
  loading, and failed states are named, never a stale
  record, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  awaited/received, received/acknowledged, acknowledging actor/recipient, or
  Iran/foreign endpoint pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, acknowledging actor,
  recipient, channel, payload, attempt, acknowledgement,
  state, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  acknowledgement; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; acknowledgement controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  acknowledgement change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, acknowledgement
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never acknowledgement acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared acknowledgement
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Acknowledgement state and empty text
  follow the same rule; no acknowledgement or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a totaled form. Frontend #1 owns both
  the drawer shell and the agent-detail drawer connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Acknowledgement inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No acknowledgement change waives either gate; a
  destructive acknowledgement action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no acknowledgement labels a
  surface awaited, received, or acknowledged from an invented
  comparison, and no bulk-selection acknowledgement pattern is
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

Unlike denominators are never added, averaged, or turned into
one acknowledgement score. A acknowledgement change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, acknowledging actor, and identity in words, C4 acknowledgement,
attempt, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, acknowledging actor and identity,
acknowledgement and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries
both-endpoint cleanup acknowledgements beside a bare dash for a
missing peer, an inbox read acknowledgement with no external copy,
desired state with no agent acknowledgement word, updates
whose queued, received, applied, and reported-running
states collapse into toasts on some paths, and verification
or external answers that survive only as one rendered line,
with unknown, loading, and failed collapsed into dashes and
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ACK1 | Manager verdict adopting this acknowledgement process | Manager, UI/UX |
| ACK2 | One acknowledgement family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ACK3 | Subject, actor, scope, consequence, reversibility, expiry, channel, payload, attempt, acknowledgement, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| ACK4 | Subject identity, acknowledging actor, recipient, channel, payload, attempt, acknowledgement, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| ACK5 | Unknown, loading, and failed acknowledgement states named | Frontend #2, Backend |
| ACK6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ACK7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| ACK8 | Acknowledgement state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ACK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next consent, read-acknowledgement, confirmation, dismissal,
desired-state, or update acknowledgement change so variant,
subject, actor, scope, consequence, reversibility, expiry,
and acknowledgement meaning apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
