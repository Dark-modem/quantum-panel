# Tabs process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tab and panel state presentation,
switching behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs the
state lifecycle of tabs and their panels: what a tab may claim
while its panel is unloaded, loading, stale, failed, dirty, or
hidden; what switching preserves or discards; which background
work may continue; and how the operator returns to the exact
context they left. It changes no tab, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Tab/panel state presentation and acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared tab shell, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Section meaning, availability, freshness, state truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes whether
a section exists, whether the operator may open it, what its
state means, and how fresh that state is; UI/UX states how the
tab and panel present that truth. Neither may invent the other's
half: a tab never promises data Backend has not published, and a
panel never presents cached, partial, or failed data as current
truth.

## 2. Tab and panel state on merged `dev` today

Two tab lists and two switchers ship. The sidebar is a vertical
`role="tablist"` (`index.html:1511`) with fifteen static tabs
(`index.html:1512-1526`), mirrored by a cloned drawer tablist
(`index.html:1577`, cloned in `app.js:486-503`). Seventeen static
`role="tabpanel"` sections ship in `index.html` (for example
`index.html:1583`, `1671`, `2076`, `3101`), and `meshtabs.js`
injects four more tabs and panels — `magt`, `mtun`, `malert`,
`mbill` (`meshtabs.js:41`, `3905-3912`, `3920-3927`,
`3956-3964`) — with its own switcher beside the legacy one.
Keyboard support is real: `tabKeyNav` (`app.js:506-524`)
implements ArrowUp/Down, RTL-aware ArrowLeft/Right, Home, and End
with automatic activation on both lists. Selection is written to
the hash as `#t=` with `history.replaceState` (`app.js:447-451`,
`meshtabs.js:862-867`), restored on boot (`app.js:452-458`), and
followed on `hashchange` (`app.js:372-385`); `pushState` and
`popstate` appear nowhere, so the Back contract is an accident of
`replaceState`, not a declared decision. Legacy and injected
names, aliases, and detail identities (`topo`, `core`, `ag`,
`tun`) are written by several callers with no single grammar, and
an unknown or stale name falls back silently.

Panel state is local folklore rather than one lifecycle. The
legacy switcher hides panels and immediately fires each section's
loaders (`app.js:408-446`); the injected switcher lazy-loads on
first open and refreshes on re-open (`meshtabs.js:868`,
`3894-3895`) and keeps list caches across re-renders
(`meshtabs.js:778-780`, `934`, `2285`). Some pollers pause when
the document or their panel is hidden (`app.js:88-96`, `4715-4718`,
`8659-8661`, `9180`, `9208`), while other intervals keep running
regardless of the visible panel (`app.js:12702-12709`), and no
surface states which contract governs it. Re-clicking the open
tab returns drill-ins to the list (`app.js:464-477`,
`meshtabs.js:836-847`) — correct behaviour, declared nowhere —
but scroll, filter, focus, and unsaved-input context have no
preservation contract: `scrollTop` and `beforeunload` appear
nowhere in the panel files, and the only dirty marker is a local
performance badge (`index.html:2669`, `app.js:5798-5805`) that no
tab switch consults. Tab badges exist for topology, update,
diagnostics, and terminal (`index.html:1513`, `1518`, `1525`,
`1526`; `app.js:9349-9355`), yet a badge count, a bare dot, and
the word "new" carry state without a shared naming rule, and a
failed or stale panel does not mark its tab. No panel is labelled
by its tab — tabs mostly have no `id` and no panel carries
`aria-labelledby` to one — the drawer clone keeps `aria-controls`
pointing at the same panels as the sidebar, selected state is
class and colour beside `aria-selected`, and `forced-colors`
appears nowhere in the panel files.

## 3. The tabs contract

- **One tab system, named variants.** Section switching is one
  tab component in exactly two variants: the vertical navigation
  tablist and a horizontal in-section tablist. The legacy and
  injected switchers converge on one implementation with one
  state lifecycle; parallel switchers are forbidden. Segmented
  `aria-pressed` groups choose a value and never switch panels; a
  view switch that shows and hides panels is a tablist or it is
  migration debt.
- **Every panel has a named state.** Each panel is exactly one
  of unloaded, loading, ready, refreshing, stale, partial,
  filtered-empty, empty, failed, or unavailable, stated in words
  in the single copy system. Unknown is never rendered as zero,
  empty, ready, or the previous value; a refreshing panel keeps
  its last truth visibly marked as refreshing, and a failed
  refresh never silently replaces truth with blank or stale data.
  Freshness wording and any stale limit come from Backend/QA
  evidence; no age threshold is invented in presentation.
- **Tabs tell the truth about their panels.** A tab whose panel
  is loading, failed, stale, dirty, or unavailable says so in its
  accessible name and, where space allows, in visible words —
  never by colour, dot, or badge alone. Badge counts name what
  they count and over which denominator; a capped count states
  the cap. A hidden or ineligible section is absent or disabled
  with the reason in words, never a tab that opens a dead panel.
- **Switching preserves the operator.** Leaving and returning
  restores scroll, filter, selection, drill-in, and focus context,
  or the loss is announced before it happens. Unsaved input is
  never discarded by a tab switch, a hash change, or a re-render
  without a guard naming what will be lost. Re-clicking the open
  tab returns to its list view, as today, and that behaviour is
  declared in the tab's name or hint where space allows; it never
  discards dirty input silently.
- **Background work is declared per panel.** Each panel states
  whether it polls while hidden, pauses, or refreshes on return,
  and the tab never implies live data from a paused panel.
  Returning to a panel either shows current truth or a named
  refreshing/stale state with its last-success time where Backend
  publishes one. Work that changes server state never starts,
  retries, or completes invisibly because a tab was switched.
