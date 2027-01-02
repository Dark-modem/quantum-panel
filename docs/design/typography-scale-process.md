# Typography scale process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (type scale values, the 12px floor,
FA/EN text behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document defines how a type step is proposed, proven, changed, and
retired. It adds no step, changes no code, and claims no section
acceptance or sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[responsive layout](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The typography
standard owns the scale; this document is the change path that feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Scale steps, floor, line-height pairing, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires tokens and pilot | QA |
| Token wiring, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning or completeness of values shown at any size | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own type change. Design tokens are
UI/UX-owned; credential and server tokens are DevOps-owned. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- One named scale ships in `tokens.css:33-58`: `--fs-h1` 24px,
  `--fs-h2` 19px, `--fs-h3` 16px, `--fs-h4` 14px, `--fs-body` 13px,
  and `--fs-small`/`--fs-caption` 12px, each paired with a `--lh-*`
  line-height. The caption token is labelled the project-wide minimum,
  and `--fs-body` alone grows to 15px at the 640px switch
  (`tokens.css:166`). `--font-sans` is Vazirmatn-first and
  `--font-mono` is a system stack (`tokens.css:30-31`).
- Adoption is real but uneven. `font-size` declarations consuming
  `var(--fs-*)`: `enterprise.css` 244 of 484, `index.html` 64 of 143,
  `quantum-mesh.css` 33 of 44, `base.css` 9 of 24, and `meshtabs.js`
  only 1 of 60. Literal sizes ship beside the tokens everywhere:
  231 in `enterprise.css`, 79 in `index.html`, 59 in `meshtabs.js`,
  15 in `base.css`, and 11 in `quantum-mesh.css`.
- The floor is breached in shipped code: 14 literal declarations sit
  below 12px — `quantum-mesh.css` has four 10px and three 11px, and
  `meshtabs.js` has five 11.5px and two 11px. Half-pixel sizes ship
  beside the integer scale: 45 in `enterprise.css` (40 of them
  12.5px), 23 in `meshtabs.js`, and 2 in `index.html`.
- Line-height, weight, and letter-spacing have no matching token
  discipline: 48 literal `line-height`, 174 `font-weight`, and 26
  `letter-spacing` declarations in `enterprise.css` alone, against
  seven paired `--lh-*` tokens. A size can change today without its
  line-height, weight, or tracking being re-proven.

None of this is a rendering claim. No step beyond the merged scale is
invented here; a new or moved step binds only after a recorded verdict
with rendered evidence in FA and EN.

## 3. When a type change may be proposed

A new step is the last resort, not the first. The proposal record
proves all four points before anything lands:

1. **A named hierarchy failure.** The exact section and surface where
   the existing seven steps cannot express the hierarchy is named,
   rendered in FA and EN. "Looks small" is not a failure.
2. **Existing steps tried first.** Weight, line-height pairing, and
   spacing were rendered and shown insufficient; a step never
   substitutes for hierarchy the current scale already carries.
3. **Both scripts specified.** FA and EN behaviour is declared for
   every affected surface, including numerals, technical values in
   `<bdi>`, and the longest real string, with no clipping either side.
4. **Call-site denominator declared.** Every literal declaration the
   change migrates is counted before migration, per file, and the
   count only shrinks; no half-pixel or sub-floor size is added
   silently beside the scale.

Per-section private sizes, viewport-scaled text without a verdict, and
icon-font glyphs as text are not contribution sources. Every size is
one of the declared steps, named once, consumed everywhere.

## 4. Typography scale contract

- **Seven steps, one floor:** h1 24, h2 19, h3 16, h4 14, body 13,
  small 12, caption 12px. Nothing renders below 12px in any section,
  theme, or band; the 14 sub-floor literals are migration debt, not a
  pattern to copy.
- **Size and line-height move together:** every step keeps its paired
  `--lh-*`; a size change re-proves its line-height, and literal
  line-height beside a token size is debt.
- **Integer steps only:** half-pixel sizes (12.5px and kin) migrate to
  a declared step or carry a recorded verdict; the scale never grows
  a shadow step by accumulation.
- **FA and EN share the scale:** both scripts use the same steps and
  floor; longer FA strings reflow or wrap and never earn a private
  smaller size. Letter-spacing never applies to joined FA script.
- **Numerals stay tabular where compared:** values read against each
  other keep tabular figures; Latin technical values in FA text sit
  in `<bdi>` at the surrounding step, never shrunk to fit.
- **Zoom is a size change:** 200% zoom reflows the same steps with
  the same hierarchy; nothing is readable only unzoomed, and no
  fixed-height surface clips enlarged text.
- **Weight is hierarchy, not emphasis noise:** weight changes follow
  the declared pairing per step; synthetic bold or italic on FA text
  is forbidden.

## 5. Change and migration contract

- **Moving a step is breaking:** every surface consuming the step is
  re-proven in FA and EN, both themes, before the move lands; the
  denominator of affected declarations is declared first.
- **Literals migrate or justify:** the 395 literal `font-size`
  declarations across the five files read each either migrate to a
  declared step or carry a recorded verdict naming the failure that
  keeps them. Silence keeps nothing.
- **Sub-floor first:** the 14 declarations below 12px migrate before
  any other literal work; a floor breach outranks a hierarchy wish.
- **One surface, one step:** two elements with the same role in the
  same section never render at different steps; a table header and
  its toolbar label change together.
- **State survives resizing:** crossing the 640px switch, where body
  grows to 15px, preserves selection, scroll position, open drawer
  or dialog, and unsaved input; a size change is a layout event,
  never a reset.

## 6. RTL and language contract

- **Steps are direction-neutral:** FA and EN render at the same step
  for the same role; mirroring changes alignment, never size.
- **Logical properties carry the change:** alignment and inset use
  logical properties so the FA layout mirrors instead of being
  re-authored at a different size.
- **Technical values stay isolated:** Latin identifiers, units, and
  numbers in FA layout sit in `<bdi>`; the proof includes the longest
  real value at its declared step, not a placeholder.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  `tuNoVitals` is added only with the approved #200 text, and the 29
  dead keys are removed only after proving no consumption, with tests.
  Type work never introduces a second copy path; 0 of 62 keys are
  wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end
  detail drawer for agent detail, with no separate detail page and
  dialog only for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only in
  its own sections. Drawer text follows this scale in every band; this
  is a decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No type change
  waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 only declared steps
consumed; C3 12px floor held everywhere; C4 FA/EN proof at each step;
C5 line-height pairing consumed with size; C6 literal migration
denominator declared; C7 P0 gate closed; C8 screenshot evidence in
both languages and themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes
everywhere because it is shared; declared steps are partial because
token consumption ranges from 244 of 484 declarations down to 1 of 60
while 395 literals ship beside them; the floor is partial because 14
sub-12px declarations still ship; FA/EN proof is partial because the
scale is declared without rendered proof; line-height pairing is
partial because literal line-height, weight, and tracking ship
unpaired; migration is partial because no denominator is declared;
the P0 gate fails everywhere; screenshot evidence fails everywhere at
**0/108**. No section acceptance, compliance, or sign-off is claimed.

## 9. Queue TY1–TY10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| TY1 | Record the type change template: failure, steps tried, denominator | UI/UX | Merged record used by the next type PR |
| TY2 | Declare the literal `font-size` denominator per file | Frontend #1, Frontend #2 own sections | Counted inventory on merged `dev` |
| TY3 | Migrate the 14 sub-12px declarations to the floor or above | Frontend #1, Frontend #2 own sections | Zero sub-floor grep proof, QA verified |
| TY4 | Migrate half-pixel sizes to declared steps or verdict each keeper | Frontend #1, Frontend #2 own sections | Denominator only shrinks, QA verified |
| TY5 | Pair every consumed size with its `--lh-*` line-height token | Frontend #1 | Paired-consumption grep proof |
| TY6 | Declare weight and tracking pairing per step; no FA letter-spacing | UI/UX verdict, Frontend #1 | Recorded pairing plus grep proof |
| TY7 | Tabular-figure proof where values are compared, FA and EN | QA, UI/UX | Rendered record per section |
| TY8 | Step proof in FA/EN, both themes, including 200% zoom | QA, UI/UX acceptance | Rendered record, none claimed today |
| TY9 | Close both P0 gates before any section type acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| TY10 | Screenshot evidence FA/EN, dark/light, at the frozen seed | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A step is retired only with a recorded verdict, a declared call-site
denominator for every declaration that consumed it, scripted proof of
no remaining consumption on the merged tree, and declared replacement
hierarchy for every surface that used it. A surface that loses its
step keeps its text at the surviving step, never a silent shrink below
the floor. No retirement duration is invented; an unknown consumer
blocks removal, and rollback is the exact merge SHA.
