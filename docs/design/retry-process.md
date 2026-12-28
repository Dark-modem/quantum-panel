# Retry process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (retry presentation, naming, retry
variants, subject/attempt/budget presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every retry shown to or
triggered for an operator — a repeated attempt after failure, refusal,
or a pending answer: manual reload buttons, automatic poll backoff,
bounded silent re-reads, confirm-token reissue, and any resubmitted
mutation. It changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Retry presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared retry treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Retry identity, subject, eligibility, attempt budget, backoff, idempotency, and effect semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes what may be retried, how
many attempts are allowed, with what delay, whether a repeated mutation
is idempotent, and what a further attempt does to running work; UI/UX
states how that retry is presented, named, and reached. Neither may
invent the other's half: a retry never states a budget, delay, safety,
or consequence Backend did not publish, and no retry state is derived
from a spinner, a toast, or a browser guess.

## 2. Retries on merged `dev` today

No retry component ships, and retry meaning is rebuilt per surface under
competing dialects. Across the eleven panel script, markup, and style
files checked, the word `retry` appears 106 times, while `backoff`
appears twice, `reconnect` four times, and `attempt` once, and
`forced-colors` appears nowhere; whether an attempt is manual or
automatic, how many remain, when the next one runs, and whether
repeating is safe is carried only by adjacency, local labels, and
styling.

Manual retry is a bare word in at least five geometries. The shared
state blocks render a secondary `u-btn-30` button keyed by
`data-state-action` (`app.js:106`, `113`) and a dispatch table re-runs
whichever loader rendered it (`app.js:132-143`); the mesh-tab error
block renders the same word as an extra-small `u-btn-xs` button wired by
callback (`meshtabs.js:435-451`); the mesh shell renders it as a primary
`act` button inside a structured error card (`mesh.js:331-356`);
topology renders it extra-small again but dispatches through the app
table (`topology.js:272-277`); and the cores surfaces render it as a
bare `eng-act` button under three different data attributes
(`app.js:13356`, `13713`, `14371`), while the notification inbox renders
it as a ghost action (`app.js:12308`). Every dialect says only "Retry":
none names the subject being retried, the attempt number, what is
preserved, or what a further failure will do, and the honest exception —
topology refusing to repaint an unchanged banner so a retry is not reset
under the pointer (`topology.js:290`) — proves focus and pointer
survival are local care, not a declared rule.

Automatic retry is an invisible poller. One helper pauses while the tab
is hidden, backs off exponentially to a 60-second cap after failures,
caps its failure count at ten, and on return to visibility resets the
count and runs immediately (`app.js:80-99`); surfaces enrol with local
base intervals (`app.js:8913-8915`, `9037`, `9180`, `9208`, `9339`).
Almost none of that reaches the operator: a failed poll is a console
warning, and only the right-sidebar log stream keeps its last-good
events under a quiet "Connection interrupted — retrying…" line
(`app.js:9010-9017`), while the benchmark board announces "Polling error
— retrying" as an alert with the raw error (`app.js:10468`). No surface
states the attempt count, the next attempt time, the age of the
last-good data, or that this variant never gives up, so a surface
retrying for an hour and a surface that just failed look alike.

Bounded re-reads are silent in both directions. A cold cores catalog
schedules one delayed re-read after two seconds to heal a pending answer
(`app.js:13369-13374`), and a pending catalog re-reads itself at most
three times at 2.5-second intervals, with an explicit refresh restarting
the budget (`app.js:13758-13800`). The operator is told neither that
attempts are running nor when the budget is exhausted; exhaustion simply
stops, leaving the same empty state that a genuinely absent catalog
shows, so "still trying", "gave up", and "nothing there" are one
picture.

Mutation retry is the least declared dialect of all. A topology delete
refused for dependants is retried automatically with a confirm token
minted from the dependency report (`topology.js:1697`, `1767-1780`), so
the second, destructive attempt happens without the dependants ever
being named to the operator, who confirmed only a generic removal.
Idempotency is mentioned once, as a comment that a wizard endpoint is
idempotent by unique keys (`topology.js:2450`); no rule states which
mutations may be resubmitted, what key makes a repeat safe, or how a
double submit is prevented, and the busy guard that would announce an
in-flight attempt is the shadowed `setBtnLoading` whose `aria-busy` is
dead (`app.js:117` versus `1542`). `title=` appears 114 times across the
checked files, with no declared rule for which signal a retry uses.

