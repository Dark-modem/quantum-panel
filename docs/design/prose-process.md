# Prose process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (prose presentation, measure,
leading, alignment, wrapping, accessible reading order, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every run of reading text — page and card prose, hints and
help text, descriptions under headings, empty and error
explanations, confirmation consequences, wizard guidance, and
long values embedded in sentences — and how each block is
measured, spaced, aligned, and wrapped. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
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
| Prose presentation, text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared prose treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a state, action, or consequence means; UI/UX states how its
words are laid out and read. Neither may invent the other's
half: prose never creates a status, threshold, or priority
Backend did not publish, and no meaning is derived from a
local wording guess.

## 2. Prose on merged `dev` today

No prose component ships: the word `prose` appears nowhere in
the ten panel files, and reading text is rebuilt per surface.
Paragraph markup is only part of it — 89 `<p>` elements in
`index.html` and about 140 more injected from scripts — while
much explanatory text lives in hint, description, note, and
sub classes with local names (`.qs-hint`, `.ent-help`,
`.mtb-help-text`, `.ctun-desc`, `.kpi-sub`, `.topo-lg-hint`
and dozens of siblings in `enterprise.css`), each deciding
its own size, colour, and spacing. The same kind of guidance
therefore reads at a different weight in each section, and a
new hint copies whichever neighbour it was pasted from.

Measure is mostly undeclared. The page column caps at
`--ent-w-page: 1180px` (`tokens.css:461`;
`index.html:155`), far wider than a readable line, and only
isolated blocks cap themselves in characters — the empty
state at `max-width: 46ch` (`enterprise.css:238`) is the
exception, not the family rule. Card, dialog, and drawer
prose simply fills its container, so line length is an
accident of the surface, longest exactly where the text is
most consequential, in confirmations and wizard guidance.

Leading drifts the same way. Tokens declare a scale —
`--lh-body: 1.5`, `--lh-small: 1.45`, `--lh-caption: 1.4`
with heading steps (`tokens.css:33-58`) applied at the root
(`tokens.css:192-194`) — but literal `line-height` values
compete everywhere: 1, 1.1, 1.15, 1.2, 1.4, 1.45, 1.5, 1.55,
1.6, 1.7, 1.9 and fixed 18px/28px all appear, some with
`!important`, so identical hint text breathes differently
per surface. Alignment is likewise local: `text-align: start`
appears 25 times and `center` 15, but physical `left` and
`right` still appear, and centred prose blocks sit beside
start-aligned ones with no declared reason. `hyphens`
appears nowhere, while wrapping is decided per rule —
`white-space: nowrap` 53 times and ellipsis truncation 24
times in CSS — so a long Latin value inside FA prose may
wrap, truncate, or force overflow depending on its surface.
`forced-colors` appears nowhere in the ten panel files, so
muted hint colour has no system-colour survival story.

## 3. The prose contract

- **Prose must earn its length.** Reading text is used only
  for real, Backend-published content and a manager verdict
  records why a label, value, or structured row would show
  it worse. Prose never creates a status, severity,
  threshold, or priority Backend did not publish, never
  buries the operative fact below the fold of a paragraph,
  and is never the only carrier of operational state when a
  named state word exists. Inventing a hint dialect per
  section is forbidden.
- **One family, named variants.** A prose block is exactly
  one of: page prose (introductory reading text); card
  description (one or two lines under a heading); hint or
  help text (guidance beside a control); state explanation
  (empty, error, or stale wording); consequence text (what
  a confirmation will do); or embedded value (a long Latin
  identifier, address, or number inside a sentence). Each
  variant has one class or utility, defined once, with its
  size, leading, and colour stated in the same rule from
  the type tokens. A size or leading outside the scale is a
  recorded exception, never a local literal.
- **Measure is declared.** Every variant states its maximum
  line length in `ch` from the family scale; prose never
  fills a wide container by default. The cap holds at
  1440/1024/768/375 and 200% zoom, narrows with the
  container, and never forces page horizontal scroll or
  hides data to fit.
- **Leading and rhythm come from tokens.** Body, small, and
  caption prose use `--lh-body`, `--lh-small`, and
  `--lh-caption`; paragraph spacing comes from the spacing
  scale, owned by the prose block, never by child margins
  that double the gap. Literal leading and `!important`
  overrides are retired dialect by dialect.
