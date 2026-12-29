# Agent detail drawer and dialog UX — Quantum UI Lead, UI/UX

Status: design specification and code audit on merged `dev` `4c782e9`.
Open/pending pull requests receive no credit. This document changes no panel
code, invents no entity, field or Backend contract, and claims no browser,
device, assistive-technology, screenshot or sign-off execution.
Screenshots remain **0/109**.

Naming (manager verdict 2026-12-29): the mobile navigation surface is
always the **nav drawer** and the DD1 agent surface is always the
**agent detail drawer**, in this document and in every design
document. The bare word for either surface is not used where it could
be ambiguous.

Related merged standards:
[modal/dialog](modal-dialog-standard.md),
[navigation shell](navigation-shell-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md), and
[accessibility](accessibility-standard.md).

## 1. What ships today

There is no agent detail drawer. "Detail" is three different surfaces, and which
one a user gets depends on the section, not on the content:

- **Full-page drill-in** for agents and mesh tunnels. The agent detail
  replaces the list body (`renderAgtDetail`, `meshtabs.js:3018`), and the
  tunnel detail does the same (`renderTuDetailBody`, `meshtabs.js:1612`).
  Both set a breadcrumb name (`window.mtbAgtDetail` / `mtbTunDetail`,
  consumed at `app.js:336-346`) and both offer a Back-to-list button.
  This contradicts D5 as amended by the DD1 verdict below: agent detail
  is an inline-end agent detail drawer, not a page and not dialog-only. The shipped
  page drill-in is therefore unimplemented against the amended verdict,
  not satisfied by it.
- **Card show/hide drill-in** for legacy tunnels: `openTunnelDetail`
  (`app.js:2198`) toggles which cards are visible and smooth-scrolls to
  the detail bar (`app.js:2241`). The list is hidden, not preserved, and
  scroll position in the list is not restored on close.
- **Modal dialogs** for everything else, in two systems: `.ent-modal`
  (width `min(94vw, 520px)`, `max-height: calc(100dvh - 2 * var(--sp-4))`,
  `overflow: auto`, `enterprise.css:63-64`; wide variant 640px at
  `enterprise.css:69`) and `.mtb-modal` injected from `meshtabs.js`
  (`width:min(520px, 92vw); max-height:86vh; overflow:auto`,
  `meshtabs.js:529`). The modal standard already decided `.ent-modal` is
  the sole modal; the second system still ships.

The only nav drawer in the panel is the mobile navigation surface
(`index.html:1575`, `app.js:525-548`). It is a nav surface, not a detail
surface, and it is not a modal dialog: it has an `aria-label` but no
`role="dialog"`/`aria-modal`, no focus trap, and the page behind it stays
reachable by keyboard. It does restore focus to the opener on close
(`app.js:532-536`) and closes on Escape (`app.js:548`) and overlay click
(`app.js:540`) — behaviour an agent detail drawer should inherit, not reinvent.

Focus handling is split the same way:

- `trapModal` (`app.js:162-180`) is a real trap: Escape closes, Tab wraps,
  focus returns to the opener. `modalShow`/`modalHide`
  (`app.js:182-189`) wire it idempotently. This is the correct primitive.
- But `entConfirm` focuses the danger button on open
  (`$('entModalYes').focus()`, `app.js:260`) — the standing P0. Any
  destructive action launched from a detail surface lands the user's
  Enter key on the destructive choice.
- The `.mtb-modal` family builds overlays by string
  (`meshtabs.js:1830-1831`, `meshtabs.js:2424-2425`) with
  `role="dialog" aria-modal="true"` but does not consistently call
  `trapModal`, so the announced modality and the actual keyboard
  behaviour disagree.
- Page drill-ins move no focus at all: opening an agent or tunnel detail
  re-renders the body and leaves focus on a removed element, which drops
  keyboard and screen-reader users to the top of the document with no
  announcement. Closing has the same problem in reverse.

