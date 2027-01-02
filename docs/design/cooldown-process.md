# Cooldown process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (cooldown presentation,
naming, cooldown variants, subject/trigger/duration/
remaining presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs every known
enforced wait after an action, failure, or message
before the next attempt is allowed: a poller that backs
off exponentially after failures, a minimum gap between
external alerts per link, an error toast suppressed for
a window after the same error, a watchdog that waits
through consecutive failures before alerting or
restarting, and a control disabled while its action
runs. It is distinct from the retry process, which
governs attempting again; from the timeout process,
which governs giving up on a wait; from pacing, which
governs spacing work that is allowed to proceed; from
the deadband and hysteresis processes, which govern
no-response zones and state memory; and from debounce,
which delays an action until input settles rather than
forbidding the next attempt after one. Cooldown governs
the forbidden interval itself: what triggered it, how
long it lasts, how much remains, what an attempt during
it does, whether it extends, and what ends it early. It
changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Cooldown presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared cooldown treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Cooldown identity, subject, trigger, duration, extension, early-end, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the trigger, the duration, and
the extension and early-end rules a wait is judged by;
UI/UX states how waiting, ready, and refused-during-wait
are presented, named, and reached. Neither may invent
the other's half: cooldown never states a duration or a
remaining time Backend did not publish, and no surface
presents a refused attempt as a failed attempt, or a
silent wait as readiness, in a way another surface
contradicts.

## 2. Cooldown on merged `dev` today

No cooldown component ships, and the enforced wait is
rebuilt per surface under competing timer habits. Across
the eleven panel script, markup, and style files checked,
`cooldown` appears zero times, `lockout` zero, and
`countdown` zero, while `backoff` appears twice — both
code comments, never an operator word — `debounce` once,
`throttle` three times, `minimum gap` twice, and
`forced-colors` zero; whether an action is forbidden for
a while, merely delayed, suppressed as a duplicate, or
simply not yet run is carried by adjacency, local labels,
and disabled styling, and no surface names subject,
trigger, duration, and remaining time together beside
the control it holds.

The poller backoff is the fullest grammar and still
local. It honestly pauses while the tab is hidden,
doubles its delay after each failure up to a sixty-second
cap, and resets and runs at once when the tab returns
(`app.js:80-97`), so a failing surface neither hammers
the server nor stays stale after the operator comes back.
Yet the whole rule is a code comment no operator
inherits: no surface names that it is waiting, which
failure started the wait, how long remains, or that
returning to the tab ends it early, so a surface in
backoff, a surface with nothing new, and a surface whose
read failed silently are one quiet screen, and the
freshness the operator sees carries no wait beside it.

The external-alert gap is the second dialect, a cooldown
with an honest contract and a silent interior. The card
honestly states its contract — only state changes are
sent, with a minimum gap per link so a flapping tunnel
cannot spam, and the first reading after a restart is
only a baseline (`index.html:3328`) — with the gap itself
an operator field, minimum ten seconds (`index.html:3334`).
Yet the gap is silently re-defaulted to 120 seconds when
empty or unreported (`app.js:5517`, `5524`), a failed
settings read is swallowed in an empty catch
(`app.js:5519`), and no surface names an alert held by
the gap, how much of the gap remains, whether a state
change during the gap is queued, dropped, or extends
the wait, or which state the operator was last told, so
armed, cooling down, and unreadable are one form and a
tolerated flap and a missed outage are one silence.

Error suppression is the third dialect, a cooldown the
operator never sees declared. Error surfacing honestly
deduplicates: the same error toasts at most once in
thirty seconds and any error toast at most once in four
seconds, with the full error kept in the console
(`app.js:63-79`), so a failing poller cannot bury the
panel in identical toasts. Yet no surface names that an
error was suppressed, how many were held, or when the
next one may appear, and session errors are suppressed
entirely because the login screen handles them
(`app.js:71`), so a first failure, a thirtieth identical
failure inside the window, and a failure that stopped
happening are one absence, and the operator cannot tell
recovery from suppression.

