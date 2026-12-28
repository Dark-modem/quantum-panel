# Delivery process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (delivery presentation,
naming, delivery variants, sender/recipient/channel/
payload/attempt/acknowledgement/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every delivery shown to an operator — a message, alert,
command, configuration, or update handed to a named
recipient over a named channel, and what evidence exists
that the recipient received, accepted, applied, or read
it: external alert delivery over webhook and Telegram,
the in-panel notification inbox, desired-state and
configuration delivery to agents, update delivery and
its running-version report, DNS webhook delivery, and
any future aggregate or benchmark delivery claim. Delivery
is the handover and its acknowledgement, never by itself
the payload movement (transfer), the link it travelled
(connection), the health verdict it reports, or proof the
recipient acted on it. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts. Bot tokens, webhook secrets, and
other credentials are never delivery text and never appear
in logs, toasts, or copied reports governed here.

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
| Delivery presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared delivery treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Delivery identity, subject, sender, recipient, channel, payload, attempt, retry, suppression, acknowledgement, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes what is delivered, from whom to whom, over which
channel, on which attempt, with what retry and suppression
rule, what acknowledgement counts as received, accepted,
applied, or read, when a delivery takes effect and
persists, and what warning point or consequence applies;
DevOps owns credential and server-token matters; UI/UX
states how that delivery is presented, named, and reached.
Neither may invent the other's half: a delivery surface
never states sender, recipient, channel, attempt, or
acknowledgement Backend did not publish, and no queued,
sent, delivered, acknowledged, applied, or read state is
derived from a browser timer, a toast, a started request,
or a guess about what probably arrived.

## 2. Delivery on merged `dev` today

No delivery component ships, and delivery meaning is
rebuilt per surface under competing grammars. Across the
eleven panel files checked, `deliver` appears zero times,
`delivery` once, `delivered` twice, `receipt` and
`acknowledge` zero, while `sent` appears 37 times, `send`
22, `received` 12, `alert` 51, `telegram` 33, and
`webhook` 31, and `forced-colors` is zero; whether a word
means a message handed to an external endpoint, a
notification stored in the panel inbox, a desired state an
agent has yet to take, an update queued for an agent to
report back on, or a DNS record a webhook answered for is
carried by adjacency and local labels, and no surface
names sender, recipient, channel, attempt, and
acknowledgement beside the state it colours.

The watchdog Telegram test is the fullest grammar and
still local: it honestly names the route while sending —
"Sending test alert via tunnel" or "direct" — and keeps
the result in words beside the control, "✓ Test alert
delivered" or the published detail, with failure named
the same way (`app.js:7893-7905`), and the card honestly
promises the middle of the bot token is never exposed
(`index.html:2814`). But the delivered word is the API
response rendered once: no recipient chat, attempt count,
delivery time, or retry beside it, the result is
English-only beside translated neighbours, and a test
delivered an hour ago and a test never run differ only by
whether that one line survived the last render, so
delivered, merely attempted, and untested are one card.

External alerts are the second grammar, a rule without a
delivery record: the card honestly states the contract —
only state changes are sent, never every refresh, a
minimum gap per link so a flapping tunnel cannot spam,
and the first reading after a restart is only a baseline
(`index.html:3328`) — and names both channels, a webhook
URL for any JSON endpoint and Telegram with its
not-configured note (`index.html:3330-3332`;
`app.js:5516-5518`). But its test collapses to an
English-only toast, "test alert sent" (`app.js:5529`),
a weaker word than the watchdog card's "delivered" for
the same act; no surface lists the last alert actually
delivered per link, which channel carried it, whether
the minimum gap suppressed one, or whether the baseline
reading swallowed a real change, and a failed settings
read is swallowed in an empty catch (`app.js:5519`), so
alerts armed, alerts suppressed, and alerts unreadable
are one form.

The notification inbox is the third grammar, receipt
without delivery: it honestly separates loading, failed,
read, and unread in words, validates the page it received
before painting it, and keeps focus on the surviving
action after mark-read or delete (`app.js:12300-12348`)
— the honest exception proving acknowledgement is
sayable. But the badge counts only what reached the
inbox: an alert delivered to Telegram, suppressed by the
minimum gap, or lost to a failed webhook never appears,
the open-alert list truncates to four rows beside a
"could not load" that shares its grammar with "all quiet"
(`app.js:12283-12292`), and no row names the channel that
delivered it or whether the external copy arrived, so
read in-panel, delivered externally, and never sent are
one bell.

