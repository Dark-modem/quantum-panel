# Prediction process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (prediction presentation,
naming, prediction variants, subject/horizon/basis/
confidence/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every claim shown to an operator about the future: a
scheduled next restart or volume reset, a certificate,
token, or session expiry, the stated consequence of an
action not yet taken, an expected downtime or suggested
coefficient, and a volume, quota, or capacity said to be
running out. It is distinct from the inference process,
which governs what conclusion may be drawn about the
present from evidence; prediction governs what may be
claimed about a time that has not happened yet, over what
horizon, on what basis, with what confidence, and when
the prediction itself expires. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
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
| Prediction presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared prediction treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Prediction identity, subject, horizon, basis, thresholds, confidence, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the predicted event or value, the
horizon, the basis, the confidence, and the time the
prediction was made; UI/UX states how that claim is
presented, named, and reached. Neither may invent the
other's half: a prediction never states a date, a rate, a
threshold, or a confidence Backend did not publish, and no
expiry, exhaustion, or downtime claim is derived from a
browser clock, a browser ratio, or a guess that the future
will resemble the last poll.

## 2. Prediction on merged `dev` today

No prediction component ships, and future meaning is
rebuilt per surface under competing words. Across the
eleven panel script, markup, and style files checked,
`predict`, `forecast`, and `projection` are all zero,
while `will` appears 71 times, `next` 100, `expiry` 14,
`expires` 5, `estimate` once, and `forced-colors` zero,
and `trend` survives only as two CSS classes
(`tokens.css:444`, `448`); whether a word is a scheduled
fact, an expiry date, a promised consequence, or an
estimate is carried by adjacency, local labels, and
styling, and no surface names subject, horizon, basis,
confidence, and prediction age together beside the claim
it colours.

The scheduled restart is the fullest grammar and still
local. The watchdog card honestly ships "Next restart:
Not scheduled" as its resting state (`index.html:2878`)
and the loader names the next restart and the last run
together (`app.js:7751`) — the honest exception proving an
unscheduled future can be stated — yet the whole claim is
one English-only text line beside translated neighbours,
the interval that produced it is a select whose custom
value lives only in its own field, and neither the clock
the schedule runs on nor what happens to open connections
when it fires is named beside the date. The backup
schedule beside it collapses to a badge reading the
schedule or "Off" (`app.js:7755`), so scheduled, running,
and merely configured are one word, and a schedule whose
next run was missed and one still ahead are one badge.

Expiry is the second grammar, a date without a horizon.
The certificate honestly names its expiry and the days
left beside it (`app.js:8053`) and warns in words when it
is expiring soon (`app.js:8069`) — proving a countdown can
be stated — yet the dot turns offline below a browser-side
15 days (`app.js:8046`), the days-left line is
English-only, a failed read leaves the placeholder text
standing (`app.js:8071`), and no surface says whether
auto-renew will act, when it will try, or what the
operator loses if it does not. The agent enrollment code
asks for an expiry in days, defaulting to 7
(`index.html:3651`), with no word beside the field naming
the date that produces, what stops working on that date,
or whether an enrolled agent is affected at all; session
expiry is discovered only when it has already happened,
as a silent swap to the login screen (`app.js:224`).

Consequence is the third grammar, the future tense of
confirmation. Dialogs honestly promise what will happen
before the operator commits — tunnels keep running, the
other server keeps its copy, connections drop for a few
seconds (`app.js:5555`, `4641`, `6089`) — and the update
review honestly names an expected downtime beside the
target version (`app.js:5268`, `5300`). Yet every such
claim is a hardcoded sentence with no basis, range, or
confidence beside it, "a few seconds" is the same words
for a panel restart and a tunnel restart, and the dialog
that carries the promise still opens with focus on the
confirm button (`app.js:260`), so the predicted
consequence and the action that triggers it are one
keystroke apart.

