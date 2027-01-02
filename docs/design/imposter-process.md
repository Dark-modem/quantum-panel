# Imposter process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (overlay/imposter presentation,
naming, layering, containment, dismissal, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that sits on top of other content instead of in
flow — modal and drawer scrims, popovers, menus, tooltips,
toasts, badges and status marks pinned to a host, centred
marks, fullscreen terminal, login cover, and loading veils —
and how its layer, anchor, and exit are declared. It changes
no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Overlay presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared overlay treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how that
content overlays. Neither may invent the other's half:
overlaying never promotes, groups, or demotes content Backend
did not publish, and no priority or eligibility rule is
derived from a layer number or a local guess.

## 2. Overlays on merged `dev` today

No imposter/overlay component ships: the word `imposter`
appears nowhere in the ten panel files, and there is no layer
token scale in `tokens.css`. Overlaying is rebuilt per
surface: `position: absolute` appears 76 times and
`position: fixed` 17 times across the ten files, with 49
`z-index` declarations whose values run from -1 to 400 with
no declared order between them. A reader cannot tell from
the code whether a toast belongs above a modal, a menu above
a drawer, or a tooltip above either; each surface picked a
number against its neighbours at the time it was written.

Fixed layers disagree by dialect. The enterprise modal scrim
is `z-index: 120` (`enterprise.css:59`), its toasts 130
(`enterprise.css:112`), the command palette 125
(`enterprise.css:367`), and fullscreen terminal 140
(`enterprise.css:218`), while the mesh dialect puts its
modal overlay at 200 (`meshtabs.js:525`) and its toasts at
400 (`enterprise.css:2885`), the shell drawer and its scrim
at 61/60 (`index.html:626`, `629`), login at 50
(`index.html:664`), a legacy toast at 99 (`index.html:616`),
the topology menu popover at 80 (`enterprise.css:1333`), and
the mesh scrim, sidebar, modal, and toast stack at 30, 40,
90, and 100 (`quantum-mesh.css:74`, `83`, `180-181`,
`196-197`). So the same kind of surface — a toast, a modal —
sits at three different heights depending on which dialect
raised it, and a mesh toast floats above every enterprise
dialog while an enterprise toast does not.

Absolute marks are pinned by local geometry. Collapsed-nav
badges pin to the top inline-end corner at 16px
(`enterprise.css:433`, `461`) with no words beside the icon
stating what the count means; centred marks use physical
`left: 50%` with negative margins or
`translate(-50%, -50%)` (`enterprise.css:715`, `1147`;
`meshtabs.js:761`) inside an FA/RTL panel with no recorded
direction decision; tooltips centre the same physical way
(`enterprise.css:2150`, `2170`, `2222`). Veils cover their
host with `inset: 0` and blur — terminal overlay
(`enterprise.css:221`), skeleton shimmer
(`enterprise.css:499`), decorative glows behind content at
`z-index: -1` (`enterprise.css:680`) — and `pointer-events`
is set 39 times with no shared rule for when a veil blocks,
passes through, or traps the operator. `forced-colors`
appears nowhere in the ten panel files, so a scrim, badge
ring, or veil whose colour carries meaning has no
system-colour survival story.

## 3. The imposter contract

- **An overlay must earn its layer.** Content overlays only
  when it is real, Backend-published content and a manager
  verdict records why in-flow layout would show it worse: a
  confirmation that must interrupt, a detail drawer, a
  transient notice. An overlay never creates priority,
  grouping, or importance Backend did not publish, never
  hides operational state beneath it without a named route
  back, and never substitutes for a heading, label, or
  empty state. Inventing an overlay dialect per section is
  forbidden.
- **One family, named variants, named layer.** An overlay
  surface is exactly one of: scrim dialog (modal or palette
  over a dimmed page); drawer (inline-end detail or mobile
  navigation); popover (menu, tooltip, or anchored panel);
  toast (transient notice stack); pinned mark (badge, dot,
  or centred status mark on a host); veil (loading or
  disabled cover over its host); or cover (login or
  fullscreen surface). Each variant has one class or
  utility, defined once, and takes its layer from one
  declared token scale in the same rule, never a bare
  number a later edit can outbid.
- **Layer order is declared once.** The token scale states
  the full order — content, pinned marks, sticky chrome,
  drawer, scrim dialog, popover, toast, cover — and every
  variant names its rung. Two dialects of the same variant
  share one rung; a toast is above a dialog in every
  section or below it in every section, by verdict, not by
  which file raised it. Negative layers and local
  `z-index` escalation to win a stacking fight are
  forbidden.
- **Anchor and containment are declared.** Every overlay
  states its anchor (viewport, host, or invoking control),
  its logical inset, and its maximum size; it never extends
  past the viewport at 1440/1024/768/375 or 200% zoom, and
  content taller than the overlay scrolls inside it, never
  off-screen. A pinned mark states its corner in logical
  terms; physical `left: 50%` centring is retired or a
  recorded exception with proven RTL behaviour.
