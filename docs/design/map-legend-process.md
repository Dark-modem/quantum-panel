# Map legend process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (legend anatomy, sample and
label semantics, non-colour encoding, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a legend — the key that explains a map cable, a chart series,
a donut segment, or a bar — is built, labelled, associated
with the surface it explains, made interactive or kept static,
and kept truthful when the encoding it describes changes. It
changes no legend behaviour, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Legend anatomy, sample/label semantics, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Legend component, pilot, toggle behaviour | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| State, series, and count meaning behind an entry | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
state, series, or count means and which values can occur;
UI/UX states how the sample is drawn, what the label says, and
whether an entry may toggle. Neither may invent the other's
half: a legend never explains a state Backend does not
publish, and a published state that reaches the picture is
never left unexplained because the legend was written first.

## 2. Legends on merged `dev` today

At least six legend dialects ship, each built where its
surface lives. The topology map footer explains four cable
states — Connected, Unverified, Stopped, Disabled — with a
26px SVG line sample and a text label per entry, plus a hint
sentence (`topology.js:894-904`, styled at
`enterprise.css:2386-2396`). The cluster map legend is static
markup with five entries — Carries traffic, Healthy idle,
Standby, Down, Drained — drawn as 22px CSS border samples
(`index.html:2163-2169`, `enterprise.css:639-643`). The
dashboard traffic legend is the only interactive one: four
toggle buttons with `aria-pressed`, a line sample whose dash
distinguishes upload from download, and side-plus-direction
labels (`index.html:1660-1665`), wired at `app.js:12595-12602`
against the series table at `app.js:12481-12486`. Beside them
sit the agents donut pills — dot, word, and count
(`app.js:12443-12446`) — the usage legend with two square
swatches (`app.js:8644`, `enterprise.css:917-919`), and two
legacy mesh chart legends with rounded-square swatches
(`mesh.js:685-686`, `1367-1369`, `quantum-mesh.css:397-398`).
No shared component, sample geometry, or label contract joins
them; `legend` in the markup is a class name, not a pattern.

The samples do not always draw what the surface draws. In
the topology footer, Unverified, Stopped, and Disabled all
carry the identical dash sample `2 4` (`topology.js:899-901`),
while the cables themselves ship different patterns — error
`3 7`, off `2 7`, and warn solid, because the topology cable
rules name classes (`.topo-warn`, `.topo-err`, `.topo-off`)
the builder never emits (`enterprise.css:627-632`,
`2343-2346`). Three of the four legend entries therefore
differ from each other by colour alone, and two of them
misdescribe their cable. The cluster legend is closer —
dotted for Down and Drained, dashed for Standby, solid for
the rest — but Down and Drained share the dotted pattern and
differ only in colour, Healthy idle and Carries traffic are
both solid, and the warn state the map can draw
(`app.js:11690`) has a CSS sample rule
(`enterprise.css:643`) but no legend entry at all, so a
fail-open cable appears in a colour and pattern nothing
explains. The dashboard traffic legend is the honest
counterpart: solid versus dashed separates direction, the
label names side and direction in words, and the sample
colours resolve to the same tokens as the series
(`enterprise.css:3390-3392`, `tokens.css:175-176`).

What an entry means also drifts between surfaces. The same
green solid line is Connected on the topology map, Carries
traffic on the cluster map, and online in the agents donut;
the same muted dotted line is Disabled in one legend and
Drained or not serving in another. The topology state words
come from a local mapping (`topology.js:613-619`) that folds
every unrecognised Backend state into Unverified, while the
cluster words are hardcoded English in markup with no
translation hook (`index.html:2164-2168`), and the dashboard
labels are properly keyed (`index.html:1661-1664`). No legend
states a count per entry except the agents donut, so an
operator cannot tell from the key whether a state is present
in the picture at all; the topology footer hint explains
that each cable is one tunnel, but no legend explains the
aggregate cues beside it — the glowing port that is green
while any tunnel works (`topology.js:718-728`) or the cable
width that encodes weight share (`topology.js:620-628`).

