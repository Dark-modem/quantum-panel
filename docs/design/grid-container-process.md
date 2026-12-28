# Grid and container process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (grid and container contract, responsive
behaviour, RTL layout, text, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document defines how a grid, page container, or
container-query breakpoint is proposed, verified in FA/EN, and retired.
It adds no token, changes no code, and claims no section acceptance or
sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The spacing
standard owns the `--sp-*` scale; this document is the grid and
container change path that consumes it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Grid/container contract, responsive and RTL layout, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires shell and pilot | QA |
| Shell grid, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning or completeness of data a region presents | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own grid change. Design tokens are
UI/UX-owned; credential and server tokens are DevOps-owned, and the two
meanings are never merged in one record. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- One page-width token exists: `--ent-w-page: 1180px` at
  `internal/panel/tokens.css:461`, consumed by `.ent-page` in
  `enterprise.css:8` and `.page` in `index.html:155`, the latter a grid
  with `margin-inline:auto` and `--sp-*` padding. A second, wider
  container ships beside it: `.wrapg{max-width:1300px}` in
  `base.css:13`, so two page widths coexist without a named contract.
- Grid is widespread but uncontracted: `display:grid` appears 161
  times in `enterprise.css`, 47 in `index.html`, 6 in `base.css`, and 3
  in `quantum-mesh.css`, with 92 `grid-template-columns` declarations
  in `enterprise.css` alone and no declared column system tying them.
- Container queries are real but local: `container-type: inline-size`
  appears twice in `enterprise.css` (`#clMapBody` at line 601 and
  `.xr-link, .xr-wiz` at line 1058) and once in `index.html`
  (`.kpi` at line 236), with 12 `@container` rules total, several
  naming a `dash` container that is never declared with
  `container-name` in the files read.
- Responsive behaviour is viewport-led: 82 `@media` rules in
  `enterprise.css`, 22 in `index.html`, 11 in `quantum-mesh.css`, and 2
  in `base.css`, at many widths (640, 700, 760, 799, 900, 1200 among
  them); the merged switch widths 640/1024 are not the shipped set,
  and 1024 appears in no stylesheet read.
- Dialog and drawer widths are literal `min()` pairs, for example
  `min(94vw, 520px)`, `min(640px, 92vw)`, `min(94vw, 760px)`, and the
  navigation drawer `min(84vw, 300px)` in `index.html`, with no width
  token family behind them.

None of this is a rendering claim. No breakpoint, container width, or
column count beyond the merged values above is invented here; a new
one binds only after a recorded verdict with rendered evidence in FA
and EN at the acceptance widths.

## 3. When a grid or container change may be proposed

A new container, column system, or breakpoint is the last resort, not
the first. The proposal record proves all four points before anything
lands:

1. **A named region and failure.** The exact section, region, and
   width at which the current grid breaks — overflow, hidden data,
   unreadable measure — is named with rendered evidence. "Looks
   sparse" is not a failure.
2. **Existing widths tried first.** The nearest shipped container and
   breakpoint widths were rendered in FA and EN and shown to fail; a
   width chosen for one language is paid for by the other.
3. **No data hidden.** The record proves the narrower form reflows,
   stacks, or scrolls internally and never drops a column, row, or
   action, and that no interactive target falls below the 32px
   fine-pointer floor or the 44px touch token.
4. **Call-site denominator declared.** Literal widths and breakpoints
   the change migrates are counted before migration, and the count
   only shrinks; no literal is added silently beside a new token.

Per-section page widths, fixed pixel grids that clip FA text, and
breakpoints that exist only to hide content are not contribution
sources. Every shared width is a token in `tokens.css`, defined once.

## 4. Grid and container contract

- **One page container:** sections share the `--ent-w-page` measure
  with logical centring (`margin-inline:auto`); the 1300px `.wrapg`
  width is migration debt with a declared denominator, not a second
  standard.
- **Columns from the spacing grid:** grid gaps and region padding use
  the eight `--sp-*` steps only; tracks use `minmax(0, 1fr)` forms so
  long FA/EN values shrink instead of overflowing the region.
- **Container before viewport:** a component that changes form with
  its own width uses a named container query; viewport media queries
  are for shell changes only. Every named container is declared with
  `container-name` where it is established.
- **No data hidden by width:** a narrower region reflows, stacks, or
  scrolls internally; horizontal page scroll is a failure at every
  acceptance width (1440/1024/768/375), and hiding a column or action
  to fit is forbidden.
- **Reserved geometry:** loading and empty states occupy the grid
  area the loaded content will occupy, so arrival of data does not
  move controls under the pointer or shift focus.
