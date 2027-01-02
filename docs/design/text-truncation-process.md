# Text truncation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (truncation meaning, full-value path,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a name, identifier,
message, or value may be shortened on screen, and how the full value
stays reachable. It truncates nothing, implements nothing, waives no
gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[table](table-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Truncation meaning, full-value path, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, value identity, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Truncation is a presentation choice, never a
data change: the stored, copied, searched, and announced value is the
full value, and a shortened display never becomes the value itself.

## 2. Truncation on merged `dev` today

Three mechanisms ship side by side with no shared contract. CSS
ellipsis is the largest: `text-overflow` appears 44 times across the
panel files read on merged `dev` (`enterprise.css` 31, `index.html` 6,
`meshtabs.js` 5, `quantum-mesh.css` 2), carried by 114 `nowrap`
declarations and 101 `overflow: hidden` declarations in the same
files, each surface choosing its own `max-width`. Multi-line clamping
exists only twice, both in `index.html`: a two-line KPI sublabel
(`index.html:272`) and a three-line event message that unclamps on
hover only (`index.html:1023-1025`), so the full text behind it is
unreachable by touch and keyboard. JavaScript cutting is the third
mechanism and the silent one: a shared helper cuts to a character
count and appends an ellipsis (`clTrunc`, `app.js:11548`), and raw
`slice(0, n)` cuts ship beside it — error text at 160 and 200
characters (`app.js:78`, `app.js:112`), command output at 120
(`app.js:1568`), the dashboard activity entry at 140 (`app.js:3148`),
and table notes at 80 with the full text only in `title=`
(`app.js:10456`). A character cut is direction-blind and
grapheme-blind: it can split a Persian combining sequence, a ZWJ
joiner, or a surrogate pair, and it removes the tail of an identifier
exactly where tunnels and agents differ. `title=` is the usual
full-value path — 114 occurrences across the JavaScript and HTML
files — which hover, touch, and most assistive technology cannot
reach. Bidi isolation is real but uneven: `<bdi>` appears 115 times
and `unicode-bidi` 35 times, yet no rule ties isolation to the
truncated element, so a Latin identifier inside a Persian row can
reorder around the ellipsis. `hyphens` appears zero times, so long
words wrap by `overflow-wrap` (43 declarations) or not at all.

## 3. The truncation contract

- **Wrap first, truncate last.** A value wraps, then the layout
  reflows, then a named surface may truncate. Truncation is never the
  fix for a layout that has not tried wrapping, and hiding data by
  width stays forbidden under the responsive standard.
- **One mechanism per surface kind.** Single-line identity in a table
  or list uses CSS ellipsis on the full text node. Multi-line prose
  uses line-clamp with a named line count. JavaScript character
  cutting of display text is forbidden: it destroys the full value
  for search, copy, and assistive technology, and it cannot respect
  graphemes or direction. A cut that is genuinely a data rule (a
  preview length the Backend defines) is Backend semantics with its
  own evidence, not a display shortcut.
- **The full value has a real path.** Every truncated value is
  reachable in full by keyboard, touch, and assistive technology:
  the full text stays in the DOM and in the accessible name, and a
  visible expansion, detail drawer, or copy action carries it.
  `title=` alone is never the path, and hover-only unclamping is
  forbidden.
- **Identifiers keep their distinguishing part.** Agent names, tunnel
  keys, topology names, core names, and benchmark labels truncate
  only where two different values cannot render identically; where
  the tail distinguishes, middle truncation with both ends visible
  or a wider column is required, and the choice is recorded per
  surface. A truncated identifier is never the copy payload.
- **RTL and bidi are part of the cut.** A Latin technical value inside
  Persian text sits in `<bdi>` or `dir="ltr"` isolation before it is
  truncated, the ellipsis lands on the inline-end side in both
  directions, and no cut separates a number from its unit or a sign
  from its value. Persian text is never letter-spaced to fit, and a
  ZWJ joiner is never the cut point.
- **State and action text never truncates.** Status words, button
  labels, confirmation consequences, and error summaries render in
  full at every acceptance width; if they do not fit, the layout
  changes, not the words. This follows the SC9 copy rule below: the
  approved text is the text.
- **Truncation is announced, not silent.** Where a value is shortened,
  the accessible name carries the full value, and a count or preview
  that omits items states how many are omitted. An ellipsis with no
  path and no announcement is a defect, not a style.
- **Print and export carry the full value.** A printed or exported
  report never inherits a screen truncation; the full name,
  identifier, and message print, wrapped.

## 4. Proposal gate for a new truncation

A new truncated surface, a new line-clamp count, or a narrower
`max-width` enters only with: the named surface and the value kind it
shortens; proof that wrapping and reflow were tried at 1440, 1024,
768, and 375; the full-value path for keyboard, touch, and assistive
technology; the identifier-collision check for that value kind; the
FA and EN rendering with the longest real value, not a sample; and a
declared call-site denominator on merged `dev` so the migration of
silent JavaScript cuts is counted, never silently shrunk. No
character budget is invented here: a preview length binds only with
Backend evidence or a manager verdict.

## 5. Decisions that bind this process

- **SC9 copy verdict.** The 62 approved `state.*` keys of #77 are the
  single source for state text. No parallel system, synonymous key,
  or new hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` only with the approved #200 text,
  and removes the 29 dead keys only after proving no consumption,
  with tests. Today 0 of 62 are wired, so no truncation surface may
  invent its own shortened state wording.
- **DD1 drawer verdict.** D5 is formally amended to an inline-end
  detail drawer; the separate detail page is removed and dialog is
  only for confirmation or a limited form. Drawer shell and
  agent-detail connection are both Frontend #1; text and acceptance
  are UI/UX; QA verifies; Frontend #2 connects the drawer only in
  its own sections. The drawer is the full-value path for truncated
  identity where a row cannot carry it. The decision is not an
  implementation claim.
- **Both P0s are gates.** The `entConfirm` danger-focus defect
  (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` block section acceptance; no truncation change waives
  either, and a confirmation whose consequence text truncates fails
  on its own.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  hold; truncation never reorders or groups rows. No stale threshold
  is invented under D3, D12, and Q1: a shortened stale label still
  needs the Backend timestamp and evidenced limit.

## 6. Denominators stay separate

Unlike units are never summed or averaged into one score: criteria
7 pass / 41 partial / 11 fail of 59, screenshots 0 taken of 108
(94 shootable, 14 blocked), pilot 0 of 48, keyboard 11 / 32 / 5 of
48, RTL/theme 12 / 35 / 1 of 48, accessibility audit 0 / 43 / 5 of
48, and fix queue 1 at 2 closed / 14 partial / 12 open of 28. The
readiness matrix below is its own denominator and adds to none of
them. Screenshots remain 0/108 and no section acceptance, compliance,
or sign-off is claimed.

## 7. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership named; C2 one mechanism per surface kind;
C3 full-value path without hover; C4 RTL/bidi isolation at the cut;
C5 identifier collision ruled out; C6 no silent JavaScript cut;
C7 P0 gate closed; C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | fail | fail | fail |
| agents | pass | partial | partial | partial | partial | fail | fail | fail |
| topologies | pass | partial | partial | partial | partial | fail | fail | fail |
| tunnels | pass | partial | partial | partial | partial | fail | fail | fail |
| cores | pass | partial | partial | partial | partial | fail | fail | fail |
| benchmark | pass | partial | partial | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Only ownership
passes; mechanism, full-value path, bidi isolation, and identifier
safety are partial everywhere, and the silent-cut, P0, and screenshot
checks fail in all six sections.

## 8. Queue

| Item | Work | Owner |
| --- | --- | --- |
| TXT1 | Inventory every truncated surface and JavaScript cut on merged `dev` with a declared denominator | UI/UX, QA verifies |
| TXT2 | Replace silent `slice` display cuts with CSS ellipsis on the full text node | Frontend #1 |
| TXT3 | Give every truncated value a keyboard/touch/AT full-value path; retire `title=`-only paths | Frontend #1, Frontend #2 own sections |
| TXT4 | Replace hover-only unclamp with a visible expansion control | Frontend #1 |
| TXT5 | Identifier collision check and middle-truncation record per surface | UI/UX, Frontend #1/#2 |
| TXT6 | Bidi isolation on every truncated Latin value inside Persian text | Frontend #1, Frontend #2 own sections |
| TXT7 | State, action, and confirmation text proven untruncated at acceptance widths | QA, UI/UX acceptance |
| TXT8 | Print/export proven to carry full values | Frontend #2, QA verifies |
| TXT9 | Close both P0 gates; no truncation waiver | Frontend #1 |
| TXT10 | Screenshot evidence for truncated surfaces in FA/EN, both themes | QA, UI/UX acceptance |

## 9. Acceptance

This process is accepted for a section only when its matrix row is
re-measured on merged evidence: one mechanism per surface kind, a
full-value path that needs no hover, bidi isolation at every cut,
identifier collisions ruled out, zero silent JavaScript cuts, both
P0s closed, and screenshot evidence in FA and EN. Until then the
honest state is the matrix above: 6 / 24 / 18 of 48, screenshots
0/108, and no sign-off.