Association and interaction are uneven. No legend is a list,
none carries an accessible name tying it to its map or chart,
and the topology samples are correctly `aria-hidden`
(`topology.js:896`) while the cluster and usage samples are
bare `<i>` elements whose meaning rests on the adjacent
text. Only the dashboard legend toggles, and it does so
honestly — `aria-pressed`, a line-through and dimmed sample
when off (`enterprise.css:3389`), 32px targets rising to
44px on coarse pointers (`enterprise.css:3407-3408`) — but
on narrow screens it becomes a single nowrap row with the
scrollbar deliberately hidden (`enterprise.css:1841-1844`),
so entries can sit off-screen with no cue. The static
legends wrap, which is safer, but their 12px caption text
(`enterprise.css:639`, `2388`) is the smallest the panel
ships. `forced-colors` appears nowhere in the ten panel
files, so every sample whose meaning is a coloured border or
stroke has no system-colour fallback, and the flow animation
that marks a healthy cable is removed under reduced motion
(`enterprise.css:637`) without the legend saying the static
line still means the same thing.

## 3. The map legend contract

1. **One legend family, named variants.** A legend is one
   component with declared variants — map state key, series
   toggle, segment summary, bar key — sharing entry anatomy
   (sample, label, optional count), spacing, and label
   construction across sections. A static key and a toggle
   key are different variants and never look alike: an entry
   that responds to activation is a real button, and an entry
   that does not never wears button chrome, hover lift, or a
   pointer cursor.
2. **The sample is the shipped encoding, drawn once.** A
   sample reproduces the exact stroke, dash, shape, opacity,
   and token colour the surface renders, from the same class
   or token source, never a second hand-drawn approximation.
   When the surface encoding changes, the sample changes in
   the same pull request; a scripted check compares legend
   samples against the stylesheet rules they claim to
   explain, and a sample that matches no shipped rule — or a
   shipped state with no sample — fails the check.
3. **State is a word first, pattern second, colour third.**
   Every entry label is the status or series word the row
   badge and the surface itself use, in FA and EN from the
   single copy system. Entries that share a colour family
   differ in pattern or shape as well as hue, so no two
   entries in one legend are separable by colour alone; where
   the surface genuinely encodes two states identically, the
   legend says so in words instead of drawing a distinction
   the picture does not make.
4. **Every reachable state is explained; nothing else is.**
   The legend enumerates exactly the states or series the
   surface can render from Backend data, including unknown
   and unreported where they can occur, and no entry explains
   a state the surface cannot show. A state folded from
   several Backend values states the fold in its label or
   hint; an unrecognised value is reported as unknown, never
   silently absorbed into a neighbouring entry. Aggregate
   cues the picture uses — port glow, cable width, segment
   share — are explained in the legend or its hint with
   their rule stated, or they do not ship.
5. **Counts are honest or absent.** Where an entry carries a
   count, it is the live count of that state or series in
   the current picture, from the same resolved data, and
   zero is shown as zero — an entry never disappears because
   its count reached zero, and never shows a stale count
   after a refresh. Where no count is shown, the legend does
   not imply presence or absence; the summary beside the
   surface carries the numbers.
6. **The legend is associated and readable without the
   picture.** A legend is a labelled list tied to its map or
   chart by accessible name and proximity, read in the same
   order the entries appear, with samples decorative to
   assistive technology and labels carrying the meaning. The
   legend plus the surface summary let an operator who
   cannot see the picture state what each encoding means;
   the legend is never the only place a state word exists,
   and the surface's own accessible names use the same words.
7. **Toggling is declared, reversible, and announced.** A
   series toggle states its pressed state programmatically,
   keeps a non-colour off cue, and never hides the last
   visible series into an empty picture without saying so.
   Toggling preserves range, inspection, and focus; the
   hidden state is visible in the legend itself, not only in
   the chart; and a static legend never acquires toggle
   behaviour by accident. Keyboard operation is the native
   button model with a visible focus ring, and targets keep
   the 32px fine-pointer and 44px touch floors.
8. **Geometry wraps, never hides.** At the acceptance widths
   1440/1024/768/375 and 200% zoom, every entry stays
   reachable: entries wrap to additional rows rather than
   scrolling sideways behind a hidden scrollbar, labels are
   never truncated into ambiguity, and the legend stays
   adjacent to its surface in reading order in FA/RTL and
   EN/LTR. Sample size and label text keep the type floor;
   direction-bearing samples mirror only where the encoding
   itself is directional.
9. **Appearance follows the single system.** Sample and
   label colours are tokenised in both themes and every
   accent preset, label text keeps its contrast pair on the
   surface it sits on, and `forced-colors` renders samples
   in system colours with pattern and label intact, so the
   key survives the loss of hue. Reduced motion removes
   flow or pulse from the surface without changing what the
   legend claims; if motion itself encodes a state, the
   legend names the static equivalent.

## 4. Proposal gate

