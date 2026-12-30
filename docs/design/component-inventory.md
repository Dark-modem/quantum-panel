# Quantum Panel — Component Inventory and Contract (Phase 2)

Status: inventory and contract only; no implementation claim.
Screenshots remain **0/109** (94 shootable / 15 blocked / 0 taken)
and there is no visual sign-off. The inventory denominator is
**10 components**: by manager verdict (2026-12-29) the agent-detail
drawer (DD1) is an independent tenth component, not a Modal subset,
because its shell, focus behaviour, layout and responsive form are
separate from a dialog.
Measured on upstream `dev` `f44a535` by scripted scan of the
eight embedded UI files in `internal/panel/` (`index.html`,
`app.js`, `meshtabs.js`, `topology.js`, `base.css`,
`tokens.css`, `enterprise.css`, `quantum-mesh.css`), with
`file:line` evidence. Counts are class/element occurrences in
those files, including JS templates. Icon rules live in
[iconography-standard.md](./iconography-standard.md) (PR #97),
type and spacing in
[typography-spacing-standard.md](./typography-spacing-standard.md)
(PR #102), and accessibility in
[accessibility-standard.md](./accessibility-standard.md)
(PR #106); this document references them and does not repeat
their rules. Those PRs were open when this was authored; the
links resolve once they merge. Prior decisions are referenced:
the unified modal and table surfaces (#60), the fix queue and
its ownership (#75), and the state copy (#77).

Ownership follows #75: Frontend #1 owns the design system and
shared components; Frontend #2 owns section page skeletons and
adopts the shared contract inside them. UI/UX owns this
contract and visual acceptance.

## 1. Inventory summary

| Component | Dialects found | Canonical |
|---|---|---|
| Button | `quantum-btn` family, `.btn`, ad-hoc `*-btn` | `quantum-btn` |
| Table | `ent-tbl`, `tblwrap`, per-section `*-tbl` | `ent-tbl` |
| Card | `card`, `ent-card`, `tunnel-card`, `dcard`, section cards | one card shell |
| Modal | `ent-modal`, `mtb-modal`, `.modal` | `ent-modal` (#60) |
| Form field | `quantum-input`, `.field`, `xr-`/`art-`/`mtb-field` | `quantum-input` + one field wrapper |
| Filter | chips, `mtb-fbtn`/`mtb-cdd`, `topo-filter`, selects | filter bar (§7) |
| Status badge | `badge`, `pill`, `*-pill`, `*-badge`, chips | `badge` |
| Pager | `mtb-pager`, `topo-pager`, `ctun-pager` | one pager |
| Overflow menu | `topo-menu`, `usermenu` | one menu pattern |
| Agent-detail drawer | page drill-in, `mtb-modal` detail, mobile navigation drawer | inline-end detail drawer (§11, DD1) |

The token layer is largely complete (`tokens.css:66-94`:
spacing `--sp-1` to `--sp-12`, `--ctl-h: 36px`,
`--ctl-touch: 44px`, radius `--r-sm` to `--r-xl`); the gaps
below are adoption gaps, not missing definitions, except where
§12 says otherwise.

## 2. Button

Inventory: 606 `<button>` occurrences. The canonical family is
defined in `tokens.css:287-344` (`quantum-btn` plus
`-primary`, `-secondary`, `-danger`, `-ghost`; 365 class
occurrences, of which secondary 177, primary 106, ghost 55,
danger 17). A second family `.btn` lives in `base.css:37-87`
(`.btn`, `.btn.primary`, `.btn.danger`) and is re-sized in
`quantum-mesh.css:415-418` (min-height 34px, then 38px, and
`.btn.small` also 38px — the "small" size is not smaller).
Size utilities `u-btn-30` (72 uses) and `u-btn-28` set heights
of 30px and 28px (`base.css:179-180`), below the 32px touch
floor in #106. Section ad-hoc buttons (`mtb-cdd-btn`,
`topo-inline-btn`, `art-mode-btn`, `ctun-iconbtn`, and others)
re-implement padding, radius, and hover per section.

Contract:

- One family: `quantum-btn` with exactly four intents
  (primary, secondary, danger, ghost) and two sizes: default
  `--ctl-h` (36px) and compact 32px. No 28px/30px heights;
  icon-only buttons are square at the same heights and meet
  the touch rules in #106 on coarse pointers.
- States: default, hover, active, focus-visible (ring per
  #106), disabled, and pending. Disabled uses the native
  `disabled` attribute plus a visible reason where #75 U4
  requires one; pending sets `aria-busy="true"` and keeps the
  label (the spinner hook already exists at
  `enterprise.css:2714`).
- One primary action per view or dialog footer; danger is
  never the default focus in a confirmation.
- Tokens only: `--ac-fill`/`--ac-on`/`--ac-hover`, `--s2`/
  `--s3`, `--er`, `--ctl-r`, `--ctl-px`, `--ctl-fs`. No hex
  in component CSS or inline styles.
- RTL: icon position uses logical order (icon before label in
  reading order); directional icons mirror per #97. Labels
  never wrap (`white-space: nowrap` already in
  `tokens.css:300`); long FA labels truncate only in toolbars,
  never in dialog footers.
- Acceptance: zero `.btn` or ad-hoc `*-btn` definitions remain
  outside the canonical family; every button height is 36px or
  32px; disabled and pending states are screenshot-verified
  per section.

Migration: Frontend #1 (family and size utilities), then
Frontend #2 (section ad-hoc buttons). Order: after the modal
and table shells (§4, §5), because their footers and row
actions consume buttons.

## 3. Table

Inventory: 21 `<table>` occurrences. `ent-tbl` is the shared
dialect (`enterprise.css:20-44`: wrapper, header, row hover
and focus-within, numeric and mono cells; 20 class uses, 16
wrappers). Legacy dialects persist: `tblwrap` in
`quantum-mesh.css:373-385` with different padding and radius,
and per-section tables (`ctun-tbl`, `art-tbl`, `chk-tbl`,
`kt-tbl`, `mtb-tun-tbl`, `topo-list-table`, `tnl-table`,
`sp-ttable`). Sortable headers exist only on `ent-tbl`
(`enterprise.css:473-477`, `aria-sort` arrows). The stacked
mobile form `ent-stack` with `data-label` cells exists
(`enterprise.css:482-487`) but is used once
(`app.js:4686`); `data-label` appears 9 times in templates.
`bench-results` still forces `min-width: 620px`
(`enterprise.css:480`), against the #60 benchmark decision.

Contract:

- One table: `ent-tbl` inside `ent-tbl-wrap`. Column rules,
  alignment (numeric end-aligned, tabular numerals per #102),
  and row actions follow the section specs; this contract
  fixes the shell only.
- Header cells carry `scope="col"` (the #106 gap: 7 `scope=`
  against 145 `<th>`); no column sorting in any of the six
  sections in the current phase (manager sorting verdict,
  2026-12-29) — no spec may allow `data-sort`/`aria-sort`
  sorting, and Frontend does not implement it; a future review
  needs real-need evidence and a fresh verdict.
- At or below 640px every section table uses `ent-stack` with
  `data-label` on every cell; no horizontal page scroll and
  no table `min-width` (removing the 620px benchmark rule).
- States: populated, empty, filtered-empty, error, and
  loading render inside the wrapper using the shared state
  block (§10) and #77 copy; the header row is not shown for
  empty or error.
- RTL: column order follows reading order; numeric and mono
  cells keep `dir="ltr"` content inside `<bdi>` where mixed,
  per #102.
- Acceptance: zero `tblwrap` or per-section `*-tbl` dialects;
  every table stacks at 375px with labelled cells; no
  `min-width` on any table.

Migration: Frontend #1 (shell, stack), Frontend #2
(section tables). Order: first shared shell, with the modal.

## 4. Card

Inventory: at least five shells — `.card`
(`quantum-mesh.css:87-94`, re-padded at `:274`), `ent-card`
(8 uses), `tunnel-card` (111 uses, with detail and banner
variants at `enterprise.css:540-565` and `:1799-1804`),
`dcard` dashboard cards, `mtb-agent-card` (14), plus
`det-card`, `eng-card`, `cores-pick-card`, and `doc-card`.
Padding varies (12px, 14px 16px, 16px), radius varies (14px,
16px, token), and titles use `card-title`, `dcard-title`,
`dash-card-title`, and bare `h3` rules.

Contract:

- One shell: surface `--s1`, border `--ln`, radius `--r-lg`,
  padding `--sp-4` (16px), title `--fs-h4` weight 600 per
  #102. Variants are content layouts (stat, list-row,
  selectable, banner), not new shells.
- Selectable cards are real controls: `button` or
  `aria-pressed`/`role="radio"` as the flow requires, with a
  visible selected ring in `--ac` and a non-color cue.
- A card never nests another bordered card; inner groups use
  spacing and dividers.
- RTL: logical padding and inset properties only; decorative
  corner glows use `inset-inline-start`.
- Acceptance: one shell class with named variants; padding
  and radius are token values everywhere; selectable state is
  visible without color alone.

Migration: Frontend #1 (shell), Frontend #2 (section cards).
Order: after table and modal; dashboard cards last because
they carry the KPI layout.

## 5. Modal

Inventory: three systems. `ent-modal` (`enterprise.css:58-74`:
overlay, header, body, footer; 23 uses, wide 640px variant
`:69`, cores picker 620px `:2055`, switcher 760px `:815`).
`mtb-modal` is defined inline in `meshtabs.js:526-529`
(520px, hex fallbacks in the token values, own animation).
`.modal` with `.modal-scrim` remains in
`quantum-mesh.css:195-205`. #60 already decided `ent-modal`
is the sole modal; this contract records the target shape.

Contract:

- One modal: `ent-modal` with widths 520px (confirm/form),
  640px (wizard, per #60), and 760px (wide bounded form) as named
  modifiers; `width: min(94vw, …)` always. Dialogs are only for
  confirmation and bounded forms: agent detail is the independent
  inline-end drawer of §11 (DD1), never a modal and never a
  separate detail page.
- Structure: header with title and close, body, footer with
  secondary then primary in reading order; danger
  confirmations follow §2.
- Behaviour per #106: `role="dialog"`, `aria-modal="true"`,
  labelled by the title, focus trapped and returned to the
  invoker, Escape closes unless a destructive or pending
  action forbids it, and the background is inert.
- Pending submit disables the footer actions and sets
  `aria-busy` on the dialog; errors render inline per §6,
  not as a second modal.
- RTL: close button at the inline end; footer actions align
  to the inline end; wizard steps follow reading order.
- Acceptance: zero `mtb-modal` or `.modal` occurrences; every
  dialog passes the #106 keyboard checklist.

Migration: Frontend #1 (shell and behaviour), Frontend #2
(add-agent and section flows onto it). Order: first, with the
table shell; the agents flow is the proving case.

## 6. Form field

Inventory: 209 `<input>`, 55 `<select>`, 26 `<textarea>`, 251
`<label>`, but only one `<form>` element — most forms are div
groups with click handlers, so Enter-to-submit and native
validation are inconsistent. `quantum-input`/`quantum-select`
are canonical (`tokens.css:346-364`, 216 uses). Field
wrappers multiply: `.field` (`quantum-mesh.css:146-148`),
`xr-field` (13), `art-field` (13), `mtb-field` (8),
`mx-field-label`, `tu-pfield`. Error styling exists
(`enterprise.css:2717` `aria-invalid` border) but, per #106,
nothing sets `aria-invalid` or wires `aria-describedby` to an
error message; 39 inputs have no `label[for]`.

Contract:

- One field: label, control (`quantum-input` or
  `quantum-select`, height `--ctl-h`), optional hint, and an
  error line. Label is always visible and associated with
  `for`/`id`; placeholder is never the label.
- Validation per the A4 decision: inline on blur and submit,
  `aria-invalid="true"` plus `aria-describedby` pointing at
  the error text, error summary focus on failed submit, and
  #77 copy in FA and EN.
- Forms are real `<form>` elements with a submit button;
  Enter submits, Escape follows the modal rule.
- Required fields are marked in text, not color alone;
  disabled fields show the U4 reason.
- RTL: labels and hints align to reading start; numeric,
  IP, and token inputs are `dir="ltr"` with end-aligned
  adornments placed logically.
- Acceptance: zero unlabelled inputs; every error is
  programmatically associated; every form submits with Enter.

Migration: Frontend #1 (field wrapper and validation wiring),
Frontend #2 (section forms). Order: with the modal, since
most forms live inside it.

## 7. Filter bar

Inventory: four patterns. Chips (`mtb-eng-chip`,
`eng-repo-chip`, `ctun-chip`, `art-chip`, `lm-chips`) with an
`.on` state; custom dropdowns (`mtb-cdd`, 8 uses, with
`mtb-fbtn` triggers in `enterprise.css:1831-1834`);
`topo-filter`/`topo-status-filter` (topologies); and plain
`quantum-select` plus search inputs elsewhere. Only the
topology country dropdown exposes listbox semantics
(`topology.js:497`, `aria-haspopup="listbox"`); the `mtb-cdd`
dropdowns expose no `aria-expanded` or listbox role in the
scan. Clear-all exists once (`mtb-fclear`).

Contract:

- One filter bar per list surface, per the section specs:
  search input, status/topology filters as labelled selects
  or chips, and a clear-all action that appears only when a
  filter is active.
- Chips are toggle buttons (`aria-pressed`), single-select
  groups are radios in behaviour and semantics; custom
  dropdowns either become native selects or implement the
  listbox pattern of `topology.js:497` completely.
- Active filters are visible without color alone (check or
  filled state plus text), and the result count is announced
  politely; filtered-empty is distinct from empty (#77).
- Filter state survives paging and is reflected in the URL
  or view state where the spec requires deep links.
- RTL: bar order follows reading order; search icon at the
  inline start; clear-all at the inline end.
- Acceptance: one bar pattern across the six sections; every
  dropdown is keyboard-operable with correct roles; clear-all
  present wherever filters exist.

Migration: Frontend #1 (bar, chips, dropdown decision),
Frontend #2 (section bars). Order: after table, since bars
sit above tables.

## 8. Status badge

Inventory: `badge` is canonical (`base.css:18-26`: dot plus
ok/err/warn/info/dim tones on soft token backgrounds; 153
uses). A parallel `pill` family duplicates the same five
tones (`quantum-mesh.css:114-122`), and section variants
multiply: `topo-state-pill`, `ctun-pill`, `ag-pill`,
`sw-pill`, `eng-badge`, `gw-badge`, `nav-badge`, plus ad-hoc
tones `u-pill-sky` and `u-pill-violet` (`base.css:186-187`)
that bypass the tone set. Chips (§7) are also used as status
in places, blurring interactive and static meanings.

Contract:

- One badge: `badge` with exactly the five tones. Status is
  dot plus text label, never color alone; the label copy lives in
  the single SC9 copy registry under the separate `badge.*`
  namespace (15 keys, FA and EN), never in `state.*` — the
  `state.*` denominator is 69 and no parallel or synonym copy
  system may be added.
- Badges are static text. Anything clickable is a chip or
  button (§7, §2), never a badge.
- Size: caption type per #102, padding from spacing tokens,
  radius full; one size only, no per-section scaling.
- RTL: dot before label in reading order; Latin status words
  inside FA text are wrapped in `<bdi>`.
- Acceptance: zero `pill` or `*-badge` dialects; every status
  in the six sections maps to one of the five tones with a
  text label.

Migration: Frontend #1 (badge and tone map), Frontend #2
(section replacements). Order: early; it is small and unblocks
table and card cleanup.

## 9. Pager

Inventory: three pagers. `mtb-pager`/`mtb-pager2` in
meshtabs (agents and tunnels), `topo-pager`
(`enterprise.css:1932-1937`: 34px buttons, `.on` filled with
`--ac`, disabled at 40% opacity), and `ctun-pager`
(`enterprise.css:2608`, centred at `:2641`). Button sizes,
current-page styling, and placement differ; none of the three
marks the current page with `aria-current` in the scan.

Contract:

- One pager: previous, numbered pages with truncation,
  next; page size follows the section spec. Buttons are
  32px minimum (36px default), current page uses
  `aria-current="page"` plus a non-color cue.
- The pager is a `nav` with an FA/EN `aria-label`; previous
  and next have text labels, not icon-only chevrons, and
  chevrons mirror in RTL per #97.
- Disabled previous/next at the ends use native `disabled`;
  changing page keeps focus on the pager and announces the
  new range politely.
- Acceptance: one pager pattern; `aria-current` present;
  keyboard order is previous, pages, next in both directions.

Migration: Frontend #1 (pager), Frontend #2 (adoption).
Order: with the filter bar; both belong to list surfaces.

## 10. Overflow menu and shared states

Inventory: one true overflow menu, `topo-menu`
(`enterprise.css:1326-1341`; trigger and `role="menu"` popover
in `topology.js:1482`, with `aria-haspopup="menu"` and
`aria-expanded`). A second popover pattern, `usermenu`
(`quantum-mesh.css:336-350`), has no menu roles in the scan.
Row actions elsewhere are inline icon buttons or text links,
so the same actions appear inline in one section and in a
menu in another. Shared states exist as `ent-empty` (28 uses,
with error variant `enterprise.css:241-243`), `ent-skel`
(11), and `ent-spinner` (19), but sections also hand-roll
empty and loading blocks.

Contract:

- One overflow menu: kebab trigger with FA/EN label,
  `aria-haspopup="menu"`, `aria-expanded`, `role="menu"` with
  `menuitem` children, arrow-key navigation, Escape closes
  and returns focus, and danger items last with the danger
  tone. Start/stop appears only under the D9 verdict
  conditions; disabled items show the U4 reason.
- At most two inline row actions plus overflow; the same
  action set is inline or in the menu consistently across
  sections, per the section specs.
- One state block for empty, filtered-empty, error, and
  loading (skeleton matching the final layout, spinner only
  for short waits), using #77 copy and the #106 announcement
  rules. No hand-rolled state blocks.
- RTL: menu opens aligned to the inline end of its trigger
  and never clips off-screen at 375px.
- Acceptance: one menu pattern including the user menu;
  every list surface uses the shared state block.

Migration: Frontend #1 (menu and state block), Frontend #2
(row actions and section states). Order: menu with the table;
states with the filter bar.

## 11. Agent-detail drawer (tenth component, DD1)

Inventory: no agent-detail drawer exists in merged `dev`. Detail
is page drill-in (no focus move), `mtb-modal` detail overlays, and
the mobile navigation drawer (no `role="dialog"`/`aria-modal`, no
focus trap; focus restore and Escape only). The drawer contract is
defined in #305 and the modal alignment in #802, both open; open
Frontend #1 shell styles (#826) are likewise not implementation
evidence.

Contract:

- One drawer: modal surface anchored to the inline end
  (`inset-inline-end: 0`, mirroring in RTL), width
  `min(560px, 100vw)`, full `100dvh` height, overlay behind it;
  at ≤640px it becomes full-width. It is not a third modal system
  and not a Modal subset: shell, focus, layout and responsive
  form are its own, while it reuses `.ent-modal` tokens and the
  `trapModal` behaviour. Where no drawer, `--z-*` or shadow token
  exists yet, the adopting PR defines that token family or bounds
  the reference to existing values; no new literals.
- Behaviour: `role="dialog"`, `aria-modal="true"`, labelled by
  the agent name heading; opening moves focus into the drawer,
  Tab is trapped, Escape closes the topmost surface only, and
  closing by any route returns focus to the opening agent row
  (with an announced fallback if the row is gone). Body scroll
  is locked and drawer scroll is contained. A destructive
  confirmation opened from the drawer focuses Cancel, never the
  danger action (the standing P0).
- States: loading, error, empty and partial render inside the
  drawer using the shared state block (§10) and the single SC9
  registry — 69 `state.*` keys for state copy, `badge.*` keys
  for badge labels, `tuNoVitals` where it applies; no hardcoded
  or synonym text. No sorting control appears inside the drawer
  in the current phase.
- RTL and touch: inline-end placement in FA and EN, logical
  properties only, Latin technical values in `<bdi>`, close and
  row actions at least 44px on coarse pointers.
- Acceptance: merged Frontend #1 shell and agent connection,
  QA keyboard and screen-reader verification, and the real
  defined shot `agents-agent-detail-drawer-1440-dark-fa.png`
  from the 109-shot matrix (currently 0/109, that shot blocked).
  No pass, compliance or sign-off is claimed before all three.
- Responsive submatrix (manager verdict 2026-12-29): scored
  separately with the same eight responsive checks C1–C8 in
  #250 §2.1; main responsive denominator stays **48**, drawer
  denominator is **8**, never summed. Current tally
  **0 pass / 6 partial / 2 fail of 8** on merged evidence, and
  the Agents row may not pass until all eight drawer checks pass.
- Table submatrix (manager verdict 2026-12-29): the tunnels
  relations table inside the drawer is scored separately
  in #255 §2.1 with only the truly applicable table
  criteria; main table denominator stays **48**, drawer
  denominator is **7**, never summed. C6 pager is excluded
  with reason (single-entity relations list, no pagination
  contract) and is not scored to fill the matrix. Current
  tally **0 pass / 6 partial / 1 fail of 7** on merged
  evidence; the Agents table row may not pass until all
  seven drawer checks pass with real evidence.
- Overlap with Modal (§5) is explicit: shared token, dialog
  semantics, trap/Escape/return and screenshot-gate evidence is
  scored in both components because they are independent; it is
  not unique work and must not be summed as separate fixes.

Migration: Frontend #1 (drawer shell and agent connection),
Frontend #2 (drawer connection only in its own sections), UI/UX
(text and acceptance), QA (verification only). Order: after the
modal shell (step 2), whose tokens and trap it reuses.

## 12. Gaps and migration order

Explicit gaps in the current code, not decided by this
document:

- No shared component source: every component above is
  copy-pasted markup plus CSS classes; there is no template
  or helper layer to enforce the contract, so enforcement is
  review plus screenshot acceptance until Frontend #1
  proposes one.
- No density variant (comfortable/compact) token; the 32px
  compact button is a size, not a density system. Product
  decision, already noted in #102.
- Missing icons for menu, filter, close, and spinner states
  are listed in #97 §8; components above assume them.
- `aria-current`, menu keyboard behaviour, and dropdown
  listbox semantics are absent in the scan; §7, §9, and §10
  require them, and #106 owns their verification.
- The single `<form>` element means submit semantics must be
  retrofitted flow by flow; no mechanical rename achieves it.

Migration order, each step screenshot-verified before the
next: (1) badge and state block; (2) modal shell and form
field; (3) table shell with stack; (4) button family cleanup;
(5) filter bar and pager; (6) overflow menu and row actions;
(7) card shell; (8) agent-detail drawer shell and agent
connection, after the modal shell of step 2. Frontend #1 leads
steps 1–3 and the shared
parts of 4–7; Frontend #2 adopts inside section skeletons in
the same order. UI/UX accepts each step against this contract
and the section specs; nothing here is implemented until a
merged PR shows it.