Scroll behaviour is likewise per-surface. `.ent-modal` scrolls the whole
dialog including header and footer (`overflow: auto` on the card), so on a
short viewport the title and the actions scroll away; only the swap modal
pins header/footer (`enterprise.css:815-816`). No surface locks body
scroll or sets `overscroll-behavior: contain` on the dialog (the command
palette list is the only `overscroll-behavior: contain` in the panel,
`enterprise.css:382`), so wheel/touch scrolling chains to the page
behind. Page drill-ins inherit page scroll with no restoration.

Actions inside detail are not at parity with the row: the agent detail
head carries update/refresh/edit and a disabled remove with an explained
reason (`meshtabs.js:3033-3041`) — the disabled-with-reason pattern is
correct and should be the model — while other surfaces expose different
subsets in the row, the detail and the kebab, with icon-only buttons
named only by `title` in places.

State copy in detail surfaces is not on the single copy system: loading
is a bare skeleton (`meshtabs.js:3022`), error and empty text are local
strings, and none of the 69 approved `state.*` keys is wired (62 from #77 plus the
7 shared keys approved 2026-12-29; implementation 0/69). This is
the SC9 verdict (below), failing in every section.

## 2. Decision: one detail surface model

Detail is **one component with two presentations**, chosen by content
weight, never by section habit:

1. **Dialog** (`.ent-modal`, the sole modal system) for a bounded detail:
   one entity, read-mostly, fits the 520/640/760 widths from the modal
   standard without internal navigation. Dialog remains for bounded
   forms and confirmations; it is no longer the agent-detail surface.
2. **Agent detail drawer** for a working detail: long, multi-block, compared against
   the list behind it, or containing its own toolbar/tabs. The agent detail drawer is
   a modal dialog anchored to the inline-end edge
   (`inset-inline-end: 0`, so it mirrors correctly in RTL), width
   `min(560px, 100vw)`, full `100dvh` height, overlay behind it. It is
   not a third modal system: it reuses the semantic tokens in §3.1,
   `trapModal`,
   and the same header/body/footer structure.
3. **Page drill-in** only where the detail is itself a workspace with
   its own sub-navigation (topology graph, core method board). A page
   detail must then behave like a page: real heading, breadcrumb,
   deep-link, Back returns to the preserved list.

No section may invent a fourth presentation. Moving an existing surface
between presentations is a manager verdict, not a Frontend preference.

**DD1 verdict (2026-12-28, senior manager): option B approved. D5 is
formally amended from dialog-only to an inline-end agent detail drawer for
agent detail.** The shipped page drill-in must be converted to that
agent detail drawer; a separate agent detail page and dialog-only agent detail are
both superseded. Ownership is exact: **Frontend #1 owns both the agent detail drawer
shell and the agent-detail connection; UI/UX owns text and acceptance;
QA verifies; Frontend #2 owns agent detail drawer connection only in its own
sections.**

