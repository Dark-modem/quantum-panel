# Cluster process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (cluster presentation,
naming, grouping in words, wrap behaviour, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every inline layout cluster — a row of related items such as
actions, chips, badges, legend entries, metadata, or filter
controls that sit side by side and may wrap — and how that
grouping is declared, spaced, aligned, and collapsed. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts. The
layout word "cluster" here is not the product Cluster
section (`index.html:1515`, `2131`); no server-cluster
meaning is stated or changed by this process.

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
| Cluster presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared cluster treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
items exist, which of them belong together, and what any
grouping means; UI/UX states how that group is presented
inline. Neither may invent the other's half: presentation
never groups, orders, or separates items Backend did not
publish, and no grouping or eligibility rule is derived from
proximity, a gap size, or a local guess.

## 2. Clusters on merged `dev` today

No cluster component ships. The word `cluster` in the panel
names the product section and its secret, never a layout
primitive (`index.html:1515`, `2131`, `4013`), and inline
grouping is instead re-declared surface by surface:
`display: flex` appears hundreds of times across the
stylesheets and injected markup (329 rules in
`enterprise.css`, 93 inline styles in `index.html`, 63 in
`meshtabs.js`), `inline-flex` over a hundred more
(`enterprise.css:47`, `123`, `408`), and each call site
re-decides gap, alignment, justification, and wrap for
itself. A reader cannot tell a governed cluster of related
actions from an accidental row, and two rows with the same
meaning wrap, align, and collapse differently per section.

The utility layer names fragments, not a cluster. `base.css`
offers row recipes by their literal gap — `u-flex-gap-8`,
`u-flex-center-gap8`, `u-flex-center-gap10`,
`u-flex-center-wrap10`, `u-flex-center-wrap8`,
`u-flex-center-wrap12` (`base.css:136-141`) — where the gap
is hard-coded in the class name, 10px is off the spacing
scale, wrap is present in some recipes and absent in their
siblings with no stated rule, and none carries a group name,
an alignment contract, or a collapse order. Section rules
meanwhile use token gaps in some rows
(`enterprise.css:71`, `74`) and literal 5px gaps in others
(`enterprise.css:1821`, `1842`), so the same visual grouping
is spaced by two systems.

Wrap behaviour disagrees in the opposite direction too.
Most rows wrap (`flex-wrap: wrap` in 91 `enterprise.css`
rules), but the rows an operator most needs complete —
agent engine filters and the dashboard MTR legend — are
forced onto one line with sideways scrolling and a hidden
scrollbar (`enterprise.css:1821-1822`, `1842-1843`), so an
item can sit off-surface with no visible "more" cue, no
position statement, and no named control to reach it. Other
rows refuse to wrap and instead restack by hand at a phone
width, as the agent detail head does
(`enterprise.css:1810-1818`). Which of wrap, scroll, or
restack a cluster does — and therefore whether every item
stays reachable — is a per-surface accident, declared
nowhere as a cluster rule.

Grouping in words is equally uneven. `role="group"` exists
on some clusters (`index.html:1652`, `1734`, `1746`;
`app.js:6628`; `meshtabs.js:2028`; `topology.js:2003`) but
most inline rows are bare containers whose relatedness is
conveyed only by proximity and gap, so assistive technology
hears a sequence, not a named group, and a wrapped second
line reads as a new, unrelated row. `forced-colors` appears
nowhere in the ten panel files, so a cluster whose grouping
is carried by a background tint, border, or chip colour has
no system-colour survival story.

## 3. The cluster contract

- **A cluster must earn its place.** Items sit in one inline
  cluster only where Backend publishes that they belong
  together — one action set, one filter set, one legend, one
  metadata group — and a manager verdict records why a list,
  grid, table, or stacked layout would present them worse.
  Proximity never creates grouping, order, or importance
  Backend did not publish, a cluster never hides required
  items by wrapping or scrolling them out of reach, and
  operational status, warnings, and errors are never
  cluster-only: they remain reachable in a non-wrapping,
  named surface. Inventing a row dialect per section is
  forbidden.
- **One family, named variants.** A cluster is exactly one
  of: action cluster (related controls); chip/filter cluster
  (selectable or removable items); legend cluster (series or
  state keys); metadata cluster (label/value pairs); or
  inline prose cluster (text with embedded values). Each
  variant has one class or utility, defined once, stating
  its gap token, alignment, justification, and wrap rule.
  Gap-named utility recipes (`u-flex-center-wrap10` and
  siblings) are retired into the family; a row that is not
  one of the named variants is not a cluster and does not
  borrow cluster styling.
- **Grouping is stated in words.** Every cluster whose
  relatedness matters carries a visible heading or an
  accessible group name (`role="group"` with a label, or a
  labelled landmark/fieldset where the semantics fit), in
  FA and EN under the one copy system. Wrapping never
  changes the group: items on the second line are announced
  as the same named group, a wrapped row never reads as a
  new group, and removing the gap or background loses no
  information. Colour, tint, border, or proximity alone
  never carries the grouping.
- **Gap and alignment come from the scale.** Inline and
  block gaps use `--sp-*` tokens (`tokens.css:66-73`);
  literal and off-scale gaps (5px, 10px) are retired, and
  the between-lines gap is declared separately from the
  between-items gap so wrapped lines stay readable as one
  group. Alignment is one declared choice per variant —
  baseline for prose and metadata, center for controls —
  never re-decided per call site, and justification
  (`flex-start`, `space-between`, `flex-end`) is a named
  variant property, not combined with spacers or auto
  margins to double-push.
