# Elevation and shadow process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (elevation scale, shadow tokens, theme and
forced-colors verdict, text, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.
This document defines how an elevation level or shadow is proposed, themed,
verified, and retired. It adds no token, changes no code, and claims no
section acceptance or sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The design
standard is the surface authority; this document is the elevation path that
feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Elevation scale, shadow token names and values, theme and forced-colors verdict, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires tokens and pilot | QA |
| Token wiring, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning of a state a shadow or glow appears to signal | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own elevation change. Design tokens (`--lift`,
`--lift-sm`) are UI/UX-owned; credential and server tokens are
DevOps-owned, and the two meanings are never merged in one record. QA only
verifies and does not own a fix. UI/UX does not implement panel code unless
a manager task explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- Two shadow tokens exist in `internal/panel/tokens.css`, defined for both
  themes: dark `--lift: 0 4px 20px rgba(0, 0, 0, 0.5)` and
  `--lift-sm: 0 1px 3px rgba(0, 0, 0, 0.25)` at lines 227–228; light
  `--lift` at 0.08 alpha and `--lift-sm` at 0.06 alpha at lines 260–261.
  There is no `--sh-*` family and no `--z-*` stacking family.
- One undefined token ships with a permanent fallback:
  `box-shadow:var(--sh-pop,0 12px 40px rgba(0,0,0,.5))` in
  `enterprise.css:2805`, so the popover level is a literal, not a token.
- Literal shadows ship widely beside the tokens: 89 `box-shadow`
  declarations in `enterprise.css`, 71 in `index.html`, 8 in `tokens.css`,
  4 in `quantum-mesh.css`, 1 in `base.css`, and 2 in `meshtabs.js`, while
  `var(--lift…)` is referenced only 29 times across the CSS and HTML.
  Glow rings (`0 0 8px`–`0 0 22px` `color-mix` values), inset hairlines,
  and one-off depths (`0 24px 70px`, `0 12px 32px`, `0 10px 30px`) are all
  spelled inline.
- `forced-colors` appears zero times in every panel file read, so no
  surface has a declared forced-colors behaviour; shadows simply vanish
  there and any boundary carried only by shadow is lost.
- Stacking is literal too: `z-index` values 1, 5, 8, 10, 20, 30, 40, 50,
  60, 61, 80, 90, 99, 125, and 400 ship across the stylesheets with no
  named layer contract, so elevation and stacking can disagree.

None of this is a rendering claim. No blur, alpha, or layer number beyond
the merged values above is invented here; a new level binds only after a
recorded verdict with rendered evidence in both themes.

## 3. When an elevation change may be proposed

A new level is the last resort, not the first. The proposal record proves
all four points before any token lands:

1. **A named surface.** The exact component and section that the current
   two levels cannot separate from its background is named. "More depth"
   is not a gap.
2. **Border and surface tried first.** A surface token step or a border
   token was tried and shown insufficient in dark and light separately; a
   dark-only preference never justifies a level light readers also pay for.
3. **Stacking named with it.** The layer the surface occupies is declared
   in the same record, so shadow depth and `z-index` order cannot drift
   apart; a deeper shadow under a lower layer is a defect.
4. **Call-site denominator declared.** Existing literal shadows the change
   migrates are counted before migration, and the count only shrinks;
   no literal is added silently beside a new token.

Per-section shadow values, glow-as-status, and shadow-only boundaries are
not contribution sources. Every level is a token in `tokens.css`, defined
once per theme.

## 4. Elevation contract

- **One scale:** surfaces use the named levels only — flat, `--lift-sm`
  for resting cards and controls, `--lift` for raised and overlay
  surfaces. A popover level, if verdicted, becomes a real token and the
  undefined `--sh-pop` fallback is removed in the same change.
- **Shadow never carries meaning alone:** status, selection, and focus
  are never signalled by shadow or glow only. Focus keeps its own ring
  contract, selection keeps border plus text or icon, and a glow ring is
  decoration beside a named state, never the state itself.
- **Boundary survives without shadow:** every elevated surface also has a
  border or surface step that separates it when the shadow is removed,
  printed, or forced away. A surface identifiable only by its shadow
  fails this contract.
- **Inset hairlines are surface detail,** declared with the surface token
  they lighten, never a substitute for a border token in either theme.
- **Motion respects the level:** a hover or press change moves at most one
  level, transitions the shadow with the surface, and is removed under
  reduced motion without removing the boundary.

## 5. Theme and forced-colors contract

