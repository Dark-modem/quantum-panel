# Timeout process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (timeout presentation, naming, timeout
variants, subject/limit/remaining presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every timeout shown to
or imposed on an operator — a published limit after which something
expires, is disarmed, is rolled back, or is declared not to have
answered: session and terminal idle limits, armed-confirm windows,
pending-profile deadlines, probe and converge limits, token and
certificate expiry, and message lifetimes. It changes no surface,
implements nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md), [component
inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md), and [state copy
FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Timeout presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared timeout treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Timeout identity, subject, limit, clock basis, expiry effect, and extension semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes what expires, after what
limit, counted from when and on whose clock, what expiry does, and
whether the window can be extended or re-armed; UI/UX states how that
timeout is presented, named, and reached. Neither may invent the
other's half: a timeout never states a limit, remaining time, or
consequence Backend did not publish, and no timeout state is derived
from a spinner, a toast, or a browser guess.

## 2. Timeouts on merged `dev` today

No timeout component ships, and timeout meaning is rebuilt per surface
under competing dialects. Across the eleven panel script, markup, and
style files checked, `setTimeout` appears 48 times and `clearTimeout`
13 times, while the word timeout outside those calls appears only 18
times, `deadline` once, and `AbortController`, `timed out`,
`countdown`, and `forced-colors` nowhere; what expires, how long
remains, on whose clock, and what expiry does is carried only by
adjacency, local labels, and styling. No request carries a client-side
abort deadline at all: the shared `api()` helper issues its `fetch`
with no signal (`app.js:217`), so a hung answer and a slow answer are
the same picture until the server or the network gives up.

Session idle is the most complete dialect and still local. Its card
names the rule in words — sign out after this many minutes without
clicks or key presses, background refresh is not activity, 0 is off —
with a 0 or 5–1440 minute field (`index.html:3350-3353`), and requests
within 30 seconds of real input are marked active so polling does not
keep the session alive (`app.js:202-205`). But the card is English-only
beside localised neighbours, saving answers with an English-only toast
(`app.js:5568`), a failed settings read is swallowed and leaves the
markup default 0 standing as if chosen (`app.js:5566`), and no surface
states how much idle time remains, warns before sign-out, or says what
happens to unsaved input when the limit fires; the first word of expiry
is the login screen, with `session expired` thrown as a bare English
error (`app.js:223-225`). The terminal repeats the pattern with
different numbers: a 10-minute idle kill and 30-minute cap stated in a
hint and a meta line (`index.html:3386`, `3454`) and again inside its
confirm dialog (`app.js:5643`), with no remaining-time word while the
shell is open.

Armed and pending windows are a second dialect: a countdown the
operator must beat. Removing a peer arms for five seconds — the button
itself becomes "Confirm 5s" with a ticking numeral and an Undo beside
the consequence (`app.js:1579-1591`) — the honest exception that proves
the rule is local, because expiry silently disarms and restores the
plain "Remove" label with no word that the window closed
(`app.js:1593-1598`). The safe-apply banner counts a pending profile
down from a server deadline and offers confirm or rollback
(`mesh.js:2022-2048`), but it renders only the first pending item,
never names the profile kind or content awaiting confirmation, and a
failed read hides the banner entirely, so an unread deadline looks
exactly like no deadline. The wizard's status polling simply stops
after a silent 120-second timer (`wizard.js:722`), leaving a stale
status dressed as current.

Probe and converge limits are a third dialect: the limit as a bare
field or a raw word. The spoof tester takes a "Timeout (s)" field
defaulting to 30 with no range or consequence beside it
(`app.js:6785`), silently substitutes 30 when the field is blank or
invalid (`app.js:6806-6812`), and its stopped state explains that
results arrive only when the timeout ends (`app.js:6851`) — after the
operator has already stopped it. Benchmark convergence collapses the
limit into outcome words: `converge-timeout` reads "Did not come up"
(`app.js:10188`) and the method board renders the raw
`converge-timeout` token in a dim badge whose explanation lives only
in `title` (`app.js:10439`), with no limit, elapsed time, or next step
beside either. Cluster health checks take a bare millisecond interval
with fall and rise counts (`index.html:2247-2249`), so how long a
server may stay silent before removal is arithmetic the operator must
do unaided.

Expiry and message lifetimes are a fourth dialect. Certificate expiry
is a date and days-left inside a status line (`app.js:8053`) with
renewal-window facts surfacing only in toasts (`app.js:8069`, `8116`),
and agent token expiry is a days field at creation (`index.html:3651`)
with no remaining-life word beside the token afterwards. Toasts
themselves expire on local clocks that disagree: the enterprise toast
lives 2.8 seconds, 5 for errors, with a draining life bar
(`app.js:39`, `54-61`), the mesh-tab toast dies after 3 seconds
(`meshtabs.js:2972`), and the legacy fallback after 2.5
(`app.js:29`) — none pausing on hover or focus, so an error the
operator was still reading expires on schedule. `title=` appears 114
times across the checked files, with no declared rule for which signal
a timeout uses.

## 3. The timeout contract

- **A timeout must earn its limit.** A timeout is presented only when
  it names a real, Backend-published subject and limit and a manager
  verdict records why that variant, rather than a state word, a
  refresh control, or direct labelling, carries the meaning. A timeout
  never expires, disarms, or rolls back something Backend did not
  publish as expiring, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a timeout
  alone. Inventing a timeout dialect per section is forbidden.
- **One family, named variants, declared semantics.** A timeout is
  exactly one of: idle limit (inactivity ends a session or shell);
  armed window (a destructive action stays confirmable for a stated
  span, then disarms); pending deadline (an unconfirmed change rolls
  back when the window closes); probe limit (a test or convergence
  wait gives up after a stated span); credential expiry (a token or
  certificate stops being valid at a stated time); or message lifetime
  (a transient message withdraws itself). Each variant states its
  subject, limit, clock basis, remaining-time rule, and expiry effect
  in the same declaration and is never a second spinner or toast in
  timeout clothing.
- **Armed, expiring, and expired are three facts.** Armed is a window
  open with its limit named, expiring is remaining time below a
  Backend-published warning point where one exists, and expired is the
  limit reached with its effect named; each is stated in words and
  never collapsed into one countdown, toast, or colour. A timeout is
  never shown as running until its window actually opens, expiry names
  what was disarmed, rolled back, signed out, or given up, and
  re-arming starts a new named window rather than resetting the story.
- **Subject, limit, and consequence are stated in words, never a bare
  numeral.** Every timeout names what expires, the limit and its unit,
  what counts as activity or confirmation, how much remains where
  Backend publishes it, and what expiry does — sign-out, disarm,
  rollback, lost input, dropped connections — in FA and EN beside the
  control or status line, not only in a hint ("session signs out after
  30 idle minutes; background refresh does not count"), and any
  countdown only reinforces the word. A limit, remaining time, or
  warning point is a Backend fact and is never decided by the browser
  or implied by a draining bar; `title` alone is never the timeout.
- **Unknown, loading, and failed are three states.** An unreported or
  unavailable limit, remaining time, or expiry outcome is named in
  words and never a bare dash, a hidden banner, a markup default
  dressed as a chosen limit, or a swallowed read; a failed deadline
  read names the failure and never looks like no deadline, and a
  stopped poll never leaves stale status dressed as current. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares one
  pattern — settings card with remaining-time line, armed control with
  Undo, deadline banner with confirm and rollback, or expiry line with
  renewal path — with its keyboard model stated once; the same timeout
  is never a ticking button on one surface and a silent timer on
  another without a verdict recording why. Extending, confirming, or
  re-arming states what it preserves and what the new limit is, before
  the operator commits; a message lifetime pauses while the operator
  hovers, focuses, or is still able to act on it.
- **Safety and absence keep their meaning.** No timeout, timeout off,
  window already expired, and not evaluated are four different facts,
  each named in words; none is encoded only as a missing countdown, a
  zero field, or a vanished banner. Expiry of an armed or pending
  window never performs the destructive action by default, a blank or
  invalid limit field is refused in words rather than silently
  replaced with a default, and widening a limit states the immediate
  effect before it applies.
- **Type and colour come from tokens only.** Timeout text is set from
  the declared token at or above the 12px floor, control geometry comes
  from spacing tokens, and literal sizes are retired. Armed, expiring,
  and expired states are never carried by colour, shadow, dot,
  draining bar, or glyph alone; the state reads in words and in its
  busy or disabled state.
- **Direction and values stay honest.** Visual order, DOM order, tab
  order, and assistive-technology order agree in FA/RTL and EN/LTR;
  technical timeout values stay one token isolated in `<bdi>` under
  Q4, subject and unit words stay with them, limit and remaining read
  in the same order in both directions, and no mirroring reverses
  armed and expired, limit and remaining, or confirm and rollback.
  Fixed agent order under D4 is never re-sorted by a timeout.
- **Timeouts keep their identity and actions.** Each timeout names its
  subject in words, its limit, remaining time, and consequence are
  stated beside it and never by colour or glyph alone, focus survives
  countdown re-render and is never reset under the pointer or
  keyboard, expiry never strands focus or discards operator input
  silently, and any action inside or beside a timeout is a real
  control keeping the 32px fine-pointer and 44px touch floors. No
  timeout option, limit value, or exact outcome is reachable only by
  hover.
- **Size and survival are declared.** A timeout wraps with its surface
  without clipping subject, limit, remaining time, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating timeout is a named variant
  with a keyboard-reachable path to the full limit state, never an
  omitted line alone. In forced-colors, timeout identity and state
  survive in system colours and words; under reduced-motion, timeout
  changes still without moving content or implying a countdown that
  did not happen.

## 4. Proposal gate

Every timeout change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a state word, a refresh
control, or direct labelling cannot carry the meaning as well; the
timeout identity, subject, limit, clock basis, activity or confirmation
rule, expiry effect, and extension semantics as published by Backend,
including what happens on expiry, refusal, cancellation, and re-arming
and when the timeout takes effect; the variant and its control pattern
and armed/expiring/expired rule; the surfaces and sections affected;
the timeout and call-site denominator counted on merged `dev` before
the change, script-injected markup included; timeout wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not queued.
Repurposing a timeout to fake evidence, hide a pending change, widen
scope silently, or carry state is forbidden. No data, limit, or effect
is invented here; an unproven timeout stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Timeout proof, every change

Proof is per surface, never per timeout in isolation, in FA and EN,
light and dark.

- Every timeout actually takes effect with its declared variant and
  semantics: the declared subject, limit, clock basis, remaining-time
  rule, and expiry effect are present at that call site, verified in
  the rendered layout, not assumed from the field name.
- The timeout is announced with its subject and consequence; armed,
  expiring, and expired read in words, and empty, loading, and failed
  states are named, never a hidden banner, a markup default dressed as
  chosen, a bare dash, or a swallowed failure.
- Visual, DOM, tab, and assistive order agree in both directions; the
  limit and its words stay together, and no armed/expired or
  limit/remaining pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, limit, remaining
  time, consequence, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the timeout;
  removing colour and countdown styling loses no information.
- Focus survives update and countdown re-render; timeout controls are
  reachable by keyboard with consequence announced, expiry never
  strands focus or discards input silently, and a destructive confirm
  inside a window still confirms with focus on Cancel.
- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, timeout transitions still
  without moving content.

A surface that cannot be proven is recorded as unproven with its owner
and next step, never rounded up to a pass. Green CI alone is never
timeout acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the variant,
   control pattern, and state rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared timeout treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change together, never the
   surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both directions; the
   denominator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Timeout state and empty text follow
  the same rule; no timeout or consequence word is baked into markup
  in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Timeouts inside that drawer follow this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No timeout change waives either gate; a
  destructive confirm inside a window still confirms with focus on
  Cancel, and a busy surface still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no timeout labels a surface fresh, stale, online, or
  offline from an invented comparison, and no bulk-selection timeout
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

Unlike denominators are never added, averaged, or turned into one
timeout score. A timeout change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 subject, limit, and
identity in words, C4 timeouts, transitions, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and identity, timeouts and named
states, direction, and keyboard/touch/RTL/forced-colors are partial
because timeouts are rebuilt per surface as an English-only idle card
with no remaining-time word, a five-second armed window that disarms
in silence, a first-item-only deadline banner that hides on read
failure, bare probe fields with silently substituted defaults, and
message lifetimes on three disagreeing clocks, with unknown, loading,
and failed collapsed into hidden banners and markup defaults and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TMO1 | Manager verdict adopting this timeout process | Manager, UI/UX |
| TMO2 | One timeout family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TMO3 | Subject, limit, clock basis, and expiry effect declared for every variant, FA and EN | Frontend #1, Backend |
| TMO4 | Subject identity, remaining time, and consequence in words beside the control, never only a bare numeral | Frontend #1, QA |
| TMO5 | Empty, loading, failed, and expired timeout states named; no hidden banner or silent disarm | Frontend #2, Backend |
| TMO6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TMO7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| TMO8 | Timeout state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TMO9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TMO10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next idle limit, armed window, pending deadline,
probe limit, credential expiry, or message lifetime change so variant,
subject, limit, and state apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index update
remains last, after a recount.
