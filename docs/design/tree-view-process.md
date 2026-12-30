# Tree view process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (hierarchy presentation,
expansion semantics, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a parent
and its children are shown when the operator must expand,
collapse, traverse, select, or act inside a hierarchy — a
topology and its servers and tunnels, an agent and its cores,
a grouped navigation or settings outline — so that depth is
real structure a keyboard and assistive technology can walk,
never indentation, colour, or a graph picture that only a
pointer can read. It changes no hierarchy behaviour,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[navigation shell](navigation-shell-standard.md),
[table](table-standard.md),
[responsive layout](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Hierarchy presentation, expansion and selection semantics, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Tree component, pilot, keyboard model | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Parent/child truth, identity, order, cycle and orphan rules | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what the
parent of a node is, whether a node may appear under two
parents, and what happens to children when a parent is
deleted; UI/UX states how depth, expansion, and selection are
presented and operated. Neither may invent the other's half:
the interface never nests what Backend does not publish as a
hierarchy, and a published hierarchy is never flattened by a
default nobody declared.

## 2. Hierarchy on merged `dev` today

No tree view ships. The words tree view and treeitem, and the
roles and attributes that carry hierarchy to assistive
technology — `role="tree"`, `role="treeitem"`, `aria-level`,
`aria-setsize`, `aria-posinset` — appear nowhere in the ten
panel files, and no `parent_id` or children field is read by
any surface. Hierarchy is instead drawn three other ways, and
none of them can be walked as a tree.

The strongest drawing is the topology graph. Servers are
stacked in two flag-headed columns, Iran and foreign, with a
live count in each header, and every tunnel is a cable between
two server cards (`topology.js:884-908`); each node is a
focusable `role="button"` with a name and address in its label
(`topology.js:860`). But the whole drawing is one
`role="img"` labelled "Topology connections" with
`dir="ltr"` forced (`topology.js:908`), so the parent a
server belongs to, the tunnels under it, and the order of
siblings exist only as geometry. A keyboard operator can tab
to a node and open it, yet cannot move to its parent, expand
its children, or learn how many siblings it has; the cable
that means "this tunnel joins these two servers" is announced
to nobody, and the legend that explains cable states is a
visual strip under the map (`topology.js:901-906`).

The second drawing is the flat list that hides its grouping.
The topology list is a table whose columns name the foreign
server and the Iran servers of each topology
(`index.html:1716-1717`), so membership is a cell value, not a
level; agents, tunnels, and cores are likewise flat tables
and grids in which topology, agent, or engine appears as a
filter chip or a column. Filtering by a parent is not
expanding it: the operator cannot see a parent and its
children together, cannot collapse a branch to compare two
others, and a child whose parent is filtered out simply
vanishes with no orphan statement. The one grouped outline
that does ship, the sidebar, is a tab list with cloned drawer
mirror, not a tree: its groups are headings, its items are
tabs, and nothing in it expands.

The third drawing is disclosure borrowed for other jobs.
Native `<details>` appears seventeen times across the panel
files and `aria-expanded` thirteen times — on the bell
popover (`index.html:1546`), the command palette combobox
(`index.html:3519`), topology menus and the country dropdown
(`topology.js:497`, `1482`), and the agent wizard help button
(`meshtabs.js:2404`) — each a local pattern with its own
focus and closing rules, none of them a node in a hierarchy.
Indentation is likewise local: list padding of 18–26px in
release notes, step lists, and option groups
(`index.html:764`, `enterprise.css:663`, `668`) signals
nesting to the eye with no level a screen reader can report.
`forced-colors` appears nowhere in the panel files, so a
selected or expanded node marked by tint alone would have no
system-colour fallback, and no surface states what happens to
expansion when the list refreshes underneath it.

## 3. The tree view contract

1. **A tree only where Backend publishes a hierarchy.** Each
   tree declares its node registry before it is built: node
   kinds, the parent relation for each kind, whether a node
   may have two parents, maximum depth, sibling order, and
   the orphan and cycle rule. A grouping invented for layout
   — by status, by engine, by country — is a grouped list
   with headings, never a tree, and a graph is never the only
   presentation of a hierarchy: every graph that shows
   parentage ships beside an equivalent tree or list carrying
   the same names, counts, and states.
2. **One component, named variants.** A navigation tree, a
   selection tree, and a data tree are variants of one
   component with one expansion grammar, one indent token per
   level, and one selected-node treatment. A section never
   builds a second indent scale, a second chevron, or a
   disclosure that behaves like a node; `<details>` remains
   for prose disclosure and is never dressed as a tree node.
3. **Depth is structure, not spacing.** Every node carries
   its level, its position among siblings, and its sibling
   count in programmatic form, and its parent is reachable
   by keyboard. Indent is a token multiple of the level, the
   connecting guide, if any, is decorative, and depth is
   never carried by font size, weight, or colour alone. A
   node name is complete at every level; truncation never
   removes the part that distinguishes siblings.
4. **Expansion is a state with a name.** A parent node
   states expanded or collapsed in words or programmatic
   state, the toggle is a real control separate from
   activating the node, and expanding never navigates while
   activating never silently expands. A leaf has no toggle
   and no empty expansion; a parent whose children are still
   loading, failed, or genuinely none says which, in place,
   and a collapsed parent states its child count and whether
   any child carries an error, stale, or disabled state, so
   collapsing never hides a live problem.
5. **Selection is declared, not implied.** Each tree states
   whether selection is none, single, or multiple; multiple
   selection states whether checking a parent checks its
   children, what a partially checked parent means, and the
   exact selected count with its scope. Selection, focus,
   current page, and expanded state are four different
   states with four different cues, none of them colour
   alone, and selection of a node never selects a hidden
   descendant the operator has not been told about.
6. **The keyboard model is complete and direction-aware.**
   One Tab stop enters the tree; Up and Down move between
   visible nodes; the inline-end arrow expands or enters a
   parent and the inline-start arrow collapses or returns
   to the parent, mirrored correctly in FA/RTL and EN/LTR;
   Home and End reach the first and last visible node;
   type-ahead, if offered, matches the declared search
   scope and announces its result; Enter or Space activates
   or selects exactly as declared, and Escape never
   collapses the whole tree as a side effect. Focus is
   visible at every level and is never lost when a branch
   collapses, a node is deleted, or a refresh re-renders
   the tree.
7. **Expansion survives honestly.** Whether expansion is
   page memory, device preference, or URL state is declared
   per tree; a refresh, a filter, or a background poll never
   silently collapses an open branch, moves focus, or
   resurrects a deleted node. A node that disappears while
   expanded is reported by name and focus lands on its
   parent or nearest surviving sibling; a stale expansion
   entry for a node that no longer exists is dropped with a
   statement, never mapped onto another node.
8. **Search and filter respect the hierarchy.** A match
   inside a collapsed branch opens or marks its ancestors
   and states the match count and scope; filtering never
   presents a child without its parent context, never
   counts hidden descendants as visible rows, and clearing
   the filter restores the expansion the operator had, not
   a default. A zero-match state is the filtered-empty
   state with a named clear action, not an empty tree.
9. **Geometry holds at every width.** Node rows keep the
   32px fine-pointer and 44px touch floors for the toggle
   and the activation target separately; deep levels scroll
   inside a labelled region or wrap the name, never push
   the page sideways and never hide a level, a toggle, or a
   status to fit. At the acceptance widths 1440, 1024, 768,
   and 375 and at 200% zoom the parent of every visible node
   remains identifiable, and the tree survives
   `forced-colors` with system colour and a non-colour
   selected and expanded cue.
10. **Copy follows the single system.** Node kind names,
    expanded and collapsed statements, child counts, orphan
    and deleted-node reports, and empty-branch text are copy
    under the standing verdicts below; a status word on a
    node is the same word the row badge uses, and raw
    Backend text is never a node label or an error branch.

## 4. What a tree must never do

- Never present a layout grouping, a filter, or a graph
  picture as a hierarchy Backend did not publish.
- Never let indentation, colour, or a chevron be the only
  carrier of depth, expansion, selection, or error state.
- Never hide a live error, stale, or disabled descendant
  inside a collapsed parent without stating it on the
  parent.
- Never make every node a Tab stop, hijack arrow keys
  outside the tree, or lose focus on collapse, deletion,
  filter, or refresh.
- Never select hidden descendants silently, and never let a
  partially checked parent read as fully checked.
- Never collapse, re-expand, or reorder branches as a side
  effect of polling, and never reorder siblings against the
  Backend order or the standing order verdicts.
- Never invent a parent for an orphan, a depth limit, a
  child count, or a freshness age; unknown is stated as
  unknown, never rendered as zero children or a leaf.

## 5. Proof required before acceptance

For each tree surface, evidence on merged code, not a pending
pull request: the node registry with parent relation, depth,
order, and orphan rule; a keyboard walk in FA and EN
covering entry, sibling movement, expand, collapse, parent
return, Home and End, activation, and focus survival across
collapse, deletion, filter, and refresh; an assistive
technology pass reading level, sibling position and count,
expanded state, selection state, and the collapsed-parent
problem statement; a search pass showing ancestor opening,
match count, and expansion restore on clear; geometry at
1440, 1024, 768, and 375 and 200% zoom with no page
horizontal scroll and no hidden level or status; and a
forced-colors pass. Grep evidence that tree roles exist is
necessary and never sufficient; a graph beside the tree is
checked for name, count, and state parity with it.

## 6. Migration order

First the registry: Backend publishes the parent relation,
order, and orphan rule for the topology–server–tunnel
hierarchy and the agent–core relation, or states that no
hierarchy exists and the surface stays a grouped list. Then
the component and keyboard model in the pilot section, with
the graph kept and checked for parity rather than replaced
blind. Then section adoption, one tree at a time, each
declaring its call-site denominator before it starts and
never silently shrinking it; local indentation and borrowed
disclosure that dressed as hierarchy are retired only after
scripted search on the merged tree proves non-use. Closing
an item requires merged evidence, not a pending pull
request.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Node labels, expansion statements, and orphan reports are
  copy and follow the same rule; a second word for the same
  node state is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Activating a tree node opens that
  drawer where the section declares it and never expands the
  branch as a side effect; until it lands, page drill-in is
  recorded debt, and this document claims no drawer exists.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A tree action
  that confirms deletion of a parent through the shared
  confirmation, or expands a branch with a busy state nobody
  can announce, inherits both wounds and is not accepted
  while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so a tree never reorders siblings
  against D4, never turns multi-selection into bulk action
  under D1, and a stale marker on a node keeps its Backend
  meaning at every level.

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
tree score. A tree change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one tree component, declared node registry,
C3 depth and parentage programmatic, not spacing alone,
C4 expansion stated, collapsed problems never hidden,
C5 selection model declared, hidden descendants never silent,
C6 complete direction-aware keyboard model, focus survives,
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
only pass; the component and registry, programmatic depth,
expansion statement, selection model, and keyboard model are
partial because no tree view, treeitem role, level, or
sibling count ships at all and hierarchy is drawn instead as
a topology graph whose parentage is geometry inside one
`role="img"`, as flat tables where membership is a filter or
a cell value that vanishes with its parent, and as borrowed
disclosure and local indentation with no level a screen
reader can report — while the graph node labels, the column
counts, and the wizard help disclosure show the naming and
expansion mechanisms locally, no surface states expansion
survival across refresh or what a collapsed parent hides,
and `forced-colors` is absent panel-wide, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TRE1 | Manager verdict adopting this tree view process | Manager, UI/UX |
| TRE2 | Node registry: parent relation, depth, order, orphan rule | Backend, UI/UX |
| TRE3 | Tree component: variants, indent token, expansion grammar | Frontend #1, QA |
| TRE4 | Complete direction-aware keyboard model, focus survival | Frontend #1, QA |
| TRE5 | Graph and tree parity: names, counts, states | Frontend #2, QA |
| TRE6 | Collapsed parent states child count and live problems | Frontend #1, Backend |
| TRE7 | Search opens ancestors; clear restores expansion | Frontend #2, QA |
| TRE8 | Declared expansion lifetime; deleted node reported by name | Frontend #1, Backend |
| TRE9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TRE10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next hierarchy, graph, or grouped-list
change so registry, expansion, and keyboard semantics apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
