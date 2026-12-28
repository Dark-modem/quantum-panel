# Menu and popover process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (menu and popover semantics,
keyboard and focus model, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how an
action menu, overflow menu, listbox dropdown, notification
popover, or other anchored overlay enters, changes, or leaves the
panel. It changes no overlay, implements nothing, waives no gate,
and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[component inventory](component-inventory.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Menu semantics, focus model, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Menu implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Action meaning, availability, eligibility | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states which actions exist and
when they are eligible; UI/UX states how opening them is named,
reached, and read. Neither may invent the other's half: a menu
never offers an action Backend has not published, and a popover
never hides a state Backend requires the operator to see.

## 2. Menu and popover behaviour on merged `dev` today

Several anchored overlays ship, each with its own grammar. The
topology kebab is a real menu: `aria-haspopup="menu"` and
`aria-expanded` on the trigger, `role="menu"` and
`role="menuitem"` in the popover (`topology.js:1482`), positioned
with viewport clamping and an RTL branch (`topology.js:3044-3062`),
closed by outside click, by a global Escape listener, and on
scroll or resize (`topology.js:3089-3113`). The notification bell
is a popover with `aria-expanded` and `aria-controls`
(`index.html:1546`), outside-click close, and Escape that returns
focus to the trigger (`app.js:12676-12697`) — the strongest focus
behaviour of the set. The country dropdown is a listbox with
`aria-haspopup="listbox"`, `aria-expanded`, and `aria-controls`
(`topology.js:497`), a complete keyboard model with arrows,
Home/End, typeahead-free highlight through
`aria-activedescendant`, and Escape/Tab close
(`topology.js:543-570`), plus a capture-phase Escape that closes
the dropdown before the surrounding wizard (`topology.js:3099-3111`).
The command palette and matrix help declare
`aria-haspopup="dialog"` (`index.html:1570`, `app.js:1916`) and
use the modal trap (`app.js:162-184`). No native `popover`
attribute and no `contextmenu` handler ship anywhere in the eight
panel files.

The gaps are keyboard parity, focus, and layering. The kebab menu
declares menu semantics but implements no menu keyboard model: no
arrow keys, Home/End, or typeahead move between menuitems, focus
never enters the menu on open, and Escape closes without returning
focus to the trigger, so a keyboard operator who opened it is left
wherever focus already was. Menuitems are ordinary tab stops, so
Tab walks through an open menu instead of closing it. The bell
popover has no `aria-haspopup` and no dialog or region role, and
opening it does not move focus into the panel, so its contents are
reached only by tabbing past whatever follows the trigger. Three
different Escape behaviours ship — global close, focus-returning
close, and capture-phase layered close — with no declared rule for
which overlay a keystroke belongs to when a menu opens inside a
dialog or drawer. Dismissal by scroll is silent and total: any
scroll closes the kebab menu, including the scroll a touch operator
makes to reach it. Disabled menuitems carry `title` reasons only,
unreachable by keyboard and touch, and the danger item inside the
menu leads to the same confirmation whose initial focus is the
danger button. `forced-colors` appears nowhere in the panel files,
so menu surface, item hover, and focus have no system-colour
survival story.

## 3. The menu and popover contract

- **One overlay family, named kinds.** Every anchored overlay is
  exactly one declared kind: action menu, listbox dropdown,
  non-modal popover, or modal dialog. The kind decides the role,
  the keyboard model, and the focus behaviour; a surface that
  borrows menu roles without menu keys, or popover behaviour
  without a name, is migration debt. Parallel grammars for the
  same kind are forbidden.
- **The trigger names what opens.** Every trigger is a real
  button with an accessible name stating the object and the
  action set, `aria-haspopup` matching the kind,
  `aria-expanded` truthful at all times, and `aria-controls`
  pointing at the overlay. An icon-only trigger names its object
  ("Tunnel actions" for a named tunnel), never a bare glyph.
- **Keyboard is the pattern, complete.** A menu opens with Enter,
  Space, or ArrowDown, moves with ArrowUp/Down, Home, and End,
  supports typeahead, activates with Enter or Space, and closes
  with Escape, Tab, or activation. Focus enters the menu on open
  and returns to the trigger on every close path. A listbox keeps
  focus on its trigger with `aria-activedescendant`, as the
  country dropdown already does. A popover moves focus to its
  first focusable element or its heading and returns it on close.
- **One Escape, one layer.** Escape closes exactly the innermost
  open layer — menu before dialog, dialog before drawer — through
  one declared layering rule, never competing global listeners.
  The capture-phase dropdown behaviour is the model; it becomes
  the rule for every kind.
- **Dismissal is honest and reversible.** Outside click, Escape,
  and trigger re-click close; scroll and resize reposition or
  close by declared rule, never silently mid-task. Closing never
  discards input, selection, or scroll context, and reopening
  shows the same state the operator left.
- **Items state their eligibility.** A disabled item stays
  visible with its reason reachable by keyboard, touch, and
  assistive technology, never `title` alone; eligibility meaning
  is Backend's, its presentation is UI/UX's. A danger item is
  separated, named by its consequence, and its confirmation
  focuses Cancel. Checked and current items read by
  `aria-checked` or `aria-current` plus a non-colour marker.
- **Geometry and language hold.** Trigger and items meet the
  32px fine-pointer and 44px touch floors, the overlay clamps
  inside the viewport at 1440/1024/768/375 and 200% zoom without
  hiding items, long lists scroll internally with a visible cue,
  and FA/RTL and EN/LTR mirror by logical properties with item
  labels never truncated without the full name reachable.
- **Surfaces survive forced colours.** Menu surface, item hover
  and focus, checked state, and disabled state read in system
  colours (`Highlight`, `HighlightText`, `GrayText`) with focus
  distinct from hover and from selection.

## 4. Proposal gate

Every menu or popover change is one record naming: the change
class (add, remove, rename, re-kind, restyle); the section and
the Backend-stated action meaning and eligibility; the kind and
trigger affected; the surfaces and sections affected; the
call-site denominator counted on merged `dev` before the change,
injected surfaces included; the keyboard and focus model,
including every close path and where focus lands; the layering
effect when the overlay opens inside a dialog or drawer; the
five-state presentation of any content the popover loads and its
copy keys; accessible names in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a trigger
name to a new action set is forbidden. No action, state, or
threshold is invented here; an unproven overlay stays unbuilt. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Keyboard, focus, and layering proof, every change

Proof is per overlay kind, never per trigger in isolation, in FA
and EN, light and dark.

- With no pointer at all, the trigger is reachable, its name and
  expanded state are announced, opening moves focus as declared,
  arrows, Home, End, and typeahead work in RTL and LTR, and
  every close path returns focus to the trigger.
- A screen reader hears the kind, the item names, positions,
  checked or current state, and disabled reasons without hover.
- Escape closes one layer at a time inside a dialog and a
  drawer; outside click and scroll behave as declared and lose
  no input or context.
- A danger item's confirmation focuses Cancel, and a busy item
  announces busy instead of reading as disabled.
- At 1440/1024/768/375 and 200% zoom the overlay stays inside
  the viewport, hides no item, meets the 32/44 floors, and in
  forced-colors surface, hover, focus, and checked state survive
  in system colours.

An overlay that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never menu acceptance, and code reading alone never passes a
keyboard or focus item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, injected surfaces included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, keyboard, and focus effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared overlay
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Semantics, keyboard, and focus change together,
   never the surface now and parity later.
4. **Verify** — QA re-checks every named overlay by keyboard, by
   layering, in forced-colors, and across every close path; the
   denominator never silently shrinks, and a removed trigger or
   item needs scripted proof of no consumption on the merged
   tree, including dynamically built references, plus tests.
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
  Trigger names, item labels, and popover empty/error text are
  copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A menu opened inside the drawer closes
  before the drawer does, and closing either returns focus to its
  invoking control. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No menu change waives
  either gate; a destructive menu item still confirms with focus
  on Cancel, and a busy item still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no popover state is defined from an
  invented age, and menu item order follows the declared action
  order, never a sort.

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
menu score. A menu change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one overlay family and named kinds only, C3 complete keyboard
model, C4 focus entry and return on every close path, C5 one
Escape one layer, C6 eligibility and state non-colour with
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-family, keyboard, focus, layering, and eligibility
are partial because a real menu, a focus-returning popover, and a
complete listbox keyboard model ship as three separate grammars,
the menu declares menu semantics without menu keys or focus
entry, three Escape behaviours compete with no layering rule, and
disabled reasons live in `title` with no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| MNU1 | Manager verdict adopting this menu and popover process | Manager, UI/UX |
| MNU2 | One overlay family; converge menu, popover, listbox grammars | Frontend #1, UI/UX |
| MNU3 | Menu keyboard model: arrows, Home/End, typeahead, Tab close | Frontend #1, QA |
| MNU4 | Focus entry on open and return on every close path | Frontend #1, QA |
| MNU5 | One Escape one layer inside dialog and drawer | Frontend #1, Backend |
| MNU6 | Disabled reasons reachable without hover; danger separation | Frontend #2, QA |
| MNU7 | Non-colour state; forced-colors system-colour layer | Frontend #1, QA |
| MNU8 | Trigger and item copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| MNU9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MNU10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next menu, popover, or dropdown change so
semantics, keyboard, and focus apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