Agent delivery is the fourth grammar, desired state
without a receipt: the agents hint honestly says online
agents take Matrix desired state and relay commands
(`app.js:642`), and the cores grammar honestly refuses to
call a wish running — desired enablement is named
Enabled or Disabled beside the live word, an offline
agent's report is history, and an unread agent is Unknown,
never Not installed (`app.js:12886-12905`). But no surface
names when a desired change was delivered to the agent,
whether the agent acknowledged it, or how long it has
waited; the FRP sync indicator reduces the same fact to
Applied or Not applied yet with the detail only in
`title` (`app.js:5890-5894`), and the channel update flow
is the honest counter-example — it refuses an optimistic
version swap and waits in words for the agent to report
its running version (`meshtabs.js:3476-3478`) — while the
GitHub and manual update paths close on an "Update
started" toast, so queued, delivered, applied, and
reported-running are one success word depending on which
door the operator used. The DNS webhook answers in the
same reduced grammar: "The webhook answered" with the
working hubs sent, or a bare dash (`app.js:11481`), with
no attempt, recipient script, or record-acceptance beside
it. `title=` appears 114 times.

## 3. The delivery contract

- **Delivery must earn its handover claim.** A delivery
  surface is presented only when it names a real,
  Backend-published delivery fact for a named subject and
  recipient and a manager verdict records why that
  variant, rather than a state word, a toast alone, or
  direct labelling, carries the meaning. It never creates
  a sender, recipient, channel, attempt, or
  acknowledgement Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by delivery alone.
  Inventing a delivery dialect per section, and calling a
  sent toast, a stored notification, and an applied
  desired state the same delivery without a published
  meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Delivery is exactly one of: external alert (named event,
  channel, and recipient, suppression rule named); test
  delivery (named channel and route, result kept beside
  the control); inbox notification (stored message, read
  state named, external copy never implied); desired-state
  delivery (named agent, desired change, and the agent's
  acknowledgement or its absence); update delivery
  (queued, delivered, applied, and reported-running named
  as separate facts); or webhook answer (named endpoint,
  payload sent, and answer received). Each variant states
  its subject, sender, recipient, channel, payload,
  attempt, acknowledgement, and failure consequence in
  the same declaration and is never a second toast, badge,
  or bare button in delivery clothing.
- **Queued, sent, and acknowledged are three facts.**
  Queued is a delivery accepted but not attempted with its
  recipient named, sent is a handover attempted over the
  named channel with its attempt named, and acknowledged
  is the recipient's published receipt, acceptance,
  application, or read report, each with its consequence;
  each is named in words and never collapsed into one
  toast, badge, glyph, or success signal. A started
  request is never shown as delivered, a sent alert is
  never shown as received, a stored notification is never
  shown as read, a desired state is never shown as
  applied, a suppressed alert is never shown as sent, and
  a stale delivery record is never shown as fresh.
