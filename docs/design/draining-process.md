# Draining process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (draining presentation, naming,
draining variants, member/remaining/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every draining state shown to or acted on by an operator — a member
withdrawn from new connections while open ones finish:
cluster pool member drain and resume, the inspector drain
checkbox, the cluster map drained state, and graceful
restart wording beside relay services. It changes
no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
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
| Draining presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared draining treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Draining identity, subject, member, new-connection rule, remaining connections, deadline, force, resume, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes which
member is draining, whether new connections are refused,
how many open connections remain, and what deadline, force,
or resume consequence applies; UI/UX states
how that draining is presented, named, and reached. Neither
may invent the other's half: draining never states a member,
remaining count, or deadline Backend did not publish, and no
draining, drained, or resumed state is derived from a browser
timer, a browser default, or a guess that open connections
probably finished.

## 2. Draining on merged `dev` today

No draining component ships, and draining meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `drain` appears 13
times, `Drain` 14, `Draining` 6, `drained` 0, and `graceful`
5, while `quiesce`, `evict`, and `forced-colors` are zero;
whether a member refuses new connections, still carries open
ones, has finished, or is merely not serving is carried by
adjacency, local labels, and styling.

The cluster pool card is the fullest grammar and still local.
A member button honestly toggles Drain and Resume
(`app.js:11115`) and the success toast states the rule in
words — no new connections, open ones finish, resume after
the maintenance (`app.js:11209`) — the honest exception
proving the consequence can be stated. Yet that consequence
lives only in the toast after the action, Resume gets no
toast at all, and no surface beside the button names how
many open connections remain, since when, or what happens
if they never finish; share and connections collapse to a
bare dash when unreported (`app.js:11104-11105`), and the
share bar carries member and percent only in `title`
(`app.js:11085`). Health precedence also masks facts: a
draining member reads Draining before not-listening, check
failure, or down is considered (`app.js:11092-11098`), so
draining-and-healthy and draining-and-broken share one word.

The inspector and pool dialog are a second, divergent
grammar. The inspector checkbox states the rule beside the
control — "Drain: no new connections, open ones finish"
(`app.js:11902`) and saves it with the member
(`app.js:12040`), while the pool dialog member row offers
weight, priority, port, max connections, and Standby but no
drain control at all (`app.js:11250-11253`), silently
preserving the old drain flag through the copied member
object (`app.js:11304`); the same state is a button on one
surface, a checkbox on another, and invisible-but-preserved
on a third. Inspector share reads `0%` where the card reads
a bare dash (`app.js:11807` versus `11104`), so drained,
idle, and unreported are spelled three ways.

The cluster map is a third grammar of conflation. Its legend
merges the state into "Drained or not serving"
(`index.html:2168`), a draining edge takes the same `off`
class as a missing tunnel or a non-listening member
(`app.js:11686`), and only the edge label word distinguishes
Draining from Standby, a share percent, or idle
(`app.js:11692`); drained-empty, draining-with-open-
connections, and never-serving share one picture.

Graceful restart is a fourth grammar with the same promise
and no drain state. The watchdog hint and the soft-restart
confirmation promise relay services restart gracefully
without interrupting the panel (`index.html:2860`,
`app.js:7983`), but no surface names which connections are
held, finished, or dropped, or when graceful ends and
force begins. `title=` appears 114 times across the checked
files, with no declared rule for which signal draining uses.

## 3. The draining contract

- **A draining must earn its withdrawal.** Draining is presented
  only when it names a real, Backend-published member withdrawn
  from new connections and a manager verdict records why that
  variant, rather than a state word, a count, or direct
  labelling, carries the meaning. Draining never creates a
  member, remaining count, deadline, force rule, or warning
  point Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational status is
  never carried by draining alone. Inventing a draining dialect
  per section, and calling a standby member, a down member, or
  a graceful restart the same draining without a published
  withdrawal rule, are forbidden.
- **One family, named variants, declared semantics.** Draining
  is exactly one of: member draining (a named pool member
  refuses new connections, open ones finish, resume named);
  configured draining (the same flag set beside other member
  settings, effect timing named); observed draining (map or
  list state read back from Backend, remaining named);
  graceful-restart draining (connections held or finished
  across a restart, force point named); or resume (new
  connections accepted again, effect named). Each variant
  states its subject, member, new-connection rule, remaining
  connections, deadline or its absence, and resume/force
  consequence in the same declaration and is never a second
  toast, badge, or bare badge in draining clothing.
