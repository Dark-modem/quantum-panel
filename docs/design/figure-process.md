# Figure process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (figure presentation, naming,
figure variants, caption and alternative-text behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that presents content as a figure — charts,
graphs, rings, pipes, bars, engine marks, flags, diagrams,
and any image or drawing that carries meaning beside its
caption — and how that meaning is declared in words. It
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
| Figure presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared figure treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the figure shows, over what range, and what its values mean;
UI/UX states how that content is presented and captioned.
Neither may invent the other's half: a figure never plots,
scales, groups, or drops data Backend did not publish, and
no threshold, eligibility, or priority rule is derived from
a shape, a colour, or a local guess.

## 2. Figures on merged `dev` today

No figure component ships, and figure meaning is rebuilt per
surface in competing dialects. Semantic figure markup is
absent across the panel files: `<figure>` and `<figcaption>`
appear zero times and `<picture>` zero times, while
`<svg>` appears 330 times, `<img>` 5 times, and one
decorative `<canvas>` ships (`index.html:1450`). What an
operator reads as a figure — a traffic chart, a fleet ring,
a tunnel pipe, a topology graph, an engine mark — is a div,
an inline drawing, or an image whose figure nature, caption,
and alternative are carried by proximity and styling alone.

Naming is local and uneven. Only 15 surfaces declare
`role="img"`, and their names drift: some are translated
(`app.js:1666`, `8589`, `topology.js:908`), some are baked
in one language (`index.html:1915` "Fleet health",
`index.html:3314` "Latency history", `mesh.js:698`
"traffic", `mesh.js:1342` "history"), and one chart declares
`role="img"` with no name at all (`meshtabs.js:1567`).
`<desc>` appears nowhere and `aria-describedby` only 6
times, so no figure offers a longer description beside its
short name, and the values inside a drawing are reachable
only by sight. Engine marks repeat the pattern: the same
mark ships with the engine name as `alt` in one dialect
(`app.js:12939`, `meshtabs.js:1198`, `3145`) and with empty
`alt` in another (`topology.js:1534`), and a flag image
ships with empty `alt` and no name (`meshtabs.js:2380`), so
whether a figure is announced, and as what, is an accident
of the section.

Caption and state are equally local. No caption element
exists, so a figure's title, range, unit, and freshness live
in neighbouring headings, hints, or tooltips — one figure
carries its meaning only in `title` beside its name
(`app.js:7013`, `13466`) — and a figure with no data, still
loading, or failed has no named figure state; the drawing
area is empty, stale, or replaced by prose with no declared
relationship to the figure it replaces. `forced-colors`
appears nowhere in the panel files, so a ring, pipe, bar, or
series whose state is carried by colour has no system-colour
survival story.

## 3. The figure contract

- **A figure must earn its drawing.** Content is presented
  as a figure only when it is real, Backend-published
  content and a manager verdict records why a drawing shows
  it better than prose, a table, a list, or a stat: a trend,
  a proportion, a topology, a state at a glance. A figure
  never creates data, scale, grouping, or importance Backend
  did not publish, never substitutes for a heading, label,
  or empty state, and operational status is never carried
  by a figure alone. Inventing a figure dialect per section
  is forbidden.
- **One family, named variants, declared semantics.** A
  figure is exactly one of: chart figure (values over a
  declared range and unit); graph figure (nodes and edges
  with named membership); proportion figure (ring, bar, or
  meter with numerator and denominator in words); state
  figure (pipe or mark whose state is also stated in words
  beside it); identity figure (engine, flag, or brand mark
  naming what it stands for); or decorative figure (no
  meaning, hidden from assistive technology, never a tab
  stop). Each variant has one class or utility, defined
  once, uses native figure semantics where the variant is a
  figure, and states its caption and alternative rule in the
  same declaration.
- **Name, caption, and alternative are stated in words.**
  Every meaningful figure is named by a heading, caption, or
  accessible name in FA and EN, its range, unit, and
  denominator are reachable in words ("3 of 12" where a
  proportion is shown), and a longer description or data
  table is reachable where the drawing holds values a name
  cannot carry. Position, shape, and colour never carry
  meaning alone; a name is never baked into markup in one
  language only, and `title` alone is never the alternative.