The watchdog and the running control are the fourth
dialect, waits counted in failures and seconds without
a remaining word. The watchdog honestly checks every
minute, prints consecutive fails against its threshold,
and names the last check (`index.html:2782`,
`app.js:7667-7671`), so the wait before alert or restart
is at least countable. Yet the threshold falls back to
two in the browser when unreported (`app.js:7667`), no
surface names how many more failures or minutes remain
before action, whether one success resets the count, or
that auto-restart is off by default beside the count it
gates, so approaching action, held below threshold, and
never-to-act are one counter. A running doctor honestly
disables its button and counts elapsed seconds in its
label (`app.js:8818-8832`), but elapsed is not remaining:
no surface names when re-running is allowed again if the
run fails, so busy, cooling down, and ready are one
button. `title=` appears 114 times across the checked
files.

## 3. The cooldown contract

- **Cooldown must earn its wait.** An attempt is
  presented as forbidden for an interval only at a
  strength that names a real, Backend-published subject,
  trigger, and duration, and a manager verdict records
  why that variant, rather than immediate retry or direct
  labelling, carries the meaning. Cooldown never creates
  a duration, a trigger, or an eligibility Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent wait alone. Presenting a refused attempt
  as a failed attempt, and a cooling-down surface as
  ready or as recovered, are forbidden.
- **One family, named variants, declared semantics.**
  Cooldown is exactly one of: failure-backoff (the delay
  grows by a named rule after named failures, with its
  cap and reset named); message-gap (a minimum interval
  between messages, with changes inside it named as
  queued, dropped, or extending); suppression-window (a
  duplicate or any-message window, with the suppressed
  count reachable); threshold-wait (a named number of
  consecutive events or minutes before action, with its
  reset rule named); or action-lockout (a control
  forbidden until a named condition, with its release
  named). Each variant states its subject, trigger, and
  duration in the same declaration and is never a second
  toast, badge, or disabled style in cooldown clothing.
- **Waiting, ready, and refused are three facts.** An
  attempt inside the interval, the moment the interval
  ends, and an attempt allowed again are each named in
  words and never collapsed into one dash, zero, badge,
  dot, disabled style, or absence. Waiting is never
  dressed as failed, down, or recovered without the
  published rule, a suppressed message is never proof
  nothing happened, and cooldown never masks down, cut,
  expired, or not-serving — those facts are named beside
  it.
- **One subject, one wait.** The same subject keeps one
  declared trigger, duration, and extension rule on
  card, table, chart, meter, tooltip, and copied report,
  or the difference is a declared variant with its
  duration named in words where the values are compared.
  A sixty-second capped backoff beside an immediate
  retry, a 120-second alert gap beside an instant alert,
  and a thirty-second suppression beside an unsuppressed
  twin are forbidden without that declaration; `title`
  alone is never the cooldown.
- **Remaining time is a Backend fact, and says so.** A
  remaining time, an end moment, and an extension test
  run on the exact Backend-published trigger and
  duration, never on a browser timer, a printed elapsed
  count, or a fallback duration, and the surface names
  that basis — and what an attempt during the wait does
  — in words where a held label could appear to
  contradict the evidence. Triggers, durations, caps,
  and early-end rules are Backend facts and are never
  decided by a browser percent, a meter width, or a
  timer habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, trigger, duration,
  or remaining time is named in words and never a bare
  dash, a hidden hint, an empty status, a duration the
  browser supplies, or a silently swallowed fetch; a
  failed read names the failure and the retry and never
  leaves a stale wait dressed as current, and a wait
  shown before a fresh read is never shown as fresh.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — held control with its remaining
  time reachable, gap with its held changes declared, or
  counter with its reset rule stated — with its keyboard
  model stated once; the same subject is never waiting
  on one surface, ready on another, and absent on a
  third without a verdict recording why. Re-checking
  states whether it resets the wait, ends it early, is
  refused without extending it, or extends it, what
  evidence it re-reads, and what stop does, before the
  operator commits; acting to end a wait early confirms
  with focus on Cancel and names the wait it ends.