- **Draining, drained, and resumed are three facts.** Draining
  is a Backend-published withdrawal with open connections
  remaining, drained is withdrawal with none remaining, and
  resumed is new connections accepted again; each is named in
  words and never collapsed into one toast, badge, or success
  signal. Draining never masks down, check failure, or
  not-serving — those facts are named beside it — and a
  member at zero remaining is never still called draining
  without the drained word.
- **Subject, member, remaining, and consequence are stated in
  words, never a bare badge.** Every draining names its pool,
  member, new-connection rule, remaining open connections,
  and what resume or force does in FA and EN beside the
  control, not only in a toast after it ("draining: no new
  connections; 3 open remain; resume after maintenance"),
  and any badge only reinforces the word. Member, remaining
  count, deadline, and warning points are Backend facts and
  are never decided by a browser timer or hardcoded
  threshold; `title` alone is never the draining.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable draining, value, method, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale draining dressed as current,
  and a stale remaining count shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit drain/resume action, configured checkbox, or read-only declaration —
  with its keyboard model stated once; the same draining is
  never a hidden preserved flag on one surface and a named
  button on another without a verdict recording why.
  Reconfiguring a draining states whether it
  applies immediately, on restart, or on expiry, what happens to open connections, and what resume does,
  before the operator commits; a destructive action beside draining
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Draining, drained, resumed, standby, serving, down, full, not applicable, and unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A
  drain flag is never preserved or applied silently: the
  current state and the state that will apply are both named
  before saving, and saving a pool states each member's drain
  state before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published member, remaining count, deadline, and state; a share is named with its denominator and never silently replaces remaining connections, a member is never shown without its drain state, an aggregate names the members it sums,
  and a secret beside a draining is never draining text.
- **Type and colour come from tokens only.** Draining text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Draining, drained, resumed, standby, and warning states are never carried by accent colour, badge,
  dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical draining values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses draining and resumed, new and open
  connections, Iran and foreign, inside and outside the
  tunnel, or member and pool.
  Fixed agent order under D4 is never re-sorted by draining.
- **A draining keeps its identity and actions.** Each draining
  names its subject in words, its pool, member, remaining count, and consequence,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a draining is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No draining option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A draining wraps with its
  surface without clipping subject, member, remaining,
  age, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating draining is a named variant with a
  keyboard-reachable path to the full remaining count, never an omitted
  row alone. In forced-colors, draining identity and state
  survive in system colours and words; under reduced-motion,
  draining changes still without moving content or implying a
  fresh measurement that did not happen.

## 4. Proposal gate

Every draining change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the draining identity, subject, member, remaining, deadline,
and resume/force semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the draining takes effect; the variant
and its control pattern and draining/drained/resumed
rule; the surfaces and sections affected;
the draining and call-site denominator counted on merged `dev`
before the change, script-injected markup included; draining
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a draining to fake evidence, hide a pending change, widen
method silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven draining
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Draining proof, every change

Proof is per surface, never per draining in isolation, in FA and
EN, light and dark.

- Every draining actually takes effect with its declared
  variant and semantics: the declared subject, member, remaining, deadline, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The draining is announced with its subject and scope;
  draining, drained, and resumed read in words, and empty,
  loading, and failed states are named, never a stale draining,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  draining/resumed, new/open, Iran/foreign, or member/pool
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, age, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  draining; removing colour and badge styling loses no information.
- Focus survives update and re-render; draining controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a draining change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, draining
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never draining acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared draining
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
  of 62 keys are wired today. Draining state and empty text
  follow the same rule; no draining or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A draining inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No draining change waives either gate; a destructive
  draining action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no draining labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection draining pattern is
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
one draining score. A draining change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, member, and identity in words, C4 draining,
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
the only pass; family and semantics, member and identity,
draining and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries a card
button whose consequence lives only in a post-action toast
beside bare-dash share and connections and health precedence
masking down, an inspector checkbox beside a pool dialog that
preserves the flag invisibly, a map legend merging drained
with not serving, and graceful-restart wording with no held-
connection state, with unknown, loading, and failed collapsed
into dashes or absence and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DRN1 | Manager verdict adopting this draining process | Manager, UI/UX |
| DRN2 | One draining family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DRN3 | Subject, member, remaining, deadline, resume/force, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| DRN4 | Subject identity, member, remaining, and consequence in words beside the control, never a bare badge | Frontend #1, QA |
| DRN5 | Unknown, loading, and failed draining states named | Frontend #2, Backend |
| DRN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DRN7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| DRN8 | Draining state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DRN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DRN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next member, configured, observed, graceful-restart, or resume draining change so variant, member, remaining, and consequence
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
