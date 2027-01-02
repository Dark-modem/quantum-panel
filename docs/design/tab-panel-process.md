# Tab and panel process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tab semantics, panel presentation,
keyboard model, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
tab, tab list, panel, or segmented view switch enters, changes, or
leaves the panel. It changes no tab, implements nothing, waives no
gate, and claims no sign-off.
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
| Tab semantics, panel presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Tab implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Section meaning, availability, state thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states which sections exist and
what their state means; UI/UX states how switching between them is
named, reached, and read. Neither may invent the other's half: a
tab never promises a section Backend has not published, and a
panel never hides a state Backend requires the operator to see.

## 2. Tab behaviour on merged `dev` today

One real tab system ships, and it is the main navigation. The
sidebar is a vertical `role="tablist"` (`index.html:1511`) whose
buttons carry `role="tab"`, `aria-selected`, `aria-controls`, and a
roving `tabindex` (`index.html:1512-1526`), mirrored by a cloned
drawer tablist (`index.html:1577`, cloned in `app.js:486-503`).
Seventeen `role="tabpanel"` sections ship in `index.html`, and
`meshtabs.js` injects four more tabs (`magt`, `mtun`, `malert`,
`mbill`, `meshtabs.js:41`) with its own switcher beside the legacy
one. Keyboard support is real and unusually complete:
`tabKeyNav` (`app.js:505-524`) implements ArrowUp/Down, RTL-aware
ArrowLeft/Right, Home, and End with automatic activation, attached
to both tablists. Selection is written to the URL hash as `#t=`
with `history.replaceState` (`app.js:447-451`,
`meshtabs.js:862-867`), restored on boot (`app.js:452-458`), and
followed on `hashchange` (`app.js:372-385`); `pushState` and
`popstate` appear nowhere, so browser Back never returns from one
section to the previous. Three writers maintain the hash — the
legacy switcher, the mesh switcher, and detail views — with no
single grammar contract, and an unknown or stale tab name falls
back silently.

The gaps are in naming, parity, and the second grammar. No
tabpanel is labelled by its tab: `aria-labelledby` never points
from a panel to its tab, and tabs have no `id` to point at, so a
screen reader entering a panel hears no section name from the tab
relationship. The drawer clone strips duplicated ids but keeps
`aria-controls` pointing at the same panels, so two tablists claim
the same panel. Inside sections, view switching is a different
grammar entirely: segmented groups (`.qs-seg`, `index.html:204-209`;
`.rs-seg` with 26px buttons, `index.html:1000-1004`; `.cl-seg`,
`index.html:2154`) use `role="group"` with `aria-pressed`, no arrow
keys, no panel relationship, and heights below the 32px fine and
44px touch floors. Selected state is carried by class and colour
(`.on`, accent fill) with `aria-selected` as the only non-visual
signal, and `forced-colors` appears nowhere in the panel files, so
the selected tab has no system-colour survival story. Re-clicking
the open tab resets drill-ins to the list (`app.js:464-477`,
`meshtabs.js:836-847`) — correct behaviour, but declared nowhere
as a contract, and focus after a switch is unmanaged: activation
leaves focus on the tab, and no live region announces the new
panel.

## 3. The tab and panel contract

- **One tab system, named variants.** Section switching is the one
  tablist component in exactly two variants: the vertical
  navigation tablist and a horizontal in-section tablist. Segmented
  `aria-pressed` groups are for choosing a value, never for
  switching panels; a view switch that shows and hides panels is a
  tablist or it is migration debt. The mesh switcher and the legacy
  switcher converge on one implementation; parallel switchers are
  forbidden.
- **Tabs name their panels.** Every tab has a stable `id`, every
  panel is `role="tabpanel"` with `aria-labelledby` pointing at its
  tab, and every tab's `aria-controls` points at its panel. One
  panel has exactly one controlling tab in the accessibility tree;
  the drawer mirror does not duplicate the relationship.
- **Keyboard is the tab pattern, complete.** One tab stop per
  tablist (roving `tabindex`), arrows move by orientation with RTL
  mirroring on the inline axis, Home/End jump, activation is
  automatic only where panel load is immediate and declared
  otherwise, and Tab from the tablist reaches the panel's first
  focusable element or the panel itself. The existing
  `tabKeyNav` behaviour is the floor, not the ceiling.
- **Selection is never colour alone.** The selected tab reads by
  `aria-selected`, a non-colour marker (weight, bar, or shape), and
  visible focus that is distinct from selection. In forced-colors
  the selected tab and focus survive in system colours
  (`Highlight`, `HighlightText`). Badges on tabs name their count
  or state in the accessible name, never as a bare dot.
