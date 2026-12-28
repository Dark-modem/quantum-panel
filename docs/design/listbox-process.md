# Listbox process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (listbox anatomy, option
presentation, active-versus-selected text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`, and every settings,
wizard, toolbar, dialog, and palette surface that presents a
closed set of options as a listbox — a popup or inline list
whose options are navigated as one widget rather than tabbed
through one by one. This document governs how the list is
named, how its options are published, grouped, made eligible
or ineligible, highlighted, selected, scrolled, and reported,
in FA/RTL and EN/LTR, both themes, forced-colors, narrow
width, and zoom. It changes no option meaning, default, or
endpoint, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[component inventory](component-inventory.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[responsive layout](responsive-layout-standard.md),
[search, filter, toolbar](search-filter-toolbar-standard.md),
[modal and dialog](modal-dialog-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Listbox anatomy, state text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Listbox component, settings pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option set, meaning, default, eligibility, effect | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
option set itself — which values exist, what each means, which
is current, which is the default, which are eligible and why
not, in what order and grouping, and what picking one does.
UI/UX states how that truth is presented. Presentation never
invents an option, a default, an eligibility rule, or an
effect, never drops an ineligible option instead of naming its
reason, and never lets the keyboard highlight pose as the
selected value. A design token is never a credential token;
server and credential-token matters stay with DevOps.

## 2. Listbox surfaces on merged `dev` today

No listbox component ships. Exactly two elements in the ten
panel files read carry `role="listbox"`, and they are two
different widgets built for two different jobs. The command
palette list (`index.html:3521`) is a combobox popup: a text
input with `role="combobox"`, `aria-controls`, and
`aria-autocomplete="list"` (`index.html:3519`) filters options
rendered by script (`app.js:9474`), the highlight moves with
ArrowUp and ArrowDown and wraps at both ends, Enter runs the
highlighted command, and `aria-activedescendant` tracks the
highlight (`app.js:9479`, `9485`). The topology country
dropdown (`topology.js:497-498`) is a select-only listbox: a
trigger button with `aria-haspopup="listbox"` and
`aria-expanded` opens a list that stays inside the dialog,
focus never leaves the trigger, Arrow keys clamp at both ends
instead of wrapping, Home and End jump, Enter or Space picks,
Escape or Tab closes without picking (`topology.js:544-570`).
Both scroll the highlighted option into view with
`block: 'nearest'` and contain overscroll (`app.js:9484`;
`topology.js:516-520`; `enterprise.css:382`, `1533-1539`), and
the country list is the strongest closed-list pattern in the
panel. But nothing is shared: each widget declares its own
keyboard model, its own wrap rule, and its own meaning for
`aria-selected`, and the other 63 closed lists in the panel
are native `<select>` elements whose popup is the operating
system's, outside both themes and outside this contract's
reach until they adopt the family.

Active and selected are two words in one widget and one word
in the other. The country list separates them honestly: `sel`
marks the picked option with `aria-selected`, accent colour,
weight, and a checkmark (`topology.js:477`;
`enterprise.css:1542-1543`), while `hot` marks the keyboard
highlight with a tint (`enterprise.css:1541`), and reopening
the list highlights the real value again (`topology.js:528`).
The palette conflates them: `aria-selected` is set on
whichever option is highlighted (`app.js:9474`, `9484`), so
assistive technology hears "selected" for a command that has
not run and may never run, and no option anywhere states
which value is current — the seven accent options carry a
swatch and a name but no current marker (`app.js:9456`), so
the operator cannot tell the applied accent from the
highlighted one. Neither widget offers type-ahead, and
neither handles PageUp or PageDown: the country list's 23
options (`topology.js:328-335`) are walked one arrow press at
a time, and the palette answers typing by filtering, which is
a combobox behaviour no select-only listbox may silently
borrow.

Eligibility is expressed by omission in both widgets, and no
option anywhere is disabled. `aria-disabled` appears on no
option in any file read, `aria-multiselectable` appears
nowhere, and no listbox groups its options for assistive
technology: the palette's group headings are
`role="presentation"` (`app.js:9473`) and vanish entirely
while a query is typed, leaving only a trailing group tag on
each option, while the country list is one flat run with no
grouping at all. The palette silently drops hidden navigation
entries from its option set (`app.js:9444`), so an ineligible
destination reads as a nonexistent one with no reason stated.
An unknown stored country code resolves silently to "Other"
(`topology.js:472-474`), so a value Backend no longer
publishes is presented as a deliberate choice. Geometry is
uneven: palette options declare a 44px minimum height
(`enterprise.css:384`), while country options declare only
7px block padding and no minimum height
(`enterprise.css:1540`), below the declared 32px and 44px
floors (`tokens.css:77-78`) on touch. `forced-colors` appears
nowhere in the ten panel files read, so the tint, the accent
colour, and the checkmark are all unproven in that mode, and
the palette combobox declares `aria-expanded="true"` as a
static attribute (`index.html:3519`) that no script updates,
so the popup's state is asserted, never reported.

## 3. The listbox contract

One listbox family with named variants — select-only popup
listbox, combobox popup listbox, and inline listbox — built
once and consumed by settings, wizards, toolbars, dialogs,
and the palette. A listbox declares its option source, its
current value, its selection model, and its eligibility rule;
it does not write its own keyboard model, wrap rule, or
meaning for `aria-selected`. The variant is a presentation
contract over one Backend-published list: the same options
asked as a wrapping combobox on one surface, a clamping
select-only list on another, and a native select on a third
is a defect, not a variant. The native select stays the
default closed list; a listbox is justified only where the
native popup cannot carry required content — flags, grouping
with consequences, in-dialog containment, filtering — and
then it implements the full keyboard and announcement model
below, never a mouse-only imitation.

The list is named in markup: the trigger or combobox input
carries the visible field label wired with `aria-labelledby`
or `for`, the listbox itself is named for assistive
technology, `aria-expanded` reports the popup's real state
and changes with it, and `aria-controls` points at the list.
Each option's text names the value and, where Backend
publishes a consequence, states it in the option or in a hint
wired to the field — never only after selection. Options are
grouped where Backend publishes groups, with group headings
exposed to assistive technology as groups, in Backend order,
never re-sorted in presentation; a group heading that exists
only visually, or that disappears while filtering without the
group surviving in the option's announced name, is a defect.
An ineligible option stays in the list, disabled with
`aria-disabled`, skipped by the highlight, with its reason
stated in words reachable without opening the list — never
omitted so that ineligibility reads as nonexistence, and
never selectable into an error. A default and a current value
are labelled as such where Backend publishes them; no option
is presented as recommended or current without that
publication, and an unknown stored value is named as unknown
with its fallback stated, never silently resolved to a
catch-all option.

Active and selected are two states with two presentations,
always. The keyboard highlight — the active descendant — is
shown by tint and announced as the focused option; the
selected value is shown by checkmark or the word for current
plus `aria-selected`, and the two never share one attribute:
highlighting an option announces nothing as selected, and
`aria-selected` moves only when a pick commits. One keyboard
model governs every variant: Arrow keys move the highlight
with one declared end behaviour — clamp or wrap, stated in
the component and identical on every surface — Home and End
jump to the ends, PageUp and PageDown move by a page where
the list scrolls, type-ahead jumps by first letters where the
list is long and unfiltered, Enter or Space commits, Escape
closes without committing and returns focus to the trigger,
and Tab closes and moves on without committing. Browsing
never commits: arrows, hover, and scroll change the highlight
only, and a destructive or hard-to-reverse pick arms a
confirmation with focus on Cancel instead of executing.
Focus stays on the trigger or input throughout, the
highlighted option is scrolled into view without scrolling
the page, and a background refresh never rebuilds the list
under an open popup or moves the highlight without preserving
value and position.

Selection multiplicity is declared, never implied: a
single-select listbox says so by its behaviour, and a
multi-select listbox carries `aria-multiselectable`, states
its minimum and maximum count in words before the first pick,
keeps the popup open across picks where Backend publishes
that model, and reports the chosen count in words, not only
by checkmarks. Geometry meets the 32px fine-pointer and 44px
touch floors on every option row; long option text truncates
only with the full text announced; the popup stays inside its
surface at the acceptance widths 1440, 1024, 768, and 375 and
at 200% zoom, flipping or capping its height rather than
clipping options or scrolling the page sideways. State —
active, selected, current, default, ineligible — survives in
forced-colors system colours with words and shape, not tint
alone.

## 4. States on the listbox surface

The five states reach the list honestly. Empty states which
emptiness it is — no options exist yet, none eligible, list
not yet loaded, or a query that matched nothing — each with
its own copy and, where one exists, its next action, announced
once through a status region, never a blank popup. Loading of
the option list reserves the trigger's geometry, reports the
popup as busy, and disables picking honestly rather than
accepting a pick against unread state. Error names the field
and the failed rule — list failed to load, pick rejected,
save refused — beside the field through the shared
field-error path, with the operator's pick preserved for
correction and no raw Backend text as an option or a message.
Partial outcomes — picked but not saved, current value no
longer in the list, some options ineligible — are named as
the partial states they are, with what remains stated. State
text comes from the single copy system in section 7; a
listbox is never a second wording for a state.

## 5. What this process forbids

- A surface-local listbox dialect beside the shared family;
  the same options as a wrapping combobox, a clamping
  select-only list, and a native select on different surfaces.
- `aria-selected` on the highlighted option; active and
  selected sharing one attribute, one tint, or one word.
- A static `aria-expanded` that asserts instead of reporting;
  a listbox or trigger named only by proximity.
- An ineligible option omitted, or disabled without its
  reason in words; option order or grouping re-sorted in
  presentation; group headings hidden from assistive
  technology or dropped while filtering.
- Browsing that commits: arrows, hover, or scroll executing
  a pick, or a destructive pick executed instead of armed
  behind a confirmation with focus on Cancel.
- An unknown stored value silently resolved to a catch-all
  option; a current or default value presented without
  Backend publication.
- A keyboard model missing Home/End, Escape without commit,
  or type-ahead and paging on a long list; two end behaviours
  in one family.
- Multiplicity left to discovery: a multi-select listbox
  without `aria-multiselectable`, stated count bounds, and a
  chosen count in words.
- Option rows below the 32px/44px floors, or state carried by
  tint alone into forced-colors.

## 6. Acceptance evidence

A listbox change is accepted on evidence, not on one happy
pick: every variant proving its field and list names in
markup, `aria-expanded` tracking the real popup state, and
each option's consequence reachable before selection; the
same list on two surfaces proving one grammar from one
declaration; active versus selected proving itself by
keyboard only, the highlight moving without `aria-selected`
moving until a pick commits, and reopening highlighting the
real value; eligibility proving an ineligible option present,
disabled, skipped by the highlight, and its reason reachable
by keyboard, touch, and assistive technology; the one
keyboard model proving arrows with the declared end
behaviour, Home/End, PageUp/PageDown, type-ahead, Escape
without commit, and Tab without commit, in FA/RTL and EN/LTR;
grouping proving headings announced as groups and surviving
a filter; empty, loading, and failed lists proving distinct
sentences and no raw Backend text; option rows at the
32px/44px floors; both themes, every accent preset, and
forced-colors with active, selected, current, and ineligible
readable in words and shape; and the acceptance widths and
200% zoom with the popup contained and no page sideways
scroll. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Field names, option text, group headings, empty-list sentences,
  and eligibility reasons are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A listbox inside that drawer or a
  confirmation dialog keeps this contract at that width, with
  its field name, popup containment, and active-versus-selected
  states intact, and its popup stays inside the surface it opens
  from; until the drawer lands, the page drill-in is recorded
  debt, and this document claims no drawer exists. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A destructive pick
  confirmed through a dialog whose danger action takes initial
  focus, or a list whose loading state nobody can announce,
  inherits both wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk assignment is dressed as a multi-select
  listbox and option order is Backend truth, never re-sorted in
  presentation. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so a current value is aged or
  forgiven only on published evidence, never from how long the
  list has been on screen.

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
one number score. A listbox change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one listbox family with named variants,
C3 field and list named in markup, expanded state reported,
C4 active and selected kept apart, browsing never commits,
C5 eligibility and grouping stated in words,
C6 one keyboard model: arrows, Home/End, paging, type-ahead,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, naming, active-versus-selected,
eligibility, and keyboard checks are partial because no
listbox component ships and the panel's only two listboxes are
two local widgets — the palette combobox wrapping its
highlight and setting `aria-selected` on whatever is
highlighted, with a static `aria-expanded="true"` no script
updates, group headings hidden from assistive technology and
dropped while filtering, and hidden destinations omitted
without a reason, and the country select-only list clamping
its highlight, separating selected from active with a
checkmark, and reopening on the real value, while neither
offers type-ahead or paging, no option anywhere is disabled
with a stated reason, `aria-multiselectable` appears nowhere,
an unknown stored country resolves silently to "Other", and
country option rows declare no minimum height against the
32px/44px floors, while real strengths exist locally: focus
kept on the trigger, `aria-activedescendant` tracking,
scroll-into-view with contained overscroll, and Escape and
Tab closing without a pick, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LBX1 | Manager verdict adopting this listbox process | Manager, UI/UX |
| LBX2 | One listbox family: select-only, combobox, inline variants | Frontend #1, QA |
| LBX3 | Published options, default, eligibility, effect per field | Backend, Frontend #1 |
| LBX4 | Field and list named; expanded state reported, not asserted | Frontend #1, UI/UX |
| LBX5 | Active apart from selected; browsing never commits | Frontend #1, QA |
| LBX6 | Ineligible option present with reason; announced groups | Frontend #2, QA |
| LBX7 | Empty, loading, failed lists in distinct words | Frontend #2, UI/UX |
| LBX8 | One keyboard model: paging, type-ahead, declared ends | Frontend #2, QA |
| LBX9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LBX10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next settings, wizard, toolbar, palette,
or closed-list surface change so option meaning, eligibility,
and active-versus-selected apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
