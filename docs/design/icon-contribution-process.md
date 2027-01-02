# Icon contribution process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (icon standard, naming, text, and visual
acceptance). Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document defines how a glyph is
proposed, drawn, reviewed, adopted, and retired. It adds no icon, changes no
code, and claims no section acceptance or sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[iconography](iconography-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The iconography
standard is the drawing authority; this document is the contribution path
that feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Concept, name, grid/stroke/size verdict, FA/EN label text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 draws and wires the sprite | QA |
| Sprite symbol, shared reference helper, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend meaning behind a status or action glyph | Backend | Backend | QA |
| Release, server, and token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own glyph. A request that crosses ownership is
split into one record per owner with one accountable owner each, never "the
team". QA only verifies and does not own a fix. UI/UX does not implement
panel code unless a manager task explicitly expands scope.

## 2. When a new icon may be proposed

A new glyph is the last resort, not the first. Before proposing one, the
contributor proves all four points in the proposal record:

1. **No existing concept fits.** The merged iconography set was searched by
   concept, not by shape, and the nearest glyphs are named with the reason
   each one would mislead. A second drawing of an existing concept is a
   defect, never a contribution.
2. **Text alone is not clearer.** Install, update, start, stop, and other
   consequential actions keep a visible text label; an icon never replaces
   the verb where a wrong tap costs data, money, or connectivity.
3. **The surface is named.** Section, surface, state, and the exact control
   are identified, with the denominator that will move when the glyph lands.
4. **The meaning is owned.** If the glyph asserts a Backend state, Backend
   owns that meaning and its evidence first; no threshold, cadence, or
   status semantics is invented to justify a picture. D3/D12/Q1 stand.

Emoji, text glyphs such as check, cross, warning, or menu characters, icon
fonts, and external icon sets are not contribution sources. Every glyph is
drawn in this repository on the standard grid. Flag and brand artwork is not
an icon and follows its own exemption; it is never proposed through this
process.

## 3. Drawing contract — grid, stroke, size

These values come from the merged iconography standard and are not reopened
per contribution:

- **Grid:** `viewBox="0 0 24 24"` for every icon. The drawing keeps clear
  padding inside the grid so the stroke never clips at 14px, and optical
  weight is judged at 16px, the table-action size, not at hero size.
- **Stroke:** `1.9`, `stroke="currentColor"`, `fill="none"`, round caps and
  joins. No component overrides stroke width, and no glyph ships its own
  color. The filled kebab dots remain the single documented exception,
  drawn once in the sprite; a new filled glyph needs a manager verdict, not
  a precedent claim.
- **Sizes, only these four:** 14 inline in text or badge, 16 buttons and
  table actions, 18 card headers and navigation, 22 hero and empty state.
  A glyph that only reads at a fifth size is redrawn, not resized. The
  touch target is the control box — 32px fine pointer, 44px coarse — never
  the glyph alone.
- **Color:** the parent sets a token color. Default text tokens for normal
  actions, muted tokens for secondary, accent only for current selection or
  primary emphasis, and status tokens only beside status text. No hex, no
  `hsl()` literal, no per-icon color class, and meaning is never carried by
  color alone.
- **One definition:** the glyph is defined once in the sprite as
  `#i-<name>` and referenced with `<use>` everywhere, including injected
  markup. No new `ICO_*` constant, no inline redraw, and no duplicated path
  data outside the sprite. A contribution that copies path data into a
  section is returned unmerged.

Acceptance greps stay binding: component CSS returns no icon stroke-width
override outside the global and chart rules, and duplicated icon path values
outside the sprite return zero.

## 4. Naming and labels

- The name is the concept in kebab case — `i-<concept>` — never the shape,
  the section, or the first surface that needed it. A name that only makes
  sense in one section signals a concept that was not abstracted.
- Every icon-only control carries an `aria-label` in both FA and EN from the
  approved label table; a label in one language only is a defect. `title`
  may repeat the label as a tooltip and never substitutes for it.
- An icon inside a labelled control is decorative: `aria-hidden="true"` and
  `focusable="false"` on the `<svg>`, always. A standalone meaningful icon
  sits beside visible text; empty and error illustrations are decorative
  because the heading carries the meaning.
- **SC9 — one copy system.** The 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created to label a glyph.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today, so no icon label may claim the copy system is done.

## 5. RTL, theme, and accessibility checks

- Directional glyphs — back and next arrows, tunnel flow arrows,
  expand-to-side, logout, breadcrumb separators, pagination chevrons —
  mirror in RTL through one utility class, never per component. Search,
  refresh, lock, eye, trash, edit, bolt, star, globe, antenna, checkmarks,
  and any glyph containing a letter or number never mirror.
- Icon and label order follows inline direction; the gap is the spacing
  token, with no physical left or right margin on icons.
- Meaningful icons meet at least 3:1 against their background in both
  themes; muted tokens are for decorative and disabled glyphs only.
  Disabled actions keep their glyph with the visible reason beside it; the
  glyph does not change shape to signal disabled, and focus is shown on the
  control, never by recoloring the glyph alone.
- Status is never icon-only: a status glyph always sits beside its text
  label or badge, so removing a text glyph loses no information. Pending
  replaces the action glyph with the spinner and keeps the label.
- Forced-colors and reduced-motion behaviour are checked with the control,
  not assumed from the drawing; a glyph that disappears when colors are
  forced is returned for redraw.

## 6. Contribution lifecycle

1. **Propose** — one record: concept, nearest existing glyphs and why they
   fail, section and surface, proposed name, FA/EN labels, RTL mirror
   decision, denominator that will move, and the evidence that will prove
   adoption. A proposal without these fields is returned, not queued.
2. **Verdict** — UI/UX judges concept, name, and drawing against sections 2
   to 5; the senior manager gives the final verdict where the glyph changes
   a standard, adds an exception, or retires an existing concept. A proposal
   without a verdict changes nothing and receives no credit.
3. **Draw and wire** — Frontend #1 adds one sprite symbol and the shared
   reference in one pull request per task branch, titled with name and
   role. The same change adds the label row to the iconography standard; a
   glyph without its label row does not merge.
4. **Adopt** — Frontend #1 adopts in the pilot and its sections, Frontend
   #2 in its own sections, replacing inline redraws and retired constants
   rather than adding a parallel reference. D1 (no bulk in phase 2) and D4
   (fixed agent order, no sorting) stand; no glyph is added to imply either.
5. **Verify** — QA verifies against the named denominator: the section 3
   greps, keyboard and screen-reader announcement in FA and EN, RTL mirror
   behaviour, both themes, and the screenshot pack. Green CI alone is never
   acceptance, and code reading alone never passes a visual, keyboard,
   assistive-technology, or device item.
6. **Accept and record** — UI/UX accepts text and visual behaviour; the
   manager gives the final verdict and exact merge order. The decision log
   records the concept, name, owner, and any glyph it supersedes; a
   superseded glyph links to its replacement and is never silently deleted.
7. **Re-measure** — after a merge wave, affected tallies are re-measured on
   the same denominators. A tally never moves on pending work.

**DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
separate detail page is removed; dialog is only for confirmation or a
limited form. Frontend #1 owns both the drawer shell and the agent-detail
connection; UI/UX owns text and acceptance; QA verifies; Frontend #2 owns
drawer connection only in its own sections. Drawer close, expand, and row
action glyphs follow this same process; the decision is not an
implementation claim, and no glyph may be drawn for the removed page.

## 7. Retirement

A glyph is retired only by a recorded verdict naming its replacement or
stating that none exists. Retirement follows the deprecation path: announce,
migrate every reference, prove no consumption with a scripted search of the
merged tree including dynamic references, then remove with tests. No
retirement period is invented here; any duration or forced migration date
needs a manager verdict with Frontend evidence. A retired glyph that still
renders is debt with a named owner, not a supported alternative, and its
name is never reused for a different concept.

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

Unlike denominators are never added, averaged, or turned into one design
score. An icon contribution names the single denominator it moves; moving a
tally requires merged evidence re-measured on that denominator. Both P0
gates — `entConfirm` initial focus on the danger button (`app.js:260`) and
the shadowed `setBtnLoading` (`app.js:117` versus `1542`) with dead
`aria-busy` — block acceptance in every section until closed with merged
evidence, and no icon work waives them.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 concept and naming ownership,
C2 grid and stroke contract, C3 four-size contract, C4 single sprite
definition, C5 FA/EN label and SC9 copy, C6 RTL mirror behaviour, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Concept and naming
ownership is the only pass; the drawing contract, single definition, labels,
and RTL behaviour are partial everywhere, and both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| IC1 | Proposal record template with nearest-glyph proof and denominator | UI/UX, QA |
| IC2 | Move remaining section glyphs into the sprite; delete retired constants | Frontend #1, QA |
| IC3 | Remove component size and stroke overrides; keep the four sizes | Frontend #1, Frontend #2 |
| IC4 | Draw the missing canonical glyphs; replace text glyphs | Frontend #1, UI/UX |
| IC5 | FA/EN label parity check for every icon-only control | UI/UX, QA |
| IC6 | RTL mirror utility and never-mirror list verified per section | Frontend #1, Frontend #2 |
| IC7 | Close both P0 gates with merged evidence | Frontend #1, QA |
| IC8 | Wire the 62 SC9 keys and `tuNoVitals`; remove dead keys after proof | Frontend #1, Frontend #2 |
| IC9 | Implement the DD1 drawer shell and agent-detail connection | Frontend #1, QA |
| IC10 | Produce the 108 screenshots and baseline before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should govern the
next glyph proposal so concept proof, grid and stroke, naming, and label
parity apply from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a recount.
