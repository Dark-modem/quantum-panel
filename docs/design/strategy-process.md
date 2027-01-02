# Strategy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (strategy presentation, naming,
strategy variants, advice/decision presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every strategy shown to or chosen by an operator — automatic
selection, recommendation and advice, failover and pool
strategies, preset and profile strategies, and suggested
values. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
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
| Strategy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared strategy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Strategy identity, eligibility, criteria, and decision semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each strategy decides, on what evidence, and what it changes;
UI/UX states how that strategy is presented, named, and
reached. Neither may invent the other's half: a strategy never
states a criterion, threshold, or outcome Backend did not
publish, and no recommendation is derived from a baked label,
a styling class, or a guess about what is best.

## 2. Strategies on merged `dev` today

No strategy component ships, and strategy meaning is rebuilt
per surface under competing names. The word `strategy` appears
zero times across the eight panel script and markup files
checked, while `recommend` appears 22 times, `suggest` 36,
`preset` 36, `profile` 44, and `policy` 6, and
`forced-colors` appears nowhere; whether the panel advises,
decides, or merely defaults is carried only by adjacency,
local labels, and styling.

Recommendation is a baked label in one dialect, advice in a
second, and explicitly withheld in a third. Auto Pool is
"(recommended)" in its toggle label (`index.html:2690`,
`app.js:907`), TCPMUX is "Recommended" inside an option
(`app.js:4027`) and again in a transport table (`app.js:6317`),
and the direct direction card carries a Recommended tag
(`app.js:7237`, `7279`), none stating who recommends it, on
what evidence, or for whom. The carrier advisor is the honest
exception — "Advice only — the panel never switches the carrier
by itself" (`index.html:3306`) — yet its message is a glyph
plus raw text and its suggestions are plain text with no apply
action (`app.js:5461-5468`), and a failed advice read is
swallowed silently (`app.js:5469`). The method board goes the
other way and strips every recommendation because passive
measurements are not a deployment recommendation
(`app.js:10359-10366`), while the dead star that would mark
one still ships with its meaning only in `title`
(`app.js:10445`).

Default and suggested contradict each other across surfaces.
One tunnel list states no engine is the default or the
suggested one and the mark is gone (`meshtabs.js:1622-1623`),
while the mesh shell and the wizard still call Matrix "the
default and recommended engine" (`mesh.js:93-94`,
`wizard.js:313`, `327`) and the cores catalogue tags it
Recommended and Default (`app.js:12742-12743`). Xray presets
carry unexplained meter triples and superlative hints — Reality
is "The fastest" with meter `[5, 4, 4]` (`app.js:6883-6888`) —
with no scale, criterion, or evidence named, and choosing a
direction silently swaps the preset (`app.js:7246-7247`), so a
strategy change can happen without being announced as one.

Automatic behaviour and suggested values speak other dialects
again. Failover is a policy badge, Automatic or Manual
(`app.js:3507`, `3527`), a pool mode named Failover beside
Balance and Lowest latency (`app.js:10984`), and a benchmark
toggle that is "Strictly OFF by default" (`app.js:957-961`) —
one word, three commitments. Auto Pool shows a Last decision
and reason that both start as a bare dash (`index.html:2697-2698`),
the doctor's Recommended TCP MSS is a bare dash until measured
(`index.html:3056`), a suggested coefficient is a bare dash
when absent (`meshtabs.js:3843`), and rescue suggestions are
written straight into empty inputs with no word that they were
suggested (`app.js:9282-9283`), so an advised value and an
operator-typed value are indistinguishable. `title=` appears
114 times across the checked files, with no declared rule for
which signal a strategy uses.

## 3. The strategy contract

- **A strategy must earn its decision.** A strategy is
  presented only when it names a real, Backend-published way
  the subject chooses and a manager verdict records why that
  variant, rather than a state word, a setting, or direct
  labelling, carries the meaning. A strategy never creates a
  criterion, threshold, or outcome Backend did not publish,
  never substitutes for a heading, caption, or empty state,
  and operational status is never carried by a strategy
  alone. Inventing a strategy dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A
  strategy is exactly one of: automatic selection (the panel
  chooses, within published bounds); advice (the panel
  recommends, the operator decides); failover (a published
  trigger moves the subject); allocation (members are chosen
  by a published rule); preset/profile (a named bundle of
  values); or suggested value (one advised value for one
  field). Each variant states its subject, its criteria, and
  its effect in the same declaration and is never a second
  badge, mode, or toggle in strategy clothing.
- **Advice, decision, and default are three facts.** Advice
  is what the panel recommends, decision is what actually
  changed, and default is what happens with no choice; each
  is named in words and never collapsed into one
  "(recommended)" label, Auto badge, or prefilled field. An
  advised change is never shown as applied until the subject
  reports it, a default is never dressed as a recommendation,
  and a failed or refused switch keeps the previously active
  state named with the failure.
