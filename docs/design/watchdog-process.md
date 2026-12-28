# Watchdog process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (watchdog presentation,
naming, watchdog variants, check/threshold/action/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every watchdog control shown to or acted on by an operator —
how a named subject is checked on a declared cadence, what
evidence counts as failure, what threshold arms an action,
and what the watchdog then does: tunnel watchdog checks,
auto-restart on failure, scheduled restart, alerting,
connectivity rescue detection, cluster service checks, and
any future aggregate or benchmark watchdog claim. It changes
no surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive no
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
| Watchdog presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared watchdog treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Watchdog identity, subject, check, cadence, evidence, threshold, action, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each watchdog watches, which check and evidence it uses, on
which cadence, which threshold arms which action, when a
change takes effect and persists, and what warning point or
consequence applies; UI/UX states how that watchdog is
presented, named, and reached. Neither may invent the
other's half: a watchdog surface never states a check,
cadence, threshold, action, eligibility, effect, or warning
point Backend did not publish, and no armed, watching, or
acted state is derived from a browser default, a hardcoded
threshold in markup, or a guess about which failure probably
restarts something.

## 2. Watchdog on merged `dev` today

No watchdog component ships, and watchdog meaning is rebuilt
per surface under competing grammars. Across the eleven panel
script, markup, and style files checked, the word `watchdog`
appears 33 times and `Watchdog` 30 times, `auto-restart` and
`Auto-Restart` nine times each, and `consecutive` four times,
while `forced-colors` is zero; whether a value is a check
cadence, a failure count, an alert threshold, a scheduled
restart, or a detection that reverses direction is carried
by adjacency, local labels, and styling, and no surface
names subject, evidence, threshold, action, and last action
together beside the control it arms.

The tunnel watchdog hero is the fullest grammar and still
local. Its hint honestly names the check — the tunnel every
minute, the GRE link and the FRP service, or for Backhaul
its control session — and that auto-restart is off by
default to prevent CPU spike storms, alerts only
(`index.html:2782-2786`) — subject, cadence, and default in
words, the exception that proves a watchdog can state its
rule. Yet the hero ships with bare dashes for status, health,
and last check (`index.html:2779`, `2791-2801`), the failure
box hardcodes `0 / 2` and "Alert threshold: 2" in markup
before any read, and the loader replaces them with
English-only Active/Disabled and Online/Offline words and a
browser fallback threshold of 2 when Backend publishes none
(`app.js:7644-7670`), so unreported, disabled, and
not-yet-checked share one dash and the threshold the
operator reads may be the markup's, not the watchdog's. The
health detail prints the raw check result or status token,
no surface names when the watchdog last acted, what it
restarted, or whether the next failure alerts, restarts, or
both, and most hero labels ship without the `data-i18n`
wiring their restart-schedule neighbours carry
(`index.html:2857-2875`), beside unused `wd_*` copy keys
(`app.js:925-931`).

Auto-restart and scheduled restart are a second grammar for
the same restart. The auto-restart checkbox saves on change
and confirms with an English-only toast, and on failure the
checkbox keeps the state the operator just chose while the
toast says the update failed (`app.js:7671-7680`), so armed
and merely attempted are one tick. The schedule card beside
it honestly names next restart and last run from Backend
strings with "Not scheduled" as its empty word
(`app.js:7750-7752`) — armed and ran in words — yet its
badge collapses the whole schedule to "Every Nh" or
"Disabled", the custom range lives only in attributes
(`index.html:2863-2873`), and Restart Tunnel Now confirms
through a dialog whose initial focus is the confirm button
(`app.js:7980-7999`), so the destructive neighbour inherits
the P0 focus defect. Failure-triggered, time-triggered, and
manual restart are three controls with no shared declaration
of subject, effect on open connections, or last action.

