# Table density process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (density meaning, target floors,
keyboard model, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
table density — comfortable, compact, or any future value — is
proposed, applied, persisted, or removed. It changes no density,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[table standard](table-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout standard](responsive-layout-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Density meaning, target floors, keyboard model, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Density tokens, setting control, pilot surface | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Published fields, order, state semantics, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Density is a device
appearance preference, never server state: Backend owns which
fields a table publishes and what they mean, and density may
never hide, reorder, or re-mean a published field to look
smaller. DevOps owns no density value; a credential or server
token is never a density token.

## 2. Table density on merged `dev` today

One real density setting ships, and it is honestly narrow. Two
values exist, comfortable and compact, chosen in Appearance
under the label "Table density" (`index.html:3378-3381`),
persisted device-locally as `quantum_dens`, applied before
first paint (`index.html:44`), and also toggled from the
command palette (`app.js:9455`). The whole mechanism is one
token: `--ent-tbl-py` moves from `--sp-2` to `--sp-1` under
`html[data-dens="compact"]` (`tokens.css:468`, `484`), and the
token comment already states the right rule — density changes
cell insets, not the size of a button embedded in a row
(`tokens.css:483`). Only six declarations consume that token,
all in `enterprise.css`: the `.ent-tbl` header and body cells,
the tunnel grid `.tnl-head`/`.tnl-row`, the topology list
head/row, and the topology skeleton row. Everything else
keeps local geometry, so one setting produces several
densities: `--ent-tbl-px` never moves, the mesh tunnel table
locally overrides it to `--sp-2` (`meshtabs.js:581`), the
stacked phone form uses fixed `10px 12px` row padding and
`3px 0` cell padding that ignore density entirely
(`enterprise.css:488-489`), the dashboard has a separate
`.ent-dense` helper that is always on and unrelated to the
setting (`enterprise.css:16-17`, `index.html:1585`), and
`--ent-row-h: 40px` is defined and consumed nowhere
(`tokens.css:464`). Font size correctly does not move, but
nothing declares that as contract. The target floors are
stated as tokens — `--ctl-h: 36px`, `--ctl-icon: 32px`,
`--ctl-touch: 44px` (`tokens.css:76-78`) — yet compact rows
do not enforce them: `.ent-row-action` has no minimum height
(`enterprise.css:39`), `.quantum-btn.u-btn-30` and
`.u-btn-28` ship at 30px and 28px, below the 32px
fine-pointer floor (`base.css:179-180`), and the coarse-pointer
rule that raises buttons to 44px explicitly excludes range
inputs and leaves checkboxes and radios at 24px
(`base.css:189-196`). The setting control itself is two
toggle buttons with `aria-pressed` in a labelled group
(`index.html:3379-3381`, `app.js:9402-9412`): reachable and
named, but a one-of-two choice announced as two independent
toggles, with two tab stops and no arrow-key model. Storage
failure is silent — a blocked write degrades to session-only
with no announcement (`app.js:9409`) — and an unrecognised
stored value is stored back verbatim while only `compact`
applies, so the persisted truth and the rendered truth can
differ. Changing density reflows every consuming table with
no stated focus or scroll preservation, and `forced-colors`
appears nowhere in the panel files, so the selected segment
and row borders have no system-colour survival story.

## 3. The table density contract

- **Density is insets, never targets or truth.** A density
  value moves declared inset tokens only. It never shrinks a
  control below 32px for fine pointers or 44px for coarse
  pointers, never reduces font size below the 12px floor,
  never hides a column, field, or action, and never changes
  row order, page size, or which rows exist. A value that
  needs any of those is not density and needs its own verdict.
- **One setting, one scope, honestly labelled.** The setting
  is named for exactly what it reaches. While it reaches only
  table cell insets it stays "Table density"; extending it to
  cards, toolbars, forms, or page spacing needs a manager
  verdict, a renamed label, and its own denominator. Every
  table surface either consumes the density tokens or is
  listed as a named exception with an owner; local padding
  that silently ignores the setting is migration debt.
- **Named values, no silent third state.** Each value is a
  named choice with FA/EN labels from the single copy system.
  An unrecognised stored value falls back to the declared
  default, is not stored back, and the control shows the
  value actually rendered. Comfortable is the default; no
  density is inferred from viewport, pointer, or section.
- **The control is one choice.** Density is selected with
  radio semantics — one tab stop, arrow keys move, the
  selected value is announced as checked — or an equally
  honest single-choice pattern. Two independent
  `aria-pressed` toggles for a mutually exclusive choice are
  forbidden. The palette entry, if kept, performs the same
  declared change and announces the resulting value.
- **Persistence is device-local and honest.** The choice
  persists on the device, applies before first paint so no
  density flash ships, and never travels to the server, the
  URL, or another operator. Blocked storage is announced as
  session-only in the setting's own words, never swallowed;
  the rendered value and the persisted value never disagree
  silently.
- **Changing density keeps the operator's place.** Focus,
  scroll position, current row, page, filter, and selection
  survive a density change, or the change states what moved
  and why. Density never triggers a refetch, a reorder, or a
  page reset; it is presentation only.
- **Compact is still operable.** In compact, every row
  identity and action remains reachable by keyboard in
  logical order, visible without hover, and named with its
  row identity. Focus ring is never clipped by the tighter
  inset, sticky headers stay pinned, and the labelled table
  region — never the page — owns horizontal scroll.
- **Width and density never conspire to hide data.** At
  narrow widths rows stack with labelled fields at both
  densities; `display: none` on a data column, as the tunnel
  grid ships today, is forbidden at any density. Stacked
  padding consumes the same density tokens instead of fixed
  local values.
- **Forced-colors and reduced-motion keep meaning.** The
  selected density, row borders, current row, and focus
  survive in system colours (`CanvasText`, `Highlight`,
  `GrayText` only where truly ineligible); density change
  itself is instant or reduced-motion-safe, never an animated
  reflow that moves focus.

## 4. Proposal gate

Every density change is one record naming: the change class
(add value, move inset, extend scope, rename, remove);
the exact tokens and values in both themes; the surfaces and
sections affected, with the consumer denominator counted on
merged `dev` before the change, script-built tables included,
and every non-consuming table named as exception or debt;
target-floor proof at 32px fine and 44px coarse for every
control a compact row can contain, checkbox, radio, and range
included; font-size floor; narrow-width stacking with no
hidden field; the control's keyboard model and announced
value in FA and EN; persistence, fallback, and blocked-storage
behaviour; focus and scroll preservation on change; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not queued.
Repurposing a density value to a new meaning is forbidden.
No threshold, page size, or field set is invented here; an
unproven density stays unshipped. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Target and keyboard proof, every change

Proof is per surface, never per token in isolation, in FA and
EN, light and dark, comfortable and compact.

- With no pointer at all, the density control is one tab
  stop, arrow keys choose, the chosen value is announced,
  and every row identity and action in compact remains
  reachable in logical order with no extra tab stop.
- Measured, not eyeballed: every compact-row control meets
  32px for fine pointers and 44px for coarse pointers,
  including icon actions, checkboxes, radios, and range;
  a 28px or 30px utility inside a row fails the proof.
- At 1440/1024/768/375 and 200% zoom, both densities show
  every published field, stacked with labels where narrow,
  with no page horizontal scroll and no clipped focus ring.
- Switching density mid-task preserves focus, scroll, page,
  filter, and current row; blocked storage announces
  session-only; a corrupt stored value renders and shows
  the declared default.
- RTL mirrors inline insets and alignment only; numbers and
  technical values stay isolated with `<bdi dir="ltr">`
  where required, and the setting reads the same in both
  directions.
- Forced-colors keeps selected value, borders, current row,
  and focus distinguishable without tint; reduced-motion
  removes transition without removing meaning.

A surface that cannot be proven without a pointer is recorded
as unproven with its owner and next step, never rounded up to
a pass. Green CI alone is never density acceptance, and code
reading alone never passes a target or keyboard item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the consumer
   denominator counted on merged `dev`, script literals
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   scope, floor, and keyboard effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared tokens,
   the setting control, and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Insets, floors,
   and control semantics change together, never the inset
   now and target parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   measured target size, narrow stacking, and forced-colors
   at both densities; the denominator never silently shrinks,
   and removing a local padding dialect needs scripted proof
   of no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken at both densities, never carried over.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Density labels, value
  names, and storage announcements are copy and follow the
  same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX
  owns text and acceptance; QA verifies; Frontend #2 owns
  drawer connection only in its own sections. A table inside
  the drawer follows the same density and floors as its
  section. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No density change waives either gate; a compact
  row is not a fix for a destructive confirmation focusing
  danger, and a busy compact row is not announced while
  `aria-busy` is dead.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand; density introduces no selection column,
  bulk bar, or reorder. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no density value
  is defined from an invented age or count.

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
one density score. A density change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one setting with declared scope, C3 insets only with
32px/44px floors kept, C4 single-choice keyboard control,
C5 honest persistence and fallback, C6 no field hidden by
density or width, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; scope, floors, control, persistence, and
no-hidden-field are partial because one inset token reaches
only six declarations while local padding, a separate
always-on dense helper, and fixed stacked padding ship beside
it, 28px/30px utilities and a heightless row action break the
floors inside compact rows, the one-of-two control is two
toggles, storage failure is silent, and narrow rows still
hide columns, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TDN1 | Manager verdict adopting this table density process | Manager, UI/UX |
| TDN2 | Declare density scope; list every non-consuming table | Frontend #1, UI/UX |
| TDN3 | Enforce 32px/44px floors inside compact rows | Frontend #1, QA |
| TDN4 | Single-choice radio-semantics density control | Frontend #1, QA |
| TDN5 | Honest persistence: fallback and blocked-storage notice | Frontend #1, UI/UX |
| TDN6 | Stacked narrow rows consume density tokens, hide nothing | Frontend #2, QA |
| TDN7 | Focus/scroll/page preservation on density change | Frontend #2, QA |
| TDN8 | Forced-colors system-colour layer for density surfaces | Frontend #1, QA |
| TDN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TDN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next density value, scope extension, or
compact-row change so floors and keyboard parity apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
