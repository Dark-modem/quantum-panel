# Spacer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (spacer and layout-gap
presentation, naming, sizing, collapse behaviour, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that separates, pushes apart, or fills space
between real content — flexible spacers, auto margins, fixed
gaps, and empty filler elements — and how that space is
declared, sized, and collapsed. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Spacer/gap presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared spacer treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists, how it is grouped, and what any separation
means; UI/UX states how the space between that content is
presented. Neither may invent the other's half: presentation
never groups, orders, or separates content Backend did not
publish, and no grouping or eligibility rule is derived from
a gap size or a local guess.

## 2. Spacers on merged `dev` today

No spacer component ships, and the one named spacer mostly
does not work. The class `spacer` is defined only inside the
top bar — `.topbar .spacer { flex: 1 }`
(`quantum-mesh.css:64`), collapsing to `flex: 0 1 auto` under
560px (`quantum-mesh.css:265`) — yet `mesh.js` emits a bare
`<span class="spacer"></span>` ten times in card and section
headers (`mesh.js:803`, `961`, `964`, `978`, `1148`, `1176`,
`1705`, `1806`, `1854`, `1883`), none of them inside a
`.topbar`, so no rule gives those spans flex, width, or any
size at all: the intended push-apart silently does nothing
and the following action sits wherever the header's own
layout leaves it. A spacer whose effect depends on an
ancestor it does not have is a dead element, not a layout
tool, and nothing in the ten panel files names that failure.

The same job is meanwhile done in at least four other
dialects. Empty flexible spans push content apart under two
more names — `u-flex-1` (`base.css:119`), emitted as an empty
span five times in `app.js` (`app.js:6693`, `9964`, `10229`,
`13362`, `13475`), and the Xray-local `xr-grow`
(`enterprise.css:1026`; `app.js:7061`) — while real content
also carries `flex: 1` in dozens of rules, so a reader cannot
tell a spacer from a growing field. Auto margins do the
pushing in a third dialect: `margin-inline-start: auto`
appears in utility form (`base.css:118`, used on nav badges
at `index.html:1513-1526`) and inline in section rules
(`enterprise.css:1932`, `1988`, `2464`, `2824`, `2847`,
`2900`; `quantum-mesh.css:26`, `42`, `237`), with
`margin-inline-end: auto` as its mirror for modal footers
(`enterprise.css:2076`, `2142`, `3101-3102`, `3118`, `3131`).
`justify-content: space-between` is a fourth, spread across
headers and rows (`enterprise.css:71`, `282`, `320`, `552`,
`584`, `811`). Which dialect a header uses — and therefore
what happens when it wraps, shrinks, or flips direction — is
a per-section accident.

Fixed space disagrees the same way. A spacing token scale
exists — `--sp-1` to `--sp-12`, 4px to 48px
(`tokens.css:66-73`) — but literal gaps outnumber token gaps
roughly three to one in the stylesheets, including off-scale
6px, 9px, 10px, and 14px values (`base.css:18`, `131`,
`133`, `138-142`; `enterprise.css:115`, `222`), and the
utility layer hard-codes its own margin ladder
(`base.css:120-130`) instead of referencing the tokens it
sits beside. `forced-colors` appears nowhere in the ten
panel files, so a spacer that secretly carries a divider,
border, or background has no system-colour survival story,
and no empty spacer declares itself decorative: an unnamed
empty span is announced as nothing only by luck of having no
text, not by contract.

## 3. The spacer contract

- **A spacer must earn its place.** Empty space is allowed
  only where it separates real, Backend-published content
  groups, and a manager verdict records why the container's
  own gap, alignment, or padding cannot express that
  separation. A spacer never creates grouping, order, or
  importance Backend did not publish, never hides required
  content by pushing it off-surface, and never substitutes
  for a label, divider with meaning, or empty state.
  Inventing a spacer dialect per section, or borrowing a
  badge, chip, or status disc as one, is forbidden.
- **One family, named variants.** A spacer is exactly one
  of: flexible (absorbs leftover inline space in a flex or
  grid row); fixed (one named step of the `--sp-*` scale);
  or auto-margin push (one declared edge absorbs the space).
  Each variant has one class or utility, defined once,
  unscoped by ancestor, so it works wherever it is used or
  fails loudly in review — never a `.topbar`-only rule
  emitted in card headers. `space-between` alignment is a
  container decision, not a spacer, and is chosen instead of
  a spacer, never combined with one to double-push.
- **Space comes from the scale.** Every fixed gap, spacer
  size, and separating margin or padding uses a `--sp-*`
  token; literal pixel gaps and off-scale 6/9/10/14px values
  are retired, and the utility ladder references the same
  tokens. A size the scale cannot express is a token
  proposal with a verdict, never a local literal. Density
  changes move the token, not each call site.
