# Breakpoint process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (breakpoint verdicts, layout behaviour at
each width, text, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document defines how a breakpoint is proposed, proven, changed, and
retired. It adds no breakpoint, changes no code, and claims no section
acceptance or sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[navigation shell](navigation-shell-standard.md),
[table](table-standard.md), [state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The responsive
standard owns the widths; this document is the change path that feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Breakpoint values, behaviour per width, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires queries and pilot | QA |
| Query wiring, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning or completeness of data shown at a narrow width | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own breakpoint change. Design tokens are
UI/UX-owned; credential and server tokens are DevOps-owned. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- The merged responsive standard declares two switch widths, **640px**
  and **1024px**, with acceptance widths 1440, 1024, 768, and 375, no
  page-level horizontal scroll, and hiding data forbidden.
- The shipped queries do not yet match that declaration. Across the
  panel stylesheets and inline styles read (`enterprise.css` 82
  `@media` rules, `index.html` 22, `quantum-mesh.css` 11, `meshtabs.js`
  10, `tokens.css` 3, `base.css` 2), width conditions use at least
  fourteen distinct values — 480, 500, 560, 600, 640, 700, 760, 761,
  768, 799, 800, 900, 1020, 1200, and 1240px among them — while
  **1024px appears in zero width media queries**. The declared second
  switch is unimplemented as a query.
- 640px is the only declared switch with real adoption: 11 width
  conditions in `enterprise.css`, 4 in `index.html`, and 1 each in
  `base.css`, `tokens.css`, and `meshtabs.js`. Even it competes with
  near neighbours 600, 620 (5 literal uses in `enterprise.css`, 1 in
  `quantum-mesh.css`), and 700px.
- JavaScript carries its own width logic beside the CSS: `matchMedia`
  appears 8 times in `app.js` and 4 in `index.html`, and `innerWidth`
  3 times in `app.js`, with no single declared source tying the JS
  thresholds to the CSS switches.
- Data hiding still ships at narrow widths: a `hide-sm` rule exists in
  `quantum-mesh.css`, and earlier merged audits recorded hidden agents
  columns and a 620px benchmark table without the stacked layout.
  Narrower never means less data; these are migration debt, not a
  pattern to copy.

None of this is a rendering claim. No breakpoint beyond the merged
640/1024 declaration is invented here; a new or moved width binds only
after a recorded verdict with rendered evidence in FA and EN.

## 3. When a breakpoint change may be proposed

A new width is the last resort, not the first. The proposal record
proves all four points before anything lands:

1. **A named layout failure.** The exact section, component, and width
   range where content breaks at 640 or 1024 is named, with the
   failure rendered in FA and EN. "Looks tight" is not a failure.
2. **Reflow tried first.** Stacking, wrapping, internal scroll, and
   container-relative layout were rendered and shown insufficient; a
   breakpoint never substitutes for a layout that should reflow.
3. **Both sides specified.** Behaviour immediately above and below the
   proposed width is declared for every affected surface, including
   navigation, tables, drawers, and dialogs, with no data or action
   lost on either side.
4. **Call-site denominator declared.** Every query, `matchMedia`, and
   `innerWidth` check the change migrates is counted before migration,
   and the count only shrinks; no near-neighbour width is added
   silently beside an existing switch.

Per-section private widths, device-name breakpoints, and user-agent
width logic are not contribution sources. Every switch is one of the
declared widths, named once, consumed everywhere.

## 4. Breakpoint contract

- **Two switches:** 640px separates the compact single-column layout;
  1024px separates the intermediate layout from the full shell. A
  surface that needs a third behaviour proves it under section 3 or
  reflows within its band.
- **Acceptance widths are proof, not switches:** 1440, 1024, 768, and
  375 are where behaviour is demonstrated in FA and EN, both themes;
  passing at a switch width alone proves nothing about the band.
- **No data hidden by width:** a narrower band reflows, stacks, or
  scrolls internally; it never drops a column, row, action, or status
  to fit. `hide-sm`-style removal is forbidden as a responsive
  technique.
- **No page horizontal scroll** at any acceptance width; wide content
  scrolls inside its own labelled region with a visible affordance.
- **Targets survive narrowing:** no control falls below 32px on fine
  pointers or the 44px touch token because the band narrowed.
- **Zoom is a width change:** 200% zoom re-enters the same bands with
  the same behaviour; nothing is reachable only unzoomed.
- **JS and CSS share one source:** any `matchMedia` or `innerWidth`
  threshold equals a declared switch and is defined beside it, so the
  two can never drift into different layouts at the same width.

## 5. Change and migration contract

- **Moving a switch is breaking:** every surface in the moved band is
  re-proven at all four acceptance widths in FA and EN before the move
  lands; the denominator of affected queries is declared first.
- **Near neighbours migrate or justify:** 600, 620, 700, 760, 799, 900,
  and the other shipped widths each either migrate to 640/1024 or carry
  a recorded verdict naming the failure that keeps them. Silence keeps
  nothing.
- **One band, one behaviour:** two surfaces in the same section never
  switch at different widths for the same relationship; a table and
  its toolbar change together.
- **State survives crossing:** resizing or rotating across a switch
  preserves selection, scroll position in lists, open drawer or
  dialog, and unsaved input; a breakpoint is a layout event, never a
  reset.

## 6. RTL and language contract

- **Widths are direction-neutral:** FA and EN switch at the same 640
  and 1024; longer FA strings reflow inside the band and never earn a
  private width without a verdict naming the script metric.
- **Logical properties carry the change:** band layouts use
  `margin-inline`, `padding-inline`, and `inset-inline`, so the narrow
  layout mirrors correctly instead of being re-authored per language.
- **Technical values stay isolated:** Latin identifiers and numbers in
  FA layout sit in `<bdi>`; the narrow-band proof includes the longest
  real value, not a placeholder.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  `tuNoVitals` is added only with the approved #200 text, and the 29
  dead keys are removed only after proving no consumption, with tests.
  Breakpoint work never introduces a second copy path; 0 of 62 keys
  are wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end
  detail drawer for agent detail, with no separate detail page and
  dialog only for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The drawer must behave in every band; this is a
  decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No breakpoint
  change waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 only declared 640/1024
switches consumed; C3 no data or action hidden by width; C4 acceptance
widths proven in FA/EN; C5 JS thresholds share the CSS source; C6
near-neighbour migration denominator declared; C7 P0 gate closed; C8
screenshot evidence in both languages and themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes
everywhere because it is shared; declared switches are partial because
640 is adopted while 1024 has zero width queries and fourteen other
widths ship beside them; no-hidden-data is partial because `hide-sm`
and hidden columns still ship; acceptance widths are partial because
behaviour is declared without rendered proof; the JS source is partial
because `matchMedia` and `innerWidth` thresholds are undeclared beside
the CSS; migration is partial because no denominator is declared; the
P0 gate fails everywhere; screenshot evidence fails everywhere at
**0/108**. No section acceptance, compliance, or sign-off is claimed.

## 9. Queue BP1–BP10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| BP1 | Record the breakpoint change template: failure, reflow tried, denominator | UI/UX | Merged record used by the next breakpoint PR |
| BP2 | Declare the width-query denominator per file, CSS and JS | Frontend #1, Frontend #2 own sections | Counted inventory on merged `dev` |
| BP3 | Implement the 1024 switch or verdict its removal from the standard | UI/UX verdict, Frontend #1 | Recorded verdict plus query proof |
| BP4 | Migrate near-neighbour widths to 640/1024 or verdict each keeper | Frontend #1, Frontend #2 own sections | Denominator only shrinks, QA verified |
| BP5 | Remove `hide-sm` and hidden-column behaviour; reflow instead | Frontend #2 own sections, Frontend #1 | No-hidden-data proof at 375 in FA/EN |
| BP6 | One declared source for JS thresholds equal to the CSS switches | Frontend #1 | Shared-constant grep proof |
| BP7 | State-survival check across both switches, drawer and dialog open | QA, UI/UX | Resize/rotate record per section |
| BP8 | Acceptance-width proof 1440/1024/768/375 in FA/EN, both themes | QA, UI/UX acceptance | Rendered record, none claimed today |
| BP9 | Close both P0 gates before any section breakpoint acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| BP10 | Screenshot evidence FA/EN, dark/light, at the frozen seed | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A switch width is retired only with a recorded verdict, a declared
call-site denominator for every query and JS threshold that referenced
it, scripted proof of no remaining consumption on the merged tree, and
declared behaviour for every surface in the band it governed. A surface
that loses its switch keeps its data and actions in the surviving
bands, never a silent collapse. No retirement duration is invented; an
unknown consumer blocks removal, and rollback is the exact merge SHA.