## 3. The retry contract

- **A retry must earn its repetition.** A retry is presented only when
  it names a real, Backend-published subject and a manager verdict
  records why that variant, rather than a state word, a refresh control,
  or direct labelling, carries the meaning. A retry never repeats an
  operation Backend did not publish as repeatable, never substitutes for
  a heading, caption, or empty state, and operational status is never
  carried by a retry alone. Inventing a retry dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A retry is exactly
  one of: manual reload (the operator re-runs a named read); automatic
  backoff (a published poll that repeats with a declared delay rule);
  bounded re-read (a published attempt budget that then stops);
  confirm-token reissue (a refused call repeated once with a token whose
  scope is named); or mutation resubmit (a repeated write Backend
  publishes as idempotent). Each variant states its subject, attempt
  budget or unboundedness, delay rule, preservation, and effect in the
  same declaration and is never a second spinner or toast in retry
  clothing.
- **Failed, retrying, and exhausted are three facts.** Failed is the
  last attempt's named outcome, retrying is an attempt in flight or
  scheduled with its number and next time where Backend publishes them,
  and exhausted is a spent budget with its manual path; each is named in
  words and never collapsed into one button, toast, or colour. A retry
  is never shown as running until an attempt actually starts, success
  after retry names what recovered, and a further failure keeps the new
  outcome named rather than resetting the story.
