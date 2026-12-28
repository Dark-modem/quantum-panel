# Count process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (count presentation, naming,
count variants, denominator and plural presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every tally shown to an operator — population and online
totals, filtered and visible subsets, attention and
notification counts, position and step counts, finding and
score tallies, and pool and capacity counts.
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
| Count presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared count treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Membership, eligibility, denominator and threshold semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each count enumerates, who is eligible, and its denominator;
UI/UX states how that tally is presented, named, and reached.
Neither may invent the other's half: a count never states a
population, subset, or freshness Backend did not publish, and
no stale, online, or offline rule is derived from a displayed
tally or a local guess.

## 2. Counts on merged `dev` today

No count component ships, and tally meaning is rebuilt per
surface in competing dialects. The word `count` appears 447
times in the nine panel files checked, `-count` 32 times as a
local class dialect, and `.length` 677 times, while
`aria-setsize`, `aria-posinset`, and the word `denominator`
appear nowhere; membership, position, and the whole a subset
belongs to are carried only by adjacency and styling.

The commonest dialect is a bare number in a badge. The
tunnels count badge starts as a bare dash
(`index.html:1773`) and is filled with the visible-row length
or the same dash when that length is zero
(`app.js:2138-2139`), so a measured zero, an empty filter,
and an unknown population are indistinguishable, and no noun,
denominator, or filtered-versus-total word says what was
counted. The topology tunnel count is the same badge-and-dash
dialect (`index.html:1756`, `topology.js:1331`), and the
benchmark history count likewise (`index.html:3119`,
`app.js:9921`). The fleet donut centre stacks an online count
over a total, both starting as bare dashes with no words
(`index.html:1626`), so the denominator exists only as the
smaller number under the larger one.

Attention counts hide or speak locally. The notification
badge ships hidden and empty (`index.html:1549`,
`app.js:12284`), the issues filter count ships hidden inside
its button (`index.html:3501`, `app.js:8976`), and the error
count is an English-only suffix, `recorded`, appended to a
bare length, vanishing entirely at zero (`app.js:4685`).
Plural handling is local too: attention strings bake the
English `(s)` into the sentence (`app.js:1092`,
`topology.js:572`), a port count picks English singular or
plural per call site (`app.js:2363-2365`), a repeated error
is a multiplication glyph beside a badge (`app.js:4675`),
while a doctor finding count does singular and plural
properly in words (`app.js:8316`) — one tally, four grammars.

Formatting and geometry drift. `toLocaleString` appears 13
times and `Intl.NumberFormat` once, so grouping is a call-site
accident; tabular figures are declared class by class (71
mentions) rather than once for a family; a peer count is a
20px disc (`index.html:597`) and a filter count an 18px pill
at the 12px floor (`index.html:1005`), while a doctor score
states its denominator as a bare `/100` suffix
(`index.html:2957`). `title=` appears 113 times, so a count's
meaning can live only on hover, and `forced-colors` appears
nowhere in the panel files, so a count whose urgency rests on
badge colour has no system-colour survival story.

## 3. The count contract

- **A count must earn its tally.** A count is presented only
  when it enumerates a real, Backend-published population and
  a manager verdict records why that variant, rather than a
  state word or a list, carries the meaning. A count never
  creates membership, eligibility, or freshness Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  count alone. Inventing a count dialect per section is
  forbidden; no bulk-selection count pattern is introduced
  under D1.
- **One family, named variants, declared semantics.** A count
  is exactly one of: population (the whole eligible set);
  subset (filtered, visible, or online members of a named
  whole); attention (items needing action, with the action
  reachable); position (step or item index inside a named
  sequence); score (findings or points against a declared
  maximum); or capacity (pool or limit usage against its
  ceiling). Each variant states its membership, denominator,
  and plural rule in the same declaration and is never a
  second badge in count clothing.
- **Identity and denominator are stated in words, never a
  bare number.** Every count names what it enumerates in FA
  and EN where the surface does not already name it
  ("3 of 12 tunnels", "2 need attention"), a subset always
  states its whole, and the number only reinforces the word.
  A count is never baked into markup in one language only,
  never an English `(s)`, and `title` alone is never the
  tally.
- **Zero, empty, and unknown are three states.** A measured
  zero is shown as zero in words only when Backend published
  an empty eligible set; an empty filter names the filter and
  the whole it emptied; an unknown or failed count is named
  in words and never a bare dash, a hidden badge, or a
  vanished line. Where the tally is loading, the surface
  keeps its named state text and never presents the previous
  count as current. State text follows the single copy system
  in section 7.