- **Dismissal and focus are part of the variant.** A scrim
  dialog traps focus, names its exit, and returns focus to
  the invoking action on close; a popover closes on Escape
  and outside press and returns focus the same way; a toast
  never steals focus and never auto-dismisses an error or
  an action; a veil states whether it blocks pointer and
  keyboard or passes through, and busy content announces
  busy. No overlay is dismissible only by hover, and none
  hides its exit at collapse widths.
- **Identity and state are stated in words.** An overlay is
  arrangement, not meaning: a badge count, status dot, or
  centred mark is stated in words beside its host or as its
  accessible name, a decorative veil or glow is hidden from
  assistive technology, and removing the overlay loses no
  information, only arrangement. Scrim darkness, badge
  colour, and veil blur alone never encode status,
  freshness, or severity; unknown or stale content is named
  in words under D3/D12/Q1, never veiled to imply it. Latin
  identifiers and numbers stay isolated in `<bdi>` under Q4.
- **Direction is logical, never physical.** Overlays use
  logical properties and inline-axis alignment; a drawer
  opens from the inline-end in FA/RTL and EN/LTR alike, a
  toast stack anchors to the declared logical corner, and
  any LTR-locked canvas overlay says so as a recorded
  decision with its labels still readable.
- **Keyboard, touch, and motion agree.** With no pointer at
  all, every action inside an overlay is reachable in
  logical order with visible focus the overlay never clips,
  and covered content is unreachable until the overlay
  closes. An overlay control keeps the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`); a decorative mark takes no tab stop.
  In forced-colors, scrims, marks, and veils survive in
  system colours and words; under reduced-motion, overlay
  entry and exit still without moving content.

## 4. Proposal gate

Every overlay change is one record naming: the change class
(add, re-variant, re-layer, re-anchor, re-dismiss, restyle,
remove); why in-flow layout cannot show the content as well;
the content and priority as published by Backend, including
what the layer means; the variant, layer rung, and anchor;
the surfaces and sections affected; the overlay and call-site
denominator counted on merged `dev` before the change,
script-injected styles included; size caps and containment
behaviour; dismissal and focus-return behaviour; text and
number alignment rule; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing an overlay to fake
priority, bury required content, or carry state is
forbidden. No priority, grouping, or eligibility is invented
here; an unproven overlay stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Overlay proof, every change

Proof is per surface, never per overlay in isolation, in FA
and EN, light and dark.

- Every overlay actually takes effect at its declared rung:
  it paints above and below exactly the variants the scale
  states, verified in the rendered layout against a dialog,
  a toast, and a popover raised together, not assumed from
  the number.
- Anchor, containment, and scroll-inside hold at
  1440/1024/768/375 and 200% zoom; nothing extends past the
  viewport and no exit is clipped or hidden.
- Dismissal and focus behave per variant: trap, Escape,
  outside press, and focus return to the invoking action;
  toasts never steal focus; veils block or pass through as
  declared.
- Identity and state read from words beside the host or its
  accessible name; removing the overlay loses no
  information.
- FA/RTL and EN/LTR overlay identically by logical
  properties; any LTR-locked overlay is recorded with
  readable labels.
- With no pointer at all, every overlay action is reachable
  in logical order with visible, unclipped focus, covered
  content is unreachable, and overlay controls keep the
  32/44 floors.
- In forced-colors, no state signal was secretly carried by
  scrim darkness, badge colour, or veil blur; under
  reduced-motion, overlay transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never overlay acceptance, and code reading alone
never passes a layering, containment, or dismissal item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, rung, and anchor before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared overlay
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, layer, anchor, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions, with dialog, toast, and popover raised
   together; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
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
  of 62 keys are wired today. Overlay state blocks follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Overlay content
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No overlay change waives either gate; an
  overlay destructive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is overlaid or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection overlay pattern is introduced
  under D1.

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
one overlay score. An overlay change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and layer only, C3 layer
order declared once, C4 anchor, containment, and dismissal
declared, C5 direction logical in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and layer, layer order, anchor and
dismissal, logical direction, and keyboard/touch/RTL/
forced-colors are partial because no overlay component or
layer token scale exists, 49 bare `z-index` values from -1
to 400 order nothing between dialects, the same toast or
modal sits at three heights by dialect, pinned badges state
no count meaning in words, centred marks use physical
`left: 50%` geometry in an FA/RTL panel, veils block or pass
through by local accident, and no forced-colors layer
exists, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| IMS1 | Manager verdict adopting this imposter process | Manager, UI/UX |
| IMS2 | One overlay family, named variants and layer scale; retire dialects | Frontend #1, UI/UX |
| IMS3 | Layer order declared once; toast/dialog rung by verdict | Frontend #1, Backend |
| IMS4 | Anchor, containment, and scroll-inside per variant | Frontend #1, QA |
| IMS5 | Pinned marks named; count meaning in words | Frontend #2, Backend |
| IMS6 | Logical direction only; record LTR-locked overlays | Frontend #2, UI/UX |
| IMS7 | Overlay controls keep 32/44 floors when controls | Frontend #1, QA |
| IMS8 | Overlay state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| IMS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| IMS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next dialog, drawer, popover, toast,
badge, veil, or cover change so variant, layer, anchor, and
dismissal apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