- **Sender, recipient, channel, and acknowledgement are
  stated in words, never a bare check.** Every delivery
  surface names its subject, sender, recipient, channel,
  payload, attempt, retry and suppression rule,
  acknowledgement state, and what happens on refusal,
  suppression, or failure in FA and EN where the surface
  does not already name them ("tunnel-down alert:
  delivered to Telegram via tunnel, attempt 1, chat
  acknowledged"), and any badge or dot only reinforces
  the word. Attempt, retry, suppression, acknowledgement
  meaning, effect, and warning points are Backend facts
  and are never decided by a browser timer, markup
  constant, or hardcoded preference; `title` alone is
  never the delivery.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable sender, recipient, channel,
  attempt, or acknowledgement is named in words and never
  a bare dash, a bare `?`, a hidden hint, an empty status,
  or a silently swallowed fetch; a failed delivery names
  the failure, what was attempted, and the retry and never
  leaves a suppressed, refused, or unacknowledged delivery
  dressed as delivered, and a stale record shown before
  fresh data is never shown as fresh. State text follows
  the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — explicit send or test
  action with named result, read-only declaration, or
  inbox list with named read actions — with its keyboard
  model stated once; the same delivery is never an unnamed
  glyph on one surface and a named pair on another without
  a verdict recording why. Sending states whether it can
  be cancelled, what suppression leaves behind, what it
  will replace or retain, and what the retry is, before
  the operator commits; a destructive action beside
  delivery confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Queued,
  sent, delivered, acknowledged, applied, read, failed,
  suppressed, refused, never-attempted, unavailable, not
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
  carry exactly the published sender, recipient, channel,
  payload, attempt, and acknowledgement state; a converted
  or truncated value is named as transformed beside the
  published spelling and never silently replaces it, a
  delivery is never shown without its subject, recipient,
  and channel, a count names the population and period it
  counts over, and a credential is never delivery text.
  Card, table, list, and copied report carry the same
  state at the same declared meaning, or name why they
  differ.
- **Type and colour come from tokens only.** Delivery text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Queued, sent, delivered,
  acknowledged, failed, suppressed, and warning states are
  never carried by accent colour, badge, dot, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical delivery values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses queued
  and sent, sent and acknowledged, sender and recipient,
  Iran and foreign, direct and via-tunnel, or read and
  unread. Fixed agent order under D4 is never re-sorted by
  delivery.
- **Delivery keeps its identity and actions.** Each
  delivery surface names its subject in words, its sender,
  recipient, channel, payload, attempt, acknowledgement,
  state, and consequence are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and
  44px touch floors. No delivery option, attempt, or exact
  value is reachable only by hover or `title`.
- **Size and survival are declared.** Delivery wraps with
  its surface without clipping subject, sender, recipient,
  channel, payload, attempt, acknowledgement, state,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating delivery surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, delivery identity
  and state survive in system colours and words; under
  reduced-motion, delivery changes still without moving
  content or implying a handover that did not happen.

## 4. Proposal gate

Every delivery change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the delivery identity, subject,
evidence, sender, recipient, channel, payload, attempt,
acknowledgement, effect, and persistence semantics as
published by Backend, including what happens on failure,
refusal, suppression, retry exhaustion, and rollback and
when the delivery takes effect; the variant and its
control pattern and queued/sent/acknowledged rule; the
surfaces and sections affected; the delivery and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; delivery wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
delivery to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven delivery
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Delivery proof, every change

Proof is per surface, never per delivery in isolation, in
FA and EN, light and dark.

- Every delivery surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, sender, recipient, channel, payload, attempt,
  acknowledgement, state, and consequence are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- Delivery is announced with its subject and scope;
  queued, sent, and acknowledged read in words, and empty,
  loading, and failed states are named, never a stale
  record, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  queued/sent, sent/acknowledged, sender/recipient, or
  direct/via-tunnel pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, sender,
  recipient, channel, payload, attempt, acknowledgement,
  state, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  delivery; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; delivery controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  delivery change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, delivery
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never delivery acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared delivery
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
  of 62 keys are wired today. Delivery state and empty text
  follow the same rule; no delivery or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a totaled form. Frontend #1 owns both
  the drawer shell and the agent-detail drawer connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Delivery inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No delivery change waives either gate; a
  destructive delivery action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no delivery labels a
  surface queued, sent, or acknowledged from an invented
  comparison, and no bulk-selection delivery pattern is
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
one delivery score. A delivery change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, recipient, and identity in words, C4 delivery,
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
the only pass; family and semantics, recipient and identity,
delivery and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
Telegram test that says delivered beside an external-alert
test that only says sent, an alert rule with suppression and
baseline semantics but no delivery record, an inbox that
honestly names read and unread but never the external copy,
desired state delivered to agents with no acknowledgement
word, and updates whose queued, delivered, applied, and
reported-running states collapse into toasts on some paths,
with unknown, loading, and failed collapsed into dashes and
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DLV1 | Manager verdict adopting this delivery process | Manager, UI/UX |
| DLV2 | One delivery family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DLV3 | Subject, evidence, sender, recipient, channel, payload, attempt, acknowledgement, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| DLV4 | Subject identity, sender, recipient, channel, payload, attempt, acknowledgement, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| DLV5 | Unknown, loading, and failed delivery states named | Frontend #2, Backend |
| DLV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DLV7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| DLV8 | Delivery state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DLV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DLV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next external-alert, test-delivery,
inbox, desired-state, update, or webhook delivery change so
variant, subject, sender, recipient, channel, attempt, and
acknowledgement apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