- **Collapse is declared, never accidental.** Every flexible
  spacer and auto-margin push states its minimum size, what
  wraps first, and what truncates, at 1440/1024/768/375 and
  200% zoom. The spacer yields before real content clips:
  titles truncate, actions wrap or stack, and no control is
  pushed off-surface, overlapped, or shrunk below the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`) to preserve empty space. A spacer that
  collapses to zero leaves the declared minimum gap, never
  touching content that reads as one group.
- **A spacer says nothing.** A spacer is decorative by
  contract: no text, no accessible name, no role, no tab
  stop, hidden from assistive technology where the platform
  would otherwise expose it, and never the only signal that
  two groups differ — grouping is stated by headings, labels,
  or landmarks in words. Removing every spacer from a surface
  must lose no information, only separation.
- **Direction is logical, never physical.** Push and gap use
  inline-start/inline-end only; `margin-left/right: auto`
  and physical spacer placement are forbidden, so FA/RTL and
  EN/LTR mirror by construction and the pushed action lands
  on the same logical edge in both. A spacer never reverses
  reading or focus order: visual order, DOM order, and tab
  order agree with the spacer present, collapsed, or removed.
- **No secret cargo.** A spacer carries no border, divider,
  background, icon, badge, or state colour; where a visible
  rule between groups is meant, it is a named divider with
  its own contract, surviving forced-colors in system
  colours. Space alone never encodes status, freshness, or
  severity, and unknown or stale content is named in words
  under D3/D12/Q1, never spaced apart to imply it.
- **Keyboard, touch, and zoom agree.** With no pointer at
  all, every action a spacer separates stays reachable in
  logical order with visible focus that the gap never clips.
  Geometry holds at 1440/1024/768/375 and 200% zoom with no
  page horizontal scroll and no neighbouring data hidden;
  loading, empty, and error states keep the declared gap so
  content does not jump when data arrives.

## 4. Proposal gate

Every spacer change is one record naming: the change class
(add, re-variant, re-size, re-collapse, restyle, remove);
why container gap, alignment, or padding cannot express the
separation; the content grouping as published by Backend,
including what the separation actually means; the variant;
the surfaces and sections affected; the spacer and call-site
denominator counted on merged `dev` before the change,
script-emitted empty spans included; size token and minimum
gap; collapse, wrap, and truncation behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
spacer to hide required content, fake grouping, or carry a
divider or state is forbidden. No grouping or eligibility is
invented here; an unproven spacer stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Spacer proof, every change

Proof is per surface, never per spacer in isolation, in FA
and EN, light and dark.

- Every spacer on the surface actually takes effect: its
  rule applies at that call site, verified in the rendered
  layout, not assumed from the class name.
- With no pointer at all, every separated action is reachable
  in logical order, focus is visible and unclipped, and the
  spacer adds no tab stop or announcement.
- Removing or collapsing every spacer loses no information;
  grouping still reads from headings and labels in words.
- At 1440/1024/768/375 and 200% zoom, the spacer yields
  before content clips, the declared minimum gap survives,
  controls keep the 32/44 floors, and no page horizontal
  scroll or neighbouring-data hiding appears.
- FA/RTL and EN/LTR place the pushed content on the same
  logical edge; visual, DOM, and tab order agree in both.
- Every fixed size resolves to a `--sp-*` token; no literal
  or off-scale gap remains on the surface.
- In forced-colors, no divider, border, or state signal was
  secretly carried by the spacer; under reduced-motion, any
  collapse transition stills without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never spacer acceptance, and code reading alone
never passes a collapse or direction item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected empty spans included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, size token, and collapse effect before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared spacer
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, token, and collapse change
   together, never the surface now and parity later.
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
  of 62 keys are wired today. A spacer carries no copy at all;
  any label its separation implies follows the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Spacers inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No spacer change waives either gate; a separated
  destructive action still confirms with focus on Cancel, and
  a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is spaced or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection spacer pattern is introduced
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
one spacer score. A spacer change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 sizes from the
token scale, C4 collapse and minimum gap declared, C5 spacer
decorative and grouping in words, C6 keyboard, touch, RTL,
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
the only pass; family, token scale, collapse, decorative
contract, and keyboard/touch/RTL/forced-colors are partial
because the named spacer is defined only inside the top bar
while emitted in card headers where it does nothing, the same
push is done by empty flex spans, auto margins, and
space-between in competing dialects, literal off-scale gaps
outnumber token gaps, collapse and minimum-gap behaviour is
declared nowhere, and no forced-colors layer exists, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SPR1 | Manager verdict adopting this spacer process | Manager, UI/UX |
| SPR2 | One spacer family; fix or retire dead `.spacer` | Frontend #1, UI/UX |
| SPR3 | Sizes from `--sp-*` tokens; retire literal gaps | Frontend #1, Backend |
| SPR4 | Collapse, wrap, and minimum gap declared | Frontend #1, QA |
| SPR5 | Spacer decorative; grouping stated in words | Frontend #2, Backend |
| SPR6 | Logical direction only; no physical auto margins | Frontend #2, UI/UX |
| SPR7 | No secret cargo; dividers named separately | Frontend #1, QA |
| SPR8 | Spacer-adjacent labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SPR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SPR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next spacer, auto-margin push, fixed
gap, or empty filler change so variant, token, and collapse
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
