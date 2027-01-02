# Sidebar process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (sidebar presentation,
naming, width, collapse, placement, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every side region beside the main content — the primary
navigation sidebar, its collapsed icon rail, its mobile
drawer form, the live-activity side panel, and any future
secondary or inspector sidebar — and how each earns its
width. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Sidebar presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared sidebar treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how that
content sits in a sidebar. Neither may invent the other's half:
sidebar placement never promotes, groups, or demotes content
Backend did not publish, and no priority or eligibility rule is
derived from a side position or a local guess.

## 2. Sidebars on merged `dev` today

Side regions ship in several dialects and no one sidebar
contract governs them. The primary navigation sidebar is a
sticky full-height column at the token width
`--ent-w-sidebar: 232px` (`tokens.css:460`), declared in
`index.html:72-73` with its own internally scrolling nav
(`index.html:88`) and a named vertical tablist
(`index.html:1511`). The mesh shell rebuilds the same idea
as `.side` at a literal 232px with the older `100vh` unit
(`quantum-mesh.css:11-19`) and collapses it under 900px
into a fixed off-canvas panel (`quantum-mesh.css:69-82`),
while the primary shell hides its sidebar under 760px and
clones the nav into a separate mobile drawer
(`index.html:619-634`, `1575-1577`; `app.js:479-551`) — so
"sidebar on a phone" is two different behaviours at two
different widths, and the drawer is a clone that must be
re-synced by hand (`app.js:482-497`).

Collapse is a third dialect. Above 761px a persisted
preference (`index.html:43`; `app.js:9393-9400`) shrinks
the sidebar to a 68px icon rail that hides labels, section
headings, brand text, and footer text
(`enterprise.css:426-443`), and the same collapsed state
is mirrored onto the mobile drawer, where it also hides
the drawer's close button (`enterprise.css:450-466`).
Icon-only rows recover their names only because script
copies the label into `title` and `aria-label`
(`app.js:9387-9391`), and the collapse toggle itself is a
30px box (`index.html:82-84`; `enterprise.css:407-411`),
below the 32px fine-pointer floor. Badges move to an
absolute corner in the rail (`enterprise.css:433`, `461`)
with no statement of what the count means beside the icon.

The secondary side region disagrees again. The live
activity panel is a 320px sticky column
(`index.html:976-987`) with a physical `border-left`
corrected for RTL by a separate override
(`index.html:1037-1040`), hidden outright under 1200px
(`index.html:1028-1030`) and by a `data-rs` switch
(`enterprise.css:281`), so its content has no stated
home at narrower widths. Its filter buttons are 26px
tall (`index.html:1005-1007`), below both floors, and its
"Live" state is a pulsing dot plus a word
(`index.html:994-998`, `3494`). `forced-colors` appears
nowhere in the ten panel files, so sidebar borders, the
active-item marker, and badge corners have no
system-colour survival story.

## 3. The sidebar contract

- **A sidebar must earn its width.** A side region exists
  only for real, Backend-published content and a manager
  verdict records why the main column, a top bar, or an
  inline-end detail drawer under DD1 would show it worse:
  primary navigation, a live secondary stream, an
  inspector. A sidebar never creates priority, grouping,
  or importance Backend did not publish, never becomes
  the only home of operational status, alerts, or errors,
  and never substitutes for a heading, label, or empty
  state. Inventing a sidebar dialect per section is
  forbidden.
- **One family, named variants, named side.** A sidebar
  is exactly one of: navigation sidebar (primary section
  navigation); icon rail (its collapsed form); mobile
  drawer (its narrow-width form); activity sidebar (a
  secondary live stream); or inspector sidebar (detail
  beside a list, distinct from the DD1 drawer). Each
  variant has one class or utility, defined once, and
  states its side in logical terms — inline-start or
  inline-end — in the same rule. Physical left/right
  recipes and per-shell rebuilds are retired.
- **Width is declared and content is never squeezed
  silently.** Every sidebar states its width from a
  token, its collapsed width where collapse exists, and
  what the main column keeps at 1440/1024/768/375 and
  200% zoom: no page horizontal scroll, no data hidden
  to preserve the sidebar, and the sidebar yields —
  collapses, becomes a drawer, or moves below — before
  main content is clipped. A sidebar that disappears at
  a width states where its content lives instead; silent
  disappearance is forbidden.
- **Collapse keeps every name.** Collapsing to an icon
  rail hides no accessible name: each icon-only row
  carries its full label in words for assistive
  technology and on hover and focus, badges state what
  they count, and the collapse toggle is a real control
  with `aria-pressed`, a named action in FA and EN, and
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). The collapsed
  preference persists across reloads and sections, and
  collapsing never removes a close or escape path.
- **The drawer form is the same sidebar, not a clone.**
  At narrow widths the navigation sidebar becomes a
  modal drawer with one source of truth: same items,
  same order, same current state, no hand-synced copy.
  Opening moves focus inside, Escape and the close
  control dismiss it, and closing returns focus to the
  invoking control. The collapse width and the drawer
  width are declared once for the whole panel, not per
  shell.
