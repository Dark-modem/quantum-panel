# Saved view process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (view definition, naming,
apply semantics, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how an operator
names, saves, reapplies, shares, and deletes a view — a declared
bundle of section state such as search, filters, page size, and
range — so that a restored screen is always the screen the
operator asked for, never a silent mixture of a stale link, a
forgotten filter, and a preference another surface wrote. It
changes no view behaviour, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[navigation shell](navigation-shell-standard.md),
[search, filter, toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md),
[responsive layout](responsive-layout-standard.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| View definition, naming, apply semantics, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Saved-view component, pilot, persistence wiring | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Entity identity, filter meaning, value validity | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what a
filter value means and whether an entity still exists; UI/UX
states what a view captures, how it is named, and what applying
it does. Neither may invent the other's half: a view never
stores a value Backend does not publish, and a published filter
is never captured or dropped by a default nobody declared.

## 2. View state on merged `dev` today

No saved view ships. The words saved view, bookmark, and
favourite appear nowhere in the ten panel files, and "preset"
names two unrelated things — the accent colour presets
(`app.js:9063`) and Xray profile presets (`app.js:6882`) — never
a bundle of list state. What an operator sees is instead
assembled from three stores with three lifetimes, and no
surface says which store owns what.

The URL carries section and entity only. The hash grammar is
`#t=` plus `&ag=`, `&tun=`, `&topo=`, or `&core=`, written by
three separate writers with `history.replaceState` everywhere
(`app.js:450`, `meshtabs.js:864`, `topology.js:1735`);
`pushState` and `popstate` appear nowhere, so the browser Back
button never returns from a detail to its list, and a copied
link can name a section and one entity but never the search,
filters, or page that made the screen meaningful. One value in
that grammar is unclassified: `&tun=` carries the tunnel key
itself (`meshtabs.js:1284`), so the one shareable artefact the
panel produces may carry a credential-shaped identifier with no
declared confidentiality rule, and there is no copy-link
affordance and no `navigator.share` anywhere to govern it.

Everything that shapes a list lives in page memory and dies on
refresh. Tunnels keep query, four filters, page, and page size
in module variables (`meshtabs.js:912-913`), agents keep query,
four filters, page, and page size the same way
(`meshtabs.js:2718-2721`), topologies keep page, page size,
search, and three filters in theirs (`topology.js:17-18`,
`2997-3036`), and the dashboard traffic range is a variable
reset to `24h` on every load (`app.js:2593`). An operator who
filters tunnels to one topology, refreshes, and reads the full
list has no indicator that anything was lost; the screen simply
presents the unfiltered truth as if it were the filtered one.
Clearing is equally local: each list resets its own variables
(`meshtabs.js:4234`) with no shared "back to default view"
meaning.

The third store is device preference, and it is the precedent
and the warning. Theme, accent, language, table density,
sidebar collapse, activity-stream filter, and cluster map/list
choice persist in `localStorage` under declared keys
(`gre_theme`, `quantum_accent`, `quantum_lang`, `quantum_dens`,
`quantum_sb`, `quantum_rs_filter`, `clView`), several applied
before first paint so nothing flashes (`index.html:30-56`), and
a legacy-prefix migration already proves stored values can be
carried across a rename (`index.html:20-29`). But every write
fails silently when storage is blocked — the `catch` keeps the
choice for the session and tells the operator nothing
(`app.js:9033`, `9409`, `11544`) — keys are unversioned, and one
stored artefact is not a preference at all: the agent wizard
draft under `quantum_agwiz` (`meshtabs.js:2616-2627`) is
silently restored with no announcement, no expiry, and no
statement of what it contains. `sessionStorage` is used
nowhere, so there is no declared middle lifetime between
"until refresh" and "forever on this device". `forced-colors`
appears nowhere in the panel files, so an active-view indicator
built on colour alone would have no system-colour fallback.

## 3. The saved view contract

1. **A view is a declared bundle, per section.** Each section
   declares its view state in one registry: which search,
   filters, page size, range, and presentation choices a view
   captures, each with a stable id and a default. State with no
   registry entry is never captured; a registry entry with no
   Backend-published value is removed, not saved empty. Page
   number is not view state — a view restores the question, not
   the scroll position — and selection is never captured.
2. **Three lifetimes, named and separate.** The URL carries
   shareable state (section, entity, and declared view
   parameters); device storage carries named saved views and
   preferences; page memory carries the working state. Applying
   a saved view writes the working state and the URL together,
   so what the operator sees, what a refresh restores, and what
   a copied link opens are the same screen. A view that exists
   only in one store while pretending to be in another is a
   defect, not a variant.
3. **Named views are device-local until Backend says
   otherwise.** Saving, renaming, duplicating, and deleting a
   named view acts on this device under one versioned key per
   section, applied without flash, with a one-action reset to
   the declared default view. Server-shared or cross-operator
   views are not invented: they need a Backend-published model
   and a manager verdict before any surface implies a view
   travels. The surface always states the scope — this device,
   this link — in words.
4. **Modified is visible.** When working state differs from the
   applied named view, the toolbar says so — the view name with
   a modified marker in text, never colour alone — and offers
   save-over, save-as-new, and revert as three distinct actions.
   Changing a filter never silently rewrites the saved view,
   and applying a view never silently discards unsaved changes
   to another.
5. **Stale values fail honestly.** A saved filter value, entity
   id, or range that Backend no longer publishes is dropped on
   apply and reported by name in the surface, never silently
   mapped onto a different value and never presented as an
   empty result. A view whose every value is stale applies as
   the default view with that statement attached. Unknown or
   retired registry ids in storage are dropped and reported the
   same way, following the legacy-prefix migration precedent
   for renames.
6. **Secrets never enter a view or a link.** No token,
   password, session value, or unclassified identifier is
   captured in a saved view or written into the URL. The `tun`
   value's confidentiality classification is a gate: until
   Backend classifies it, copy-link for a tunnel detail is not
   offered, and no view stores it. Search text is operator
   input and is captured only as declared view state, never
   sent anywhere as telemetry.
7. **The control is a real control.** Saved views are reached
   from the section toolbar by a named button stating the
   active view; the list is keyboard-complete — open, arrow
   through views, Enter to apply, Escape to close with focus
   returned to the opener — and rename and delete are named
   actions on each view, delete confirmed with focus on Cancel.
   Controls keep the 32px fine-pointer and 44px touch floors,
   and applying a view is announced once with its name and
   result count.
8. **Counts stay honest.** The result count under an applied
   view states its scope — filtered of total — and a view that
   matches nothing shows the filtered-empty state with clear
   filters, never the true-empty state. This process introduces
   no bulk selection and no sorting; a view captures neither
   row selection nor an order the section does not already
   declare.
9. **Copy and appearance follow the single system.** View
   names are operator text, shown bidi-isolated so a Latin name
   inside a Persian surface reads in the right order; every
   label around them — save, modified, scope, stale-value
   report — comes from the single copy system in FA and EN. The
   active and modified markers are tokenised in both themes and
   every accent preset, never rest on colour alone, and
   `forced-colors` renders border, marker, and focus in system
   colours with `Highlight` focus.

## 4. Proposal gate

A new capturable state, a new default view, or saved views on a
new surface is proposed only with: the registry entry — id,
default, and which of the three lifetimes owns it; the Backend
value behind it, including validity and sensitivity; the URL
parameter it writes, or the declared reason it stays out of the
URL; the behaviour when the stored value is stale, unknown, or
from a previous version; the modified-state and apply
announcement; and the declared call-site denominator it
migrates, so page-memory-only state falls instead of rising. A
proposal that cannot name its value's owner or its lifetime is
not ready, and no view is approved on a screenshot alone.
Server-shared views, view sharing between operators, and
scheduled or default-per-role views are outside this process
and need their own manager verdict with Backend evidence.

## 5. Persistence and apply proof, every change

Every change to view state proves, with keyboard alone: filter
a list, save the view under a name, change the filter and read
the modified marker, revert and find the saved state, reload
and find the same view applied with no flash of the default,
copy the link and open it in a fresh session to the same
screen. The same proof runs with storage blocked, where saving
must state session-only instead of pretending; with a stale
filter value and a deleted entity, which must be reported by
name on apply; and at 375px and 200% zoom, where the active
view and its modified marker stay reachable. Delete proof
lands focus on Cancel and, after deletion, back on the toolbar
button. The proof runs in FA/RTL and EN/LTR, both themes, and
forced-colors, and names the denominator it moves; a green CI
run is not persistence proof.

## 6. Migration and verification

Migration brings the three stores under the registry in
declared order: first the URL grammar, so section, entity, and
declared view parameters have one writer and the `tun`
classification is settled before any copy-link exists; then
page-memory list state, section by section, into declared view
state with refresh restore; then device keys under versioning
with honest blocked-storage statements, and the wizard draft
either announced on restore with its contents named or retired.
Each step declares its call-site denominator before it starts,
never silently shrinks it, and proves non-use of a retired
store by scripted search on the merged tree before removal.
Verification is the section 5 proof per surface plus
re-measurement on the keyboard and RTL/theme denominators;
closing an item requires merged evidence, not a pending pull
request.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Saved-view labels, scope statements, and stale-value reports
  are copy and follow the same rule; a second label for the same
  filter is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A view captures the list state behind that
  drawer, never the drawer's open entity as list state; until it
  lands, page drill-in is recorded debt, and this document claims
  no drawer exists. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A saved-view surface
  that confirms deletion through the shared confirmation, or
  applies a view with a busy state nobody can announce, inherits
  both wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so a view never captures a freshness age
  or reorders what D1 and D4 fix, and a stale marker inside a
  restored list keeps its Backend meaning.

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
saved-view score. A view change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one declared view-state registry per section,
C3 URL, device, and memory lifetimes named and consistent,
C4 modified state visible, save/revert distinct,
C5 persistence versioned, resettable, honest when blocked,
C6 keyboard-complete control, honest counts, 32/44 floors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; the view-state registry, lifetime separation,
modified-state visibility, declared persistence, and the
keyboard-complete control are partial because no saved view,
bookmark, or view preset ships at all and the screen is
assembled from three unnamed stores — a hash grammar carrying
section and entity only through three `replaceState` writers
with no Back contract and an unclassified `tun` key, list
search, filters, page, and range held in page memory and lost
silently on refresh, and device preferences that persist before
first paint but fail silently when storage is blocked, beside a
wizard draft restored without announcement — while the
legacy-prefix migration and the pre-paint preference pattern
show the honest mechanisms locally, no copy-link or share
affordance governs the one artefact that leaves the panel, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SVW1 | Manager verdict adopting this saved view process | Manager, UI/UX |
| SVW2 | View-state registry per section: id, default, lifetime | UI/UX, Backend |
| SVW3 | One URL writer; classify `tun` before any copy-link | Backend, Frontend #1 |
| SVW4 | Saved-view component: apply, modified marker, revert | Frontend #1, QA |
| SVW5 | List state survives refresh; link opens the same screen | Frontend #2, QA |
| SVW6 | Versioned device persistence, reset, honest blocked storage | Frontend #1, QA |
| SVW7 | Stale value and deleted entity reported by name on apply | Backend, Frontend #2 |
| SVW8 | Wizard draft announced on restore or retired | Frontend #1, UI/UX |
| SVW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SVW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next list, filter, or deep-link change so
registry, lifetime, and apply semantics apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