- **Identity, criteria, and effect are stated in words,
  never a bare label.** Every strategy names what it governs,
  on what evidence it decides, and what the chosen option
  does in FA and EN where the surface does not already name
  them ("carrier advice: consider WSS — GRE was down 3 of
  the last 24 hours"), and the label only reinforces the
  word. A superlative such as "the fastest" is a claim and
  needs published evidence or it is removed; a meter or score
  names its scale and criterion; `title` alone is never the
  strategy.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable strategy, decision, or suggestion
  is named in words and never a bare dash, a vanished tag, or
  a silently swallowed read; a failed read names the failure
  and the retry; where advice is loading, the surface keeps
  its named state text and never presents stale advice as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one selection or apply pattern — toggle, pressed-button
  group, radio group, or explicit apply action — with its
  keyboard model stated once; the same strategy is never a
  toggle on one surface and a badge on another without a
  verdict recording why. Changing a strategy states whether
  it applies immediately, on save, or on restart, and what
  it will switch, before the operator commits; a strategy
  change triggered by another choice is announced, never
  silent.
- **Suggested values keep their provenance.** A suggested
  value is named as suggested beside the field until the
  operator edits or accepts it, is never written into an
  input indistinguishably from typed input, and copying or
  submitting it states that it was the suggestion. Absence of
  a suggestion is a named state, never a bare dash.
- **Type and colour come from tokens only.** Strategy text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Selection and advice are never carried
  by accent colour, shadow, star, or glyph alone; the chosen
  or advised option reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical strategy values stay one token
  isolated in `<bdi>` under Q4, subject and criteria words
  stay with them, and no mirroring reverses advised and
  applied, Iran and foreign, or current and suggested. Fixed
  agent order under D4 is never re-sorted by a strategy.
- **Strategies keep their identity and actions.** Each
  strategy names its subject in words, its criteria and
  effect are stated beside it and never by colour or glyph
  alone, and any action inside or beside a strategy is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No strategy option, criterion, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A strategy wraps with
  its surface without clipping subject, criteria, effect, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating strategy
  is a named variant with a keyboard-reachable path to the
  full criteria, never an omitted tag alone. In
  forced-colors, strategy identity and selection survive in
  system colours and words; under reduced-motion, strategy
  changes still without moving content or implying a change
  that did not happen.

## 4. Proposal gate

Every strategy change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a setting, or direct labelling cannot carry the
meaning as well; the strategy identity, criteria, eligibility,
effect, and decision semantics as published by Backend,
including what evidence each recommendation rests on and when
it takes effect; the variant and its control pattern and
advice/decision/default rule; the surfaces and sections
affected; the strategy and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; strategy wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not queued. Repurposing a strategy to fake evidence, hide a
pending change, or carry state is forbidden. No data,
criterion, or effect is invented here; an unproven strategy
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Strategy proof, every change

Proof is per surface, never per strategy in isolation, in FA
and EN, light and dark.

- Every strategy actually takes effect with its declared
  variant and semantics: the declared subject, criteria, and
  effect are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The strategy is announced with its subject and criteria;
  advice, decision, and default read in words, and empty,
  loading, and failed states are named, never a stale
  recommendation, a bare dash, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  advised/applied or current/suggested pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, criterion,
  effect, or action is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and selection read from words beside the
  strategy; removing colour and chip styling loses no
  information.
- Focus survives update and re-render; strategy controls are
  reachable by keyboard with effect announced, and a strategy
  change never strands focus or removes its value.
- In forced-colors, no identity or selection signal was
  secretly carried by colour or tint; under reduced-motion,
  strategy transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never strategy acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared strategy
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
  of 62 keys are wired today. Strategy state and empty text
  follow the same rule; no strategy or criteria word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Strategies inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No strategy change waives either gate; a
  destructive strategy-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no strategy labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection strategy pattern is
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
one strategy score. A strategy change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 effect,
selection, and identity in words, C4 strategies,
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
strategies and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
strategies are rebuilt per surface as baked "(recommended)"
labels, advice with no apply action and a swallowed failure,
a board that strips recommendations beside a dead title-only
star, contradictory default/suggested engine marks,
unexplained preset meters and superlatives, a silent preset
swap, three failover commitments under one word, and
suggested values written into inputs without provenance, with
unknown, loading, and failed collapsed into bare dashes and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| STR1 | Manager verdict adopting this strategy process | Manager, UI/UX |
| STR2 | One strategy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| STR3 | Criteria, eligibility, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| STR4 | Subject identity, strategy, and effect in words, never a bare label | Frontend #1, QA |
| STR5 | Empty, loading, and failed strategy states named | Frontend #2, Backend |
| STR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| STR7 | One control pattern per variant, selection state, focus survival | Frontend #1, QA |
| STR8 | Strategy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| STR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next automatic-selection, advice,
failover, allocation, preset, or suggested-value change so
variant, criteria, identity, and selection apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