Alerting and the event log are a third grammar, evidence
without a verdict. Telegram settings honestly state that
the middle of the bot token is never exposed and name the
route, direct or via tunnel (`index.html:2811-2838`), and
Test Alert names the route it sends through and keeps its
result in words (`app.js:7893-7907`) — route and outcome in
words. Yet the event log shows only the last 10 events as
time plus raw detail or code (`index.html:2940-2946`,
`app.js:7807-7822`), an empty log and an unread log are the
same hint, and a failed watchdog read is only an
English-only error toast over the shipped dashes
(`app.js:7824-7826`), so no events, events beyond the tenth,
and a watchdog that could not be read are one picture, and
no surface states whether an alert was sent, suppressed, or
never armed for the failure just shown.

Detection watchdogs elsewhere use other names for the same
promise. Connectivity Rescue honestly names the one-way
block it detects, warns that automatic enabling can act on
a false detection, and confirms the three services and
firewalled port before reversing direction
(`app.js:1065-1076`) — trigger, risk, and effect in words.
Yet its state lives in a card and banner whose failed read
is only reported, never named beside the tunnel as unknown
(`app.js:9216-9229`), so undetected, unreported, and
unreadable are one absence. Cluster service checks state
their cadence in help text with a browser-defaulted interval
(`app.js:11140`), and carrier failover vocabulary promises
automatic promotion on a packet-loss spike in copy keys with
no call site in the checked files (`app.js:957-961`), so a
watchdog that checks, a watchdog that restarts, and a
watchdog that only exists as vocabulary read as one
protection. `title=` appears 114 times across the checked
files, with no declared rule for which signal a watchdog
uses.

Everywhere else watchdog protection is absent without a
word. Dashboard, topology, mesh, and benchmark surfaces show
health, loss, and status with no companion word for who is
watching, on what cadence, or what happens on the next
failure, so a subject watched every minute and a subject
nobody watches are one picture, and no surface names
watchdog coverage as unreported rather than fine. Absence,
health, and silence are the same signal.

## 3. The watchdog contract

- **Watchdog must earn its action.** A watchdog surface is
  presented only when it names a real, Backend-published
  watchdog fact for a named subject and evidence and a manager
  verdict records why that variant, rather than a state word,
  a health verdict, or direct labelling, carries the
  meaning. It never creates a check, threshold, action, eligibility,
  effect, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by watchdog alone.
  Inventing a watchdog dialect per section, and calling a
  tunnel check, a scheduled restart, and a rescue detection the
  same watchdog without a published meaning, are forbidden.
- **One family, named variants, declared semantics.** Watchdog
  is exactly one of: check watchdog (a declared check on a
  named subject, cadence and evidence named); action watchdog
  (a threshold that arms a restart, failover, or reversal,
  scope and effect named); schedule watchdog (a time-triggered
  restart or backup, next and last run named); alert watchdog
  (a notification route and suppression rule, delivery named);
  or event-log watchdog (a named population and window). Each
  variant states its subject, check, cadence, evidence,
  threshold, action, and failure/expiry consequence in the
  same declaration and is never a second toast, badge, or bare
  count in watchdog clothing.
- **Armed, watching, and acted are three facts.**
  Armed is the chosen or saved value, watching is what
  the subject reports now, and acted is the declared
  action taken on the named subject, with its consequence; each is named in
  words and never collapsed into one toast, badge, glyph, or
  success signal. An alert-only watchdog is never shown as
  restarting, a requested restart is never shown as
  completed, a threshold is never shown as the failure
  count, and an event log names its population and window.