Exhaustion is the fourth grammar, a meter without a date.
The volume limit honestly names the reset date and the
counted-since date beside the used volume (`app.js:8706`)
and its hint honestly promises that links are cut until
the next reset while other servers keep working
(`index.html:1965`) — proving the consequence can be
stated — yet the warning state is a browser-side 90% of
quota (`app.js:8694`), no surface projects when the
volume runs out at the current rate, and "90% of the
volume used" with a month left and with an hour left are
one badge. Billing prints a suggested coefficient to
three decimals with no basis beside it
(`meshtabs.js:3843`) and the one `estimate` in the panel
is a dictionary string naming a server-wide estimate
(`i18n-fa.js:3579`), so a measured past, a suggested
future, and an estimate are separated by column position,
not by a word the operator reads. `title=` appears 113
times across the checked files, with no declared rule for
which signal a prediction uses.

## 3. The prediction contract

- **A prediction must earn its future.** Prediction is
  presented only when it names a real, Backend-published
  subject, the predicted event or value, the horizon it
  covers, the basis it rests on, and a manager verdict
  records why that variant, rather than the schedule, the
  date, or direct labelling, carries the meaning. A
  prediction never creates a date, a rate, a threshold, a
  confidence, or an eligibility Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  prediction alone. Inventing a prediction dialect per
  section, and calling a configured interval, a cached
  date, or a hardcoded sentence the same claim without a
  published basis, are forbidden.
- **One family, named variants, declared semantics.**
  Prediction is exactly one of: schedule prediction (a
  named event at a named next time, clock named); expiry
  prediction (a named subject ceasing at a named date,
  consequence named); consequence prediction (what an
  action will do, scope and duration named); estimate
  prediction (a future value from a named basis and
  window); or exhaustion prediction (a named resource
  running out, rate, horizon, and reset named). Each
  variant states its subject, horizon, basis, confidence,
  and prediction age in the same declaration and is never
  a second toast, badge, or bare date in prediction
  clothing.
- **Predicted, due, and unpredicted are three facts.**
  Predicted is a claim with its horizon and basis, due is
  a claim whose time has arrived or passed without the
  event being confirmed, and unpredicted is a subject with
  no claim; each is named in words and never collapsed
  into one dash, badge, or absence. A missed schedule is
  never still "next", an expired certificate is never
  merely expiring soon, a prediction made from stale
  evidence is never fresh, an unknown future is never
  safe, and a prediction never masks down, cut, expired,
  or not-serving — those facts are named beside it.