- **Subject, attempt, and consequence are stated in words, never a bare
  label.** Every retry names what is being retried, which attempt this
  is of how many, when the next attempt runs, and what is preserved or
  discarded — input, focus, scroll, last-good data — in FA and EN beside
  the control or status line, not only in a hint ("retry loading
  tunnels; attempt 2 of 3; your filters are kept"), and the button only
  reinforces the word. A budget, delay, or safety claim is a Backend
  fact and is never decided by the browser or implied by a spinner;
  `title` alone is never the retry.
- **Unknown, loading, and failed are three states.** An unreported or
  unavailable attempt state, next attempt, or last outcome is named in
  words and never a bare dash, a silent stop, an endlessly spinning
  control, or a swallowed failure; a failed attempt names the failure
  and the remaining path and never leaves stale data dressed as fresh.
  State text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares one pattern
  — error-block action, inline status line with cancel, or explicit
  resubmit control — with its keyboard model stated once; the same retry
  is never a primary button on one surface and a ghost action on another
  without a verdict recording why. Activating a retry states what runs,
  what is preserved, and what a further failure does, before the
  operator commits; an automatic retry that can be cancelled offers that
  cancel as a real control.
- **Safety and absence keep their meaning.** Not retryable, budget
  exhausted, manual only, and not evaluated are four different facts,
  each named in words; none is encoded only as a missing button, a
  silent stop, or an empty state. A mutation is resubmitted only where
  Backend publishes idempotency, a destructive reissue names the
  dependants or scope the token covers before the second attempt, and
  widening a retry's scope or budget states the immediate effect before
  it runs.
- **Type and colour come from tokens only.** Retry text is set from the
  declared token at or above the 12px floor, control geometry comes from
  spacing tokens, and literal sizes are retired. Failed, retrying,
  exhausted, and recovered states are never carried by colour, shadow,
  dot, spinner, or glyph alone; the state reads in words and in its busy
  or disabled state.
- **Direction and values stay honest.** Visual order, DOM order, tab
  order, and assistive-technology order agree in FA/RTL and EN/LTR;
  technical retry values stay one token isolated in `<bdi>` under Q4,
  subject and unit words stay with them, attempt counts and delays read
  in the same order in both directions, and no mirroring reverses failed
  and retrying, attempt and budget, or last-good and fresh. Fixed agent
  order under D4 is never re-sorted by a retry.
- **Retries keep their identity and actions.** Each retry names its
  subject in words, its attempt, budget, and consequence are stated
  beside it and never by colour or glyph alone, focus survives re-render
  and is never reset under the pointer or keyboard, and any action
  inside or beside a retry is a real control keeping the 32px
  fine-pointer and 44px touch floors. No retry option, attempt value, or
  exact outcome is reachable only by hover.
- **Size and survival are declared.** A retry wraps with its surface
  without clipping subject, attempt, budget, next attempt, consequence,
  or actions at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating retry is a named variant with
  a keyboard-reachable path to the full attempt state, never an omitted
  line alone. In forced-colors, retry identity and state survive in
  system colours and words; under reduced-motion, retry changes still
  without moving content or implying an attempt that did not happen.

## 4. Proposal gate

Every retry change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a state word, a refresh
control, or direct labelling cannot carry the meaning as well; the retry
identity, subject, eligibility, attempt budget, delay rule, idempotency,
and effect semantics as published by Backend, including what happens on
exhaustion, refusal, cancellation, and a further failure and when the
retry takes effect; the variant and its control pattern and
failed/retrying/exhausted rule; the surfaces and sections affected; the
retry and call-site denominator counted on merged `dev` before the
change, script-injected markup included; retry wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued. Repurposing
a retry to fake evidence, hide a pending change, widen scope silently,
or carry state is forbidden. No data, budget, or effect is invented
here; an unproven retry stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Retry proof, every change

Proof is per surface, never per retry in isolation, in FA and EN, light
and dark.

- Every retry actually takes effect with its declared variant and
  semantics: the declared subject, budget, delay, preservation, and
  effect are present at that call site, verified in the rendered layout,
  not assumed from the button name.
- The retry is announced with its subject and consequence; failed,
  retrying, and exhausted read in words, and empty, loading, and failed
  states are named, never stale data dressed as fresh, a bare dash, a
  silent stop, or a swallowed failure.
- Visual, DOM, tab, and assistive order agree in both directions; the
  attempt and its words stay together, and no failed/retrying or
  attempt/budget pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, attempt, budget, next
  attempt, consequence, or action is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the retry; removing
  colour and spinner styling loses no information.
- Focus survives update and re-render; retry controls are reachable by
  keyboard with consequence announced, a destructive reissue confirms
  with focus on Cancel, and a retry never strands focus, resets under
  the pointer, or discards operator input silently.
- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, retry transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven with its owner
and next step, never rounded up to a pass. Green CI alone is never retry
acceptance, and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted
   on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant,
   control pattern, and state rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared retry treatment and
   the pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both directions; the
   denominator never silently shrinks, and a removed dialect needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken, never
   carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Retry state and empty text follow the same
  rule; no retry or consequence word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Retries
  inside that drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No retry change waives either gate; a
  destructive retry still confirms with focus on Cancel, and a busy
  attempt still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no retry labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection retry pattern is introduced
  under D1.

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

Unlike denominators are never added, averaged, or turned into one retry
score. A retry change names the single denominator it moves; moving a
tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 subject, attempt, and
identity in words, C4 retries, transitions, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and identity, retries and named
states, direction, and keyboard/touch/RTL/forced-colors are partial
because retries are rebuilt per surface as a bare word in five button
geometries, an invisible exponential-backoff poller, silent bounded
re-reads that stop without a word, and an automatic destructive
confirm-token reissue, with unknown, loading, and failed collapsed into
stale data and silent stops and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RTY1 | Manager verdict adopting this retry process | Manager, UI/UX |
| RTY2 | One retry family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RTY3 | Subject, budget, delay, idempotency, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| RTY4 | Subject identity, attempt, and consequence in words beside the control, never only a bare label | Frontend #1, QA |
| RTY5 | Empty, loading, failed, and exhausted retry states named; no silent stop | Frontend #2, Backend |
| RTY6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RTY7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| RTY8 | Retry state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RTY9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RTY10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next manual reload, automatic backoff, bounded re-read,
confirm-token reissue, or mutation resubmit change so variant, subject,
attempt, and state apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains last,
after a recount.

