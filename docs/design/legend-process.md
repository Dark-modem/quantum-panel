# Legend process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (legend presentation, naming,
legend variants, swatch and series identity, toggle behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every key that decodes another surface — chart and graph
series keys, donut and proportion keys, status and state keys,
map and cable keys, and the native `<legend>` that names a
form group. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts. The pending map-legend process is a distinct,
narrower surface key and receives no credit here.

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
| Legend presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared legend treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each series, state, or group means and which membership it
covers; UI/UX states how that key is presented, named, and
reached. Neither may invent the other's half: a legend never
states a series, state, threshold, or count Backend did not
publish, and no threshold, eligibility, or priority rule is
derived from a swatch colour or a local guess.

## 2. Legends on merged `dev` today

No legend component ships, and legend meaning is rebuilt per
surface in competing dialects. The word legend appears 46
times across the panel files, but as class dialects, not one
family: `.chart-legend` (`index.html:438`, `1660`), `.cl-legend`
(`index.html:2163`, `enterprise.css:639`), `.ug-legend`
(`app.js:8644`, `enterprise.css:917`), `.ag-legend`
(`index.html:1625`, `enterprise.css:3340`), the mesh shell's
bare `.legend` (`mesh.js:685`, `1367`,
`quantum-mesh.css:397`), and the topology footer's `.topo-lg`
strip (`topology.js:897-904`), beside donut keys rebuilt as
`.dsum-legend`, `.tun-box`, and `.conn-split` rows
(`index.html:1631-1644`, `enterprise.css:3316`). The same key
therefore ships as a toggle row, a swatch row, a pill, or a
stat row depending on the section, and its legend nature is
carried by proximity and styling alone.

Interactivity and naming are local and uneven. Only the
dashboard traffic legend is a control: four `.lg-item` toggle
buttons with `aria-pressed` (`index.html:1661-1664`), a
pressed-off state carried by opacity and line-through
(`enterprise.css:3389`), and explicit 32px/44px targets
(`enterprise.css:3407-3408`); every other legend is inert
spans, so an operator cannot tell from the dialect whether a
key filters its surface or merely decodes it. Wording drifts
with the dialect: the cluster key is baked in English only
("Carries traffic", "Healthy, idle", `index.html:2164-2168`)
beside translated keys elsewhere (`app.js:8644`,
`topology.js:898-901`), and swatches are colour or dash alone
in several dialects — line samples distinguished by
`stroke-dasharray` (`topology.js:896`), border styles
(`enterprise.css:641-643`), and 9–11px dots
(`enterprise.css:3318`, `3320`) — so identity can rest on
colour and dash pattern with no shape or word redundancy.
`aria-describedby` appears only 6 times across the panel
files, so almost no legend is programmatically tied to the
chart, graph, or donut it decodes; reading order alone implies
the relationship.

The native form legend is a separate, thinner dialect. Only
two `<legend>` elements ship, both `sr-only` and baked in
English ("FRP transport options", "Auto Pool",
`index.html:2618`, `2685`), while a third `<fieldset>` ships
with no legend at all (`index.html:2341`), so a form group can
be named for assistive technology in one language only, named
nowhere, or named by a neighbouring heading and hint instead.
Size and survival drift locally: legend text takes
`--fs-small` (`index.html:438`), `--fs-caption`
(`enterprise.css:639`, `quantum-mesh.css:397`), literal 12px
(`enterprise.css:917`), or `--fs-body`
(`enterprise.css:3316`); on phones the traffic legend stops
wrapping and scrolls sideways with its scrollbar hidden
(`enterprise.css:1842-1843`), so a series key can sit
off-screen with no visible affordance; and `forced-colors`
appears nowhere in the panel files, so a legend whose identity
is carried by swatch colour and dash alone has no
system-colour survival story.

## 3. The legend contract

- **A legend must earn its key.** Content is presented as a
  legend only when it decodes real, Backend-published series,
  states, or group membership and a manager verdict records
  why a key, rather than direct labelling, carries the
  identity. A legend never creates a series, state, count, or
  threshold Backend did not publish, never substitutes for a
  heading, caption, axis, or empty state, and operational
  status is never carried by a legend alone. Inventing a
  legend dialect per section is forbidden.
- **One family, named variants, declared semantics.** A legend
  is exactly one of: series legend (chart or graph series,
  inert or toggling as declared); proportion legend (donut or
  share segments with counts); state legend (status or cable
  states); map legend (spatial marks, governed with its
  narrower process); or group legend (the native `<legend>`
  naming a form group). Each variant has one class or utility,
  defined once, states its association, interactivity, and
  swatch rule in the same declaration, and is never a stat
  row, filter bar, or action bar in legend clothing.
- **Identity is stated in words, never colour alone.** Every
  entry names its series, state, or segment in words in FA and
  EN, with count, denominator, unit, and range in words where
  a proportion or series is shown ("3 of 12" where a share is
  shown), and swatch, dash, shape, and position only reinforce
  the word. A legend is never baked into markup in one
  language only, an entry is never a bare swatch, dot, or dash
  without a name, and `title` alone is never the legend.
- **Association is declared, not implied.** Every legend is
  programmatically tied to the surface it decodes —
  `aria-describedby`, a labelled group, or the native
  fieldset/legend pairing for a form group — so assistive
  technology reaches the key with its surface, in FA and EN.
  Proximity, small type, and muted colour never carry the
  relationship alone, and a group legend is present for every
  fieldset, visible or `sr-only` by declared variant, never
  absent and never one-language.
