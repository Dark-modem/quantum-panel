# Selection highlight process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (selection vocabulary, highlight
acceptance, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a text-selection
highlight, a selectable or non-selectable surface, or a programmatic
selection enters, changes, or leaves the panel. It changes no
selection behaviour, implements nothing, waives no gate, and claims
no sign-off.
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
| Selection vocabulary, highlight meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Selection implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, payload classification, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Text selection, the current item
(`aria-selected`), and a filled accent action are three different
meanings; a highlight for one is never evidence for another, and no
selection highlight ever carries status by itself.

## 2. Selection behaviour on merged `dev` today

One global highlight ships: `::selection` in `tokens.css:199-202`
paints `color-mix(in srgb, var(--ac) 28%, transparent)` behind
inherited text colour, with no light-theme, accent-preset, code,
input, or status-text variant beside it and no contrast pair record
on merged `dev` for the rendered tint over any surface. Selectability
is governed locally: `user-select: none` sits on sortable table
headers (`enterprise.css:473`, `quantum-mesh.css:139`) and on the
topology and map graphs (`enterprise.css:607`, `1386`), while
`user-select: all` sits on code and token surfaces
(`enterprise.css:669`, `1451`), and two `!important` utilities
(`index.html:1329-1330`) can override either decision from markup.
Programmatic selection is also local: a bundle textarea selects
itself on click (`app.js:2029`), an input selects on focus and again
as the clipboard fallback (`app.js:9332-9334`), the copy fallback
selects a temporary textarea in full (`app.js:10653-10654`), search
inputs restore caret position after re-render (`meshtabs.js:1439-1441`,
`2895-2897`), and the terminal reads its own selection
(`app.js:5749`). Across the eight panel files read on merged `dev`,
`forced-colors`, `Highlight`, `::highlight`, `<mark>`, `caret-color`,
and `selectionchange` appear nowhere, so the highlight has no
forced-colors treatment, search matches have no highlight element,
and caret colour is whatever the browser derives. `aria-selected`
ships separately in navigation and tab surfaces; it is the current
item, not text selection, and the two are easy to confuse in review
because both are called "selected".

## 3. The selection highlight contract

- **One highlight, one token pair.** Selected text uses one declared
  background and foreground pair from the token layer; a surface
  does not invent its own tint, and `color: inherit` is a decision
  that must be proven per text role, not a default that skips proof.
- **Contrast is proven on the rendered tint.** For every surface the
  selection can cross, in light and dark and every accent preset,
  selected text of every role that can be selected (body, muted,
  faint, link, code, status) meets at least 4.5:1 against the
  highlight as rendered over that surface, and the highlight edge
  is distinguishable from the adjacent unselected surface. A tint
  percentage is not a contrast record; an unproven pair is recorded
  as unproven with its owner and next step, never rounded to a pass.
- **Forced-colors uses system colours.** In forced-colors mode the
  highlight is `Highlight` with `HighlightText`, geometry and
  meaning unchanged; no custom tint, shadow, or
  `forced-color-adjust: none` keeps the brand highlight alive there.
- **Selectability is named, never accidental.** Every surface is
  selectable, select-all, or non-selectable by decision recorded in
  the change record. `user-select: none` is for controls and graph
  chrome, never for values, identifiers, errors, or anything an
  operator may need to copy; `user-select: all` is for one-value
  payloads, and a secret payload is classified before it is made
  one-click selectable. The `!important` utilities do not override
  a named decision silently.
- **Selection never destroys the path to the value.** Selecting,
  copying, or clearing a selection never changes panel state,
  never triggers an action, and never loses focus or scroll
  position; a live update does not wipe a selection the operator is
  reading or copying without announcement.
- **Programmatic selection is honest.** Code that selects for the
  operator (focus select, copy fallback, select-all payload) does
  so visibly, only from a user action or a named flow step, and
  restores caret and focus where the flow promises it. Copy
  feedback names the label copied, never the payload, and a failed
  copy leaves the text selected and reachable, not a toast carrying
  the secret.
- **Keyboard, touch, and assistive technology reach the same text.**
  Selection by keyboard (shift-arrows, select-all in a field),
  long-press selection on touch, and screen-reader reading all
  reach every selectable value; a value only a pointer drag can
  select is a defect. RTL selection follows logical order; the
  highlight paints the same characters in FA and EN, and bidi
  boundaries never reorder what a copy returns.
- **Match highlight is not text selection.** If search matches are
  ever highlighted, they use a named treatment distinct from
  `::selection`, with a non-colour cue and an announced match
  count; today no such element ships and none is claimed here.