- **The URL is one grammar.** The selected tab and any detail
  identity live in the hash under one declared grammar with one
  writer; no token, password, or session value ever enters it.
  Unknown or stale names recover honestly with a named message,
  never a silent jump. Whether Back returns between sections is a
  declared push/replace decision, not an accident of
  `replaceState`.
- **Switching preserves the operator.** Re-clicking the open tab
  returns to its list view, as today, and says so in its name or
  hint where space allows. Unsaved input in a panel is never
  discarded by a tab switch without a guard. Scroll, filter, and
  focus context survive a round trip to another tab and back, or
  their loss is announced.
- **Panels carry five states.** Loading reserves the panel's final
  geometry; empty, filtered-empty, partial, and error states keep
  the panel frame, name what happened and the next action, and use
  the single copy system. A failed panel never collapses to zero,
  blank, or a silently missing section, and a tab whose panel
  failed says so on the tab.
- **Geometry and language hold.** Tabs meet the 32px fine-pointer
  and 44px touch floors, labels never truncate without the full
  name reachable, the tablist scrolls internally with a visible
  overflow cue instead of hiding tabs, and FA/RTL and EN/LTR read
  correctly with logical properties throughout.

## 4. Proposal gate

Every tab change is one record naming: the change class (add,
remove, rename, re-variant, re-route, restyle); the section and its
Backend-stated meaning and availability; the variant and panels
affected; the surfaces and sections affected; the call-site
denominator counted on merged `dev` before the change, injected
tabs included; the keyboard model and activation mode; the URL
grammar effect, including what a shared or stale link does; the
five-state panel presentation and its copy keys; accessible names
in FA and EN; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not queued. Repurposing a tab name or hash value to a new section
is forbidden. No section, state, or threshold is invented here; an
unproven tab stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Keyboard, URL, and state proof, every change

Proof is per tablist, never per tab in isolation, in FA and EN,
light and dark.

- With no pointer at all, the tablist is one tab stop, arrows,
  Home, and End move as declared in RTL and LTR, activation
  follows the declared mode, and focus is visible and distinct
  from selection at every step.
- A screen reader hears the tablist name, each tab's name,
  position, and selected state, and the panel's name from its tab
  on entry; badges are named, not dotted.
- Every tab is reachable by URL: the hash restores the section on
  refresh and shared link, unknown and stale values recover with
  a named message, and the declared Back behaviour is what the
  browser actually does.
- Re-clicking the open tab returns to the list; unsaved input,
  scroll, and filter context survive or their loss is announced.
- Every panel state — loading, empty, filtered-empty, partial,
  error, and each Backend section state — is reachable and
  readable as text, with the next action named.
- At 1440/1024/768/375 and 200% zoom the tablist overflows with a
  cue and hides no tab, targets meet the 32/44 floors, and in
  forced-colors selection and focus survive in system colours.

A tablist that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone is
never tab acceptance, and code reading alone never passes a
keyboard or URL item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, injected tabs included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, keyboard, and URL effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared tab treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Semantics, keyboard, and URL change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named tablist by keyboard, by
   URL, in forced-colors, and across all five panel states; the
   denominator never silently shrinks, and a removed tab or hash
   value needs scripted proof of no consumption on the merged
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
  Tab labels, panel titles, and empty/error text are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Opening the drawer from the agents panel
  and closing it returns focus to the invoking control, and the
  tab and hash stay truthful throughout. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No tab change waives
  either gate; a destructive panel action still confirms with
  focus on Cancel, and a busy panel action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no tab badge or panel state is defined
  from an invented age, and tab order follows the declared
  navigation order, never a sort.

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
tab score. A tab change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one tab system and named variants only, C3 complete keyboard
model, C4 tab-panel naming relationship, C5 URL grammar and
recovery, C6 selection non-colour and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-system, keyboard, naming, URL, and selection are
partial because a real roving-tabindex tablist with RTL-aware
arrows ships beside a second injected switcher and segmented
`aria-pressed` view switches, panels are never labelled by their
tabs, three writers share the hash with silent fallback and no
Back contract, and selection is class and colour with no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TAB1 | Manager verdict adopting this tab and panel process | Manager, UI/UX |
| TAB2 | One tab implementation; converge legacy and mesh switchers | Frontend #1, UI/UX |
| TAB3 | Tab ids and panel `aria-labelledby`; one controlling tab | Frontend #1, QA |
| TAB4 | Segmented view switches become tablists or value groups | Frontend #2, QA |
| TAB5 | One URL grammar, one writer, honest stale recovery | Frontend #1, Backend |
| TAB6 | Declared Back contract and re-click-to-list behaviour | Frontend #1, QA |
| TAB7 | Non-colour selection; forced-colors system-colour layer | Frontend #1, QA |
| TAB8 | Tab and panel copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| TAB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TAB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next tab, panel, or view-switch change so
semantics, keyboard, and URL apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
