# Pagination process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (pager semantics, count and range
presentation, keyboard and focus contract, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
long list is divided into pages, how the operator knows where they
are in the whole, and how page state survives filtering, refresh,
and sharing. It changes no pager, implements nothing, waives no
gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md),
[keyboard/focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Pager semantics, count presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Pager implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Total count, ordering, page-size meaning, server paging | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend states how many items exist,
in what order, and whether paging is client-side over a complete
set or server-side over a window; UI/UX states how position in
that whole is named, announced, reached by keyboard, and restored.
Neither may invent the other's half: a pager never states a total
Backend has not published, and a real total is never hidden behind
a bare page number.

## 2. Pagination behaviour on merged `dev` today

Four pagers ship, all client-side over a fully loaded list, in at
least two dialects. Agents, tunnels, and topologies share the
`.mtb-pager` shape — per-page size dropdown, Previous, numbered
pages with a seven-slot ellipsis window, Next — copied three
times rather than shared: tunnels at `meshtabs.js:1382-1407`,
agents at `meshtabs.js:2863-2886`, and topologies explicitly
"the agents-list pager, cloned" at `topology.js:1398-1420`. The
copies already disagree: page sizes are 5/10/20/50 for agents and
topologies but 10/25/50 for tunnels, the Previous/Next words come
from the mesh dictionary in two and from hardcoded-English `tr()`
literals ("Prev"/"Next") in topologies, and none of the three
states a range or a total, so the operator sees page numbers
without ever seeing how many items exist or which slice is on
screen. The cores catalog pager is a second dialect
(`app.js:13414-13482`): it alone states "Showing {a}–{b} of {n}
methods" and uses a native labelled `<select>` for page size, but
it renders one button per page with no ellipsis window and no
Previous/Next, so a large catalog produces an unbounded row of
numbered buttons.

Current-page meaning is colour and class alone in every dialect:
the current button carries `.on` (`enterprise.css:2837`) and no
pager anywhere sets `aria-current` — the only `aria-current` in
the panel is the topology wizard step (`topology.js:1979`).
Numbered buttons in the `.mtb-pager` copies have no accessible
name beyond the bare digit; only the catalog names them
"Page {n}" (`app.js:13457`). No pager is a labelled navigation
landmark, no page change is announced (no `aria-live` region
serves any pager), and because each pager re-renders with its
list, the button that had focus is replaced and focus is lost to
the document body; only the search box has its focus and caret
deliberately restored. Page state is page-local memory in all
four (`app.js:13483`, `meshtabs.js:913`, `meshtabs.js:2719`,
`topology.js:18`): nothing enters the hash grammar, so no page
can be shared, bookmarked, or restored, and a refresh silently
returns to page 1. What the copies do get right, and this
process keeps: the page clamps when filtering shrinks the list
(`app.js:13424`, `topology.js:1395`), changing search, filter, or
page size returns to page 1, Previous/Next disable honestly at
the ends, and the chevron mirrors for RTL
(`enterprise.css:3169`). Geometry is `--ctl-icon` 32px
(`enterprise.css:2835`, `enterprise.css:3175`), meeting the
fine-pointer floor but not the 44px touch floor
(`tokens.css:78`), and `forced-colors` appears nowhere in the
ten panel files, so the accent-tinted current page is unproven
there.

## 3. The pagination contract

- **One pager, one grammar.** A paged list uses the single shared
  pager: range-and-total line, page-size control, Previous,
  numbered window with ellipsis, Next — in that order, in every
  section. A section never clones the pager, never invents its
  own page sizes, and never drops the range line or the
  Previous/Next pair. Page sizes are one declared set for the
  panel (10/25/50 unless a manager verdict changes it), and the
  default is the same everywhere.
- **The count is always stated and always honest.** Every pager
  states "Showing {a}–{b} of {n}" for the filtered set it is
  actually paging, in FA and EN, with locale digits; an empty
  filtered set states 0 of 0 beside the empty state, never a
  pager over nothing. The total is the count Backend published
  for the declared scope — filtered versus unfiltered is named,
  never silently swapped — and an unknown or still-loading total
  is stated as unknown, never rendered as 0 or as the current
  page size.
- **Current page is announced, not just coloured.** The pager is
  a navigation landmark labelled for its list; the current page
  button carries `aria-current="page"`; every numbered button is
  named "Page {n}" in the interface language; the ellipsis is
  decorative and hidden from assistive technology; Previous and
  Next name their destination and disable at the ends with the
  reason discoverable, never `title` alone. A page change is
  announced once through a polite live region naming the new
  range, never streamed per render.
- **Keyboard and focus survive the page change.** Every pager
  control is a real button reachable in DOM order after the list
  it pages; activating a page keeps focus on the equivalent
  control in the re-rendered pager (or moves it to the list
  heading by one declared rule), never drops it to the document
  body, and never scrolls the page unexpectedly. Arrow-key
  paging, if offered, is declared and never hijacks keys inside
  fields or the terminal.
- **Page state follows the deep-link contract.** Page number and
  page size that define what a shared or bookmarked link shows
  belong in the hash grammar with one writer, a guarded parse,
  and honest recovery: an out-of-range page clamps with the
  clamp visible in the range line, an unknown value recovers to
  page 1 without silently choosing another list state, and no
  identifier or secret ever enters the page parameter. A purely
  personal page-size preference may stay device-local only if
  declared as such; it never silently overrides a linked page.
- **Filtering, refresh, and shrink behave honestly.** Changing
  search or filter returns to page 1 and says so in the range
  line; a background refresh never resets the page, never moves
  focus, and if the list shrinks beneath the current page the
  pager clamps to the last page and announces the new range
  instead of showing an empty page. Items are never hidden by
  paging without the total stating that they exist.
- **Geometry survives narrow widths.** Every pager control meets
  the 32px fine-pointer and 44px touch floors; at 1440/1024/768/
  375 and 200% zoom the window narrows by ellipsis, never by
  shrinking targets, dropping Previous/Next, or scrolling the
  page sideways; the range line wraps before any control is
  hidden. Previous/Next chevrons mirror with inline direction in
  FA/RTL and EN/LTR, and page numbers keep one digit system per
  language.
- **Appearance is tokenised and survives.** Pager surface, button,
  and current-page fill from tokens in both themes and every
  accent preset; current is never colour alone (fill plus weight
  or marker), text contrast at least 4.5:1, the current cue at
  least 3:1 against adjacent colours, and in forced-colors the
  boundary, current page, and focus survive in system colours
  (`Canvas`, `CanvasText`, `Highlight` for current and focus).
  Reduced motion removes any page transition without removing
  the state change.

## 4. Proposal gate

Every pagination change is one record naming: the change class
(add, remove, re-semanticise, resize, put in URL, restyle); the
section and list it pages and the Backend-published total and
ordering it pages over; whether paging is client-side over a
complete set or server-side over a window, as Backend publishes
it; the exact FA and EN range line, page names, and
Previous/Next words; the page-size set and default; the URL and
persistence behaviour; the clamp and empty-set behaviour; the
surfaces and sections affected; the call-site denominator
counted on merged `dev` before the change, all four pager
carriers included; the keyboard, touch, and
assistive-technology path; contrast pairs in both themes; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued.
Inventing a total, a page-size meaning, or a server-paging
contract Backend has not published is forbidden; an unproven
count stays unstated and the pager stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Non-colour, keyboard, and count proof, every change

Proof is per surface, never per component in isolation, in FA and
EN, light and dark.

- With colour removed entirely, the current page, a disabled
  Previous/Next, and the focused control are still
  distinguishable from fill, weight, shape, or marker alone.
- A screen reader hears the pager landmark and its list, the
  range and total, which page is current and its position in the
  set, and hears each page change announced once with the new
  range; it never hears a bare digit as a page name.
- With no pointer at all, Tab reaches every pager control in
  order, Enter or Space changes page exactly once, and focus
  lands on the declared equivalent control after re-render; on
  touch, every control meets the 44px floor.
- The stated range and total are checked against the filtered
  set at first, middle, last, and empty pages, after filtering,
  after page-size change, and after the list shrinks beneath the
  current page; an unknown total is never shown as a number.
- A shared link restores exactly the page and size it encodes, an
  out-of-range page clamps visibly, and a refresh or background
  update never silently resets the page or moves focus.
- In forced-colors the boundary, current page, and focus survive
  in system colours; with reduced motion nothing slides and
  every state cue remains.

A pager that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never pagination acceptance, and code reading alone never
passes a keyboard or count item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all four pager carriers included.
2. **Verdict** — the senior manager decides; UI/UX states the
   grammar, count, and URL contract before the verdict, not
   after.
3. **Implement** — Frontend #1 builds the shared pager, taking
   the range line and named page buttons from the catalog dialect
   and the ellipsis window and Previous/Next pair from the
   `.mtb-pager` dialect, and pilots it on one list in one pull
   request per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Semantics, announcement, and
   focus behaviour change together, never the fill now and the
   announcement later.
4. **Verify** — QA re-checks every named list by keyboard, by
   touch, with colour removed, in forced-colors, and from a
   shared link, at first/middle/last/empty pages; the denominator
   never silently shrinks, and a removed pager carrier needs
   scripted proof its paging and announcement live on the merged
   tree, including dynamically built references, plus tests.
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
  Range lines, page names, and Previous/Next words are copy and
  follow the same rule; a pager never introduces a synonymous
  count word, and hardcoded English "Prev"/"Next" is migration
  debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A pager inside the drawer follows this same
  contract, and returning from the drawer restores the page the
  operator left. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No pagination change
  waives either gate; a busy page load still announces busy —
  which the shadowed helper cannot do today — and never leaves a
  stale page presented as current.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no pager states a freshness limit
  Backend has not published, paging never selects in bulk, and
  page boundaries never reorder what D1 and D4 fix.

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
pagination score. A pagination change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one pager with one grammar,
C3 range and total stated and honest,
C4 current page named and announced,
C5 keyboard and focus survive page change,
C6 tokenised appearance with forced-colors survival,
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
only pass; one-grammar paging, honest counts, announced current
page, focus survival, and tokenised appearance are partial
because paging is split across three cloned `.mtb-pager` copies
that disagree on page sizes and Previous/Next words and state no
range or total, plus a catalog dialect that states the range but
renders one button per page with no ellipsis or Previous/Next,
with current page carried by the `.on` class and colour alone,
no `aria-current` or live-region announcement in any pager, focus
lost on re-render, page state absent from the URL, 32px controls
below the touch floor, and `forced-colors` absent panel-wide,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PAG1 | Manager verdict adopting this pagination process | Manager, UI/UX |
| PAG2 | One shared pager; retire the three clones and the catalog dialect | Frontend #1, UI/UX |
| PAG3 | Range-and-total line on every pager, filtered scope named | Frontend #1, Backend, QA |
| PAG4 | `aria-current="page"`, named page buttons, labelled landmark, live-region announcement | Frontend #1, QA |
| PAG5 | Focus survives page change; declared landing control | Frontend #1, QA |
| PAG6 | Page and size in the hash grammar with honest clamp/recovery | Frontend #2, QA |
| PAG7 | One page-size set and default panel-wide | Frontend #2, QA |
| PAG8 | Tokenised pager; 44px touch floor; forced-colors system-colour layer | Frontend #1, QA |
| PAG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PAG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next paged list, page-size, or list-window
change so grammar, count, and keyboard behaviour apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
