# Skeleton and placeholder process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (placeholder semantics, reserved
geometry, announcement, reduced-motion substitution, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document
governs how a surface says "the real content is not here yet"
without inventing a value, shifting the layout, or moving for an
operator who asked for stillness. It changes no loading
behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[loading and skeleton](loading-skeleton-standard.md),
[empty and error states](empty-error-state-standard.md),
[motion](motion-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Placeholder semantics, geometry, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Skeleton implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| What is loading, its real shape and arrival semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend states what is actually
in flight and what shape will arrive; UI/UX states how the wait
is drawn, announced, and stilled. Neither may invent the other's
half: a placeholder never promises rows, counts, or a duration
Backend does not publish, and a real wait is never hidden behind
a fake zero, a stale value dressed as live, or silence.

## 2. Skeleton behaviour on merged `dev` today

Five placeholder dialects ship side by side. The generic one is
`.ent-skel`, a 14px block with a 1.4s shimmer sweep
(`enterprise.css:156-162`), emitted by two duplicate helpers —
`skel(n)` in `app.js:303-307` and again in `meshtabs.js:425-429`
— plus inline repeats in `topology.js:2651` and `2678` and seven
hardcoded blocks in `index.html`. The dashboard has its own
final-size treatment: `.dash-loading` blanks KPI values at their
real geometry and reserves the chart at 240px, 180px at 640px
and below (`enterprise.css:490-515`), with `aria-busy="true"` on
the grid (`index.html:1585`) cleared on success and on error
(`app.js:2468`, `3168`, `3539`). Shaped skeletons exist in
pockets: engine cards (`.eng-skel`, `enterprise.css:2042-2047`,
built at `app.js:12906`), artifact rows (`.art-skel`,
`enterprise.css:2109-2110`), and topology list rows
(`.topo-list-skel`, `enterprise.css:1348-1350`). The legacy mesh
surface runs a fourth system, `.skeleton` with its own 1.1s
background sweep (`quantum-mesh.css:213-218`) emitted by
`skeletons(n)` (`mesh.js:452-456`) at fifteen call sites. The
fifth is the spinner, `.ent-spinner` (`enterprise.css:163-168`),
injected into buttons and status lines across `app.js`.

Announcement is the exception, not the contract. `aria-busy`
exists on exactly two regions — the dashboard grid and the
matrix setup box (`app.js:1947`) — and nowhere else a skeleton
renders. Skeleton blocks carry no `aria-hidden`, their
containers carry no busy state and no `role="status"`, so
assistive technology meets empty divs and silence: loading
starting, loading finishing, and loading failing are announced
only where a separate error or empty block happens to speak.
The spinner is `aria-hidden` at one call site (`app.js:1973`)
and bare at the rest, beside hardcoded English gerunds
(`Working…`, `Removing…`, `Applying…`) outside the single copy
system. The dashboard blanks values with transparent colour and
hidden children while the initial `—` text stays in the DOM
under `aria-busy`, so what is read during the wait is ungoverned.

Geometry is honest in one dialect and arbitrary in the others.
The dashboard reserves final size and never shows a dash as a
value; the generic helper emits two to six identical 14px lines
whatever will arrive, so cards, tables, and boards change height
when data lands. The cost is recorded in the code itself: a
filter re-render in agent detail keeps the old body because "the
skeleton used to shrink the page and throw the operator to the
top" (`meshtabs.js:3011-3013`), and a scroll-restoration wrapper
exists for the same reason (`meshtabs.js:3268-3274`) — local
workarounds, not a declared first-load-versus-refresh rule.
Elsewhere a refresh or filter click replaces real content with
generic lines (`meshtabs.js:918`, `2281`, `3716`), discarding
the operator's context to say what a busy marker on the existing
content would say. No minimum-display or flash rule is declared
anywhere, and no timing evidence is recorded from which one
could be set honestly.

Reduced motion is layered but incomplete as meaning. The blanket
guard in `base.css:107-114` collapses animation and transition
durations panel-wide, and `.ent-skel`, `.ent-spinner`, and the
dashboard shimmer each stop under
`prefers-reduced-motion: reduce` (`enterprise.css:169`, `507-509`).
The legacy `.skeleton` has no rule of its own and relies on the
blanket. But stilling the shimmer leaves blank blocks: no static
pending label, dashed outline, or text substitute replaces the
motion, so the operator who asked for stillness gets the least
information. The shimmer sweep itself is physical —
`translateX(-100%)` to `translateX(100%)`, background-position in
the legacy dialect — and never mirrors with inline direction,
so FA/RTL and EN/LTR sweep the same way by accident, not by
contract. `forced-colors` appears nowhere in the ten panel
files, so every placeholder surface, boundary, and spinner arc
is unproven there.

## 3. The skeleton and placeholder contract

- **One placeholder family, named kinds.** A wait is drawn by one
  component in declared kinds — shaped skeleton for a known final
  layout, line skeleton for text-shaped content, spinner only
  inside a control or status line that already names the action,
  and a busy marker on existing content for refresh. The same
  wait never changes dialect between sections, and no section
  grows a private helper; the duplicate `skel()` definitions and
  the legacy `.skeleton` are migration debt, not patterns.
- **Reserved geometry, no shift.** A skeleton occupies the final
  layout's size at every acceptance width (1440/1024/768/375)
  and 200% zoom: same card, row, and chart heights, same column
  structure, so content arriving moves nothing the operator is
  reading or about to tap. Line counts follow the real shape
  Backend publishes, never a default of three; where the shape
  is genuinely unknown, the region reserves a declared minimum
  and says so, rather than faking precision.
- **Honest placeholder, never a value.** A placeholder shows no
  number, count, name, or status that could be read as data: no
  fake zero, no dash presented as a measurement, no stale value
  left unmarked, no skeleton row count that implies a total.
  Unknown stays unknown; the first real paint replaces the
  placeholder whole, and a partial arrival is labelled partial,
  never silently completed by placeholder rows.
- **First load and refresh are different waits.** First load,
  with nothing real to show, may skeleton. Refresh, filter, and
  background poll keep the existing content visible under a busy
  marker with its age stated where Backend publishes it; they
  never blank real rows into generic lines, never shrink the
  page, and never move scroll or focus. A skeleton that replaces
  content the operator is using is a defect, not a style.
- **Announced once, silent blocks.** The loading region carries
  `aria-busy` for exactly the wait's duration; skeleton blocks
  are `aria-hidden`; one polite status announcement names what
  is loading in the current language from the single copy
  system, and completion or failure is announced once — never a
  stream, never per-row, never silence. Focus never moves into
  or out of a placeholder, and a control that starts a wait
  keeps its name and states busy on itself.
- **Reduced motion substitutes, never deletes.** Under
  `prefers-reduced-motion: reduce` the shimmer and spinner stop
  and a static pending presentation takes their place — a named
  label or dashed reserved outline — carrying the same
  information: what is loading, where, and that it has not
  arrived. Motion is never the only carrier of "still waiting",
  in either language, and the blanket guard is a floor, not the
  design.
- **Direction and appearance are tokenised.** The sweep, where
  motion is allowed, follows inline direction in FA/RTL and
  EN/LTR by declaration. Placeholder surfaces, boundaries, and
  spinner arcs come from tokens in both themes and every accent
  preset, are never colour alone, and in forced-colors survive
  in system colours (`Canvas`, `CanvasText`, `GrayText`) with
  the reserved geometry intact. No timing number — minimum
  display, flash threshold, shimmer period as a promise — is
  invented; any such value enters only with Backend/QA
  measurement on a declared profile.

## 4. Proposal gate

Every skeleton or placeholder change is one record naming: the
change class (add kind, reshape, restyle, change announcement,
change refresh behaviour); the section and surface it serves;
the Backend-published shape and arrival semantics it reserves
for; why a skeleton and not a busy marker, spinner, or kept
content; the exact FA and EN loading announcement; the reserved
geometry at each acceptance width; first-load versus refresh
behaviour; the reduced-motion substitute; the surfaces and
sections affected; the call-site denominator counted on merged
`dev` before the change, both `skel()` helpers, the legacy
`skeletons()` sites, the shaped pockets, and every spinner
injection included; the keyboard, touch, and
assistive-technology path; contrast pairs in both themes; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued.
Inventing a row count, a duration, or a timing threshold is
forbidden; an unproven shape stays a declared minimum. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Reduced-motion, announcement, and geometry proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- With reduced motion requested, nothing shimmers, spins, or
  pulses, and a static label or outline still says what is
  loading and where; the wait is as legible still as moving.
- A screen reader hears one named loading announcement, busy on
  the region for exactly the wait, silence from the blocks
  themselves, and one completion or failure announcement; it
  never hears placeholder text as data.
- Content arriving moves nothing: card, row, and chart heights
  before and after match at 1440/1024/768/375 and 200% zoom,
  and scroll and focus stay where the operator left them.
- A refresh or filter change keeps real content under a busy
  marker; no real row is replaced by generic lines, and stale
  content is labelled, never dressed as live.
- With colour removed entirely, placeholder, empty, and error
  are still distinguishable, and no placeholder can be mistaken
  for a value, a count, or a status.
- In forced-colors the reserved geometry and boundary survive
  in system colours; in FA/RTL the sweep direction and the
  announcement follow the language, and the static substitute
  needs no direction at all.

A placeholder that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never skeleton acceptance, and code reading alone never
passes a reduced-motion or announcement item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all five dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kinds, geometry, and announcement contract before the
   verdict, not after.
3. **Implement** — Frontend #1 builds the shared placeholder on
   the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Geometry, announcement, and reduced-motion substitute change
   together, never the shimmer now and the label later.
4. **Verify** — QA re-checks every named surface with reduced
   motion, by keyboard, with colour removed, in forced-colors,
   and across a refresh; the denominator never silently shrinks,
   and a removed dialect needs scripted proof its call sites are
   gone from the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Loading announcements and spinner gerunds are copy and follow
  the same rule; a hardcoded English `Working…` is migration
  debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. The drawer loads under the same placeholder
  contract — reserved geometry, one announcement, static
  reduced-motion substitute — and never skeletons over content
  the operator is reading. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No placeholder change
  waives either gate; the shadowed helper is this process's own
  wound — the busy announcement a loading control owes cannot be
  made by the helper that ships — and a confirmation opened over
  a loading surface still focuses Cancel.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no placeholder states a freshness or
  duration limit Backend has not published, and no skeleton
  selects in bulk or reorders what D1 and D4 fix.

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
skeleton score. A placeholder change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one placeholder family with named kinds,
C3 reserved geometry with no layout shift,
C4 honest placeholder, never a value,
C5 busy and completion announced once,
C6 reduced-motion substitute carries the meaning,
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
only pass; one-family kinds, reserved geometry, honest
placeholder, announced busy state, and the reduced-motion
substitute are partial because five dialects ship (generic
`.ent-skel` from two duplicate helpers, dashboard final-size,
shaped pockets, legacy `.skeleton`, spinner), generic line
counts reserve no real shape and shrink the page on re-render,
`aria-busy` exists on two regions only with no loading
announcement and no `aria-hidden` on the blocks, stilling the
shimmer leaves blank blocks with no static pending label, the
sweep never mirrors with inline direction, and `forced-colors`
is absent panel-wide, while both P0 gates and screenshot
evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SKP1 | Manager verdict adopting this skeleton and placeholder process | Manager, UI/UX |
| SKP2 | One placeholder family; retire duplicate `skel()` helpers and legacy `.skeleton` | Frontend #1, UI/UX |
| SKP3 | Reserved final geometry on every skeleton surface; no layout shift | Frontend #1, QA |
| SKP4 | Refresh keeps real content under a busy marker; no blanking rows | Frontend #2, QA |
| SKP5 | `aria-busy` on the loading region, `aria-hidden` blocks, one announcement | Frontend #1, QA |
| SKP6 | Static reduced-motion substitute naming what is loading | Frontend #1, QA |
| SKP7 | Sweep follows inline direction; tokenised surfaces, forced-colors layer | Frontend #2, QA |
| SKP8 | Loading copy from the single system; retire hardcoded gerunds | Frontend #2, UI/UX |
| SKP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SKP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next loading surface, skeleton, or refresh
change so geometry, announcement, and reduced-motion behaviour
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