A new legend entry, a new encoding, or a new legend surface
is proposed only with: the Backend state, series, or count
behind it and the full set of values that can occur,
including unknown; the sample drawn from the shipped rule it
explains; the label in FA and EN and its relation to the
badge vocabulary; the non-colour cue that separates it from
every sibling entry; whether it toggles and what toggling
preserves; its geometry at 375px and 200% zoom; and the
declared call-site denominator it migrates, so legend
dialects fall instead of rising. A proposal whose sample
cannot be traced to a shipped rule, or whose state Backend
does not publish, is not ready, and no legend is approved on
a screenshot alone. Turning a static key into a filter, or
adding entries that hide states rather than explain them, is
outside this process and needs its own manager verdict.

## 5. Truth and keyboard proof, every change

Every change to a legend proves: each sample matches the
shipped encoding it explains, checked against the stylesheet
rather than by eye; every state the surface can render —
including warn, unknown, and zero-count states — has an
entry, and every entry can occur; no two entries are
separable by colour alone, proven by reading the legend in
greyscale and in forced-colors; labels match the badge and
surface words in FA and EN; a toggle legend operates by
keyboard alone with pressed state announced, focus kept, and
the last-series case stated; and at 375px and 200% zoom every
entry is reachable without sideways scrolling. The proof
runs in both themes and names the denominator it moves; a
green CI run is not legend proof.

## 6. Migration and verification

Migration brings the dialects under the contract in declared
order: first sample truth, so topology samples draw the
shipped cable patterns and the dead cable rules are retired
or wired; then completeness, adding the missing cluster
warn entry and stating aggregate rules; then the shared
component with named variants, retiring per-surface sample
geometry; then association and copy, labelled lists with
keyed FA/EN labels; then geometry, replacing the hidden-
scrollbar row with wrapping. Each step declares its call-site
denominator before it starts, never silently shrinks it, and
proves non-use of a retired dialect by scripted search on the
merged tree before removal. Verification is the section 5
proof per surface plus re-measurement on the keyboard and
RTL/theme denominators; closing an item requires merged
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
  Legend labels are state text and follow the same rule; the
  hardcoded English cluster entries and the local topology
  mapping are migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A legend entry never becomes the path
  into that drawer; until it lands, the page drill-in is
  recorded debt, and this document claims no drawer exists.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A surface whose
  legend toggles series while its loading state nobody can
  announce inherits both wounds and is not accepted while
  they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so a legend never introduces a stale
  or pending entry with an age this process sets, and an
  entry's meaning keeps its Backend definition.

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
one legend score. A legend change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one legend family with named variants,
C3 sample matches shipped encoding,
C4 every reachable state explained, non-colour separation,
C5 association, labels, and honest counts,
C6 geometry wraps, toggle targets 32/44,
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
the only pass; the one-family, sample-truth, completeness,
association, and geometry checks are partial because at least
six legend dialects ship with separate sample geometry, the
topology footer draws three states with one identical dash
that matches none of the shipped cable patterns while the
cable rules it implies are dead, the cluster map can draw a
warn cable its legend never explains and separates Down from
Drained by colour alone, state words drift between surfaces
and one legend is hardcoded English, no legend is a labelled
list tied to its surface, counts exist on only one dialect,
and the one interactive legend hides its overflow behind a
scrollbar-free sideways row — while real strengths exist
locally, the dashboard toggle with `aria-pressed`, dash-versus
-solid direction encoding, keyed labels and 32/44 targets,
the topology hint sentence and `aria-hidden` samples, and
the agents donut count beside its word, and `forced-colors`
is absent panel-wide, while both P0 gates and screenshot
evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| MLP1 | Manager verdict adopting this map legend process | Manager, UI/UX |
| MLP2 | Topology samples draw shipped patterns; retire dead cable rules | Frontend #1, UI/UX |
| MLP3 | Cluster legend completeness: warn entry, non-colour separation | Frontend #1, Backend |
| MLP4 | One legend component with named static/toggle variants | Frontend #1, QA |
| MLP5 | Labelled list association; keyed FA/EN labels under SC9 | Frontend #2, UI/UX |
| MLP6 | Aggregate cues explained: port glow rule, cable width | Backend, Frontend #2 |
| MLP7 | Honest counts or stated absence; zero entries kept | Backend, Frontend #2 |
| MLP8 | Wrapping geometry; no hidden-scrollbar legend row | Frontend #1, QA |
| MLP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MLP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next map, chart, or legend change so
sample truth and non-colour separation apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
