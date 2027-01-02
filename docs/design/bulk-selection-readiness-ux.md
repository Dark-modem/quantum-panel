# Bulk selection readiness UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** future-readiness specification only; **no bulk action is
introduced in phase 2**, and no implementation, device, assistive-technology
or visual sign-off is claimed. Screenshots remain **0/108**.
**Evidence baseline:** merged `dev` `4c782e9`. Open pull requests receive no
credit.
**Related standards:** [open design decisions](open-design-decisions.md),
[table standard](table-standard.md),
[search/filter toolbar](search-filter-toolbar-standard.md),
[modal/dialog standard](modal-dialog-standard.md),
[cores + benchmark spec](cores-benchmark-design-spec.md),
[accessibility](accessibility-standard.md), and
[state copy](state-copy-fa-en.md).

## 1. Decision summary

**D1 stands unchanged: no bulk actions in phase 2.** No selection column,
select-all, selection count, bulk bar or multi-target mutation is added to
dashboard, agents, topologies, tunnels, cores or benchmark lists by this
document. Nothing here is a phase-2 work item for Frontend.

This specification exists for one reason: if a future manager verdict
reverses D1 for a named section and a named action, the design must not be
invented under deadline pressure, and the partial-failure, confirmation and
eligibility contracts must already be decided. It therefore records (a) what
merged `dev` already proves, (b) the readiness gaps that would block a safe
bulk launch today, and (c) the exact contract a future verdict would
activate. Until that verdict exists, the only actionable items are the
readiness fixes that also improve today's single-item flows (BS1–BS3); every
selection-UI item is gated and must not be built early "to save time".

Two existing flows already act on multiple targets and are **not** list bulk
actions under D1; they are install/run pickers with explicit scope, and they
are the evidence base — including their defects:

- The cores install picker selects agents inside its dialog, shows a count
  and confirms targets before acting (`app.js:13060-13099`), then fires one
  request per agent and settles them together (`app.js:13099-13108`).
- The benchmark wizard selects cores to test (`app.js:9950`) and its pair
  run is resumable and honest about partial results.

Copy-system rule SC9 applies unchanged: the 62 approved `state.*` keys in
[state copy](state-copy-fa-en.md) are the single source for state text, with
no parallel system, synonymous key or new hardcoded state text.
`tuNoVitals` takes its approved text from the dashboard copy pack, and the
29 dead keys are removed only after proof of no consumption plus tests.

## 2. Evidence on merged dev

### 2.1 D1 genuinely holds

- No selection column, select-all control or bulk bar exists in any
  six-section list. The word "bulk" occurs once in the panel code, in the
  cores picker comment "bulk installation always confirms its targets first"
  (`app.js:13092`).
- Checkboxes in the six sections belong to flows, not lists: the cores
  install picker (`app.js:13060`), wizard option toggles and form fields.
  None of them selects list rows for a later action.

### 2.2 The multi-target precedent is real but unsafe to copy

- **Count and confirm exist in the picker.** The footer counts
  "{n} of {m} agents selected", disables Install at zero and names every
  target in the confirmation (`app.js:13076-13097`). This is the correct
  shape and the future contract keeps it.
- **Partial failure is reported as raw text, not per item.** Requests settle
  with `Promise.allSettled`, but failures collapse into one error toast
  joining raw backend messages (`app.js:13099-13106`). The user cannot see
  which agents succeeded, cannot retry only the failures, and the dialog
  closes either way. Success is likewise one toast with a count; there is
  no durable per-item result list.
- **Update-all skips confirmation entirely.** `coresUpdateAll` fires the
  same per-agent requests for every stale agent with no confirmation and
  the same collapsed toast (`app.js:13109-13121`, invoked at
  `app.js:13562`). A multi-target mutation with less protection than the
  picker is exactly the drift D1 exists to prevent.
- **Eligibility is modelled once, well.** An agent that may not install
  fresh gets a disabled checkbox with the reason, because the server would
  refuse anyway (`app.js:13056-13060`). No other list expresses per-item
  eligibility, because no other list needs it yet.
- **Confirmation focus is still the standing P0.** Every `entConfirm`,
  including the picker target confirmation, initially focuses the danger
  button (`app.js:260`), so Enter on open executes. A future bulk
  confirmation multiplies that blast radius by the selection size; the P0
  fix is a hard gate, not a polish item.
