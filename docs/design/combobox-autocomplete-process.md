# Combobox and autocomplete process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (combobox and autocomplete
semantics, suggestion presentation, search-and-pick contract, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how an
operator types to narrow a list, picks from suggestions, or picks
from a closed list anywhere in the panel. It changes no control,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[search filter toolbar](search-filter-toolbar-standard.md),
[form validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[keyboard focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Combobox semantics, suggestion presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Combobox implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option source, option meaning, eligibility, matching data | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states which
options exist, what picking one means, and which are eligible;
UI/UX states how typing narrows them, how the active option is
shown and announced, and how a pick is confirmed or undone.
Neither may invent the other's half: a combobox never suggests
an option, entity, or eligibility Backend has not published, and
a real Backend option set is never hidden behind free text that
silently accepts a value outside it.

## 2. Combobox and autocomplete behaviour on merged `dev` today

Exactly one true combobox ships: the command palette input
(`role="combobox"`, `aria-autocomplete="list"`,
`aria-controls="palList"`, `index.html:3519`) over a
`role="listbox"` of `role="option"` rows with
`aria-activedescendant` tracking the active row
(`app.js:9479-9485`), tokenised scored matching over label plus
keywords (`app.js:9463-9468`), ArrowUp/ArrowDown and Enter
(`app.js:9503-9507`), and an honest `role="status"` empty state
(`app.js:9470`). Its gaps are contractual, not cosmetic:
`aria-expanded` is hardcoded `true` in the markup and never
toggled, Home/End/PageUp/PageDown do not move the active row,
the keyword index is English-only so Persian typing matches
only visible labels, there is no entity index for agents,
topologies, tunnels, cores, or benchmark, the only visible
trigger is deliberately hidden (`.topbar #palBtn{display:none}`,
`index.html:1356`) with no `aria-keyshortcuts` anywhere in the
panel, and the Ctrl+K handler (`app.js:9512-9514`) has no target
guard, so it hijacks the shortcut inside fields and the
terminal.

Closed-list picking ships in three other dialects beside it.
The topology country dropdown is the strongest keyboard model:
a button trigger with `aria-haspopup="listbox"`,
`aria-expanded`, and `aria-controls` (`topology.js:497-498`),
full Arrow/Home/End/Enter/Space/Escape/Tab handling with focus
kept on the trigger (`topology.js:543-570`) — but it is a
select-only listbox with no typing, no typeahead, and
`aria-activedescendant` carried on the button itself
(`topology.js:516`), a pattern no other surface shares. The
agent-wizard country picker is the same job in a weaker dialect:
a plain button and a popover of plain buttons
(`meshtabs.js:2455-2465`) with no `aria-haspopup`,
`aria-expanded`, listbox, or option semantics at all, so
keyboard users tab through every country. Native `<select>`
is the third dialect, 63 carriers across the six script and
markup files, honest but unstyled to any shared contract and
never searchable. Free-text suggestion exists exactly once: the
agent datacenter input with a native `<datalist>`
(`meshtabs.js:2470-2472`) fed from datacenters already seen on
enrolled agents (`meshtabs.js:2500-2510`), where typing a new
value stays allowed — a sound model with no announced contract
for which values are suggestions and which are accepted.
List search inputs elsewhere filter rows in place and are not
comboboxes, but nothing in their presentation says so.
`forced-colors` appears nowhere in the ten panel files, so the
active-option highlight in every dialect is unproven there.

## 3. The combobox and autocomplete contract

- **One component, three named kinds.** A search-and-pick
  combobox (type to narrow, pick commits a value or action), a
  select-only listbox (closed list, no typing), and a
  free-text field with suggestions (typing a new value stays
  allowed and is validated as text). The kind is chosen by
  whether the value set is closed and whether typing narrows
  it, never by habit, and the same field never changes kind
  between sections. Native `<select>` remains the select-only
  default until a named gap (search, rich option content) is
  proven; a custom listbox without that proof is forbidden.
- **Semantics are honest and complete.** A combobox carries
  `role="combobox"`, `aria-expanded` that actually toggles,
  `aria-controls`, `aria-autocomplete` naming the real mode,
  and `aria-activedescendant` on the input while focus stays
  there; options carry `role="option"` and `aria-selected`
  only for the committed value, never merely the highlighted
  row. A select-only trigger announces label and current
  value; a suggestion field never claims listbox semantics it
  does not implement.
- **Keyboard is complete.** ArrowDown/ArrowUp move the active
  option, Home/End jump to first/last, PageUp/PageDown move by
  a page where the list is long, Enter commits, Escape closes
  one layer and restores the prior value or query, and Tab
  closes without committing a half-typed value. Typing never
  commits; highlight is never selection. A global shortcut
  that opens a combobox is declared with `aria-keyshortcuts`,
  has a visible trigger, and never fires inside a text field,
  textarea, or terminal.
- **Matching is declared and bilingual.** Each combobox names
  its match scope (which fields of which entities), matches
  per-field multi-token, folds Persian/Arabic variants for
  matching only, and ranks exact above prefix above substring
  with a stable tiebreak. Keywords exist in FA and EN; an
  English-only index behind a Persian label is a defect, not a
  fallback. No entity is suggested that Backend has not
  published, and a dangerous action is never one Enter away
  without the confirmation contract.
- **States are first-class.** Loading suggestions, no matches
  (query echoed, clear offered), suggestion source failed
  (retry of the exact fetch, typed text preserved), and
  committed value are distinct, announced states; unknown is
  never shown as empty and empty is never shown as zero
  options existing. Result count is visible and announced
  without streaming every keystroke to a live region.
- **Geometry and survival.** Input and options meet the 32px
  fine-pointer and 44px touch floors, the popup stays inside
  the viewport at 1440/1024/768/375 and 200% zoom without
  covering the focus ring, the active option is never colour
  alone (highlight plus shape or text cue), option text
  contrast is at least 4.5:1 in both themes and every accent
  preset, and in forced-colors the popup boundary, active
  option, and focus survive in system colours (`Canvas`,
  `CanvasText`, `Highlight`, `HighlightText`). RTL mirrors the
  popup and chevron on the inline axis; Latin identifiers in
  options sit in `<bdi dir="ltr">`.

## 4. Proposal gate

Every combobox or autocomplete change is one record naming: the
change class (add, remove, re-kind, add-search, add-entity,
restyle); the section and the Backend-published option source
it picks from; the kind (search-and-pick, select-only,
free-text-with-suggestions) and why; the match scope, folding,
and ranking; the exact FA and EN label, placeholder, empty,
loading, and failure text; what committing does and whether it
needs confirmation; the keyboard, touch, and
assistive-technology path; the surfaces and sections affected;
the call-site denominator counted on merged `dev` before the
change, palette, country-dropdown, popover-button, native
select, and datalist carriers included; contrast pairs in both
themes; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a filter input as a combobox,
or a combobox as a filter, is forbidden. No option, entity, or
eligibility is invented here; an unproven source stays unbuilt.
A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Non-colour, keyboard, and failure proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- With colour removed entirely, the active option, the
  committed value, and a disabled option are still
  distinguishable from highlight shape, checkmark, or text.
- A screen reader hears the field label, expanded or collapsed
  state, the active option as it moves, the result count, the
  no-matches and failure states, and the committed value after
  Enter — and hears nothing commit on highlight alone.
- With no pointer at all, Tab reaches the field, typing
  narrows, arrows/Home/End/Page keys move, Enter commits,
  Escape restores, and focus never leaves the input or gets
  lost on close; on touch, every option meets the 44px floor
  and a tap commits exactly once.
- A failed suggestion fetch keeps the typed text, announces
  the failure, and offers retry of the exact fetch; a stale
  suggestion list is labelled stale with its Backend
  timestamp, never presented as current.
- Persian typing matches Persian labels and folded variants,
  English typing matches English keywords, and neither
  language silently falls back to the other's index.
- In forced-colors the popup, active option, and focus survive
  in system colours; with reduced motion the popup appears
  without travel and every state remains.

A combobox that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never combobox acceptance, and code reading alone
never passes a keyboard or announcement item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all five dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kind, match scope, and commit contract before the verdict,
   not after.
3. **Implement** — Frontend #1 builds the shared combobox
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Semantics, keyboard, and announcement change
   together, never the popup now and the keyboard later.
4. **Verify** — QA re-checks every named surface by keyboard,
   by touch, with colour removed, in forced-colors, in FA and
   EN typing, and against a failed suggestion fetch; the
   denominator never silently shrinks, and a removed dialect
   carrier needs scripted proof its field and pick contract
   live on the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction
   result; the manager gives the final verdict and exact merge
   order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text.
  No parallel system, synonymous key, or new hardcoded text may
  be created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Empty, loading, and failure suggestion text
  is state copy and follows the same rule; a combobox never
  introduces a synonymous no-matches word.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Comboboxes inside the
  drawer follow this same contract, and Escape closes the popup
  before it ever closes the drawer. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No combobox change
  waives either gate; a dangerous pick still confirms with
  focus on Cancel, and a loading suggestion list still
  announces busy — which the shadowed helper cannot do today.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no combobox states a
  freshness or pending limit Backend has not published, picks
  in bulk, or reorders what D1 and D4 fix; suggestion ranking
  never reorders the underlying fixed list.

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
one combobox score. A combobox change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one component in three named kinds only,
C3 honest semantics with toggling expanded state,
C4 complete keyboard with declared shortcut,
C5 declared bilingual matching,
C6 tokenised appearance with forced-colors survival,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; one-component, honest semantics, complete
keyboard, bilingual matching, and tokenised appearance are
partial because one true combobox ships with hardcoded expanded
state, incomplete keys, an English-only keyword index, and a
hidden trigger, while closed-list picking is split across a
strong topology listbox, an unlabelled agent popover, 63 native
selects, and one datalist, with `forced-colors` absent
panel-wide, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CMB1 | Manager verdict adopting this combobox process | Manager, UI/UX |
| CMB2 | One combobox component; retire the five pick dialects | Frontend #1, UI/UX |
| CMB3 | Toggling `aria-expanded`; highlight never selection | Frontend #1, QA |
| CMB4 | Complete keyboard: Home/End/Page, Escape restores | Frontend #1, QA |
| CMB5 | Declared shortcut, visible trigger, field/terminal guard | Frontend #1, QA |
| CMB6 | Bilingual match scope, folding, and ranking | Frontend #2, Backend, QA |
| CMB7 | Loading, empty, and failure suggestion states announced | Frontend #2, QA |
| CMB8 | Tokenised popup; forced-colors system-colour layer | Frontend #1, QA |
| CMB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CMB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next combobox, autocomplete, entity
picker, or closed-list change so kind, keyboard, and matching
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
