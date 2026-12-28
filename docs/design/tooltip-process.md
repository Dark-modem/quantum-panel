# Tooltip process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tooltip semantics, trigger
presentation, keyboard and touch parity, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
tooltip, hover tip, chart inspection tip, or supplementary
explanation enters, changes, or leaves the panel. It changes no
tooltip, implements nothing, waives no gate, and claims no
sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md),
[chart and graph](chart-graph-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Tooltip semantics, trigger presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Tooltip implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Fact meaning, values, state thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what a value or state
means; UI/UX states how its explanation is triggered, reached, and
read. Neither may invent the other's half: a tooltip never states
a fact, threshold, or freshness Backend has not published, and a
required fact never hides where only a pointer can find it.

## 2. Tooltip behaviour on merged `dev` today

No tooltip component ships. The word `tooltip` appears only in
comments, `role="tooltip"` appears nowhere in the ten panel files,
and explanation is carried by four unrelated dialects. First,
chart inspection tips: the dashboard traffic and activity charts
build a `.ent-chart-tip` div (`index.html:440-452`, glass surface,
`pointer-events:none`, `white-space:nowrap`) driven only by
`mousemove`/`mouseleave` (`app.js:3344-3405` and `3408-3469`),
and the tunnels series chart does the same with `.tun-tip2`
(`meshtabs.js:755-756`, `1798-1825`), nearest bucket on hover,
exact time and byte counts, hidden on `mouseleave`. Second, the
topology map tip: `.topo-tip` follows the pointer over cables and
pairs (`topology.js:2862-2945`), real weight, status, engine, and
latency, flipping below the cursor near the top edge — again
`mousemove` only, with no focus, touch, or live-region path to the
same facts. Third, the native `title=` attribute as the general
explanation carrier: 108 occurrences across `index.html` (14),
`app.js` (41), `meshtabs.js` (32), `topology.js` (5), `mesh.js`
(15), and `wizard.js` (1), including the collapsed-sidebar icon
rows whose name and tooltip are both `title` (`app.js:9387-9393`)
and `cursor:help` surfaces that promise an explanation only a
hover can deliver (`.mtb-wtx`, `.tu-wt`, `.tu-tile`,
`meshtabs.js:576,704,740`; `.mtb-tun-key:not(button)`,
`enterprise.css:1854`; `.ctun-info`, `enterprise.css:2589`).
Fourth, the one real disclosure pattern: the agent-wizard help
button (`meshtabs.js:2403-2407`) is a genuine button with
`aria-controls` and `aria-expanded` toggling inline help text
(`meshtabs.js:2637-2644`) — keyboard- and touch-reachable, but it
exists only in that wizard and is not named as the standard.

The gaps are parity, semantics, and sole-carrier content.
`aria-describedby` appears six times in the whole panel (four in
`index.html`, two in `app.js:126-130` for field errors) and never
points at a tooltip, so no tip is programmatically associated
with its trigger. No tip opens on focus, none is dismissible with
Escape while its trigger keeps focus, none can be hovered itself
(`pointer-events:none` on both chart tips), and none survives
touch: a tap on a chart or cable either does nothing or triggers
the underlying click, so exact values that exist only in a tip —
bucket time and bytes, tunnel weight and latency — are
pointer-only facts. `title=` is unreachable by keyboard and
touch, inconsistently announced by assistive technology, and
carries truncated names, disabled reasons, and state explanations
that have no second path. Tip surfaces are local dialects with
literal shadows and radii, `forced-colors` appears nowhere in
the panel files, and tip text mixes localised strings with
hardcoded English (`active connections`, `app.js:3445`) outside
the single copy system.

## 3. The tooltip contract

- **A tooltip is supplementary, never the sole carrier.** Required
  facts, state, errors, disabled reasons, full names of truncated
  text, and the next action live in visible text, a disclosure, a
  detail surface, or an accessible name/description — never only
  in a tip. If removing every tooltip would lose information the
  operator needs, the surface is wrong, not the tooltip missing.
- **One component, named variants.** Explanation on demand is one
  tooltip component in exactly three variants: label tip for an
  icon-only or truncated trigger, description tip for a short
  supplementary explanation, and inspection tip for chart and
  graph values. The disclosure button pattern of the agent wizard
  is the model for anything longer than a short phrase; `title=`
  as an explanation carrier and `cursor:help` without a reachable
  explanation are migration debt, not patterns.
- **Every trigger is real and named.** A tip trigger is a button,
  link, or focusable element with an accessible name; the tip is
  `role="tooltip"` associated by `aria-describedby`, or the same
  text is the trigger's accessible description. Non-focusable
  text with `cursor:help` is forbidden as a trigger.
- **Keyboard parity is complete.** The tip opens on focus as well
  as hover, Escape dismisses it without moving focus, it never
  traps or steals focus, and chart/graph inspection has a
  keyboard path (arrow-key bucket or node movement) that reads
  the same values through a live region. Hover-only inspection
  is forbidden.
- **Touch parity is complete.** A tap on the trigger shows the
  tip pinned until dismissed or another trigger is chosen; a tap
  never both shows the tip and fires the underlying action.
  Chart and graph inspection on touch pins the nearest bucket or
  node with the same values the pointer tip shows. Targets meet
  the 32px fine-pointer and 44px touch floors.
- **Timing and persistence are declared.** Show and hide delays,
  if any, are named tokens, not local literals; the tip stays
  while the pointer is over the trigger or the tip itself, while
  the trigger has focus, and until Escape, blur, or dismissal on
  touch. A tip never disappears under the operator mid-read and
  never reappears uninvited after dismissal.
- **Placement never hides the fact.** The tip flips and shifts to
  stay inside the viewport and its scroll container at
  1440/1024/768/375 and 200% zoom, never covers its own trigger's
  focus ring, wraps instead of truncating, and reads correctly in
  FA/RTL and EN/LTR with logical properties and `<bdi>` isolation
  for Latin technical values.
- **Appearance is tokenised and survives.** One surface, border,
  radius, and elevation from tokens in both themes and every
  accent preset, text contrast at least 4.5:1 on the rendered
  surface, status inside a tip as text and shape, never colour
  alone, and in forced-colors the tip and its boundary survive in
  system colours (`Canvas`, `CanvasText`, `Highlight` focus).
  Reduced motion removes tip animation without removing the tip.

## 4. Proposal gate

Every tooltip change is one record naming: the change class
(add, remove, rename, re-variant, re-trigger, restyle); the
section and the Backend-stated fact it explains; the variant and
trigger; why the content is supplementary and where the same
fact lives without the tip; the surfaces and sections affected;
the call-site denominator counted on merged `dev` before the
change, `title=` and `cursor:help` carriers included; the
keyboard, touch, and assistive-technology path; placement and
timing tokens; copy keys in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a tip to
carry a required fact, a state, or an action is forbidden. No
fact, threshold, or freshness is invented here; an unproven tip
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Keyboard, touch, and content proof, every change

Proof is per trigger, never per tip in isolation, in FA and EN,
light and dark.

- With no pointer at all, Tab reaches the trigger, the tip opens
  on focus, Escape dismisses it with focus unmoved, and a screen
  reader hears the trigger name and the tip as its description.
- Chart and graph values are reachable by keyboard alone, bucket
  by bucket or node by node, announced through a live region with
  the same time, value, unit, and state the pointer tip shows.
- On touch, a tap pins the tip without firing the underlying
  action, a second tap or a tap elsewhere dismisses it, and
  pinned inspection shows the same values as hover.
- Removing every tooltip loses no required fact: state, errors,
  disabled reasons, full names, and next actions remain readable
  as visible text or accessible names.
- The tip stays inside the viewport and its container at
  1440/1024/768/375 and 200% zoom, wraps without truncation, and
  never covers the trigger's focus ring.
- In forced-colors the tip, its boundary, and any status inside
  it survive in system colours; with reduced motion the tip
  appears without animation and identical content.

A tip that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never tooltip acceptance, and code reading alone never passes
a keyboard or touch item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, `title=` carriers included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, parity, and sole-carrier effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared tooltip
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Semantics, keyboard, and touch change together,
   never the surface now and parity later.
4. **Verify** — QA re-checks every named trigger by keyboard, by
   touch, in forced-colors, and with tooltips removed; the
   denominator never silently shrinks, and a removed `title=`
   carrier needs scripted proof its fact lives elsewhere on the
   merged tree, including dynamically built references, plus
   tests.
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
  Tooltip text is copy and follows the same rule; a tip never
  introduces a synonymous state word.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A tooltip never substitutes for the drawer,
  and closing the drawer returns focus to the invoking control
  with its tip state truthful. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No tooltip change
  waives either gate; a destructive action still confirms with
  focus on Cancel, and a busy action still announces busy —
  neither is explained away in a tip.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no tip states an age, freshness, or
  stale limit Backend has not published, and a tip never ranks or
  reorders what D4 fixes.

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
tooltip score. A tooltip change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one tooltip component and named variants only, C3 real named
triggers with programmatic association, C4 complete keyboard
parity, C5 complete touch parity, C6 supplementary-only content
with forced-colors survival, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-component, trigger association, keyboard parity,
touch parity, and supplementary-only content are partial because
real chart, map, and disclosure tips ship beside 108 `title=`
carriers with no `role="tooltip"`, no `aria-describedby`
association, `mousemove`-only inspection, and pointer-only exact
values, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TTP1 | Manager verdict adopting this tooltip process | Manager, UI/UX |
| TTP2 | One tooltip component; converge chart, map, and label tips | Frontend #1, UI/UX |
| TTP3 | Real named triggers; `role="tooltip"` and `aria-describedby` | Frontend #1, QA |
| TTP4 | Keyboard parity: focus-open, Escape, inspection live region | Frontend #1, QA |
| TTP5 | Touch parity: tap-to-pin without firing the action | Frontend #2, QA |
| TTP6 | Retire `title=` and bare `cursor:help` explanation carriers | Frontend #2, QA |
| TTP7 | Tokenised surface; forced-colors system-colour layer | Frontend #1, QA |
| TTP8 | Tooltip copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| TTP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TTP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next tooltip, hover tip, or inspection change
so semantics, keyboard, and touch parity apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