- **Plural and grouping follow one rule.** The variant
  declares its FA and EN plural forms, grouping, and digit
  presentation once, and every call site follows it; copying
  a count copies the exact published value with its noun and
  denominator, not the bare display number.
- **Attention never ticks into a claim.** An attention count
  declares what needs action, how urgent it is, and where the
  action lives in the same rule; it never implies severity or
  freshness Backend did not publish, and no tally labels a
  surface fresh, stale, online, or offline without the
  Backend/QA limit required by D3/D12/Q1.
- **Type and colour come from tokens only.** Count text is
  set from the declared token at or above the 12px floor
  (`tokens.css:57`), tabular figures align by token where
  counts compare in a column, and badge geometry comes from
  spacing tokens. Literal sizes and per-section count geometry
  are retired; urgency is never carried by shrinking below
  the floor or by badge colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the number, noun, and denominator stay
  together as one token isolated in `<bdi>` under Q4, Latin
  identifiers stay isolated, and no mirroring reverses a
  subset and its whole or a position in its sequence. Fixed
  agent order under D4 is never re-sorted by a count.
- **Counts keep their identity and actions.** Each tally
  names its subject in words, state and urgency are stated
  beside it and never by colour alone, position counts expose
  set size and position in set where the sequence is partial,
  and any action inside or beside a count is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  count action or exact tally is reachable only by hover.
- **Size and survival are declared.** A count wraps with its
  surface without clipping the number, noun, denominator, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating count is
  a named variant with a keyboard-reachable path to the full
  tally, never a hidden badge alone. In forced-colors, count
  identity survives in system colours and words; under
  reduced-motion, count updates still without moving content
  or implying a change that did not happen.

## 4. Proposal gate

Every count change is one record naming: the change class
(add, re-variant, re-noun, re-word, restyle, remove); why a
state word, a list, or direct labelling cannot carry the
meaning as well; the membership, eligibility, denominator, and
threshold semantics as published by Backend, including what
each tally enumerates; the variant and its denominator,
plural, and grouping rule; the surfaces and sections
affected; the count and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; count wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a count to fake data,
hide required tallies, or carry state is forbidden. No data,
tally, or eligibility is invented here; an unproven count
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Count proof, every change

Proof is per surface, never per count in isolation, in FA
and EN, light and dark.

- Every count actually takes effect with its declared
  variant and semantics: the declared denominator, plural,
  and grouping are present at that call site, verified in
  the rendered layout, not assumed from the formatter name.
- The tally is announced with its subject and noun; every
  subset reads in words with its denominator, and empty, loading,
  and failed states are named, never a stale tally, a bare
  dash, or a defaulted zero.
- Visual, DOM, tab, and assistive order agree in both
  directions; the number and noun stay together, and no tally
  or range is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no number, noun,
  denominator, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the tally;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; count-bearing
  controls are reachable by keyboard with effect announced,
  and an attention-count update never strands focus or removes its
  tally.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, attention count
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never count acceptance, and code reading alone
never passes a noun or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, denominator, and plural rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared count
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, noun, and parity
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
  of 62 keys are wired today. Count state and empty text
  follow the same rule; no count or noun word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Counts inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No count change waives either gate; a
  destructive count-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no count labels a
  surface fresh, stale, online, or offline from an invented
  tally, and no bulk-selection count pattern is introduced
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

Unlike denominators are never added, averaged, or turned into
one count score. A count change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 denominator,
plural, and identity in words, C4 counts,
denominators, and named states stated, C5 direction and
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
the only pass; family and semantics, denominator and
identity, counts and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because tallies
are rebuilt per surface as bare badge numbers, a wordless
donut numerator over denominator, hidden attention badges, an
English-only recorded suffix, baked `(s)` plurals, and a bare
`/100` score denominator, with zero, empty, and unknown
collapsed into one dash and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CNT1 | Manager verdict adopting this count process | Manager, UI/UX |
| CNT2 | One count family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CNT3 | Denominator, plural, and grouping declared for every variant, FA and EN | Frontend #1, Backend |
| CNT4 | Subject identity, count, and denominator in words, never a bare number | Frontend #1, QA |
| CNT5 | Empty, loading, and failed count states named | Frontend #2, Backend |
| CNT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CNT7 | One formatter per variant, tally isolation, focus survival | Frontend #1, QA |
| CNT8 | Count state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CNT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CNT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next population, subset, attention, position, score, or capacity change so variant, denominator,
identity, and plural apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
