# Empty illustration process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (empty-state meaning, artwork
semantics, copy, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
an illustration, pictogram, or decorative artwork enters, changes,
or leaves an empty, filtered-empty, error, partial, or first-run
surface. It adds no asset, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[empty and error state](empty-error-state-standard.md),
[iconography](iconography-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Empty-state meaning, artwork semantics, copy, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared empty component, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Whether data is absent, filtered, failed, partial, or forbidden | Backend | Backend | QA |
| Release, server, asset hosting, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states why a surface has no rows;
UI/UX states how that reason is explained and whether artwork helps.
Neither may invent the other's half: artwork never implies that data
is absent when the read failed, that permission is missing when
Backend has not said so, or that a first-run action is safe when its
consequence has not been published.

## 2. Empty artwork on merged `dev` today

No empty-state illustration ships. The word `illustrat` appears in
none of the ten panel files read on merged `dev`; there is no
illustration component, asset registry, provenance record, or
artwork variant. What ships is a shared empty shell with a small
decorative icon: `.ent-empty` is a dashed, tokenised block
(`enterprise.css:145-155`) whose `.ent-empty-ic` tile is 38px and
whose inline SVG is 22px, followed by a title, optional explanation,
and optional action (`enterprise.css:237-246`). That restraint is
sound — text, not artwork, carries the state — but the shell is
built by parallel dialects. `stateEmpty` in `app.js:99-108` uses an
inbox glyph at stroke 1.6, `role="status"`, title, message, and an
optional action; `entEmpty` in `meshtabs.js:430-434` uses a
different circle-and-line glyph, no role, and title only; topology
builds its filtered-empty block inline with no icon at all
(`topology.js:1486`). Error artwork is likewise duplicated three
times with near-identical warning triangles (`app.js:101`,
`meshtabs.js:431`, `topology.js:264`), and two further one-off
empty glyphs are inlined beside their copy (`app.js:13377`,
`14368`).

The copy beside the artwork is uneven in exactly the way artwork
must never be asked to repair. Some empties are educational, with
title, explanation, and next step (`app.js:10342`, `10493`); others
are title-only with no action (`app.js:10017`, `10072`, `13064`),
and several render a bare sentence inside the shell with neither
icon nor action (`app.js:11072`, `11143`, `11232`). Filtered-empty
is not consistently distinguished from truly empty: topology says
no topology matches the search and offers clearing it
(`topology.js:1486`), while other no-match surfaces reuse the same
shell and wording shape as first-run absence. The only `<img>`
elements in the panel are engine and flag artwork with their own
alt treatment (`app.js:12939`, `meshtabs.js:1198`, `2380`, `3145`,
`topology.js:1534`); none is an empty-state asset, and no empty
surface depends on a raster file, a background image, or an
external source. `forced-colors` appears nowhere in the ten panel
files, so the dashed boundary, tile, and glyph are unproven there,
and empty copy mixes localised strings with hardcoded English
outside the single copy system.

## 3. The empty illustration contract

- **Text first, artwork last.** Every empty surface states, in
  visible FA and EN text, what is absent, why, and the one correct
  next action or an honest statement that none exists. Artwork is
  optional decoration that may reinforce that text; it never
  replaces the title, explanation, action, or state word, and a
  surface with artwork but no explanation fails.
- **One shell, named variants.** Empty artwork lives only inside
  the single shared empty component, in exactly these variants:
  first-run empty, filtered-empty, error, and partial. Each variant
  has one named glyph or illustration, one geometry, and one copy
  shape; parallel builders and one-off inline glyphs are migration
  debt, not patterns. Loading is a skeleton, never an illustration,
  and a stale or pending surface is never dressed as empty.
- **The reason is Backend truth.** First-run, filtered, failed,
  partial, and forbidden are different states with different copy
  and actions, chosen from a Backend-published reason. Artwork
  never softens an error into emptiness, never shows a cheerful
  first-run scene for a failed read, and never implies permission,
  eligibility, freshness, or a stale limit Backend has not
  published.
- **Decorative means silent.** Empty artwork carries no information
  the text does not, so it is hidden from assistive technology
  (`aria-hidden="true"`, empty `alt` for any raster) and is never
  focusable, never a link or button, and never the only cue for
  the variant. If artwork ever carries real information, it stops
  being empty decoration and needs a named accessible alternative
  under the iconography and accessibility standards.
- **No baked-in words, numbers, or data.** Artwork contains no
  text, label, count, logo-as-status, fake row, fake chart, or
  sample entity in either language. A picture of data is not data:
  an empty chart shows its honest no-data state, never a drawn
  series, and an empty list never shows ghost rows that could be
  read as real agents, tunnels, or cores.
- **Provenance before pixels.** Every asset has a record naming its
  source, author or generator, licence or ownership basis, file,
  dimensions, byte size, and the surfaces using it. An asset whose
  rights are unproven stays unbuilt; no external, stock, or
  generated asset, licence, or source is assumed by this document.
  Inline SVG from the panel's own icon vocabulary is preferred
  over a new raster file.
- **Tokenised, theme-proof, direction-aware.** Artwork draws from
  tokens or `currentColor` in both themes and every accent preset,
  never a literal palette that only works on one surface. In
  forced-colors the shell boundary, glyph, title, and action
  survive in system colours and the artwork may disappear without
  losing meaning. Directional artwork mirrors in FA/RTL only when
  direction is part of its meaning; data, time, and traffic
  direction never mirror.
- **Geometry never eats the message.** Artwork has reserved
  geometry so its arrival or failure moves nothing, scales inside
  its container at 1440/1024/768/375 and 200% zoom without
  horizontal page scroll, shrinks or drops before the title,
  explanation, or action is truncated, and never pushes the action
  below the fold of a compact empty. A failed or blocked asset
  leaves the complete text state, never a broken-image mark.
- **Motion is optional and removable.** Empty artwork does not
  loop, pulse, or celebrate by default. Any motion is declared,
  stops under reduced motion with the full text state intact, and
  never implies live data, progress, or freshness.

## 4. Proposal gate

Every empty-artwork change is one record naming: the change class
(add, remove, replace, re-variant, restyle); the section and the
Backend-published reason it presents; the variant; the exact FA and
EN title, explanation, and action text; the asset record from
section 3 or the inline glyph definition; the surfaces and sections
affected; the call-site denominator counted on merged `dev` before
the change, parallel builders and one-off glyphs included; the
decorative-semantics proof; geometry at the acceptance widths;
contrast of glyph and boundary on the rendered surface in both
themes; the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not queued.
Adding artwork to compensate for missing copy, a missing action, or
an unpublished Backend reason is forbidden. A proposal without a
manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Copy, semantics, and failure proof, every change

Proof is per surface, never per asset in isolation, in FA and EN,
light and dark.

- With artwork removed entirely, the surface still states what is
  absent, why, and the next action; nothing is understood only from
  the picture.
- A screen reader hears the title, explanation, and action once,
  hears no artwork, and can tell first-run, filtered, error, and
  partial apart from text alone.
- Filtered-empty names the active filter or search and offers
  clearing it; first-run offers the real first action; error offers
  retry of the exact failed read; partial keeps the data that did
  arrive visible beside the notice.
- With the asset blocked or failed, the complete text state renders
  with no layout shift, no broken-image mark, and no missing action.
- At 1440/1024/768/375 and 200% zoom, artwork shrinks or drops
  before any text truncates, and the action keeps the 32px
  fine-pointer and 44px touch floors in FA/RTL and EN/LTR.
- In forced-colors the boundary, title, and action survive in
  system colours; with reduced motion nothing moves and every word
  remains; in print the text state prints complete with or without
  the artwork.

Artwork that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never empty-state acceptance, and code reading alone never passes
a semantics or failure item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, parallel builders and title-only
   empties included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, copy, and decorative semantics before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared empty component
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Artwork, copy, and action change together, never the
   picture now and the words later.
4. **Verify** — QA re-checks every named surface with artwork
   removed, with the asset blocked, by keyboard, by touch, and in
   forced-colors; the denominator never silently shrinks, and a
   removed builder or glyph needs scripted proof its state text
   lives on the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual and copy result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old artwork.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Empty title, explanation, and action text is state copy and
  follows the same rule; artwork never carries a second wording.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An empty drawer follows this same contract,
  and the row state and drawer state for one entity never disagree.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No empty artwork waives
  either gate; a destructive first action still confirms with focus
  on Cancel, and a busy retry still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no empty surface states an age, freshness,
  or stale limit Backend has not published, and no artwork ranks,
  bulk-selects, or reorders what D1 and D4 fix.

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
empty-state score. An artwork change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one empty shell with named variants only, C3 text-first copy
with a real next action, C4 Backend-true reason per variant,
C5 decorative artwork silent to assistive technology,
C6 tokenised geometry with forced-colors and asset-failure survival,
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
only pass; one-shell, text-first copy, Backend-true reason,
decorative silence, and tokenised geometry are partial because a
real shared shell with a silent 22px glyph ships beside parallel
builders, title-only empties, and inconsistent filtered-empty
wording, with no illustration component, provenance record, or
`forced-colors` layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| EMP1 | Manager verdict adopting this empty illustration process | Manager, UI/UX |
| EMP2 | One empty component; retire parallel builders and one-off glyphs | Frontend #1, UI/UX |
| EMP3 | Title, explanation, and action on every empty surface | Frontend #2, UI/UX |
| EMP4 | Backend-published reason per empty variant | Backend, QA |
| EMP5 | Filtered-empty distinct from first-run, with clear-filter action | Frontend #2, QA |
| EMP6 | Asset provenance record before any new artwork file | UI/UX, DevOps |
| EMP7 | Tokenised artwork; forced-colors and asset-failure survival | Frontend #1, QA |
| EMP8 | Empty copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| EMP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EMP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next empty surface, illustration asset, or
first-run change so copy, provenance, and decorative semantics
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after
a recount.