By manager verdict (2026-12-29) the agent detail drawer is an
independent **tenth component** in the component inventory
(denominator 10, re-audit matrix 80 in #268), not a Modal subset,
because its shell, focus behaviour, layout and responsive form are
separate. Overlap with Modal is explicit — shared semantic
tokens (§3.1), dialog semantics, trap/Escape/focus return and the
screenshot gate — and shared evidence must not be summed as unique
work. No pass is given without the merged Frontend #1
implementation, QA verification and the real defined agent detail drawer shot
`agents-agent-detail-drawer-1440-dark-fa.png` (screenshots 0/109,
94 shootable / 15 blocked / 0 taken).

## 3. Anatomy (dialog and agent detail drawer share it)

- **Header, pinned** (never scrolls away): entity name as the dialog's
  accessible name (`aria-labelledby`), status badge with text (never
  colour alone), one-line identity meta (id/role/last-seen as applicable,
  technical values in `<bdi dir="ltr">`), and a named Close button
  (44px touch target, visible label or `aria-label` from the copy
  system, never `title` only).
- **Body, the only scrolling region**: `overflow: auto`,
  `overscroll-behavior: contain`, body scroll locked while open.
  Blocks in fixed order: summary facts, state/health, relations
  (topologies/tunnels/agents it touches), activity, danger zone last.
  A block with no data shows its empty state; it is never silently
  omitted and never shows a fake zero.
- **Footer, pinned**: primary action first in DOM order for reading,
  destructive action separated and last, Cancel/Close always present.
  Actions are the same set, with the same names and the same
  enabled/disabled reasons, as the row/kebab offers for that entity —
  one action registry per entity type, rendered in both places.
  Disabled actions state why (the agent remove pattern,
  `meshtabs.js:3040`, is the model); a disabled action with no reason
  is a defect.
- **Danger zone** is visually and structurally separate, and every
  destructive confirmation from detail focuses **Cancel**, never the
  danger button. Until the `entConfirm` P0 (`app.js:260`) is fixed, no
  new destructive action may be added to any detail surface.

### 3.1 Agent detail drawer token contract (no arbitrary literal)

Manager verdict (2026-12-29): semantic z-index, shadow and motion
families plus an agent detail drawer overlay token are defined before
implementation; UI/UX owns the standard and values, Frontend #1
implements in `tokens.css`, QA owns evidence. The full literal
mapping is recorded in the design-token re-audit (#275); the agent detail drawer
consumes exactly these tokens and no other layer/shadow/motion
value:

| Surface part | Token | Value |
|---|---|---|
| Overlay container (panel anchored inline-end inside it; no second panel z-index) | `--z-drawer` | 110 — above nav drawer 61 and popover 80, below dialog 120 so edit/confirm opens over the agent detail drawer, below toast 130 |
| Overlay background | `--overlay-drawer-bg` | `var(--overlay-bg)` = existing `--ent-modal-bg` `rgba(0,0,0,.55)` (`tokens.css:473`) |
| Overlay backdrop | `--overlay-blur` | `blur(6px)`, from `.ent-modal-ov` (`enterprise.css:61`) |
| Panel elevation | `--sh-drawer` | `var(--lift)`, as the nav drawer (`index.html:630`); direction-neutral for RTL |
| Panel enter / overlay enter | `transform var(--dur) var(--spring)` / `opacity var(--dur-fast) var(--ease-out)` | existing `.25s` + `--spring` (`tokens.css:88,120`); overlay uses the modal-overlay `--dur-fast` rule (motion standard §5.1); `--ease-out` names the existing `cubic-bezier(.16,1,.3,1)` literal |
| Exit (both) | `var(--dur-fast) var(--ease-out)` | existing `.15s` (`tokens.css:87`) |

`--z-drawer: 110` is the only new numeric value, justified by the
layering gap alone; every other value maps an existing literal.
The inline-end motion sign is explicit and opposite the nav
drawer: EN-LTR starts at `translateX(102%)`, FA-RTL at
`translateX(-102%)`, both ending at `transform: none`; only
the six contractual motion tokens may be used and no arbitrary
new duration or curve is created. Reduced motion makes
enter/exit instant, reduced transparency
removes the blur, and forced-colors keeps a `CanvasText` panel
border. None of these tokens exists in `tokens.css` yet; this is a
contract, not an implementation claim, and no agent detail drawer pass is
declared without Frontend #1 implementation, QA verification and
the defined agent detail drawer screenshot in the 109 pack.

## 4. Focus, keyboard and scroll contract

- Opening moves focus to the dialog container (`tabindex="-1"`) or its
  heading, never to a destructive or primary-mutating control. The
  entity name and status are announced by the accessible name, not by a
  toast.
- `trapModal` (or its successor) wraps every presentation, including
  the agent detail drawer and every `.mtb-modal` survivor until that system is
  removed. `aria-modal="true"` may only be present where the trap is
  actually active.
- Escape closes the topmost surface only. A confirmation opened from
  detail closes back to the detail, with focus restored to the control
  that opened it; it never closes the detail underneath.
- Closing by any route (Escape, overlay, Close, Back) returns focus to
  the exact row control that opened the detail. If that row no longer
  exists (deleted, filtered out, page changed), focus goes to the list
  heading/region and the change is announced — never to `body` silently.
- Page drill-ins move focus to the detail heading on open and back to
  the opening row control on return, and preserve list scroll position,
  search, filters and page across the round trip.
- Scroll: body locked while a dialog/agent detail drawer is open; the body region
  contains its own scroll (`overscroll-behavior: contain`); opening
  starts at the top of the body; re-render/poll updates never reset
  body scroll or steal focus. Smooth-scroll on open respects
  `prefers-reduced-motion`.
- Live updates inside an open detail update values in place, mark stale
  data with the stale style and a timestamp (D3/D12: the limit comes
  from Backend/QA evidence, never invented here), and announce only
  state transitions via a polite live region — not every poll.

## 5. States and copy (SC9)

Every detail surface implements the five states — loading, empty,
error, partial, ready — with the single copy system. **SC9 verdict,
recorded explicitly:** the approved `state.*` keys and exact FA/EN text
of #77 are the single source for state text; no parallel system,
synonymous key or new hardcoded state text may be created; implementation
wires the same 69 approved keys into code (0/69 wired today); `tuNoVitals` is added with the approved
#200 text; the 29 dead keys are removed only after proof of no
consumption, with tests. Frontend #1 and Frontend #2 execute their own
sections; UI/UX owns the text and acceptance.

- Loading: skeleton shaped like the final blocks, `aria-busy` on the
  body region, header identity shown immediately when known from the
  row (no blank dialog).
- Error: the exact failed load is retryable in place; a dead Retry is
  forbidden; raw Backend text never reaches the user.
- Partial: blocks that loaded stay visible and labelled; the failed
  block shows its error; partial data is never presented as complete
  and never replaced by empty.
- Not-found (stale deep-link, deleted entity): a named state with a
  route back to the list, not a silent redirect to the dashboard.
- Form copy (manager verdict 2026-12-29): `form.*` is a separate
  namespace in the same single registry, denominator **16**,
  independent of and never counted inside the 69 `state.*` keys,
  **0/16 wired**; no parallel or synonym copy. UI/UX owns text and
  acceptance; Frontend #1/#2 wire their own sections; QA verifies.
  Agent detail drawer form acceptance is scored separately as DF1–DF8 in the form
  re-audit (#251 §6): denominator **8**, tally **0 pass / 0 partial /
  8 fail**, never summed with the form 48 or this document's 48.
  The Agents form row may not pass until all eight DF items pass
  with real evidence; the `setBtnLoading` P0 closes only with the
  merged fix plus QA evidence.

## 6. Entry, deep-link and responsive behaviour

- Every detail entry point is a named control containing the entity
  identity ("View agent …"), reachable by keyboard in row order; a
  clickable row alone is not an entry point, and icon-only entries carry
  a real accessible name, not `title`.
- Detail state is deep-linkable (`&ag=`/`&tun=`/`&topo=`/`&core=` grammar
  already ships). Secrets never enter the URL.
- ND5 governing history rule (manager verdict 2026-12-29): opening the agent detail drawer from the agents list uses `pushState`; browser Back closes it and Forward reopens it. Closing from the UI uses `history.back()` when the app created that history entry; when the user arrived by direct deep-link, UI close uses `replaceState` to return to the agents list so Back does not take them out of the panel. Internal agent detail drawer changes (tab, section, filter) use `replaceState` and never create duplicate history entries. Frontend #1 implements; QA verifies with Back, Forward and direct deep-link evidence. This is a decision, not an implementation claim: ND5 stays partial, no pass, until merged implementation and QA evidence (screenshots 0/109, no sign-off).
- At ≤640px the agent detail drawer becomes full-width and the dialog becomes a
  bottom-anchored sheet with the same pinned header/footer; no data is
  hidden to fit, targets stay ≥44px on coarse pointers, and safe-area
  insets are honoured. RTL mirrors the agent detail drawer edge, back affordance and
  breadcrumb separator; themes and forced-colors keep status readable
  without colour alone.
- Responsive scoring (manager verdict 2026-12-29): the agent detail drawer is
  scored in a **separate submatrix with the same eight responsive
  checks C1–C8** as the six-section re-audit (#250 §2.1). The main
  responsive denominator stays **48**, the agent detail drawer submatrix
  denominator is **8**, and **the two are never summed**. Current
  agent detail drawer tally on merged evidence is **0 pass / 6 partial / 2 fail
  of 8** (C1 breakpoint and C4 narrow-375 fail; no pass without
  merged Frontend #1 implementation and real screenshot evidence,
  screenshots 0/109). The Agents row of the main matrix may not be
  reported pass until **all eight agent detail drawer checks pass**.
- Chart/sparkline scoring (manager verdict 2026-12-29): any chart
  or sparkline in the agent detail drawer is scored in the
  separate submatrix in the chart/graph re-audit (#256 §2.7),
  denominator **7**, tally **0 pass / 5 partial / 2 fail of 7**,
  never summed with the chart/graph 40 or with any 48 in this
  document. Only truly applicable criteria are scored; C4
  tooltip/inspection and the axis part of C3 are excluded with
  reasons recorded there, and no data, range, cap or Backend
  behaviour is invented — the submatrix applies only to a
  Backend-published series. The related chart surface may not
  pass until all seven agent detail drawer checks pass with merged
  implementation, QA verification and the real defined agent detail drawer
  screenshot (0/109, no sign-off).

- Navigation scoring (manager verdict 2026-12-29): the navigation
  surface of the agent detail drawer is scored in the separate
  submatrix in the navigation re-audit (#259 §3.1), denominator
  **7**, tally **0 pass / 5 partial / 2 fail of 7**, never summed
  with the navigation 48, the NAV-1…NAV-13 denominator 13, or any
  48 in this document. Only truly applicable criteria are scored;
  nav presence/order, tablist keyboard model, panel labelling, badge
  behaviour and nav drawer/collapse behaviour are excluded with
  reasons recorded there. The Agents row may not pass until all
  seven checks pass with merged Frontend #1 implementation, QA
  verification and the real defined agent detail drawer screenshot
  (0/109, no sign-off). ND5 is governed by the ND5 history rule
  above, recorded identically in #259, #804, #305 and #273; the
  earlier push-vs-`replaceState` contradiction is superseded by
  that verdict. ND5 stays partial, no pass, until merged Frontend #1
  implementation and QA Back/Forward/direct deep-link evidence.
- Dialog over the agent detail drawer scoring (manager verdict
  2026-12-29): confirmation and bounded-form dialogs over the
  agent detail drawer are scored in the separate submatrix in
  the modal re-audit (#260 §5.1), denominator **8**, tally
  **0 pass / 6 partial / 2 fail of 8**, never summed with the
  modal 40, the #122 acceptance denominator 5, or any 48 in
  this document. Only truly applicable criteria are scored;
  all eight modal checks apply to the stacked surface and
  none is scored merely to fill the matrix. Escape closes
  only the top dialog, focus returns to the trigger inside
  the agent detail drawer, and the agent detail drawer stays
  open with the agents-list context preserved. The related
  dialog families may not pass until all eight checks pass
  with merged Frontend #1 implementation, QA verification and
  the real defined agent detail drawer screenshot (0/109, no
  sign-off). The `entConfirm` P0 closes only with the merged
  fix plus QA evidence.

- Header badge scoring (manager verdict 2026-12-29): the status
  badge in the agent detail drawer header is scored in the separate
  submatrix in the status-badge re-audit (#264 §3.1), denominator
  **7**, tally **0 pass / 6 partial / 1 fail of 7**, never summed
  with the status main 48, the migration denominator 5, or any 48
  in this document. Badge text comes only from the SC9 single copy
  registry under the `badge.*` namespace; the stale word is only
  «کهنه», no parallel or synonym text. B5 category ≠ state is
  excluded there with reason. Agents may not pass until all seven
  checks pass with merged Frontend #1 implementation, QA
  verification and the real defined agent detail drawer screenshot
  (0/109, no sign-off).
- Loading/feedback scoring (manager verdict 2026-12-29): loading
  and feedback inside the agent detail drawer are scored in the
  separate submatrix in the loading/feedback re-audit (#262 §2.1),
  denominator **8**, tally **0 pass / 4 partial / 4 fail of 8**,
  never summed with the loading main 48, the acceptance
  denominator 20, or any 48 in this document. All eight checks
  L1–L3, F1–F3 and E1–E2 truly apply; none is excluded or scored
  to fill the matrix. Skeleton, stale («کهنه» only) and error
  behaviour follow the existing standards; text comes only from
  the SC9 single copy registry, any `feedback.*` keys are a
  separate namespace in that registry and never counted inside
  the 69 `state.*` keys, and no parallel or synonym text, display
  timing, stale limit or Backend behaviour is invented. Agents
  may not pass until all eight checks pass with merged Frontend
  #1 implementation, QA verification and the real defined agent
  detail drawer screenshot (0/109, no sign-off). The
  `setBtnLoading` P0 closes only with the merged fix plus QA
  evidence.

- Icon/type/spacing scoring (manager verdict 2026-12-29): icon,
  typography and spacing inside the agent detail drawer are scored
  in the separate submatrix in the iconography/typography re-audit
  (#263 §4.1), denominator **8**, tally **0 pass / 6 partial / 2 fail
  of 8**, never summed with the icon main 48, the #102 §7 acceptance
  denominator 5, or any 48 in this document. All eight C1–C8 checks
  truly apply; none is excluded or scored to fill the matrix. Only
  existing icons and standard tokens are used (sizes 14/16/18/22,
  stroke 1.9, `--fs-*`/`--lh-*`/`--sp-*`); no arbitrary new size or
  spacing value is created, and `i-sort` is not used in this phase
  and is not drawn. Agents may not pass until all eight checks pass
  with merged Frontend #1 implementation, QA verification and the
  real defined agent detail drawer screenshot (0/109, no sign-off).

- Search/filter scoring (manager verdict 2026-12-29): the agent detail
  drawer truly contains filterable sets (engine cards and tunnels
  relations, state chips in merged code), so they are scored in the
  separate submatrix in the search/filter re-audit (#266 §3.1),
  denominator **7**, tally **0 pass / 5 partial / 2 fail of 7**, never
  summed with the search main **48**, the migration denominator **6**,
  or any 48 in this document. There is no text-searchable set inside
  the drawer, so the search-input check is excluded there with reason
  and no search capability is invented. Text comes only from the SC9
  single copy registry (approved shared no-result/clear keys,
  implementation 0/69 wired); no parallel or synonym text is created,
  and sorting is not added in this phase — both sets keep fixed order.
  Agents may not pass until all seven checks pass with merged Frontend
  #1 implementation, QA verification and the real defined agent detail
  drawer screenshot (0/109, no sign-off).

- Accessibility scoring (manager verdict 2026-12-29): A11Y-1…13
  were recounted item by item on the single base merged `dev`
  `f662e58` under one evidence criterion in the accessibility
  re-audit (#270 §4), derived tally **1 closed / 3 partial /
  9 open of 13**; neither earlier tally governs by claim.
  Accessibility of the agent detail drawer is scored in the
  separate submatrix in #270 §4.1, denominator **7** (only truly
  applicable checks X1, X2, X3, X4, X5, X6, X8; X7 chart/graph
  text equivalent excluded with reason because that text
  equivalent is scored once in the data-visualization drawer
  submatrix #279 §1.1, while #256 §2.7 scores presentation),
  tally
  **0 pass / 4 partial / 3 fail of 7**, never summed with the
  accessibility main 48, with A11Y-13, or with any 48 in this
  document. Agents may not pass until all seven checks pass with
  merged Frontend #1 implementation, QA verification with real
  AT evidence (NVDA/JAWS and VoiceOver, FA and EN), and the real
  defined agent detail drawer screenshot (0/109, no sign-off).
  Both P0s (`entConfirm` danger focus, shadowed `setBtnLoading`)
  stay open until merged execution plus QA evidence.

- Motion scoring (manager verdict 2026-12-29): motion of the
  agent detail drawer is scored in the separate submatrix in
  the motion re-audit (#267 §4.1), denominator **7**, tally
  **0 pass / 5 partial / 2 fail of 7**, never summed with the
  motion main 48, the migration denominator 6, or any 48 in
  this document. Only truly applicable checks are scored; M4
  infinite-means-live-state is excluded with reason there
  because the shell has no infinite animation and scoring
  pulse/spinner/shimmer here would double-count the
  loading/status submatrices. Only the six contractual motion
  tokens may be used, reduced-motion enter/exit is instant,
  and no arbitrary new duration or curve is created. Agents
  may not pass until all seven checks pass with merged
  Frontend #1 implementation, QA verification with real
  animated/reduced and FA/EN evidence, and the real defined
  agent detail drawer screenshot (0/109, no sign-off).

- Visual-regression baseline scoring (manager verdict 2026-12-29):
  the agent detail drawer baseline is scored in the separate
  submatrix in #308 §8.1, denominator **8**, tally
  **0 pass / 4 partial / 4 fail of 8**, never summed with the
  visual-regression main 48, the VR queue, the 109-shot
  denominator, or any 48 in this document. Overlap is explicit:
  it measures baseline readiness for the same single E1 shot
  `agents-agent-detail-drawer-1440-dark-fa.png` already counted
  once in the 109 (94 shootable / 15 blocked / 0 taken); it adds
  no shot and E1 is never counted twice. #308 and #313 record
  109 shots, 15 blocked and SC9 69 keys (0/69 wired). A partial
  baseline is engineering comparison only and never sign-off.
  Agents may not pass until all eight checks pass with the real
  E1 shot from merged Frontend #1 implementation and an approved
  baseline judged by UI/UX + QA (0/109, no sign-off).

- Error-recovery scoring (manager verdict 2026-12-29): error and
  partial behaviour inside the agent detail drawer is scored in the
  separate submatrix in the error-recovery document (#278 §3.1),
  denominator **7**, tally **0 pass / 4 partial / 3 fail of 7**,
  never summed with the error-recovery main **48**, the ER1–ER10
  queue, or any 48 in this document. Only the truly applicable
  checks are scored (retry in place, offline, stale marking,
  partial feeds, confirmation safety, SC9 copy, announcement/focus);
  undo/rollback is excluded with reason there because no undo
  surface is defined inside the agent detail drawer and the same
  Backend semantics are already scored in the main matrix and ER9.
  Text comes only from the SC9 single copy registry (69 `state.*`
  keys, 0/69 wired; `badge.*` and `form.*` are separate namespaces
  in that registry, outside the 69 count); no parallel or synonym
  text and no Backend behaviour is invented. Agents may not pass
  until all seven checks pass with merged Frontend #1
  implementation, QA verification and the real defined agent detail
  drawer screenshot (0/109, no sign-off).

- Data-visualization text-equivalent scoring (manager verdict
  2026-12-29): the chart/sparkline text equivalent inside the
  agent detail drawer is scored in the separate submatrix in
  the data-visualization accessibility document (#279 §1.1),
  denominator **6**, tally **0 pass / 3 partial / 3 fail of 6**,
  never summed with the data-visualization main **48**, the
  DV1–DV10 queue, the chart/graph drawer submatrix **7**
  (#256 §2.7) or any 48 in this document. Only truly applicable
  checks are scored (V1 name/summary incl. live announcement,
  V2 table alternative for a full chart, V3 non-colour, V6
  forced-colors, V7 reduced motion, V8 states/RTL); V4/V5
  inspection are excluded with reason there because a sparkline
  beside its textual value is decorative and an inspection
  tooltip would duplicate a value already in text. Overlap is
  explicit and nothing is recounted: #256 scores presentation,
  #270 §4.1 excluded X7, and the text equivalent is scored
  once in #279 §1.1. Text comes only from the SC9 single copy
  registry (69 `state.*` keys, 0/69 wired; `badge.*` and
  `form.*` are separate namespaces in that registry, outside
  the 69 count); no data, series, range or Backend behaviour
  is invented. Agents may not pass until all six checks pass
  with merged Frontend #1 implementation, QA verification with
  real AT evidence, and the real defined agent detail drawer
  screenshot (0/109, no sign-off).

- Permission/role scoring (manager verdict 2026-12-29): permission/role
  state inside the agent detail drawer is scored in the separate
  submatrix in the permission document (#280 §2.1), denominator **7**,
  tally **0 pass / 3 partial / 4 fail of 7**, never summed with the
  permission main **48**, the PR1–PR10 queue, or any 48 in this
  document. Only truly applicable checks are scored (capability source,
  hide/disable-with-reason, denial copy, session-expiry context, 403
  in place, read-only record, keyboard/AT announcement); check 4
  danger-confirmation focus is excluded with reason there because the
  dialog-over-drawer submatrix (#260 §5.1, denominator 8) already
  scores initial focus on that stacked surface — overlap is explicit
  and the same `entConfirm` P0 evidence is never recounted. No role,
  grant or denial reason is invented; everything stays conditional on
  the real Backend model, and explicit single-operator confirmation
  closes the disposition on that evidence. Text comes only from the
  SC9 single copy registry (69 `state.*` keys, 0/69 wired; `badge.*`
  and `form.*` are separate namespaces in that registry, outside the
  69 count). Agents may not pass until all seven checks pass with
  merged Frontend #1 implementation, QA verification and the real
  defined agent detail drawer screenshot (0/109, no sign-off).


## 7. Matrix — 6 sections × 8 checks = 48

Checks: C1 one surface model (incl. D5) · C2 named entry point ·
C3 focus trap/return/announce · C4 scroll containment + pinned
header/footer · C5 action parity + safe danger · C6 five states on SC9
copy · C7 deep-link/Back/breadcrumb · C8 responsive/RTL/theme.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | partial | partial | partial | partial | partial | fail | partial | partial |
| Agents | fail | pass | fail | partial | partial | fail | partial | partial |
| Topologies | partial | partial | partial | partial | partial | fail | partial | partial |
| Tunnels | fail | pass | fail | partial | partial | fail | partial | partial |
| Cores | partial | partial | partial | partial | partial | fail | partial | partial |
| Benchmark | partial | partial | partial | partial | partial | fail | fail | partial |

**Tally: 2 pass / 35 partial / 11 fail of 48.** C6 (SC9 copy) fails in
all six sections; C1 fails where page drill-in contradicts the decided
presentation (agents D5, tunnels card show/hide); C3 fails on the same
surfaces because page drill-in moves no focus. No section passes C4:
no surface pins header/footer and contains scroll together.

## 8. Fix queue

| ID | Item | Owner |
|---|---|---|
| DD1 | **Resolved 2026-12-28:** option B; D5 amended to inline-end agent detail drawer. Convert shipped page drill-in to the agent detail drawer; no detail page, no dialog-only agent detail | Frontend #1 (agent detail drawer shell + agent connection); UI/UX text/acceptance; QA verify; Frontend #2 own sections only |
| DD2 | Build the agent detail drawer shell on the §3.1 semantic tokens (implemented in `tokens.css` by Frontend #1, no arbitrary literal) + `trapModal`, connect agent detail to it, and retire `.mtb-modal` detail overlays into it; Frontend #2 connects only its own sections | Frontend #1; Frontend #2 own sections only |
| DD3 | Fix P0 `entConfirm` danger focus (`app.js:260`): Cancel receives focus; gate for all detail danger actions | Frontend #1 |
| DD4 | Fix P0 `setBtnLoading` shadowing so detail action busy/`aria-busy` state is real | Frontend #1 |
| DD5 | Focus contract §4 on every detail: open to heading, trap, Escape layering, return to opening row control, announced fallback | Frontend #1/#2 |
| DD6 | Scroll contract: pinned header/footer, body-only scroll, `overscroll-behavior: contain`, body lock, list scroll/filter/page preservation | Frontend #1/#2 |
| DD7 | One action registry per entity type across row/kebab/detail, disabled-with-reason everywhere | Frontend #2 |
| DD8 | Five states per detail on the SC9 single copy system (69 approved keys, `tuNoVitals` #200 text, dead keys only after proof + tests) | Frontend #1/#2, UI/UX text |
| DD9 | Deep-link/Back parity and not-found state for every detail; no silent redirect; agent detail drawer ND5 history rule (open `pushState`, Back closes, Forward reopens, UI close `history.back()`/`replaceState` after direct deep-link, internal changes `replaceState`) with QA Back/Forward/deep-link evidence | Frontend #1 agent detail drawer; Frontend #2 own sections |
| DD10 | Acceptance: keyboard-only round trip per section, 375/768/1024/1440, RTL + both themes + forced-colors, screenshots into the 109 pack | QA / UI/UX |

Both P0s (DD3, DD4) gate acceptance. Screenshots remain **0/109**; no
sign-off, device or compliance claim is made by this document.