- **Toggle behaviour is declared in the same rule.** A legend
  entry is either inert text or a real toggle control; the
  variant declares which, a toggling entry states its series
  and pressed state in words (`aria-pressed` plus a visible
  state that is not opacity or line-through alone), hiding a
  series never hides its legend entry or its count, and an
  all-off state is named rather than an empty chart. Inert
  entries take no tab stop and never look pressable.
- **Empty, loading, and failed surfaces keep a named key.**
  Where the decoded surface is empty, loading, or failed, the
  legend keeps its named entries or a named state text and
  never presents the previous legend, counts, or pressed
  states as current, and a legend never silently disappears
  when its data is unknown. State text follows the single
  copy system in section 7.
- **Type, swatch, and colour come from tokens only.** Legend
  text is set from the declared token at or above the 12px
  floor (`tokens.css:57`), swatch size, gap, and radius come
  from spacing and radius tokens, and series colours come
  from the declared series tokens with contrast proven in
  light and dark. Literal sizes and per-section swatch
  geometry are retired; identity is never carried by shrinking
  below the floor or by colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; entries follow the surface's series order
  in both directions, the swatch stays with its word, Latin
  identifiers and numbers stay isolated in `<bdi>` under Q4,
  and no mirroring reverses a series order, a dash meaning, or
  what a count covers.
- **Legends keep their identity and actions.** Each legend
  names what it decodes in words, state and freshness are
  stated beside it and never by colour alone, and any action
  inside or beside a legend is a real control keeping the
  32px fine-pointer and 44px touch floors. A toggling entry
  declares its effect in words; no legend action is reachable
  only by hover.
- **Size and survival are declared.** A legend wraps with its
  surface without clipping entries, counts, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a scrolling legend strip is a named
  variant with a visible affordance and keyboard reach to
  every entry, never a hidden scrollbar alone. In
  forced-colors, entry identity and pressed state survive in
  system colours and words; under reduced-motion, legend entry
  or update transitions still without moving content or
  implying a value change that did not happen.

## 4. Proposal gate

Every legend change is one record naming: the change class
(add, re-variant, re-associate, re-word, re-swatch, restyle,
remove); why direct labelling, a caption, or a stat row cannot
carry the identity as well; the series, state, count, and
threshold semantics as published by Backend, including what
each entry means; the variant and its association and toggle
rule; the surfaces and sections affected; the legend and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; legend wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
legend to fake data, hide required values, or carry state is
forbidden. No data, series, or eligibility is invented here;
an unproven legend stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Legend proof, every change

Proof is per surface, never per legend in isolation, in FA and
EN, light and dark.

- Every legend actually takes effect with its declared variant
  and semantics: the declared association and toggle behaviour
  are present at that call site, verified in the rendered
  layout, not assumed from the class name.
- The legend is announced with its surface; every entry reads
  in words with count, denominator, and pressed state where
  applicable, toggling works by keyboard, and empty, loading,
  and failed states are named, never a stale legend or a blank
  strip.
- Visual, DOM, tab, and assistive order agree in both
  directions; entries follow series order, the swatch stays
  with its word, and no count or dash meaning is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no entry, count, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, a scrolling strip keeps its affordance and keyboard
  reach, and actions keep the 32/44 floors.
- Entry identity and state read from words beside the surface;
  removing colour, dash, and swatch loses no information.
- Focus survives update and re-render; toggling entries are
  reachable by keyboard with effect announced, and hiding a
  series never strands focus or removes its entry.
- In forced-colors, no identity or pressed-state signal was
  secretly carried by colour or tint; under reduced-motion,
  legend transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never legend acceptance, and code reading alone never
passes an association or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, association, and toggle rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared legend
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, association, and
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
  of 62 keys are wired today. Legend state and empty text
  follow the same rule; no legend entry or group legend is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Legends inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No legend change waives either gate; a destructive
  legend-adjacent action still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no legend labels a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection legend pattern is introduced under D1.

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
one legend score. A legend change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
association declared and identity in words, C4 counts,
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
the only pass; family and semantics, association and identity,
counts and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because legends
are rebuilt per surface as chart, cluster, usage, agent, mesh,
and topology dialects with no shared semantics, only one
legend toggles while the rest are inert spans, identity rests
on swatch colour and dash in several dialects, one key and
both group legends are baked in English only, a fieldset ships
with no legend, almost none is programmatically associated
with its surface, the phone legend scrolls with a hidden
scrollbar, and no forced-colors layer exists, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LGD1 | Manager verdict adopting this legend process | Manager, UI/UX |
| LGD2 | One legend family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LGD3 | Association declared for every legend and fieldset, FA and EN | Frontend #1, Backend |
| LGD4 | Entry identity, count, and denominator in words, never colour alone | Frontend #1, QA |
| LGD5 | Empty, loading, and failed legend states named | Frontend #2, Backend |
| LGD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LGD7 | Toggle rule, pressed state in words, and focus survival | Frontend #1, QA |
| LGD8 | Legend state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LGD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LGD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next series key, donut key, state key,
map key, or form-group legend change so variant, association,
identity, and toggle behaviour apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
