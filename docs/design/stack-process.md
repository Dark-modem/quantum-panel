# Stack process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (vertical-stack presentation,
naming, gap, alignment, order, responsive collapse, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that arranges real content in one vertical
column — page and card stacks, form and label stacks, action
stacks, responsive one-column collapse, and stacked table
rows — and how order, gap, and alignment are declared. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Stack presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared stack treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and reading order semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists, how it is grouped, and what sequence means;
UI/UX states how that sequence is stacked. Neither may invent
the other's half: presentation never reorders, groups, or
promotes content Backend did not publish, and no order or
eligibility rule is derived from a gap, an alignment, or a
local guess.

## 2. Stacks on merged `dev` today

No stack component ships, and the word itself names unrelated
things. Vertical arrangement is rebuilt per surface:
`flex-direction: column` appears 85 times in
`enterprise.css`, 27 times inline in `index.html`, 19 times
injected from `meshtabs.js`, 7 times in `quantum-mesh.css`,
and twice in `base.css`, while one-column grid does the same
job elsewhere. The only general utility is
`.u-flex-col-gap14` (`base.css:142`), used twice
(`index.html:2619`, `2686`) with a literal 14px gap and an
extra top margin at both call sites; a second utility,
`.u-col` (`index.html:1229`), sets direction with
`!important` but no display or gap, so it stacks only where
another rule already made the element flex. Named stacks are
local dialects: `.xr-stack` is a grid with a 14px gap
(`enterprise.css:1015`; `index.html:1931`, `app.js:6938`,
`6970`), `.topo-server-stack` is a flex column with a 6px gap
(`enterprise.css:1939`; `topology.js:1473`), and `.ug-stack`
is not a content stack at all but a chart bar using
`column-reverse` (`enterprise.css:912`). The remaining
"stack" vocabulary is the network stack, an icon, and error
stack traces, so a reader cannot tell which rule governs a
new column.

Gap and alignment disagree the same way. A spacing scale
exists — `--sp-1`, `--sp-2`, `--sp-3`, `--sp-4`, `--sp-5`,
`--sp-6`, `--sp-8`, and `--sp-12`, 4px to 48px
(`tokens.css:66-73`) — but across the stylesheets literal
pixel gaps outnumber token gaps roughly three to one,
including off-scale 2px, 5px, 6px, 10px, and 14px values,
and the utility layer hard-codes its own gap and margin
ladders (`base.css:120-142`; `index.html:1235-1238`) instead
of referencing the tokens. Children also carry their own top
and bottom margins in hundreds of rules, so the visible
distance between two stacked items is often gap plus margin,
declared in two places. Alignment is per-rule accident:
stretch, start, centre, and end all appear, long values rely
on scattered `min-width: 0` repairs, and no stack states
whether children fill the column, hug the inline start, or
centre — or what a long Latin identifier does inside an
FA/RTL column.

Order and collapse are where the dialects can mislead.
Visual order is changed without changing DOM order:
`#kpiHealth` is pulled first on phones with `order: -1`
(`enterprise.css:1848`), topology stat label and value carry
competing `order` values from two shell generations
(`enterprise.css:1756-1757` versus `1768-1769`), and the
chart stack reverses its segments (`enterprise.css:912`), so
what the eye reads first is not always what keyboard and
assistive technology reach first. Responsive stacking is
likewise local: benchmark cards collapse to one column at
700px with full-width 44px actions
(`enterprise.css:2538-2545`), tunnel actions stack at 900px
(`enterprise.css:1198`), and the error table becomes stacked
blocks at 640px, hiding the header and restating each label
from `data-label` (`enterprise.css:482-486`;
`app.js:4686-4690`) — honest labelling, but the only table
that does it, with English labels baked into the markup.
`forced-colors` appears nowhere in the ten panel files, so a
stack whose grouping is carried by a border, background, or
segment colour has no system-colour survival story.

## 3. The stack contract

- **A stack must earn its place.** One vertical column is
  allowed only for real, Backend-published content whose
  sequence means something, and a manager verdict records
  why a row, grid, table, list, or disclosure would show it
  worse. A stack never creates grouping, priority, or order
  Backend did not publish, never hides required content
  below an unlabelled fold, and never substitutes for a
  heading, label, or empty state. Inventing a stack dialect
  per section, or borrowing a card, list, or table class as
  one, is forbidden.
- **One family, named variants.** A stack is exactly one
  of: page stack (sections in reading order); card stack
  (grouped blocks in one column); form stack (label, field,
  hint, error in that order); action stack (full-width
  actions in declared priority); or responsive stack (a row
  or grid that collapses to one column at a named width).
  Each variant has one class or utility, defined once, with
  its gap and alignment in the same rule — never a direction
  utility that silently needs a second class to work, and
  never a chart, table, or network-stack name reused for
  content.
- **Gap comes from the scale, once.** Every stack gap uses
  a `--sp-*` token; literal and off-scale gaps are retired,
  the utility ladders reference the same tokens, and
  children of a stack carry no top or bottom margin that
  adds to the gap. A size the scale cannot express is a
  token proposal with a verdict, never a local literal.
  Density changes move the token, not each call site, and
  loading, empty, and error states keep the declared gap so
  content does not jump when data arrives.
