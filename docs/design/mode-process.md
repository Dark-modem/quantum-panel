# Mode process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (mode presentation, naming,
mode variants, selected/active/pending presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every mode shown to or chosen by an operator — direction and
wrap modes, pool and scheduling modes, pool-allocation modes,
dial and carrier modes, source/input modes, and view modes.
It changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Mode presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared mode treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Mode identity, eligibility, effect, and transition semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each mode is, when it may be chosen, and what choosing it
changes; UI/UX states how that mode is presented, named, and
reached. Neither may invent the other's half: a mode never
states an effect, eligibility, or active state Backend did
not publish, and no mode is derived from a local default, a
styling class, or a guess about what the subject is doing.

## 2. Modes on merged `dev` today

No mode component ships, and mode meaning is rebuilt per
surface in competing dialects. The word `mode` appears 175
times across the eleven panel files checked, while
`forced-colors` appears nowhere; identity, selection, and
effect are carried only by adjacency, local classes, and
styling.

Direction is a select in one dialect, a pressed card in
another, and a tag in a third. The topology wizard chooses
direct or reverse in a select labelled Mode, defaulting
locally to direct (`topology.js:2054`), and reviews it as a
Mode row with the same local fallback (`topology.js:2149`),
so an unreported direction silently becomes direct. The
Xray wizard chooses the same pair on choice cards with
`aria-pressed` and a local `on` class (`app.js:7230`), a
tunnel row states it as small print beside the engine
(`app.js:7060`), and the tunnel overview maps anything that
is neither reverse nor direct to an empty string and then
omits the tag entirely (`tunnel_overview.js:108`, `130`), so
unknown mode and no mode are indistinguishable.

Allocation, scheduling, and carrier modes speak other
dialects again. Pool mode is a five-value name map
(`app.js:10984`) presented as a select that patches on
change (`app.js:11124`), as a static select with a help
line (`index.html:3968`), and as a pressed-button group
(`app.js:11864-11865`) whose geometry is a local 36px
minimum (`enterprise.css:655`) — one mode set, three
controls, three selection signals. Scheduling mode is a
badge class plus local interval/daily/off branching
(`app.js:7756-7762`), perf mode collapses to Auto Pool or
Manual text in two places (`app.js:5911`, `6008`), and
carrier state seeds itself locally as direct before any
report arrives (`app.js:6134`), so the surface can present
a mode nobody published.

Source and view modes lose their state words. Artifact
source is a button row whose selected state is a local
class (`app.js:13840-13847`, `enterprise.css:2115-2117`)
and whose primary action label changes with the mode
(`app.js:13945`), dial mode is a primary-button-plus-check
glyph with no pressed state (`app.js:9198-9199`), and
tunnel detail is a `td-mode` class that hides and shows
whole cards (`app.js:2203-2214`, `enterprise.css:1192`,
`1200`) with no named view state announced. `aria-pressed`
appears 87 times and `title=` 113 times across the checked
files, with no declared rule for which signal a mode uses.

## 3. The mode contract

- **A mode must earn its choice.** A mode is presented only
  when it names a real, Backend-published way the subject
  behaves and a manager verdict records why that variant,
  rather than a state word, a setting, or direct labelling,
  carries the meaning. A mode never creates an effect,
  eligibility, or transition Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a mode alone.
  Inventing a mode dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  mode is exactly one of: direction (which way the subject
  connects); wrap/transport (how traffic is carried);
  allocation (how members are chosen); schedule (when the
  subject acts); source/input (where an artefact or value
  comes from); or view (how the surface is arranged). Each
  variant states its subject, its option set, and its
  effect in the same declaration and is never a second
  badge, tab, or toggle in mode clothing.