- **Benchmark partial honesty is the other precedent.** Partial rows stay
  visible and resumable instead of collapsing into one message. A future
  bulk result surface follows the benchmark model, not the cores toast.

### 2.3 What is missing everywhere

- No selection state model: nothing survives filter, page or re-render,
  because nothing selects. The picker count is dialog-local and dies on
  close.
- No per-item result vocabulary (queued / running / done / failed /
  skipped-ineligible) shared across sections.
- No retry-failed-only path, no idempotency statement for repeating a
  partially applied action, and no Backend contract for whether a
  multi-target action is atomic, per-item, or job-based. The UI must not
  guess: atomicity is a Backend fact, published before any verdict
  activates selection UI.

## 3. Readiness matrix

Six sections × eight checks = **48**, judged on merged code only. This
measures **readiness for a future verdict**, not phase-2 compliance: a fail
here is not a defect to fix now unless BS1–BS3 say so. `P` = pass,
`~` = partial, `F` = fail.

Checks: **C1** D1 held (no bulk surface) · **C2** stable per-row identity a
selection could key on · **C3** single-item action exists that a bulk action
would batch · **C4** partial-failure precedent with per-item honesty ·
**C5** confirmation safe at multi-target scale (focus, scope, consequence)
· **C6** per-item eligibility with reason · **C7** selection/count model
surviving filter, page and re-render · **C8** states and announcement on
SC9 copy.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | P | ~ | ~ | F | F | F | F | F |
| Agents | P | P | P | F | F | ~ | F | F |
| Topologies | P | P | P | F | F | F | F | F |
| Tunnels | P | P | P | ~ | F | ~ | F | F |
| Cores | P | P | P | ~ | F | P | ~ | F |
| Benchmark | P | ~ | P | P | F | F | ~ | F |

**Tally: 17 pass / 9 partial / 22 fail of 48.** C1 passes everywhere — D1
is genuinely held, which is the phase-2 requirement. C5 and C8 fail
everywhere: the `entConfirm` danger-focus P0 and the unwired SC9 copy
system block any safe multi-target launch today, regardless of section.
Cores is closest (picker count, eligibility, confirm) and still fails the
two gates; benchmark owns the only honest partial model.

## 4. The future contract (activates only on manager verdict)

### 4.1 Verdict gate

- Bulk exists only where a manager verdict names the **section, the action
  and the phase**. A verdict for one section creates no precedent for
  another; D1 remains the default everywhere else.
- The verdict packet must include Backend evidence: atomic vs per-item vs
  job semantics, idempotency on retry, per-item error codes (never raw
  text), eligibility rules, and audit-log shape for a multi-target action.
  Without it, UI/UX does not sign the design and Frontend does not build.
- Destructive bulk is always the highest confirmation tier: type-to-confirm
  or equivalent, focus on Cancel (never on the danger button), scope and
  consequence in the body, and the exact target count in the verb button.
  Undo is offered only with Backend proof of reversibility; otherwise the
  confirmation says so plainly.

### 4.2 Selection model

- Selection keys on stable identity (C2), never on row index or page
  position. It survives pagination and live re-render; changing search or
  filters keeps the selection but the count line separates "selected" from
  "selected and currently visible", and clearing filters never silently
  drops selected rows.
- Select-all means **all rows matching the current filter**, stated in its
  label with the count, and is a tri-state control (`aria-checked="mixed"`
  when partial). There is no silent "everything in the system" scope; if
  Backend supports an unfiltered scope it is a separate, explicitly
  labelled choice in the confirmation.
- The selection bar appears only with a non-zero selection, states the
  count, offers Clear selection, and lists only actions valid for **every**
  selected item; ineligible items are named with their reason (the cores
  picker disabled-with-reason pattern, §2.2), never silently excluded from
  the count the user confirmed.
- Keyboard: checkbox is a real control in the row's tab order with the row
  identity in its accessible name; Space toggles; no row-level tab stop is
  added. Count changes announce once through a polite live region, not per
  toggle. Targets meet the 32 px fine / 44 px coarse floors in both
  densities, and stacked cards keep the checkbox with the identity.

### 4.3 Execution and partial failure