- **Alignment is declared.** Every stack states whether
  children stretch, hug the inline start, or centre, and
  what a long value does: wrap, truncate with the full
  value reachable, or scroll inside its own region. No
  child widens the column, clips a neighbour, or pushes an
  action off-surface; `min-width: 0` and its block-axis
  equivalent are part of the variant, not per-surface
  repairs. Latin identifiers and numbers stay isolated in
  `<bdi>` under Q4 so an FA/RTL column never reorders them.
- **Visual order is reading order.** DOM order, visual
  order, tab order, and assistive-technology order agree in
  every stack, at every width. `order`, `column-reverse`,
  and negative margins never promote, demote, or swap
  content; where phones need a different first item, the
  DOM is restructured or the manager verdict records the
  semantic order Backend publishes, and keyboard focus
  follows the same sequence the eye sees. Fixed agent order
  under D4 is never restacked into a new sequence.
- **Collapse is declared, never accidental.** Every
  responsive stack states its collapse width, what wraps
  or truncates first, and the resulting action geometry at
  1440/1024/768/375 and 200% zoom. Collapsed actions keep
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`), no data is
  hidden to make the column fit, and there is no page
  horizontal scroll. A stacked table restates every column
  label in words in FA and EN, keeps row identity first,
  and never drops a header without its replacement.
- **Grouping is stated in words.** A stack is layout, not
  meaning: headings, labels, or landmarks say what belongs
  together and what comes first, and removing the stack
  styling loses no information, only arrangement. Space,
  borders, and background alone never encode status,
  freshness, or severity; unknown or stale content is named
  in words under D3/D12/Q1, never stacked apart to imply it.
- **Keyboard, touch, and direction agree.** With no pointer
  at all, every stacked action is reachable in logical
  order with visible focus the gap never clips, and the
  stack adds no tab stop or announcement of its own.
  FA/RTL and EN/LTR mirror by logical properties only;
  physical left/right alignment inside a stack is
  forbidden. In forced-colors, grouping survives in system
  colours and words; under reduced-motion, any collapse
  transition stills without moving content.

## 4. Proposal gate

Every stack change is one record naming: the change class
(add, re-variant, re-gap, re-align, re-order, re-collapse,
restyle, remove); why a row, grid, table, list, or disclosure
cannot show the content as well; the grouping and sequence as
published by Backend, including what first position means;
the variant; the surfaces and sections affected; the stack
and call-site denominator counted on merged `dev` before the
change, script-injected columns included; gap token and
alignment; collapse width and action geometry; order
behaviour for keyboard and assistive technology; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
stack to hide required content, fake priority, or carry state
is forbidden. No grouping, sequence, or eligibility is
invented here; an unproven stack stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Stack proof, every change

Proof is per surface, never per stack in isolation, in FA
and EN, light and dark.

- Every stack on the surface actually takes effect: its
  variant rule applies at that call site, verified in the
  rendered layout, not assumed from the class name.
- With no pointer at all, every stacked action is reachable
  in the order the eye sees, focus is visible and
  unclipped, and the stack adds no tab stop or announcement.
- Removing the stack styling loses no information; grouping
  and sequence still read from headings and labels in words.
- At 1440/1024/768/375 and 200% zoom, collapse happens at
  the declared width, actions keep the 32/44 floors, no
  data is hidden, and no page horizontal scroll appears.
- FA/RTL and EN/LTR mirror by logical properties; visual,
  DOM, tab, and assistive-technology order agree in both,
  including on phones.
- Every gap resolves to a `--sp-*` token, no child margin
  adds to it, and no literal or off-scale gap remains.
- A stacked table restates every label in FA and EN words
  and keeps row identity first at the collapse width.
- In forced-colors, no grouping or state signal was
  secretly carried by border, background, or segment colour;
  under reduced-motion, collapse stills without moving
  content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never stack acceptance, and code reading alone never
passes an order or collapse item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected columns included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, gap token, alignment, and collapse effect before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared stack
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, token, order, and collapse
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
  of 62 keys are wired today. Stack headings and restated
  table labels follow the same rule; no label is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Stacks inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No stack change waives either gate; a stacked
  destructive action still confirms with focus on Cancel, and
  a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is stacked or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection stack pattern is introduced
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
one stack score. A stack change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 gap from the token
scale with no child-margin addition, C4 alignment and long
values declared, C5 visual order equals reading order, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, token gap, alignment, order, and
keyboard/touch/RTL/forced-colors are partial because vertical
columns are rebuilt per surface in flex, grid, utility, and
local named dialects, literal off-scale gaps outnumber token
gaps and child margins add to them, alignment and long-value
behaviour are declared nowhere, visual order is changed by
`order` and `column-reverse` without changing DOM order, and
no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| VST1 | Manager verdict adopting this stack process | Manager, UI/UX |
| VST2 | One stack family with named variants; retire local dialects | Frontend #1, UI/UX |
| VST3 | Gaps from `--sp-*` tokens; no child-margin addition | Frontend #1, Backend |
| VST4 | Alignment and long-value behaviour declared | Frontend #1, QA |
| VST5 | Visual order equals DOM, tab, and AT order | Frontend #2, Backend |
| VST6 | Collapse width and action geometry declared | Frontend #2, UI/UX |
| VST7 | Stacked-table labels restated in FA/EN words | Frontend #1, QA |
| VST8 | Stack headings and labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| VST9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| VST10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next vertical stack, one-column
collapse, action stack, or stacked-table change so variant,
gap, alignment, and order apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