- **Subject, horizon, basis, and confidence are stated in
  words, never a bare date.** Every prediction names its
  subject, horizon, basis, confidence, and prediction age
  in FA and EN beside the claim, not only in a toast or
  report after it ("prediction: volume resets on 12 Jan,
  counted since 12 Dec"), and any badge only reinforces
  the word. Subject, horizon, basis, thresholds,
  confidence, denominator, and eligibility are Backend
  facts and are never decided by a browser clock, a
  browser percentage, a hardcoded day count, or a
  hardcoded sentence; `title` alone is never the
  prediction.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable prediction, schedule, expiry,
  or basis is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale prediction dressed as current, and
  a cached date shown before a fresh read is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline claim with its
  declaration, table cell with its column declaration, or
  read-only summary — with its keyboard model stated once;
  the same claim is never a date on one surface and a bare
  badge on another without a verdict recording why.
  Re-predicting states whether it replaces the shown claim
  immediately, on completion, or on expiry, what evidence
  it re-reads, and what stop does, before the operator
  commits; acting on a predicted consequence confirms with
  focus on Cancel and names the claim it acts on.
- **Confidence and absence keep their meaning.** Predicted,
  due, unpredicted, not scheduled, expired, cut, serving,
  down, not applicable, and unreported are different
  facts, each named in words; none is encoded only as an
  empty field, a missing row, a bare dash, or a default
  the browser supplies. Declared confidence is part of the
  prediction: card, table, chart, and copied report carry
  one claim at one declared confidence basis, an estimate
  never silently replaces its evidence, and a claim below
  display confidence is named as such, not printed as
  certain.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, event or value,
  horizon, basis, confidence, prediction time, and state;
  a schedule names its clock and interval, an expiry names
  its consequence and renewal path, an exhaustion claim
  names its rate, window, and reset, and a secret beside a
  prediction is never prediction text. A prediction is
  never auto-applied; acting on it is a separate,
  confirmed operator action.
- **Type and colour come from tokens only.** Prediction
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Predicted, due, unpredicted,
  warning, and critical states are never carried by accent
  colour, badge, dot, ring, or glyph alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical prediction values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses predicted
  and due, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a
  prediction or a countdown.
- **A prediction keeps its identity and actions.** Each
  prediction names its subject in words, its horizon,
  basis, and confidence are stated beside it and never by
  colour or glyph alone, and any action inside or beside a
  prediction is a real control keeping the 32px
  fine-pointer and 44px touch floors. No prediction option,
  subject, or exact value is reachable only by hover or
  `title`.
- **Size and survival are declared.** A prediction wraps
  with its surface without clipping subject, horizon,
  basis, confidence, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating prediction is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, prediction identity and state survive in
  system colours and words; under reduced-motion,
  prediction changes still without moving content or
  implying a fresh claim that did not happen.

## 4. Proposal gate

Every prediction change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
schedule, a date, or direct labelling cannot carry the
meaning as well; the prediction identity, subject, event
or value, horizon, basis, prediction time, prediction
age, and confidence semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the prediction takes effect; the
variant and its presentation pattern and
predicted/due/unpredicted rule; the surfaces and sections
affected; the prediction and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; prediction wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing a prediction to fake a
schedule, hide a pending change, widen horizon silently,
or carry state is forbidden. No data, threshold, or effect
is invented here; an unproven prediction stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Prediction proof, every change

Proof is per surface, never per prediction in isolation, in
FA and EN, light and dark.

- Every prediction actually takes effect with its declared
  variant and semantics: the declared subject, horizon,
  basis, prediction time, prediction age, and confidence
  are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The prediction is announced with its subject and scope;
  predicted, due, and unpredicted read in words, and empty,
  loading, and failed states are named, never a due value,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  predicted/due, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, horizon,
  value, basis, prediction age, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  prediction; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; prediction controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  prediction change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  prediction transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never prediction acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared prediction
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-predict** — after the merge wave, affected tallies are
   re-predicted on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Prediction state and empty text
  follow the same rule; no prediction or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A prediction inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No prediction change waives either gate; a
  destructive action beside a prediction still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no prediction labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection prediction pattern is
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
one prediction score. A prediction change names the single
denominator it moves; moving a tally requires merged evidence
re-predicted on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, horizon, and identity in words, C4 prediction,
transitions, and named states stated, C5 direction and values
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
the only pass; family and semantics, horizon and identity,
prediction and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a next-restart line in one language with no
clock named, a certificate countdown whose warning threshold
is a browser day count, an enrollment expiry with no date or
consequence beside the field, consequence promises hardcoded
with no basis or range, and a volume meter that warns at a
browser percentage with no exhaustion date, with unknown,
loading, and failed collapsed into dashes, absence, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PRD1 | Manager verdict adopting this prediction process | Manager, UI/UX |
| PRD2 | One prediction family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRD3 | Subject, horizon, basis, confidence, prediction age, and denominator declared for every variant, FA and EN | Frontend #1, Backend |
| PRD4 | Subject identity, horizon, basis, and confidence in words beside the claim, never a bare date | Frontend #1, QA |
| PRD5 | Unknown, loading, and failed prediction states named | Frontend #2, Backend |
| PRD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRD7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| PRD8 | Prediction state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next schedule, expiry, consequence,
estimate, or exhaustion change so variant, subject, horizon,
basis, and confidence apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