- Execution follows the long-operation model: a durable job or per-item
  result list with queued / running / done / failed / skipped states,
  elapsed time, and a terminal result that outlives the toast. A collapsed
  success/failure toast like today's cores picker is forbidden.
- Partial failure is a first-class outcome, shown per item with the mapped
  error (SC9 copy, no raw backend text), the succeeded items left applied
  and visibly so, and **Retry failed only** as the primary recovery. Retry
  re-confirms scope if the failed set changed since the first attempt.
- Cancel semantics are explicit: cancel stops not-yet-started items;
  already-applied items are listed as applied, never described as rolled
  back unless Backend returns a rollback receipt.
- Selection after execution: succeeded items leave the selection, failed
  items stay selected for retry, and focus returns to the selection bar or
  the result heading — never to a removed row.

### 4.4 Copy, RTL and states

- All state text comes from the 62 approved `state.*` keys (SC9);
  selection chrome (selected count, select-all scope, clear, retry failed)
  gets exact FA/EN pairs owned by UI/UX before build. Counts use locale
  numerals; Latin identities inside FA text are isolated with `<bdi>`.
- Empty, filtered-empty, loading, partial and error states of the list are
  unchanged by selection; a selection over a stale list (D3/D12) warns in
  the confirmation that targets were last seen at the shown timestamp.

## 5. Fix queue

BS1–BS3 are phase-2-safe because they fix today's flows. BS4–BS10 are
**gated**: they start only on the §4.1 verdict for a named section/action.

| ID | Item | Owner |
| --- | --- | --- |
| BS1 | Fix both P0s as gates: `entConfirm` initial focus to Cancel (`app.js:260`), `setBtnLoading` shadow so `aria-busy` lives | Frontend #1 |
| BS2 | Cores picker partial failure: per-agent result list, mapped errors instead of raw toast text, retry-failed-only; dialog does not close over failures | Frontend #2, UI/UX text |
| BS3 | `coresUpdateAll` gets the same target confirmation as the picker (count + names), or is removed; no unconfirmed multi-target mutation ships | Frontend #2 |
| BS4 | GATED — Backend bulk contract per §4.1 (atomicity, idempotency, error codes, eligibility, audit shape) for the named section/action | Backend |
| BS5 | GATED — selection model per §4.2: stable-id keys, tri-state select-all with filter scope, count line, clear, live announcement | Frontend #1 shell, #2 section |
| BS6 | GATED — eligibility per item with reason, extending the cores picker pattern; invalid actions hidden with explanation, never silent exclusion | Frontend #2, Backend rules |
| BS7 | GATED — execution/result surface per §4.3: durable per-item states, partial as first-class, retry-failed-only, honest cancel | Frontend #1/#2 |
| BS8 | GATED — destructive bulk confirmation at highest tier: type-to-confirm, Cancel focus, count in verb, reversibility stated honestly | Frontend #1, UI/UX text |
| BS9 | GATED — exact FA/EN chrome pairs and SC9 wiring for selection/result states; `tuNoVitals` approved text; no new hardcoded state text | UI/UX text, Frontend #1/#2 wiring |
| BS10 | GATED — QA evidence: partial-failure fixture, retry idempotency, filter/page persistence, keyboard/AT count announcements, RTL/theme/forced-colors, 375/1440; screenshots join the 108 pack | QA |

Both standing P0s gate acceptance: `entConfirm` initial focus on the danger
button (`app.js:260`) and the shadowed `setBtnLoading` with dead
`aria-busy`. No bulk design may claim sign-off while they stand, and no
selection UI may be built ahead of the verdict to "save time" — dead
selection code is how D1 erodes.

## 6. Acceptance

- Phase 2 (now): grep evidence that no selection column, select-all or bulk
  bar exists in the six sections; BS2/BS3 behaviour evidence on the cores
  picker and update-all; D1 wording unchanged in section specs.
- Future (post-verdict, named section/action only): Backend contract
  published (BS4) before UI build; partial-failure fixture proving
  per-item results and retry-failed-only; confirmation evidence that Enter
  on open never executes; count/scope announcements verified with AT;
  copy evidence from the 62 approved `state.*` keys only.
- Visual evidence joins the screenshot pack; until then screenshots are
  **0/108** and there is no visual sign-off.