- **Empty, loading, and failed are named states.** A figure
  with no data shows the approved empty text for its
  variant, why it is empty where Backend publishes the
  reason, and the next action where one exists; loading and
  failed figures say so in words and never present the
  previous drawing, a zero, or a blank area as current.
  State text follows the single copy system in section 7.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; axes, series, and reading direction
  follow the declared rule for the variant, Latin
  identifiers and numbers stay isolated in `<bdi>` under Q4,
  and no mirroring silently reverses what a trend or graph
  means. A figure that cannot be mirrored honestly declares
  its direction instead of flipping.
- **Figures keep their identity and actions.** Each figure
  names what it is in words, state and freshness are stated
  beside it and never by colour or shape alone, and any
  action inside or beside a figure is a real control keeping
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). A non-interactive
  figure takes no tab stop; an interactive point, node, or
  segment declares its name, value, and selection in words,
  never by tint alone.
- **Size and survival are declared.** A figure scales with
  its container without clipping its caption, name, or
  values at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and declares its aspect
  or height rule in the same declaration as its variant. In
  forced-colors, series, state, and selection survive in
  system colours and words; under reduced-motion, figure
  entry or update transitions still without moving content
  or implying a value change that did not happen.

## 4. Proposal gate

Every figure change is one record naming: the change class
(add, re-variant, re-caption, re-name, re-scale, restyle,
remove); why prose, a table, a list, or a stat cannot show
the content as well; the data, range, unit, and threshold
semantics as published by Backend, including what each
series, node, or segment means; the variant and its caption
and alternative rule; the surfaces and sections affected;
the figure and call-site denominator counted on merged `dev`
before the change, script-injected markup included; name,
caption, description, and empty-state wording in FA and EN;
interactive-point, keyboard, and focus behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
figure to fake data, hide required values, or carry state is
forbidden. No data, range, or eligibility is invented here;
an unproven figure stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Figure proof, every change

Proof is per surface, never per figure in isolation, in FA
and EN, light and dark.

- Every figure actually takes effect with its declared
  variant and semantics: native figure markup or the
  declared role is present at that call site, verified in
  the rendered layout, not assumed from the class name.
- Name, caption, range, unit, and denominator read in words;
  values held only by the drawing are reachable as a
  description or table, and empty, loading, and failed
  states are named, never a blank area or stale drawing.
- Visual, DOM, tab, and assistive order agree in both
  directions; axes and series follow the declared direction
  rule and no trend or graph is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no caption, value, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Figure state and freshness read from words beside the
  figure; removing colour and shape loses no information.
- Focus survives update and re-render; interactive points
  are reachable by keyboard with name and value announced.
- In forced-colors, no state signal was secretly carried by
  colour, shape, or tint; under reduced-motion, figure
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never figure acceptance, and code reading alone
never passes a name, caption, or alternative item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, caption, and alternative rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared figure
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, caption, and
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
  of 62 keys are wired today. Figure state and empty text
  follow the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Figures inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No figure change waives either gate; a
  destructive figure action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no figure is labelled
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection figure pattern is introduced under D1.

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
one figure score. A figure change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
name, caption, and alternative in words, C4 empty, loading,
and failed states named, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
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
the only pass; family and semantics, name and caption, named
states, direction, and keyboard/touch/RTL/forced-colors are
partial because figures are rebuilt per surface as divs,
inline drawings, and images with no figure or caption
semantics, names drift between translated, single-language,
and absent, no figure offers a description beside its name,
empty and failed figures have no named state, and no
forced-colors layer exists, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FIG1 | Manager verdict adopting this figure process | Manager, UI/UX |
| FIG2 | One figure family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FIG3 | Name, caption, and alternative in words, FA and EN | Frontend #1, Backend |
| FIG4 | Description or data table where values live only in the drawing | Frontend #1, QA |
| FIG5 | Empty, loading, and failed figure states named | Frontend #2, Backend |
| FIG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FIG7 | Interactive-point keyboard reach and focus survival | Frontend #1, QA |
| FIG8 | Figure state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FIG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FIG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next chart, graph, ring, pipe, engine
mark, or diagram change so variant, caption, name, and empty
state apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