- **Subject, cadence, check, and effect are stated in words,
  never a bare number.** Every watchdog surface names its
  subject, evidence, check or threshold with cadence and evidence basis, direction, armed/watching/
  acted state, age or persistence, and what happens on
  excess, refusal, or failure in FA and EN where the surface
  does not already name them ("tunnel watchdog: checks GRE and FRP every
  minute; 1 of 2 consecutive failures; next failure alerts
  only, auto-restart off; checked just now"), and any badge or meter only reinforces
  the word. Threshold eligibility, check meaning, action, effect,
  and warning points are Backend facts and are never decided
  by a browser default, markup constant, or hardcoded
  preference; `title` alone is never the watchdog.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable check, threshold, subject, or effect
  result is named in words and never a bare dash, a bare
  `?`, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale check dressed as current,
  and a stale reading shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or threshold/schedule field — with its keyboard
  model stated once; the same watchdog is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing watchdog states whether it
  applies immediately, on restart, or on expiry, what it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside watchdog
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Armed,
  watching, acted, alert-only, disarmed, unavailable,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed check or threshold is never acted silently:
  the typed value and the value that will apply, in the same
  evidence, are both named before saving, a threshold is never silently
  defaulted, clamped, or converted, and an emptied threshold
  or schedule field is rejected in words rather than read
  back as a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published check, threshold, subject, evidence,
  state, and persistence; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, a value is never shown without
  its subject, direction, and state, an event-log names the
  population it counts over, and a secret beside watchdog is
  never watchdog text. Card, table, and copied report carry the
  same value at the same declared evidence and precision, or name
  why they differ.
- **Type and colour come from tokens only.** Watchdog text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Armed, watching, acted,
  alert-only, and warning states are never carried by accent
  colour, badge, dot, meter, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical watchdog values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses armed and
  watching, alert and restart, threshold and live cadence, Iran and
  foreign, inside and outside the tunnel, or subject and
  event-log. Fixed agent order under D4 is never re-sorted by
  watchdog.
- **Watchdog keeps its identity and actions.** Each watchdog
  surface names its subject in words, its subject, check or
  cadence, state, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and 44px
  touch floors. No watchdog option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Watchdog wraps with its
  surface without clipping subject, check, threshold, state,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating watchdog surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, watchdog identity and
  state survive in system colours and words; under
  reduced-motion, watchdog changes still without moving content
  or implying a fresh reading that did not happen.

## 4. Proposal gate

Every watchdog change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the watchdog identity, subject,
evidence, check, threshold, action, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and rollback
and when the watchdog takes effect; the variant and its
control pattern and armed/watching/acted rule; the
surfaces and sections affected; the watchdog and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; watchdog wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
watchdog to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven watchdog
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Watchdog proof, every change

Proof is per surface, never per watchdog in isolation, in
FA and EN, light and dark.

- Every watchdog surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, check, threshold, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Watchdog is announced with its subject and scope;
  armed, watching, and acted read in words, and
  empty, loading, and failed states are named, never a stale
  check, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  armed/watching, check/threshold, Iran/foreign, or
  inside/outside pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, check,
  threshold, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  watchdog; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; watchdog controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  watchdog change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  watchdog transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never watchdog acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared watchdog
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
  of 62 keys are wired today. Watchdog state and empty text
  follow the same rule; no watchdog or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Watchdog inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No watchdog change waives either gate; a
  destructive watchdog action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no watchdog labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection watchdog pattern is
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
one watchdog score. A watchdog change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, cadence, and identity in words, C4 watchdog,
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
the only pass; family and semantics, check and identity,
watchdog and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
tunnel hero honestly naming its minute check and alert-only
default beside shipped dashes and a markup-hardcoded
threshold, an auto-restart checkbox that keeps its tick when
saving fails, a schedule card naming next and last run under
an "Every Nh" badge, an event log of raw codes where empty
and unread are one hint, and rescue detection whose failed
read is never named unknown, with unknown, loading, and
failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| WDG1 | Manager verdict adopting this watchdog process | Manager, UI/UX |
| WDG2 | One watchdog family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| WDG3 | Subject, evidence, check, threshold, action, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| WDG4 | Subject identity, check, threshold, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| WDG5 | Unknown, loading, and failed watchdog states named | Frontend #2, Backend |
| WDG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| WDG7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| WDG8 | Watchdog state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| WDG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| WDG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next check, action, schedule, alert,
or event-log watchdog change so
variant, subject, check, threshold, and state apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