- **Identity and effect are stated in words, never a bare
  value.** Every mode names what it governs and what the
  chosen option does in FA and EN where the surface does
  not already name them ("tunnel direction: reverse — the
  foreign server connects here"), and the value only
  reinforces the word. A mode is never baked into markup
  in one language only, an unknown value is never coerced
  to a local default such as direct, and `title` alone is
  never the mode.
- **Selected, active, and pending are three facts.**
  Selected is what the operator picked, active is what
  Backend reports running, and pending is a change not yet
  confirmed; each is named in words and never collapsed
  into one `on` class, primary-button styling, or check
  glyph. A queued or staged mode is never shown as active
  until the subject reports it, and a failed switch keeps
  the previously active mode named with the failure.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable mode is named in words and
  never a blank tag, a vanished chip, or a locally seeded
  default; a failed read names the failure and the retry;
  where the mode is loading, the surface keeps its named
  state text and never presents the previous mode as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one selection pattern — select, pressed-button
  group, or radio group — with its keyboard model stated
  once; the same option set is never a select on one
  surface and pressed buttons on another without a verdict
  recording why. Changing a mode states whether it applies
  immediately, on save, or on restart, before the operator
  commits.
- **Type and colour come from tokens only.** Mode text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes such as a local 36px minimum or 12.5px label are
  retired. Selection is never carried by accent colour,
  shadow, or glyph alone; the chosen option reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical mode values stay one token
  isolated in `<bdi>` under Q4, subject and effect words
  stay with them, and no mirroring reverses direct and
  reverse, Iran and foreign, or selected and active. Fixed
  agent order under D4 is never re-sorted by a mode.
- **Modes keep their identity and actions.** Each mode
  names its subject in words, its option set and effect
  are stated beside it and never by colour or glyph alone,
  and any action inside or beside a mode is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  mode option, effect, or exact value is reachable only by
  hover.
- **Size and survival are declared.** A mode wraps with
  its surface without clipping subject, options, effect,
  or actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a truncating
  mode is a named variant with a keyboard-reachable path to
  the full option set, never an omitted tag alone. In
  forced-colors, mode identity and selection survive in
  system colours and words; under reduced-motion, mode
  changes still without moving content or implying a
  change that did not happen.

## 4. Proposal gate

Every mode change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a setting, or direct labelling cannot carry the
meaning as well; the mode identity, option set, eligibility,
effect, and transition semantics as published by Backend,
including what each option changes and when it takes
effect; the variant and its control pattern and
selected/active/pending rule; the surfaces and sections
affected; the mode and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; mode wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not queued. Repurposing a mode to fake an effect, hide a
pending change, or carry state is forbidden. No data,
option, or effect is invented here; an unproven mode stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Mode proof, every change

Proof is per surface, never per mode in isolation, in FA
and EN, light and dark.

- Every mode actually takes effect with its declared
  variant and semantics: the declared subject, option set,
  and effect are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The mode is announced with its subject and effect;
  selected, active, and pending read in words, and empty,
  loading, and failed states are named, never a stale
  mode, a blank tag, or a locally seeded default.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no direct/reverse or selected/active pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, option,
  effect, or action is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and selection read from words beside
  the mode; removing colour and chip styling loses no
  information.
- Focus survives update and re-render; mode controls are
  reachable by keyboard with effect announced, and a mode
  change never strands focus or removes its value.
- In forced-colors, no identity or selection signal was
  secretly carried by colour or tint; under reduced-motion,
  mode transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never mode acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared mode
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and
   parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Mode state and empty text
  follow the same rule; no mode or effect word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Modes inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No mode change waives either gate; a
  destructive mode-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no mode labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection mode pattern is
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
one mode score. A mode change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 effect,
selection, and identity in words, C4 modes,
transitions, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, effect and identity,
modes and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because modes
are rebuilt per surface as a locally defaulted direction
select, pressed choice cards, an omitted unknown tag, three
controls for one pool mode set, a locally seeded carrier
default, a class-only source row, a glyph-only dial
selection, and a class-hidden view mode, with unknown,
loading, and failed collapsed into defaults and blanks and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| MOD1 | Manager verdict adopting this mode process | Manager, UI/UX |
| MOD2 | One mode family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| MOD3 | Option set, effect, and transition declared for every variant, FA and EN | Frontend #1, Backend |
| MOD4 | Subject identity, mode, and effect in words, never a bare value | Frontend #1, QA |
| MOD5 | Empty, loading, and failed mode states named | Frontend #2, Backend |
| MOD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| MOD7 | One control pattern per variant, selection state, focus survival | Frontend #1, QA |
| MOD8 | Mode state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| MOD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MOD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next direction, wrap, allocation,
schedule, source, or view change so variant, effect,
identity, and selection apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