- **Alignment is logical and declared.** Prose aligns to
  `start` in FA/RTL and EN/LTR; centred prose is a named
  variant for short state blocks only, never for running
  text, forms, or consequences. Physical `left`/`right`
  alignment in prose is forbidden; direction exceptions
  for code, addresses, and versions are isolated, named in
  the accessible name, and never flip the surrounding
  sentence.
- **Wrapping never loses words.** Long values wrap or break
  by a declared rule (`overflow-wrap` on the variant, not
  per surface); truncation with ellipsis is allowed only
  where the full text is reachable by a named action, and
  never on consequence, error, or state text. `nowrap` is
  reserved for short labels and values whose full form fits
  at every acceptance width. Latin identifiers and numbers
  inside FA prose stay isolated in `<bdi>` under Q4, and
  FA text inside EN prose is isolated the same way.
- **Reading order is the visual order.** Headings, prose,
  and the control they describe are announced in the order
  they are seen, in both languages; hint text is associated
  with its control, not merely placed near it. With no
  pointer at all, prose adds no tab stop, focus is never
  clipped by a prose block, and interactive elements inside
  prose keep the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). In
  forced-colors, muted prose survives in system colours;
  under reduced-motion, prose never animates in a way that
  delays reading state.

## 4. Proposal gate

Every prose change is one record naming: the change class
(add, re-variant, re-measure, re-lead, re-align, re-wrap,
remove); why a label or structured row cannot show the
content as well; the meaning as published by Backend,
including what the text must and must not claim; the variant
and its measure; the surfaces and sections affected; the
prose-block denominator counted on merged `dev` before the
change, script-injected markup included; the exact FA and EN
text from the one copy system; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
prose to fake a status or priority is forbidden. No meaning,
grouping, or eligibility is invented here; unproven prose
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Prose proof, every change

Proof is per surface, never per block in isolation, in FA
and EN, light and dark.

- Every block actually takes effect at its declared variant,
  measure, and leading: the family rule applies at that
  call site, verified in the rendered layout, not assumed
  from the class name.
- Lines stay within measure at 1440/1024/768/375 and 200%
  zoom; no block overflows its container, truncates
  consequence or state text, or forces page horizontal
  scroll.
- The operative fact is readable first; removing decorative
  prose loses no state, and unknown or stale state is named
  in words under D3/D12/Q1, never implied by tone.
- FA/RTL and EN/LTR read in the same order with the same
  meaning; Latin values stay isolated in `<bdi>` and no
  sentence flips around them.
- With no pointer at all, hints are announced with their
  control, prose adds no tab stop, and focus stays visible
  and unclipped.
- In forced-colors, no meaning was secretly carried by muted
  colour; under reduced-motion, state text appears without
  animation delay.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never prose acceptance, and code reading alone never
passes a measure, wrapping, or reading-order item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, measure, and text before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared prose
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, measure, text, and parity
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
  of 62 keys are wired today. Prose follows the same rule; no
  sentence is baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Prose inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No prose change waives either gate; consequence
  text still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no prose labels anything
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection prose pattern is introduced under D1.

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
one prose score. A prose change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 measure declared,
C4 leading and rhythm from tokens, C5 logical alignment and
wrapping without loss, C6 keyboard, touch, RTL, and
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
the only pass; family and variants, measure, leading,
alignment and wrapping, and keyboard/touch/RTL/forced-colors
are partial because no prose component ships, hint and
description dialects are named per surface, the page measure
is 1180px with only isolated `ch` caps, literal leading
values compete with the token scale, physical alignment and
per-rule wrapping still appear, and no forced-colors layer
exists, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TXP1 | Manager verdict adopting this prose process | Manager, UI/UX |
| TXP2 | One prose family, named variants; retire dialects | Frontend #1, UI/UX |
| TXP3 | Measure declared per variant in `ch` | Frontend #1, Backend |
| TXP4 | Leading and rhythm from tokens only | Frontend #1, QA |
| TXP5 | Logical alignment; centred prose named only | Frontend #2, Backend |
| TXP6 | Wrapping without loss; truncation reachable | Frontend #2, UI/UX |
| TXP7 | Hints associated with their control in FA/EN | Frontend #1, QA |
| TXP8 | State prose from the one copy system | UI/UX, Frontend #2 |
| TXP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TXP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next hint, description, state
explanation, or consequence-text change so variant, measure,
leading, alignment, and wrapping apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