- **A duration is a promise kept in words.** A trigger,
  duration, cap, or gap is never lengthened, shortened,
  or re-based without the old and new waits both named
  in words before the change; a message gap is declared
  with the changes it holds, an empty or invalid duration
  field is refused in words, never parsed as zero, off,
  or a default, and a held or suppressed item is a named
  state, never a silent absence. Declared cooldown is
  part of the value: card, table, chart, meter, and
  copied report carry one subject under one declared
  wait, and cooldown never turns an unreported value
  into a verdict or a tolerated flap into health.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, trigger, duration,
  remaining time, and state; a failure-backoff names its
  growth rule and cap, a message-gap names its interval
  and held-change rule, a suppression-window names its
  window and count, a threshold-wait names its count and
  reset, an action-lockout names its release, and a
  secret beside a held control is never cooldown text.
  Cooldown is never auto-applied to a decision; ending
  it early is a separate, confirmed operator action on
  the exact subject and wait.
- **Type and colour come from tokens only.** Cooldown
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Waiting, ready,
  refused, warning, and critical states are never carried
  by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical cooldown values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  waiting and ready, held and sent, before and after,
  numerator and denominator, Iran and foreign, inside
  and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by a wait.
- **Cooldown keeps its identity and actions.** Each held
  subject or verdict names its subject in words, its
  trigger and remaining time are stated beside it and
  never by colour or glyph alone, and any action inside
  or beside a held control is a real control keeping the
  32px fine-pointer and 44px touch floors. No cooldown
  option, subject, remaining time, or early-end path is
  reachable only by hover or `title`.
- **Size and survival are declared.** A held subject
  wraps with its surface without clipping subject,
  trigger, duration, remaining time, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a
  truncating cooldown surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, cooldown
  identity and state survive in system colours and
  words; under reduced-motion, a countdown still updates
  in words without moving content or implying readiness
  that has not arrived.

## 4. Proposal gate

Every cooldown change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
immediate retry or direct labelling cannot carry the
meaning as well; the cooldown identity, subject, trigger,
duration, extension and early-end behaviour, and coverage
semantics as published by Backend, including what happens
on failure, refusal, full, expiry, and rollback and when
the cooldown takes effect; the variant and its
presentation pattern and waiting/ready/refused rule; the
surfaces and sections affected; the cooldown and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; cooldown wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing cooldown to fake stability, hide a
failure, lengthen a wait silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven cooldown stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Cooldown proof, every change

Proof is per surface, never per cooldown in isolation, in
FA and EN, light and dark.

- Every cooldown actually takes effect with its declared
  variant and semantics: the declared subject, trigger,
  and duration are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The cooldown is announced with its subject and scope;
  waiting, ready, and refused read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: attempts
  just inside, at, and just after the end of each wait
  render the declared state, verdict, and label, an
  attempt during the wait does exactly what the declared
  extension rule says, and one subject keeps one wait
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no waiting/ready, held/sent, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  trigger, duration, remaining time, consequence, or
  action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  cooldown; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; cooldown controls
  are reachable by keyboard with effect announced, a
  destructive early-end confirms with focus on Cancel,
  and a cooldown change never strands focus or removes
  its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  countdown updates still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never cooldown acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared cooldown
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Cooldown state and empty text follow the same rule; no
  cooldown or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A held
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No cooldown change waives either gate; a
  destructive action beside a held control still confirms
  with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no cooldown
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection cooldown
  pattern is introduced under D1.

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
into one cooldown score. A cooldown change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, trigger, duration, and identity in
words, C4 cooldown, waiting state, and named states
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, trigger and
duration and identity, cooldown and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries failure-backoff,
message-gap, suppression-window, threshold-wait, and
action-lockout dialects with no declared trigger or
remaining time, a poller backing off by a private
sixty-second cap, an alert gap re-defaulted in the
browser, an error suppressed with no count, and a
watchdog threshold falling back in the browser, with
unknown, loading, and failed collapsed into dashes,
absence, fallback durations, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CLD1 | Manager verdict adopting this cooldown process | Manager, UI/UX |
| CLD2 | One cooldown family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CLD3 | Subject, trigger, duration, and extension rule declared for every variant, FA and EN | Frontend #1, Backend |
| CLD4 | Subject identity, trigger, and remaining time in words beside the held form, never a bare silence or badge | Frontend #1, QA |
| CLD5 | Unknown, loading, and failed cooldown states named | Frontend #2, Backend |
| CLD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CLD7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| CLD8 | Cooldown state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CLD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CLD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next failure-backoff,
message-gap, suppression-window, threshold-wait, or
action-lockout change so variant, subject, trigger, and
duration apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index
update remains last, after a recount.