- **Wrap is declared, never accidental.** Every cluster
  states, at 1440/1024/768/375 and 200% zoom, whether it
  wraps, restacks, or — only with a verdict — scrolls.
  Wrapping is the default: every item stays on-surface and
  reachable, no control shrinks below the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`), titles and
  labels truncate before controls clip, and no item is
  pushed off-surface or overlapped. A scrolling cluster is
  the exception, never the silent default: it needs a
  visible "more" cue, a named way to reach every item by
  keyboard and touch, and a position statement; a hidden
  scrollbar with off-surface items and no cue, as in the
  engine filters and MTR legend today, does not pass.
- **Order is logical in both directions.** Visual order, DOM
  order, and tab order agree in FA/RTL and EN/LTR, wrapped
  or not; a cluster never reverses reading or focus order
  by direction, `order`, or justification, and Latin
  technical values inside FA text are isolated in `<bdi>`
  under Q4 so a wrapped line cannot scramble a value away
  from its label. The first item in reading order is the
  first item reached by keyboard in both directions.
- **Keyboard, touch, and zoom agree.** With no pointer at
  all, every interactive item in the cluster is reachable
  in logical order with visible focus the gap never clips,
  and the cluster container itself adds no tab stop unless
  it is a real composite widget with its own contract.
  Non-interactive clusters (legend, metadata) take no tab
  stops. Geometry holds at 1440/1024/768/375 and 200% zoom
  with no page horizontal scroll and no neighbouring data
  hidden; loading, empty, and error states keep the
  declared geometry so items do not jump when data arrives,
  and an empty cluster states its empty state in words
  rather than collapsing to nothing.
- **No secret cargo.** A cluster carries no status, severity,
  freshness, or selection meaning in its gap, tint, or
  border alone; each item states its own state in words,
  unknown or stale content is named under D3/D12/Q1, and in
  forced-colors the grouping and every item state survive
  in system colours. A cluster never encodes how many items
  are hidden, selected, or failing by spacing alone; counts
  are stated with their denominator in words.

## 4. Proposal gate

Every cluster change is one record naming: the change class
(add, re-variant, re-gap, re-wrap, restyle, remove); why a
list, grid, table, or stacked layout cannot present the
items; the grouping as published by Backend, including what
the relatedness actually means; the variant; the surfaces
and sections affected; the cluster and call-site denominator
counted on merged `dev` before the change, script-injected
rows included; gap tokens for items and lines; alignment
and justification; wrap, restack, or scroll behaviour with
its cue and keyboard path; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a cluster to hide required
items, fake grouping, or carry state is forbidden. No
grouping or eligibility is invented here; an unproven
cluster stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Cluster proof, every change

Proof is per surface, never per cluster in isolation, in FA
and EN, light and dark.

- The cluster is announced as one named group, wrapped or
  not, and removing gap, tint, and border loses no grouping
  information.
- With no pointer at all, every interactive item is
  reachable in logical order, focus is visible and
  unclipped, and non-interactive clusters add no tab stop.
- At 1440/1024/768/375 and 200% zoom, the declared wrap or
  restack happens, every item stays on-surface and
  reachable, controls keep the 32/44 floors, and no page
  horizontal scroll or neighbouring-data hiding appears; a
  scrolling exception proves its cue, keyboard path, and
  position statement.
- FA/RTL and EN/LTR keep visual, DOM, and tab order in
  agreement, and isolated Latin values stay with their
  labels across a wrap.
- Every gap resolves to a `--sp-*` token; no literal or
  off-scale gap and no gap-named utility remains on the
  surface.
- In forced-colors, grouping and item states survive in
  system colours; under reduced-motion, any wrap or restack
  transition stills without moving items.
- Loading, empty, and error states keep the declared
  geometry and state themselves in words; no item jumps,
  vanishes, or is replaced by a previous set presented as
  current.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never cluster acceptance, and code reading alone
never passes a wrap or direction item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected rows included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, gap tokens, and wrap effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared cluster
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, gap, and wrap change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across wrap widths and both directions;
   the denominator never silently shrinks, and a removed
   dialect needs scripted proof of no consumption on the
   merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Cluster group names and item
  labels follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Clusters inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No cluster change waives either gate; a
  destructive action inside a cluster still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no item is grouped,
  spaced, or labelled fresh, stale, online, or offline from
  an invented age, no cluster reorders agents against D4,
  and no bulk-selection cluster pattern is introduced under
  D1.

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
one cluster score. A cluster change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 grouping stated
in words, C4 gap and alignment from the scale, C5 wrap
declared and every item reachable, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, grouping in words, gap/alignment,
wrap, and keyboard/touch/RTL/forced-colors are partial
because no cluster component ships and inline grouping is
re-declared per surface, utility recipes are named by
literal gap with wrap present in some and absent in siblings,
most rows carry no group name so relatedness is proximity
only, token and literal gaps compete, needed rows scroll
sideways behind a hidden scrollbar with items off-surface,
and no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CLU1 | Manager verdict adopting this cluster process | Manager, UI/UX |
| CLU2 | One cluster family; retire gap-named utilities | Frontend #1, UI/UX |
| CLU3 | Grouping stated in words on every cluster | Frontend #2, Backend |
| CLU4 | Gaps and alignment from the token scale | Frontend #1, Backend |
| CLU5 | Wrap declared; scrolling only by exception | Frontend #1, QA |
| CLU6 | Logical order in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| CLU7 | No secret cargo; counts with denominators | Frontend #1, QA |
| CLU8 | Cluster names and labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CLU9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CLU10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next action row, chip row, legend row,
metadata row, or inline group change so variant, grouping,
gap, and wrap apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