- **Direction is logical, never physical.** Sidebars sit
  at inline-start or inline-end, borders use logical
  properties, and off-canvas transforms mirror by
  direction from one rule. FA/RTL and EN/LTR place the
  same variant on the mirrored side with identical
  behaviour; a region that must stay physical says so
  and records the verdict. Latin identifiers and numbers
  inside a sidebar stay isolated in `<bdi>` under Q4.
- **Grouping and state are stated in words.** A sidebar
  is layout, not meaning: headings, labels, or landmarks
  say what the region is and why it matters, and removing
  the sidebar loses no information, only arrangement.
  Position, disc, ring, and background alone never encode
  status, freshness, or severity; unknown or stale
  content is named in words under D3/D12/Q1, never parked
  in a sidebar to imply it.
- **Keyboard, touch, and motion agree.** With no pointer
  at all, every sidebar action is reachable in logical
  order with visible focus the sidebar never clips, and
  the region adds no tab stop or announcement of its own.
  Sidebar controls keep the 32/44 floors; decorative
  marks take no tab stop. In forced-colors, borders, the
  active marker, and badges survive in system colours
  and words; under reduced-motion, collapse and drawer
  transitions still without moving content.

## 4. Proposal gate

Every sidebar change is one record naming: the change
class (add, re-variant, re-side, re-width, re-collapse,
restyle, remove); why the main column or the DD1 drawer
cannot show the content as well; the content and priority
as published by Backend, including what side placement
means; the variant and logical side; the surfaces and
sections affected; the sidebar and call-site denominator
counted on merged `dev` before the change, script-injected
styles included; width tokens and collapse behaviour;
drawer geometry at narrow widths where relevant; where
content lives when the sidebar yields; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners;
the single denominator that will move; and the rollback,
which is the exact merge commit to revert.
A record missing any field is returned, not queued.
Repurposing a sidebar to fake priority, hide required
content at the edge, or carry state is forbidden. No
priority, grouping, or eligibility is invented here; an
unproven sidebar stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Sidebar proof, every change

Proof is per surface, never per sidebar in isolation,
in FA and EN, light and dark.

- Every sidebar actually takes effect as its declared
  variant: the variant rule applies at that call site,
  verified in the rendered layout, not assumed from the
  class name.
- At 1440/1024/768/375 and 200% zoom, widths fit, the
  main column keeps its content, no data is hidden at
  the edge, and no page horizontal scroll appears.
- Collapse keeps every accessible name, badge meaning,
  and close path; the toggle keeps the 32/44 floors and
  its pressed state is announced.
- The drawer form shows the same items, order, and
  current state as the sidebar, traps and returns focus,
  and dismisses by Escape and its close control.
- FA/RTL and EN/LTR mirror by logical properties; no
  physical-side recipe remains unrecorded.
- Removing the sidebar loses no information; grouping,
  priority, and state still read from words.
- With no pointer at all, every sidebar action is
  reachable in logical order with visible, unclipped focus.
- In forced-colors, no state signal was secretly carried
  by a sidebar border, marker, or badge; under
  reduced-motion, collapse and drawer motion stills
  without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never sidebar acceptance, and code reading alone
never passes a width or drawer-geometry item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, side, width, and collapse rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared sidebar
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, side, width, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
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
  of 62 keys are wired today. Sidebar labels follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An inspector sidebar
  is not that drawer and never replaces it, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No sidebar change waives either gate; a
  destructive action launched from a sidebar still confirms
  with focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is parked in a
  sidebar or labelled fresh, stale, online, or offline from an
  invented age, and no bulk-selection sidebar pattern is
  introduced under D1.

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
one sidebar score. A sidebar change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and side only, C3 width
and yield behaviour declared, C4 collapse keeps every name,
C5 direction logical in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and side, width and yield, collapse
names, logical direction, and keyboard/touch/RTL/
forced-colors are partial because the navigation sidebar,
mesh side, cloned drawer, icon rail, and activity panel are
separate dialects at separate widths, the activity sidebar
vanishes under 1200px with no stated home for its content,
icon-only names depend on script copying labels, physical
border recipes sit unrecorded inside an FA/RTL panel, and no
forced-colors layer exists, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SDB1 | Manager verdict adopting this sidebar process | Manager, UI/UX |
| SDB2 | One sidebar family, named variants and side; retire dialects | Frontend #1, UI/UX |
| SDB3 | Width tokens and yield behaviour declared | Frontend #1, Backend |
| SDB4 | Drawer form is the same sidebar, focus trapped and returned | Frontend #1, QA |
| SDB5 | Collapse keeps every name; toggle keeps 32/44 floors | Frontend #2, Backend |
| SDB6 | Logical direction only; retire physical-side recipes | Frontend #2, UI/UX |
| SDB7 | Activity sidebar content has a stated narrow-width home | Frontend #1, QA |
| SDB8 | Sidebar labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SDB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SDB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next sidebar, icon rail, drawer form,
or activity panel change so variant, side, width, and
collapse apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
