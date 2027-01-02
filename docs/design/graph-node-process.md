# Graph node process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (node anatomy, naming,
selection and inspection semantics, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a graph node — a server, hub, pool, or peer drawn as a card in
an SVG map, and the cable or edge that joins two nodes — is
identified, labelled, reached by keyboard and touch, selected,
and kept truthful when the data behind it is missing, stale,
or unresolved. It changes no graph behaviour, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[chart and graph](chart-graph-standard.md),
[topologies spec](topologies-design-spec.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[responsive layout](responsive-layout-standard.md),
[status and badge](status-badge-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Node anatomy, naming, selection semantics, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Graph component, pilot, keyboard model, focus handling | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Entity identity, link truth, status and weight meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states which
entity a node is, whether a cable really joins the two nodes
it touches, and what a status or weight means; UI/UX states
how the node is drawn, named, reached, and selected. Neither
may invent the other's half: a node is never drawn for an
entity Backend does not publish, and a published entity is
never silently attached to the wrong node to keep the picture
tidy.

## 2. Graph nodes on merged `dev` today

Two SVG graph families share one class vocabulary, and two
static node dialects sit beside them. The topology map
(`topology.js:591`) draws Iran and foreign server cards in two
columns joined by one cable per tunnel; the cluster map
(`app.js:11616`, plus its spoke variant at `app.js:11727`)
draws users, DNS, linked hubs, this hub with its pools, and
foreign servers. Both build nodes as `.cl-n` and edges as
`.cl-e` (`enterprise.css:608-637`), but through separate
builders — the topology node inline at `topology.js:769-871`,
the cluster node through `clSvgNode` at `app.js:11599` — with
separate interaction wiring and separate label habits. Beside
them, agent detail renders a static `.mtb-topo-node` tile per
side (`meshtabs.js:3094`) and a legacy `.ent-topo-node` strip
survives in CSS (`enterprise.css:173-185`); neither is a
graph node an operator can reach, yet both wear the node
silhouette.

The two families disagree about what the SVG is. The topology
graph is `role="img"` with one label, "Topology connections"
(`topology.js:908`), yet every node and cable inside it is
`tabindex="0"` with `role="button"` (`topology.js:751`,
`860`) — a container that tells assistive technology "one
image" wrapped around dozens of focusable buttons, so the
children's names and roles may never be announced. The
cluster map is honestly `role="group"` labelled "Cluster map"
(`index.html:2162`). Neither graph offers a text summary or
an equivalent list linking node to node; the topology legend
names the four cable states (`topology.js:896-903`) but no
surface states, in words, which server connects to which.

Keyboard reach is real but unbounded. Every node and every
topology cable is its own Tab stop, so tabbing through a map
costs one stop per entity with no roving tabindex, no arrow
keys, no Home or End, and no way to skip the graph; Enter and
Space are the only keys either family handles
(`topology.js:2974-2977`, `app.js:11589-11593`). Worse, a
focused topology cable is a button that does nothing: the
keydown and click handlers resolve only `.cl-n` nodes
(`topology.js:2943-2973`), so Enter on a cable is swallowed
and its facts — weight, status, latency — live only in a
tooltip that opens on `mousemove` alone (`topology.js:2867`),
unreachable by keyboard and by touch. Cluster edges are the
honest counterpart: an edge with a selection key is focusable
and Enter selects it into the inspector, and an edge without
one is not focusable at all (`app.js:11607`). Focus itself is
a stroke colour change with the outline removed
(`enterprise.css:608`, `612`), and `forced-colors` appears
nowhere in the ten panel files, so the one focus cue has no
system-colour fallback.

Selection and activation mean different things per family and
neither is announced. In the cluster map, activating a node
selects it into the inspector (`app.js:11565-11578`), but the
selected state is only a thicker accent stroke
(`enterprise.css:613`) — no `aria-pressed`, `aria-selected`,
or `aria-current` anywhere — and re-rendering the map's
`innerHTML` on selection and on poll replaces the focused
node element, dropping focus to the document body. In the
topology map there is no selection at all: activating a node
leaves the section and opens that agent's detail
(`topology.js:2963-2968`), with no declared focus landing or
return, and a node with no linked agent answers with a warning
toast (`topology.js:2970`) — honest, but only after the
operator has committed to a control whose label never said it
was unlinked. The topology map also re-renders on a 15-second
interval (`topology.js:3128-3132`, `1507`), so a node focused
for reading can be replaced under the operator's hands.

Identity is resolved by fallback, and the fallback can lie.
A topology cable whose endpoints do not resolve by server
name or endpoint IP is drawn to the side's first node
(`topology.js:667-671`), presenting a connection Backend
never stated; a side with no servers still gets a placeholder
node built from the topology's own addresses
(`topology.js:602-608`). The agent behind a node is resolved
by id, then server id, then name (`topology.js:776-779`) —
the name match is a declared last resort, but nothing on the
node says which resolution produced it. Node labels are
thinner than node faces: the topology node's accessible name
is only title and IP (`topology.js:860`) while its face also
carries status, datacenter, and location; the status pill
exists only when a status is known (`topology.js:803-822`),
so unknown and unreported look identical — absent. The port
where cables plug in glows green when any one tunnel works
and otherwise shows the worst state (`topology.js:724-733`),
a colour-only aggregate no label explains. The traffic
sparkline draws a flat zero series when the window has no
data (`topology.js:838-849`), so missing traffic and zero
traffic are the same picture. Cluster node faces truncate
names by character count (`app.js:11548`) while labels
sometimes carry the full name and sometimes only the kind —
"Users", "DNS Failover", "This Iran hub" (`app.js:11642`,
`11647`, `11660`) — so two nodes of one kind can announce
identically.

Geometry is fixed-canvas. The topology graph is a 940-unit
viewBox, 520 in its vertical stack below 799px
(`topology.js:596`, `641-661`), rendered at `min-width:640px`
inside a horizontal scroll region until the stack takes over
(`enterprise.css:1381-1386`, `2174`); the cluster map is an
820-unit canvas scrolled to its centre once on phones
(`app.js:11623`, `11720-11725`). There is no zoom control, no
drag pan, and no fit-to-width choice in either family, so at
375px and at 200% zoom the operator's only tools are page
scroll and the stack breakpoint — and the stack is chosen by
a `matchMedia` read at render time (`topology.js:596`), so
crossing it mid-read redraws the map under the operator. The
topology columns swap sides in FA/RTL with hand-mirrored text
anchors inside a `dir="ltr"` SVG (`topology.js:595`,
`654-655`, `908`); the cluster map has no RTL arrangement at
all. Cable state is colour plus dash, but the legend's dash
samples (`topology.js:899-901`) do not match the shipped dash
patterns (`enterprise.css:629-632`), and the topology-specific
cable rules name classes — `.topo-warn`, `.topo-err`,
`.topo-off` (`enterprise.css:2343-2346`) — that the builder
never emits, so part of the intended state styling is dead.
Flow animation on healthy cables is correctly removed under
reduced motion (`enterprise.css:637`); glow and drop-shadow
carry the rest of the emphasis with no forced-colors layer.

## 3. The graph node contract

1. **One node family, named variants.** A graph node is one
   component with declared variants — server, hub, pool,
   peer, entry point, add-action — sharing anatomy, label
   construction, focus treatment, and keyboard model across
   the topology and cluster maps. A static tile that merely
   pictures a node is not a node: it either joins the family
   with the same naming, or is visibly and programmatically
   a summary, never a control-shaped decoration. The add
   variant is an action and is named as one; it never wears
   a status.
2. **The graph is a group with a summary, never an image of
   buttons.** An interactive graph container is a labelled
   group; `role="img"` is reserved for a graph with no
   focusable descendant. Every graph carries a text summary
   — counts per side and per state — and an equivalent list
   or table of nodes and their connections reachable without
   the picture, so the topology an operator cannot see is
   still the topology they can read. The summary and the
   picture are built from the same resolved data and cannot
   disagree.
3. **Identity is Backend truth, unresolved is stated.** A
   cable is drawn only between the nodes Backend joins; an
   endpoint that does not resolve is reported on the surface
   by name — unresolved, with the reason Backend publishes —
   and never attached to a fallback node. A side with no
   server shows the empty state, not a placeholder node. How
   a node resolved to its agent is not operator-facing trivia
   to guess at: if resolution is by name alone, the node
   says its link is unverified rather than presenting the
   same face as an id-resolved node.
4. **The accessible name is the face, in words.** A node's
   name states kind, identity, side or role, and status in
   the status word the row badge uses; datacenter, location,
   and address follow in the description or the inspector,
   not only in pixels. Unknown status is announced as
   unknown, never omitted into looking unreported, and a
   truncated face never truncates the name. Two nodes never
   announce identically; where identity is genuinely absent,
   the name says so.
5. **One keyboard model, bounded Tab stops.** The graph is
   one Tab stop; arrow keys move between nodes along the
   declared reading order of each column and across cables
   to the connected node, Home and End reach the first and
   last node, and Enter or Space activates. A cable that
   carries facts is reachable in the same model and its
   inspection opens from the keyboard; a cable with nothing
   to inspect is not focusable and not a button. Focus is
   never destroyed by re-render: a poll that replaces the
   focused node restores focus to the same entity, and if
   the entity is gone, focus lands on the graph summary with
   the removal announced.
6. **Selection and activation are declared per family and
   announced.** Selecting a node for inspection and opening
   a node's detail are different acts and are never the same
   unlabelled gesture: the control's name or the surface's
   stated contract says which one activation performs.
   Selected state is programmatic — `aria-pressed` or
   `aria-current` as the pattern declares — with a non-colour
   cue, and inspection content is identical whether reached
   by pointer, touch, or keyboard; hover is never the only
   path to a node's or cable's facts. Opening a detail
   declares its focus landing and its return to the node.
7. **State is a word first, colour third.** Node and cable
   status use the status vocabulary of the badge standard,
   stated in text on the face or in the name, with dash,
   shape, or icon as the second cue and token colour as the
   third. An aggregate cue such as the port glow declares
   its rule — any-healthy, worst-state — in the summary or
   legend, and the legend's samples are the shipped patterns,
   verified against the stylesheet, not a second drawing.
   Missing data is drawn as missing: no sparkline, meter, or
   count fabricates a zero series for an unreported window.
8. **Geometry survives narrow width and zoom.** At the
   acceptance widths 1440/1024/768/375 and 200% zoom, every
   node stays reachable and readable: the stacked arrangement
   is a declared layout with the same node order and names,
   crossing a breakpoint never moves focus or loses the
   selected node, and horizontal scroll, where it remains,
   is a labelled region the keyboard can traverse — never
   the only way to reach a node that a list does not also
   offer. Node targets keep the 32px fine-pointer and 44px
   touch floors at rendered size, and tap inspects before it
   activates where activation leaves the section.
9. **Direction and appearance follow the single system.**
   Column order mirrors with inline direction in FA/RTL and
   EN/LTR under one declared rule for both families; names
   and addresses are bidi-isolated so a Latin identity inside
   a Persian map reads in the right order, and data motion —
   cable flow direction — never mirrors. Every label comes
   from the single copy system in FA and EN. Node surface,
   status, selection, and focus are tokenised in both themes
   and every accent preset, focus is an outline or equivalent
   that survives clipping, and `forced-colors` renders node
   boundary, status, selection, and focus in system colours
   with `Highlight` focus; reduced motion removes flow and
   glow without removing state.

## 4. Proposal gate

A new node variant, a new graph surface, or a new node fact
is proposed only with: the Backend entity and identity behind
it, including how resolution can fail and what unresolved
looks like; the accessible name and summary wording in FA and
EN; its place in the keyboard model and reading order; whether
activation selects, inspects, or opens, and where focus lands
and returns; the status vocabulary it uses and its non-colour
cue; its geometry at 375px and 200% zoom; and the declared
call-site denominator it migrates, so builder dialects fall
instead of rising. A proposal that cannot name its entity's
owner or its unresolved state is not ready, and no node is
approved on a screenshot alone. Free-form graph editing —
dragging nodes to rearrange, drawing cables to connect — is
outside this process and needs its own manager verdict with
Backend semantics for what a rearrangement would mean.

## 5. Keyboard and truth proof, every change

Every change to a graph proves, with keyboard alone: enter
the graph in one Tab stop, arrow through every node in
reading order, cross a cable to its far node, inspect a
cable's facts without a pointer, select a node and hear the
selection announced, activate a node and return to it. The
same proof runs with an unresolved cable endpoint, which must
be reported by name and drawn to no fallback node; with a
side that has no server, which must show the empty state; with
unknown status and an unreported traffic window, which must
read as unknown and missing, never absent and zero; across a
poll re-render with a node focused, which must keep focus on
the same entity; and at 375px and 200% zoom, where every node
stays reachable. The proof runs in FA/RTL and EN/LTR, both
themes, and forced-colors, and names the denominator it
moves; a green CI run is not keyboard proof.

## 6. Migration and verification

Migration brings the two families under the contract in
declared order: first the container semantics and summary, so
no `role="img"` wraps focusable nodes and every graph has its
equivalent list; then identity truth, removing fallback
attachment and placeholder nodes; then the shared keyboard
model with bounded Tab stops and focus-preserving re-render;
then selection announcement and inspection parity, retiring
hover-only facts; then geometry, legend truth, and the dead
cable rules. Each step declares its call-site denominator
before it starts, never silently shrinks it, and proves
non-use of a retired dialect by scripted search on the merged
tree before removal. Verification is the section 5 proof per
surface plus re-measurement on the keyboard and RTL/theme
denominators; closing an item requires merged evidence, not a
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
  Node names, status words, summaries, and unresolved reports
  are copy and follow the same rule; a second status word for
  the same state is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Activating a topology node opens that
  drawer, with focus landing in it and returning to the node on
  close; until it lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A graph surface
  whose node action confirms through the shared confirmation,
  or whose loading state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand; D6 keeps the force-directed cap a fixture question,
  not a licence to rearrange identity. No stale threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so a node's
  stale or pending face keeps its Backend meaning and this
  process sets no age at which a node changes state.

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
one graph-node score. A graph change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one node family with named variants,
C3 identity and status truth, unresolved stated,
C4 one keyboard model, bounded Tab stops, focus kept,
C5 selection announced, inspection parity without hover,
C6 geometry at narrow width and zoom, 32/44 floors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, identity-truth, keyboard-model,
selection-parity, and geometry checks are partial because two
SVG graph families share the `.cl-n`/`.cl-e` vocabulary
through separate builders beside two static node dialects, the
topology graph wraps focusable button nodes and cables in
`role="img"` while the cluster map is an honest group, every
node and cable is its own Tab stop with Enter and Space the
only keys, a focused topology cable activates nothing and its
facts live in a `mousemove`-only tooltip, selection is a
stroke with no programmatic state and re-render drops focus,
unresolved cables attach to the first node and empty sides
get placeholder nodes, unknown status is absent and missing
traffic draws as a flat zero series, and fixed-canvas geometry
leans on horizontal scroll and a render-time breakpoint with
no zoom or pan — while real strengths exist locally, cluster
edges that are focusable only when they select, a legend
naming the four cable states, reduced-motion removal of cable
flow, and an honest warning for an unlinked node, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| GNP1 | Manager verdict adopting this graph node process | Manager, UI/UX |
| GNP2 | Graph as labelled group with summary and equivalent list | Frontend #1, QA |
| GNP3 | Unresolved endpoint reported; no fallback node or placeholder | Backend, Frontend #1 |
| GNP4 | One keyboard model: one Tab stop, arrows, focus kept on poll | Frontend #1, QA |
| GNP5 | Cable inspection by keyboard and touch; no dead button cable | Frontend #1, QA |
| GNP6 | Selection announced; activation contract and focus return | Frontend #2, QA |
| GNP7 | Node name carries kind, identity, side, and status word | UI/UX, Frontend #2 |
| GNP8 | Legend samples match shipped patterns; retire dead cable rules | Frontend #1, UI/UX |
| GNP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GNP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next graph, map, or node change so
identity, keyboard, and selection semantics apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