- **Both themes, always:** every level is defined in dark and light in the
  same change, with alpha chosen per theme as the merged pair does
  (0.5/0.25 dark, 0.08/0.06 light). A level defined in one theme only is
  rejected, however good it looks there.
- **Light is not dark inverted:** the light value is proven on the light
  surface it sits on, not derived by copying the dark alpha; a shadow
  that reads as dirt on light fails even if dark passes.
- **Forced colors is a rendered state:** under `forced-colors: active`
  shadows are gone, so elevated surfaces declare a system-color border
  (`CanvasText` or `ButtonText` as appropriate) and focus uses
  `Highlight`. No surface may rely on `forced-color-adjust: none` to keep
  its shadow without a recorded verdict.
- **Print follows forced colors:** the printed surface keeps its border
  and drops the shadow; no information lives only in the shadow layer.
- **RTL is symmetric:** shadow offsets are vertical only, so FA and EN
  render the same elevation; a horizontal offset that implies direction
  needs a verdict and an RTL mirror rule in the same record.

## 6. Stacking contract

- Layers are named, not numbered inline: base, sticky, drawer, popover,
  dialog, toast, and terminal each occupy one declared layer, and a new
  surface joins an existing layer or records a verdict for a new one.
- The literal `z-index` spread (1–400) is migration debt, removed with a
  declared call-site denominator, never extended. `z-index: 400`-style
  escalation to win a stacking fight is a defect, not a fix.
- Elevation and layer agree: a surface with the overlay shadow sits in an
  overlay layer; the detail drawer and dialogs never render under a
  popover they opened.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created. `tuNoVitals` is
  added only with the approved #200 text, and the 29 dead keys are removed
  only after proving no consumption, with tests. Elevation work never
  introduces a second copy path; 0 of 62 keys are wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end detail
  drawer for agent detail, with no separate detail page and dialog only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  This is a decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No elevation change
  waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 named token scale, no undefined
token; C3 both-theme values proven per surface; C4 forced-colors and print
boundary; C5 named stacking layers; C6 shadow never carries meaning alone;
C7 literal-shadow migration denominator; C8 screenshot evidence in both
languages and themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | fail | partial | partial | partial | fail |
| agents | pass | partial | partial | fail | partial | partial | partial | fail |
| topologies | pass | partial | partial | fail | partial | partial | partial | fail |
| tunnels | pass | partial | partial | fail | partial | partial | partial | fail |
| cores | pass | partial | partial | fail | partial | partial | partial | fail |
| benchmark | pass | partial | partial | fail | partial | partial | partial | fail |

Tally: **6 pass / 30 partial / 12 fail of 48.** Ownership passes everywhere
because it is shared; the token scale is partial because two levels exist
in both themes but `--sh-pop` is undefined and literals outnumber token
uses; theme proof is partial because values exist without per-surface
rendered evidence; forced-colors fails everywhere at zero declarations;
stacking is partial because layers work today without a named contract;
meaning-alone is partial because glow rings ship beside states without a
recorded rule; migration is partial because no denominator is declared;
screenshot evidence fails everywhere at **0/108**. No section acceptance,
compliance, or sign-off is claimed.

## 9. Queue EL1–EL10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| EL1 | Record the elevation change template: surface, layer, denominator | UI/UX | Merged record used by the next elevation PR |
| EL2 | Verdict the popover level; define the token or remove `--sh-pop` | UI/UX verdict, Frontend #1 | No undefined shadow token, grep proof |
| EL3 | Declare the literal-shadow call-site denominator per file | Frontend #1, Frontend #2 own sections | Counted inventory on merged `dev` |
| EL4 | Migrate literal depths to the named levels, section by section | Frontend #1, Frontend #2 own sections | Denominator only shrinks, QA verified |
| EL5 | Forced-colors layer: system-color borders, `Highlight` focus | Frontend #1 | Rendered forced-colors run record |
| EL6 | Named stacking layers replacing literal `z-index` values | Frontend #1 | Layer table plus grep proof, no escalation |
| EL7 | Glow-ring audit: decoration beside a named state, never alone | UI/UX, QA | Per-surface record in both themes |
| EL8 | Print boundary check with shadows dropped | QA | Print render record per section |
| EL9 | Close both P0 gates before any section elevation acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| EL10 | Screenshot evidence FA/EN, dark/light, at the frozen seed | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A level is retired only with a recorded verdict, a declared call-site
denominator for every token and literal that referenced it, scripted proof
of no remaining consumption on the merged tree, and removal of both theme
definitions in the same change. A surface that loses its level keeps its
border boundary, never a silent flattening. No retirement duration is
invented; an unknown consumer blocks removal, and rollback is the exact
merge SHA.