## 4. Proposal gate

Every selection change is one record naming: the surface and change
class (highlight pair, selectability, programmatic selection, match
highlight, remove); the sections affected; the call-site denominator
counted on merged `dev` before the change, script literals included;
the payload classification of anything made select-all; the contrast
pairs to be proven per surface, theme, and preset; keyboard, touch,
and assistive-technology paths; forced-colors behaviour; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued. Repurposing the
selection highlight to mean current item or status is forbidden.
No tint strength, selection length, or copy behaviour is invented
here; any such number needs a manager verdict with Frontend and QA
evidence. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Contrast and forced-colors proof, every change

Proof is per surface, never per tint value in isolation, in FA and
EN, light and dark, and every accent preset.

- Selected text of each selectable role is measured against the
  highlight rendered over each surface it can cross, including
  code, input, table, drawer, and dialog surfaces; the weakest pair
  is the recorded result, not the average.
- In forced-colors mode, selected and unselected text, the current
  item, and focus remain distinguishable with system colours, and
  no meaning depends on the brand tint.
- With keyboard only, text can be selected, copied, and cleared in
  every field and payload surface, and focus and caret return as
  the flow promises after re-render.
- With touch only, long-press selection reaches the same values,
  and select-all payloads do not trap scrolling or trigger actions.
- A live update, poll, or re-render during selection is observed:
  the selection, caret, and scroll position survive or the change
  is announced; silent loss is a failure.
- Copy success and failure are both exercised, including a blocked
  clipboard; feedback names the label, never the payload, and a
  secret never appears in a toast, log, or announcement.

A surface that cannot be proven in both themes and forced-colors is
recorded as unproven with its owner and next step, never rounded up
to a pass. Green CI alone is never selection acceptance, and code
reading alone never passes a contrast item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   selection meaning and payload effect before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared highlight and the
   pilot surface in one pull request per task branch, titled with
   name and role; Frontend #2 adopts in its own sections. Highlight,
   selectability, and programmatic selection change together, never
   the tint now and parity later.
4. **Verify** — QA re-checks every named surface in both themes and
   every preset, forced-colors behaviour, keyboard and touch
   selection, and copy failure; the denominator never silently
   shrinks, and a removed selectability decision needs scripted
   proof of no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old highlight.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Copy feedback and selection labels
  are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Values
  in the drawer stay selectable, and closing it restores list
  position, focus, and any selection the operator was reading. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No selection change waives either gate;
  a visible highlight around selected text is not a fix for focus
  landing on the danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand; text selection is not bulk selection and introduces none.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no selection state is defined from an invented age.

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
selection score. A selection change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one highlight pair from the token layer,
C3 contrast proven on the rendered tint per surface, theme, preset,
C4 selectability named per surface, values never non-selectable,
C5 keyboard, touch, and assistive technology reach the same text,
C6 forced-colors highlight with system colours,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | fail | fail | fail |
| agents | pass | partial | partial | partial | partial | fail | fail | fail |
| topologies | pass | partial | partial | partial | partial | fail | fail | fail |
| tunnels | pass | partial | partial | partial | partial | fail | fail | fail |
| cores | pass | partial | partial | partial | partial | fail | fail | fail |
| benchmark | pass | partial | partial | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the only
pass; the single global tint, contrast proof, named selectability,
and keyboard/touch parity are partial because the highlight is one
unproven tint with inherited colour, selectability is decided
surface by surface with `!important` overrides, and programmatic
selection is local, while forced-colors treatment, both P0 gates,
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SEL1 | Manager verdict adopting this selection highlight process | Manager, UI/UX |
| SEL2 | One declared highlight pair; inherited colour proven per text role | Frontend #1, UI/UX |
| SEL3 | Contrast record per surface, theme, and accent preset on the rendered tint | Frontend #1, QA |
| SEL4 | Forced-colors highlight with `Highlight` and `HighlightText` | Frontend #1, QA |
| SEL5 | Selectability named per surface; values and errors never non-selectable | Frontend #2, UI/UX |
| SEL6 | Secret payloads classified before any select-all or one-click selection | Backend, Frontend #1 |
| SEL7 | Programmatic selection visible, user-initiated, caret and focus restored | Frontend #2, QA |
| SEL8 | Live updates preserve selection, caret, and scroll or announce the change | Frontend #1, QA |
| SEL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SEL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next highlight tint, selectability, or copy-flow
change so contrast and forced-colors proof apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