- **Keyboard and naming are complete.** One tab stop per tablist
  with roving `tabindex`; arrows move by orientation with RTL
  mirroring on the inline axis; Home/End jump; activation is
  automatic only where panel load is immediate and declared
  otherwise. Every tab has a stable `id`, every panel is
  `role="tabpanel"` with `aria-labelledby` pointing at its tab,
  and exactly one tab controls each panel in the accessibility
  tree — the drawer mirror does not duplicate the relationship.
  Focus after a switch is declared and visible, distinct from
  selection, and survives in forced-colors system colours.
- **The URL is one grammar.** Selected tab and detail identity
  live in the hash under one declared grammar with one writer; no
  token, password, or session value ever enters it. Unknown,
  stale, renamed, or ineligible names recover honestly with a
  named message, never a silent jump to another section. Whether
  Back returns between sections is a declared push/replace
  decision, tested as the browser actually behaves.
- **Geometry and language hold.** Tabs meet the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`, `base.css:191-194`),
  labels never truncate without the full name reachable, the
  tablist scrolls internally with a visible overflow cue instead
  of hiding tabs, and FA/RTL and EN/LTR read correctly with
  logical properties at 1440/1024/768/375 and 200% zoom.

## 4. Proposal gate

Every tab or panel-state change is one record naming: the change
class (add, remove, rename, re-variant, re-route, re-state,
restyle); the section and its Backend-stated meaning,
availability, and freshness; the variant and panels affected; the
surfaces and sections affected; the call-site denominator counted
on merged `dev` before the change, injected tabs included; the
panel states before and after, including unloaded, stale, failed,
and dirty; what switching preserves or discards; the background
work contract while hidden; the keyboard model and activation
mode; the URL grammar effect, including what a shared or stale
link does; accessible names in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a tab name
or hash value to a new section is forbidden. No section, state,
or threshold is invented here; an unproven tab stays unbuilt. A
proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. State, keyboard, and URL proof, every change

Proof is per tablist and per panel state, never per tab in
isolation, in FA and EN, light and dark.

- With no pointer at all, the tablist is one tab stop, arrows,
  Home, and End move as declared in RTL and LTR, activation
  follows the declared mode, and focus is visible and distinct
  from selection at every step.
- A screen reader hears the tablist name, each tab's name,
  position, selected state, and panel state, and the panel's name
  from its tab on entry; badges are named with their denominator,
  not dotted.
- Every panel state — unloaded, loading, ready, refreshing,
  stale, partial, filtered-empty, empty, failed, unavailable, and
  dirty — is reachable, readable as text, and keeps the panel
  frame with the next action named.
- Switching away and back restores scroll, filter, selection,
  drill-in, and focus, or announces the loss first; unsaved input
  survives or is guarded; re-clicking the open tab returns to the
  list without silent discard.
- Hidden-panel work follows its declared contract, and returning
  shows current truth or a named refreshing/stale state — never
  paused data presented as live.
- Every tab is reachable by URL: the hash restores section and
  detail on refresh and shared link, unknown and stale values
  recover with a named message, and the declared Back behaviour
  is what the browser actually does.
- At 1440/1024/768/375 and 200% zoom the tablist overflows with a
  cue and hides no tab, targets meet the 32/44 floors, and in
  forced-colors selection, focus, and panel state survive in
  system colours and words.

A tablist that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never tab acceptance, and code reading alone never passes a
keyboard, state, or URL item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, injected tabs and panels included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, panel states, and URL effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared tab treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Semantics, state lifecycle, and URL change together,
   never the surface now and parity later.
4. **Verify** — QA re-checks every named tablist by keyboard, by
   URL, in forced-colors, and across every panel state, including
   switch-away-and-back and hidden-panel work; the denominator
   never silently shrinks, and a removed tab or hash value needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text.
  No parallel system, synonymous key, or new hardcoded text may
  be created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Tab labels, badge names, and panel-state text
  are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. Opening the drawer from the agents
  panel and closing it returns focus to the invoking control, and
  the tab, panel state, and hash stay truthful throughout. This
  is a decision, not an implementation claim.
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
C2 one tab system and named variants only, C3 named panel-state
lifecycle, C4 preservation and dirty guard on switch, C5 declared
hidden-panel work and freshness, C6 keyboard, naming, and URL
grammar, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-system, panel states, preservation, hidden-panel
work, and keyboard/naming/URL are partial because a real
roving-tabindex tablist with RTL-aware arrows ships beside a
second injected switcher, panel state and freshness are local
folklore with no named lifecycle, scroll/filter/focus/dirty
context has no preservation contract, some pollers pause while
hidden and others run undeclared, panels are never labelled by
their tabs, several writers share the hash with silent fallback
and no Back contract, and selection is class and colour with no
forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TBS1 | Manager verdict adopting this tabs process | Manager, UI/UX |
| TBS2 | One tab implementation; converge legacy and injected switchers | Frontend #1, UI/UX |
| TBS3 | Named panel-state lifecycle; tab states failure/stale/dirty in words | Frontend #1, Backend |
| TBS4 | Preservation of scroll/filter/focus; dirty guard on switch | Frontend #1, QA |
| TBS5 | Declared hidden-panel work and freshness per panel | Frontend #2, Backend |
| TBS6 | Tab ids, panel `aria-labelledby`, one controlling tab | Frontend #1, QA |
| TBS7 | One URL grammar, one writer, honest stale recovery, Back contract | Frontend #1, Backend |
| TBS8 | Tab, badge, and panel-state copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| TBS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TBS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next tab, panel-state, or view-switch change so
state lifecycle, preservation, and URL apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
