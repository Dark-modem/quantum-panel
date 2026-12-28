# Filter chip process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (filter-chip semantics, scope and
count presentation, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a chip
narrows a list — what scope it filters, what count it states,
how its selected state is announced, and how the operator
clears it — so that a filtered list is always a declared,
counted, reversible narrowing, never a silently smaller truth.
It changes no filter behaviour, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[search, filter, toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Chip semantics, scope/count presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Chip component, pilot, toolbar wiring | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Filter dimension meaning, state truth, count truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
filter dimension means and what the true count is; UI/UX states
how the chip names that scope, shows that count, and announces
selection. Neither may invent the other's half: a chip never
filters on a state Backend does not publish, and a published
state is never reachable only through an unlabelled chip.

## 2. Filter chips on merged `dev` today

Filter chips ship in at least four dialects, and the same pill
silhouette also carries static labels, so an operator cannot
tell by shape alone what is a control. The most copied dialect
is `.mtb-eng-chip`: engine-state and tunnel-state chips in the
agent detail (`meshtabs.js:3213`, `3216`), core-state chips in
cores (`app.js:12998`), and tunnel-state chips in the topology
detail (`topology.js:1522`) are the same class built four
times. None of the four carries `aria-pressed`, none sits in a
labelled `role="group"`, and selection is the `.on` class and
colour alone (`enterprise.css:2977-2980`), so assistive
technology hears four ordinary buttons and no selected state.
Each chip also leads with a coloured dot whose colour is set
inline (`meshtabs.js:3150-3164`): `disabled` and `unknown`
share the same `--mu` dot, so the two states an operator most
needs to tell apart are the two the dot cannot separate. The
fixed chip list renders whether or not any row matches, and no
chip states how many rows it would show.

Two dialects do it properly, and both are local. The ctunnel
layer chips (`app.js:13390-13392`) sit in a labelled group,
carry `aria-pressed`, state a count in the chip, and never
render a layer with no rows, so there is no dead-end chip; the
tunnel-method layer chips (`meshtabs.js:2028-2032`) repeat the
same pattern with counts. But the second is styled from an
injected string inside the script with frozen hex fallbacks —
`background:var(--ac, #38bdf8)` (`meshtabs.js:658-661`) — so
its selected colour can drift from the token layer and from
every accent preset. The architecture chips
(`app.js:14040`) also carry `aria-pressed` in a labelled group,
but they are a form selection, not a list filter, wearing the
same clothes. The expiry-day chips (`meshtabs.js:2420`) are
again class-only. Every one of these groups is single-select —
exactly one chip is ever `.on`, with an `All` chip as the
implicit clear — yet none declares that model: `aria-pressed`
announces independent toggles where the behaviour is one-of-
many, and the class-only groups announce nothing at all.

Scope and count are where the dialects diverge most. Only the
layer chips state a count; the state chips state none, and no
section announces a visible "N of M" result count when a chip
narrows the list, so a filtered list and a short list look
identical. A chip also never acts alone: cores combines its
chips with a search box (`app.js:12999-13010`), and the
ctunnel surface combines layer chips with search and five
selects (`app.js:13394-13408`), but only that one surface
offers a named "Clear filters" action, in the toolbar and in
its empty state (`app.js:13407`, `13431`). Everywhere else the
only way back is noticing the `All` chip, and clearing the
search does not clear the chip or the reverse, with nothing
stating which narrowing is still active. Filter state lives
in page memory only, so a refresh or a shared link silently
returns the unfiltered list. Geometry is uneven too: the base
chip is `padding:5px` with no minimum height
(`enterprise.css:2977`), the cores override reaches 34px
(`enterprise.css:1983`), the layer chips reach 36px and 32px
(`enterprise.css:2572`, `meshtabs.js:659`), and on phones the
agent chips compact further inside a nowrap row whose
scrollbar is deliberately hidden
(`enterprise.css:1822-1824`), so chips can sit off-screen
with no visible cue. Static labels share the silhouette —
`.eng-verchip` and `.eng-repo-chip`
(`enterprise.css:2018`, `2098`) — and `forced-colors` appears
nowhere in the panel files, so a selected state carried by
colour has no system-colour fallback.

## 3. The filter chip contract

1. **One chip component, named variants.** Every filter chip
   is the same component in a labelled group that names the
   dimension being filtered ("Filter by state", "Filter by
   layer"). Static label chips are a different, named variant
   that never looks pressable. A new dialect class is
   migration debt, not a pattern, and chip styling lives in
   the token layer, never in an injected script string with
   hex fallbacks.
2. **Selection model is declared and announced.** A
   single-select group uses one-of-many semantics — a named
   group in which exactly one chip is selected and that state
   is programmatically exposed — and a multi-select group,
   if a section ever needs one, uses pressed toggles with a
   stated combination rule. Class-and-colour selection is
   forbidden. The `All` chip is labelled as the unfiltered
   scope, not as one more state.
3. **Scope is named before it is applied.** Each chip group
   declares which list it narrows and which dimension it
   filters, in its group label. When chips combine with
   search or selects, the active narrowings are jointly
   visible: the operator can always answer "why is this list
   this short" from the toolbar alone, without opening
   anything.
4. **Count is stated and honest.** Every chip states how many
   rows it would show, computed from the same truth as the
   list, and the list states its visible "N of M" count,
   announced once per change. A chip with zero matches is
   either not rendered or rendered disabled with its zero
   count — never a live dead end. Unknown is never counted
   as zero and never folded into another state's count; a
   state Backend has not read keeps its own honest chip or
   none, by declared rule.
5. **Clearing is one named action.** Every filtered surface
   offers "Clear filters" that resets chips, search, and
   selects together, appears in the filtered-empty state,
   and returns focus predictably. Clearing one narrowing
   never silently clears or keeps another; what remains
   active after any clear is visible in the toolbar.
6. **State meaning is Backend's, presentation is UI/UX's.**
   Chip labels use the published state vocabulary, the same
   word as the badge in the row; a dot, if kept, is a third
   cue after the word and the selected state, never the only
   difference between two states. No chip invents a state,
   merges two states, or renames one for brevity.
7. **Keyboard and geometry floors.** Chips are real buttons
   in one tab sequence per group with arrow-key movement
   declared, visible focus, and the 32px fine-pointer and
   44px touch floors in every section and at every width.
   A chip row that must scroll shows a visible scroll cue;
   a hidden scrollbar over filter controls is forbidden.
   At 1440/1024/768/375 and 200% zoom no chip is clipped,
   overlapped, or reachable only by an undiscoverable
   gesture, and the page never scrolls horizontally.
8. **Persistence is declared.** Filter state is either
   session-only and resets visibly, or carried in the URL
   under the deep-link grammar so a shared link reproduces
   the same narrowed list; it is never half-persisted, and
   a stale chip value in a link resolves to the unfiltered
   scope with a stated notice, not to an empty list.
9. **Copy from the single system.** Dimension names, chip
   labels, counts, clear text, and the filtered-empty text
   come from the single copy system in FA and EN; the same
   state carries the same label on the chip, in the row
   badge, and in the empty state. Technical values inside a
   chip are bidi-isolated so a Latin layer name inside a
   Persian label reads in the right order.
10. **Appearance survives every variant.** Selected and
    unselected chips are tokenised in both themes and every
    accent preset with contrast proven on the rendered pair,
    selection never rests on colour alone, `forced-colors`
    renders border, selected state, and focus in system
    colours with `Highlight` focus, and reduced motion
    removes chip animation without removing the count
    announcement. RTL mirrors the chip row and reverses no
    filter meaning.

## 4. Proposal gate

A new chip group, a new chip in an existing group, or a change
of selection model is proposed only with: the dimension and
its Backend owner, including what each value means and how
unknown is counted; the declared scope — which list, combined
with which search and selects, under what combination rule;
the count source and its behaviour while data is loading,
stale, or partially read; the clear behaviour and the
filtered-empty text; the persistence choice; and the declared
call-site denominator it migrates, so dialect classes fall
instead of rising. A proposal that cannot name its dimension's
owner or its zero-count behaviour is not ready, and no chip
is approved on a screenshot alone.

## 5. Scope and count proof, every change

Every chip change proves, with keyboard alone: reach the
group, hear its dimension name and the selected chip, move
and select, and read the announced "N of M" matching the rows
shown. The same proof checks each chip's stated count against
the list it produces, a zero-match chip that cannot strand
the operator, search plus chip together with both narrowings
visible, one "Clear filters" restoring the full list from
both the toolbar and the filtered-empty state, and unknown
rows counted honestly rather than as zero or as another
state. The proof runs at 375px and 200% zoom, where every
chip stays reachable with a visible cue, and in FA/RTL and
EN/LTR, both themes, and forced-colors, where selection
survives without colour. It names the denominator it moves; a
green CI run is not scope or count proof.

## 6. Migration and verification

Migration converges the dialects onto the one component in
declared order: the four `.mtb-eng-chip` builders first,
because they are the most copied and announce no selection;
then the injected `.tu-mchip` styling into the token layer;
then the day chips; the ctunnel layer chips are the pattern
the others converge on. Each step declares its call-site
denominator before it starts, never silently shrinks it, and
proves non-use of a retired dialect by scripted search on the
merged tree before removal. Verification is the section 5
proof per surface plus re-measurement on the search/filter
denominator; closing an item requires merged evidence, not a
pending pull request.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Chip labels are state text and follow the same rule; a
  shortened chip synonym for a state is migration debt, not a
  pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Chips inside that drawer follow this same
  contract; until it lands, page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A chip group that
  re-renders its list through a busy state nobody can announce
  inherits that wound and is not accepted while it stands.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no chip filters by an invented age,
  and filtering never becomes bulk selection or reordering.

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
chip score. A chip change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one chip component over named variants,
C3 declared selection model, announced to AT,
C4 scope named, active narrowings jointly visible,
C5 honest per-chip and N-of-M counts, unknown never zero,
C6 one named clear, keyboard-complete, 32/44 floors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-component variants, declared selection, named
scope, honest counts, and one named clear are partial because
four dialects ship — the four class-only `.mtb-eng-chip`
builders announcing no selection and stating no count, the
correct ctunnel and method layer chips with labelled groups,
`aria-pressed`, and counts but one styled from an injected
script string with hex fallbacks, single-select behaviour
announced as independent toggles or not at all, `disabled` and
`unknown` sharing one dot colour, only one surface offering
"Clear filters", no section announcing N of M, and a phone
chip row scrolling behind a hidden scrollbar — while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FCH1 | Manager verdict adopting this filter chip process | Manager, UI/UX |
| FCH2 | One chip component, named filter and static variants | Frontend #1, QA |
| FCH3 | Declared selection semantics on every chip group | Frontend #1, QA |
| FCH4 | Per-chip counts and announced N-of-M result count | Frontend #2, Backend |
| FCH5 | One named Clear filters on every filtered surface | Frontend #2, QA |
| FCH6 | Retire the four `.mtb-eng-chip` dialect builders | Frontend #2, QA |
| FCH7 | Move injected chip styling into the token layer | Frontend #1, UI/UX |
| FCH8 | Declared filter persistence, honest stale-value restore | Frontend #1, QA |
| FCH9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FCH10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next filter, toolbar, or list change so scope,
count, and clearing apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