- **Zoom and text scaling:** the grid survives 200% zoom and longer
  FA/EN strings by wrapping or stacking; truncation always keeps the
  full text reachable, never only in a `title`.

## 5. Responsive contract

- **Declared switch widths:** shell form changes at the merged
  640/1024 switches; the shipped spread (700/760/799/900/1200) is
  inventoried and either mapped to a switch or kept as a named,
  verdict-recorded exception — never silently multiplied.
- **Acceptance widths are proof, not design targets:** 1440, 1024,
  768, and 375 are where the grid is proven in FA and EN, dark and
  light; designing only for those four widths is a defect.
- **Internal scroll is labelled:** a region that scrolls internally
  at narrow width is a labelled region with a visible affordance;
  the page itself never scrolls horizontally.
- **Density never shrinks targets:** compact density may reduce
  insets by one `--sp-*` step; it never reduces a control below
  `--ctl-icon` 32px on fine pointers or `--ctl-touch` 44px on coarse
  pointers, at any container width.

## 6. RTL layout contract

- **Logical properties only:** `margin-inline`, `padding-inline`,
  `inset-inline`, and logical grid placement carry every directional
  choice; physical left/right placement is migration debt.
- **Inline axis mirrors, block axis does not:** reading-order columns,
  drawer placement at the inline end, and back/forward affordances
  mirror between FA and EN; vertical rhythm, chart time axes, and
  data flow direction never mirror.
- **Technical values stay isolated:** Latin identifiers, addresses,
  and numbers inside FA layout sit in `<bdi>` so grid tracks around
  them do not reorder; the proof includes the longest real value.
- **Both languages, same grid:** FA and EN use the same container and
  column contract; a language-specific width needs a verdict naming
  the script metric that forces it.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  `tuNoVitals` is added only with the approved #200 text, and the 29
  dead keys are removed only after proving no consumption, with tests.
  Layout work never introduces a second copy path; 0 of 62 keys are
  wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end
  detail drawer for agent detail, with no separate detail page and
  dialog only for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only in
  its own sections. This is a decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No grid change
  waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 one page container, no
second width; C3 declared column contract on the `--sp-*` grid; C4
named container queries before viewport queries; C5 responsive proof,
no hidden data, target floor kept; C6 literal-width migration
denominator; C7 P0 gate closed; C8 screenshot evidence in both
languages and themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes
everywhere because it is shared; the container is partial because
`--ent-w-page` is real while the 1300px `.wrapg` width ships beside
it; columns are partial because grid use is widespread without a
declared system; container queries are partial because they exist
locally with an undeclared `dash` name; responsive proof is partial
because breakpoints work without the merged switch contract;
migration is partial because no denominator is declared; the P0 gate
fails everywhere; screenshot evidence fails everywhere at **0/108**.
No section acceptance, compliance, or sign-off is claimed.

## 9. Queue GRD1–GRD10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| GRD1 | Record the grid change template: region, widths tried, denominator | UI/UX | Merged record used by the next grid PR |
| GRD2 | Declare the literal-width and breakpoint denominator per file | Frontend #1, Frontend #2 own sections | Counted inventory on merged `dev` |
| GRD3 | Retire the 1300px `.wrapg` width onto `--ent-w-page`, or verdict it | Frontend #1, UI/UX verdict | One page width, FA/EN render proof |
| GRD4 | Declare every named container with `container-name`, starting with `dash` | Frontend #1 | Grep proof plus container-query render |
| GRD5 | Map the shipped breakpoint spread to 640/1024 or record exceptions | UI/UX verdict, Frontend #1 | Breakpoint table with named exceptions |
| GRD6 | Width tokens for dialog and drawer `min()` pairs | Frontend #1, UI/UX acceptance | Token record, denominator only shrinks |
| GRD7 | No-hidden-data and no-page-scroll proof at 1440/1024/768/375 | QA, UI/UX | Measured record per section, FA and EN |
| GRD8 | Reserved-geometry check for loading and empty grid regions | Frontend #2 own sections, QA | No-shift record at the frozen seed |
| GRD9 | Close both P0 gates before any section layout acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| GRD10 | Screenshot evidence FA/EN, dark/light, at the frozen seed | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A container width, column system, or breakpoint is retired only with a
recorded verdict, a declared call-site denominator for every token and
literal that referenced it, scripted proof of no remaining consumption
on the merged tree, and a named replacement for every region that used
it. A region that loses its width keeps its data and actions, never a
silent collapse. No retirement duration is invented; an unknown
consumer blocks removal, and rollback is the exact merge SHA.
