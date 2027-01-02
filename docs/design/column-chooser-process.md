# Column chooser process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (column presentation, defaults,
chooser semantics, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how an operator
chooses which table or grid columns are visible, how that choice
persists, and how it stays separate from responsive layout, so
that a hidden column is always a declared choice the operator can
see, undo, and trust — never data silently removed by a width, a
stale preference, or a stylesheet. It changes no column
behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[table](table-standard.md),
[responsive layout](responsive-layout-standard.md),
[search, filter, toolbar](search-filter-toolbar-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[form and validation](form-validation-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Column defaults, chooser semantics, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Chooser component, pilot, persistence wiring | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Field meaning, availability, sensitivity, export truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
field means, whether it exists, and whether it is sensitive;
UI/UX states whether it is a column, what its default visibility
is, and how the operator changes that. Neither may invent the
other's half: a chooser never offers a field Backend does not
publish, and a published field is never hidden by a default
nobody declared.

## 2. Column visibility on merged `dev` today

No column chooser ships. The word column names layout, not a
choice: across the ten panel files it appears in grid tracks,
flex direction, and comments, and no chooser, column-visibility
control, `colgroup`, or `<col>` element exists anywhere. What
ships instead is three separate ways for a column to disappear,
none of them the operator's decision, and no way for the
operator to bring one back.

The first is a utility class with a misleading name. `.hide-sm`
is removed at `max-width: 1200px` (`quantum-mesh.css:277`) —
not a small screen but a wide one — and the legacy agents table
marks role, topologies, and last-seen with it in both header and
cells (`mesh.js:793-809`), so below 1200px those three fields
are gone with no indicator, no count of what is hidden, and no
control that restores them. The second is positional: at
`max-width: 560px` the same table hides columns by
`nth-child(4)`, `nth-child(7)`, and `nth-child(8)`
(`quantum-mesh.css:286-290`) — datacenter, CPU, and memory —
while the comment above the rule still claims CPU and memory
stay, so the documented intent and the shipped behaviour already
disagree, and any future column inserted into that table silently
changes which fields vanish. Together the two rules leave only
state, agent, and engines on a phone, chosen by stylesheet, not
by the operator, and indistinguishable from data that does not
exist.

The grid dialects hide differently again. The tunnels grid
removes its header and the engine and ports cells at
`max-width: 900px` and reflows the rest into named areas
(`enterprise.css:1245-1252`), so engine identity — the field an
operator compares tunnels by — is the first thing lost. The
topology list hides its index cell below 800px
(`enterprise.css:1645`) and below that width drops the header
row and stacks each cell under its `data-label`
(`enterprise.css:1395-1405`), which is the honest pattern, but
it is local to that one list. The benchmark results table and
the legacy tunnels table take the opposite path and keep every
column behind a 620px minimum width with internal scroll
(`enterprise.css:481`, `quantum-mesh.css:280-284`). Four
surfaces, four answers to the same question, and in three of
them the answer is removal without a trace.

The one persisted table preference that does ship is density,
and it is the precedent and the warning. Table density is a
declared device preference: stored under `quantum_dens`, applied
before first paint (`index.html:44`), labelled honestly as
"Table density" (`index.html:3378`), and toggled from settings
and the command palette (`app.js:9402-9412`). But when storage
is blocked the failure is silent — the `catch` keeps the choice
for the session and tells the operator nothing
(`app.js:9409`) — so a preference can appear saved and vanish on
reload. No column preference exists beside it, and the toolbar
that would host a chooser is itself local: `.ent-tools` is used
by exactly one surface, the errors filter (`index.html:2575`),
while the section lists each build their own search and filter
row. Table semantics underneath are thin: `scope="col"` appears
on seven headers in the whole panel and `<caption>` nowhere, so
most columns have no programmatic identity a chooser could name,
toggle, or announce. Export is separate again: the one CSV
download, billing, is a server format fetched whole
(`meshtabs.js:3799-3816`), so what leaves the panel already
follows Backend's column set, not the screen's — a fact no
surface states. `forced-colors` appears nowhere in the panel
files, so a hidden-column indicator built on colour alone would
have no system-colour fallback.

## 3. The column chooser contract

1. **One chooser, one column registry.** Every list that offers
   column choice uses the same component fed by a declared
   registry per section: stable column id, visible label in FA
   and EN, default visibility, and locked or choosable. A column
   with no registry entry does not render; a registry entry with
   no Backend field is removed, not shown empty. The chooser is
   reached from the section toolbar by a named button that
   states how many columns are hidden when any are.
2. **Operator choice and responsive layout are different
   things.** A column the operator hid stays hidden at every
   width until they restore it; a column the layout cannot fit
   is stacked with its label, scrolled inside its region, or
   moved behind the chooser's own overflow — never deleted by a
   width rule. Width-based removal classes and positional
   `nth-child` hiding are migration debt. At the acceptance
   widths 1440/1024/768/375 and 200% zoom no field becomes
   unreachable, and the page never scrolls horizontally.
3. **Identity, status, and actions are locked.** The column that
   names the row, the column that carries its state, and the
   actions column cannot be hidden, and the chooser shows them
   as locked with the reason, not as absent. A column carrying
   an error, a stale marker, or a pending state is never hidden
   while that condition is live; hiding is a presentation
   choice, not a way to silence a condition.
4. **Persistence is declared and honest.** The choice is a
   device preference, stored per section under one versioned
   key, applied before first paint so columns never flash in
   and out, and scoped to the device — it is not server state,
   not shared between operators, and not written into the URL.
   A reset restores the declared defaults in one action. When
   storage is blocked or the stored value is unreadable, the
   panel says the choice is session-only instead of pretending
   it saved, and an unknown or retired column id in storage is
   dropped and reported in the chooser, never silently mapped
   onto a different field.
5. **The chooser is a real control.** It opens a labelled list
   of checkboxes, one per choosable column, each named by the
   column's visible label; locked columns are present, checked,
   and disabled with their reason. Keyboard operation is
   complete: open, arrow or tab through the list, Space to
   toggle, Escape to close with focus returned to the opener.
   Toggling applies immediately and is announced; there is no
   hidden draft state and no Apply step whose loss is silent.
   Controls keep the 32px fine-pointer and 44px touch floors.
6. **Hidden is visible.** Whenever columns are hidden by choice,
   the toolbar states the count, the chooser lists them
   unchecked, and a screen reader can reach the same list.
   Search still searches the declared scope whether or not a
   matched column is visible, and the result count never
   changes because a column was hidden. Sorting, where a
   section already has it, is unaffected by visibility; this
   process introduces no sorting and no bulk selection.
7. **Export and print state their columns.** What leaves the
   panel follows a declared column set, stated before the
   action: either the server's full set or the operator's
   visible set, never an unlabelled mixture. A hidden sensitive
   column is not a redaction control, and a visible column is
   not consent to export it; sensitivity and export truth are
   Backend's, stated in the export surface, not inferred from
   the screen.
8. **Copy from the single system.** Column labels, the chooser
   name, hidden-count text, locked reasons, and reset labels
   come from the single copy system in FA and EN; the same
   field carries the same label in the header, the chooser, the
   stacked form, and the export statement. Identifiers inside a
   label are isolated for bidi so a Latin term inside a Persian
   label reads in the right order.
9. **Appearance survives every variant.** The chooser, its
   checkboxes, and the hidden-count indicator are tokenised in
   both themes and every accent preset, checked state never
   rests on colour alone, `forced-colors` renders border,
   check, and focus in system colours with `Highlight` focus,
   and reduced motion removes chooser animation without
   removing the announcement. RTL mirrors the chooser to the
   inline-end side and reverses no column meaning; column order
   follows the declared registry in both directions.

## 4. Proposal gate

A new choosable column, a new default, or a chooser on a new
surface is proposed only with: the registry entry — id, FA/EN
label, default, locked or choosable and why; the Backend field
behind it, including sensitivity and export behaviour; the
behaviour at the acceptance widths and 200% zoom with the column
shown and hidden; the persistence key and what a stored value
from the previous version does; the search scope with the column
hidden; and the declared call-site denominator it migrates, so
width-based hiding falls instead of rising. A proposal that
cannot name its field's owner or its locked reason is not ready,
and no column is approved on a screenshot alone. Column
reordering is not part of this process and needs its own manager
verdict before any drag or move control is built.

## 5. Persistence and hiding proof, every change

Every change to column visibility proves, with keyboard alone:
open the chooser, hide a column, see the count change, close
with Escape and land back on the opener; reload and find the
same columns hidden with no flash of the full set; reset and
find the declared defaults; block storage and read the
session-only statement instead of a silent loss. The same proof
runs at 375px and 200% zoom, where a layout-hidden field must
still be reachable stacked or scrolled, and with a live error in
a choosable column, which must refuse to hide. Search proof
matches text in a hidden column and reports the same count as
with it visible. Export proof states its column set before the
download and matches it after. The proof runs in FA/RTL and
EN/LTR, both themes, and forced-colors, and names the
denominator it moves; a green CI run is not persistence proof.

## 6. Migration and verification

Migration retires width-based hiding into the registry in
declared order: the positional `nth-child` rules first, because
they hide whichever field happens to sit in that slot; then the
`.hide-sm` utility and its 1200px removal; then the tunnels
grid's engine and ports removal; the topology stacked form is
the pattern the others converge on. Each step declares its
call-site denominator before it starts, never silently shrinks
it, and proves non-use of a retired hiding rule by scripted
search on the merged tree before removal. Verification is the
section 5 proof per surface plus re-measurement on the
responsive denominator; closing an item requires merged
evidence, not a pending pull request.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Column labels and chooser text are copy and follow the same
  rule; a second label for the same field is migration debt, not
  a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Columns inside that drawer follow this
  same registry; until it lands, page drill-in is recorded debt,
  and this document claims no drawer exists. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A chooser that
  applies a choice with a busy state nobody can announce, or
  that confirms a reset through the shared confirmation, inherits
  both wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so a stale marker column is locked by its
  condition, not by an invented age, and no chooser selects rows
  in bulk or reorders what D1 and D4 fix.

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
column score. A column change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one chooser over a declared column registry,
C3 operator choice separate from responsive hiding,
C4 identity, status, and actions locked,
C5 persistence declared, resettable, honest when blocked,
C6 keyboard-complete chooser, hidden count visible, 32/44 floors,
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
only pass; one-chooser registry, choice-versus-layout separation,
locked identity and status, declared persistence, and the
keyboard-complete chooser are partial because no chooser or
registry ships at all and columns disappear three other ways —
`.hide-sm` removal at 1200px, positional `nth-child` hiding at
560px whose comment already disagrees with the code, and the
tunnels grid dropping engine and ports at 900px — while the
topology stacked form and the benchmark's internal scroll show
the honest patterns locally, density proves a persisted device
preference can ship but fails silently when storage is blocked,
`scope="col"` reaches seven headers and `<caption>` none so
columns lack the programmatic identity a chooser must name, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| COL1 | Manager verdict adopting this column chooser process | Manager, UI/UX |
| COL2 | Column registry per section: id, label, default, locked reason | UI/UX, Backend |
| COL3 | One chooser component with hidden count and locked rows | Frontend #1, QA |
| COL4 | Retire positional `nth-child` and `.hide-sm` width hiding | Frontend #2, QA |
| COL5 | Tunnels grid keeps engine and ports reachable at narrow width | Frontend #2, UI/UX |
| COL6 | Versioned device persistence, reset, honest blocked storage | Frontend #1, QA |
| COL7 | Search scope and result count independent of visibility | Frontend #2, QA |
| COL8 | Export and print state their declared column set | Backend, Frontend #1 |
| COL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| COL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next table, grid, or column change so choice,
persistence, and hiding apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
