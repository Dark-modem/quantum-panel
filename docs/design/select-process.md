# Select process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (closed-list choice anatomy,
option presentation, immediacy text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`, and every settings,
wizard, toolbar, and dialog surface that asks the operator to
pick one value from a closed list too long or too quiet for a
radio group. This document governs how the options are
published, labelled, grouped, made eligible or ineligible,
applied immediately or held for a save, refreshed when the
underlying list changes, and reported, in FA/RTL and EN/LTR,
both themes, forced-colors, narrow width, and zoom. It
changes no option meaning, default, or endpoint, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Select anatomy, immediacy text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Select component, settings pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option set, meaning, default, eligibility, effect | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
option set itself — which values exist, what each means, which
is current, which is the default, which are eligible and why
not, in what order, and what picking one does: immediately,
on save, only to the view, or as an action. UI/UX states how
that truth is presented. Presentation never invents an option,
a default, an eligibility rule, or an effect, never drops an
ineligible option instead of naming its reason, and never
lets a closed list quietly become a command. A design token
is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Closed-list surfaces on merged `dev` today

No select component ships. The native element is everywhere
and governed nowhere: 63 `<select` occurrences across the six
markup and script files read — 29 in `index.html`, 20 in
`app.js`, 6 in `mesh.js`, 3 each in `meshtabs.js` and
`wizard.js`, 2 in `topology.js` — each declaring its own
label grammar, option source, and immediacy. A named class
exists on paper only: `.quantum-select` is defined beside
`.quantum-input` in the token layer (`tokens.css:346`,
`361`) and used by zero elements in any file read, so every
select borrows the text-input skin (`.quantum-input`,
`tokens.css:346-356`) or a local one — `.ctun-sel` with its
own padding, weight, and 170px cap (`enterprise.css:2583`),
`.cl-sel` at 32px height (`enterprise.css:592`), bare
unclassed selects in the artifact dialog and the legacy mesh
page (`app.js:13851-13875`, `mesh.js:1433`, `1974-1975`).
Only one surface removes the native appearance at all — the
topology status filter, `appearance:none` with a filter icon
in place of a chevron (`enterprise.css:1703`,
`index.html:1696-1697`) — so the closed control's affordance
is the operating system's everywhere except where it is a
funnel.

Labelling is real but uneven. Some selects sit in the shared
`.fg` group with a wired `<label for>` (`index.html:2552`,
`2558`, `3312-3313`); the toolbar filters and several
injected selects carry only an `aria-label`, invisible to a
sighted operator (`index.html:1697`, `1705`, `1711`,
`3241`, `3252`, `3280`; `app.js:11121`, `11124`); injected
form selects are named by a `.qs-label` with no `for`
(`app.js:6653-6654`, `6781-6782`), so the name reaches
assistive technology by proximity, not markup; and the wizard
slot selects and the legacy datacenter select have no name at
all (`wizard.js:398`, `538-540`; `mesh.js:1588`). No select
anywhere uses `optgroup`, so a long list is never grouped,
and no option anywhere is `disabled`: eligibility is
expressed by omission — the add-server list simply excludes
servers already in the pool (`app.js:11120-11122`) — so an
operator cannot tell an ineligible value from a nonexistent
one, and no reason is ever stated.

Immediacy is four contracts wearing one silhouette, and no
select says which one governs it. Toolbar and log filters
apply to the view on change (`app.js:4724`). The pool mode
select patches the server on change (`app.js:11124`,
`11152-11153`), beside a 32px height below the touch floor.
The add-server and add-to-pool selects are not choices at
all but commands: picking a value immediately mutates
membership (`app.js:11121`, `11879`, `11921`), with the empty
option as a placeholder prompt ("Add a foreign server…") —
a destructive-adjacent action with no confirmation, no
pending state on the control, and no way to browse the list
without committing, since a native select fires `change` on
keyboard selection in several browsers. The remaining form
selects are deferred and read only on save, with nothing on
the field stating that a save is still owed. An operator
cannot tell from the control whether picking a value
filtered a list, reconfigured a pool, added a server, or
changed nothing yet.

The option list itself is rebuilt locally, with local
honesty. Strengths exist: the history link select preserves
the current value across a refill when it still exists
(`app.js:5487-5489`), and the transport select keeps the
operator's pick within an engine family and falls back to a
named default across families (`app.js:4014-4024`). But the
empty option means four different things — "All levels"
(`index.html:2553`), "Off: tunnel health only"
(`index.html:3986`), a loading placeholder that is also the
only content before data arrives (`index.html:3241`), and a
bare em dash (`app.js:13962`, `14016`, `14095`) — and one
failure path writes the raw Backend error message as the
sole option (`app.js:5243`), so the closed control displays
an unmapped server string as if it were a value. The one
custom listbox, the topology country dropdown, is the
strongest closed-list pattern in the panel — trigger button
with `aria-haspopup="listbox"`, `aria-expanded`,
`aria-activedescendant`, Arrow/Home/End/Escape handling,
focus kept on the trigger (`topology.js:462-570`) — built
because the native popup overflows the dialog and shows no
flags, and used for exactly one field. `forced-colors`
appears nowhere in the ten panel files read, so every local
skin above is unproven in that mode, and the native popup's
own colours are the operating system's, outside both themes.

## 3. The select contract

One closed-list family with named variants — native select,
custom listbox select, toolbar filter select, and action
select — built once and consumed by settings, wizards,
toolbars, and dialogs. A select declares its option source,
its current value, its immediacy, and its eligibility rule;
it does not write its own label grammar, empty-option
meaning, or refill behaviour. The variant is a presentation
contract over one Backend-published list: the same list
asked as a native select on one surface, a custom listbox on
another, and an unlabelled bare element on a third is a
defect, not a variant. The native element is the default;
a custom listbox is justified only where the native popup
cannot carry required content — flags, grouping with
consequences, in-dialog containment — and then it implements
the full keyboard and announcement model the country
dropdown proves, never a mouse-only imitation.

The field is named in markup, not by proximity: a visible
label wired with `for`, or `aria-labelledby` pointing at the
visible label, in the single copy system. An `aria-label`
alone is permitted only where a visible label would repeat
an adjacent heading, and then the visible context still
names the choice in words. Each option's text names the
value and, where Backend publishes a consequence, states it
in the option or in a hint wired to the field — never only
after selection. Options are grouped with `optgroup` or the
listbox equivalent where Backend publishes groups, in
Backend order, never re-sorted in presentation. An
ineligible option stays in the list, disabled, with its
reason stated in words reachable without opening the list —
never omitted so that ineligibility reads as nonexistence,
and never selectable into an error. A default is labelled
as the default where Backend publishes one; no option is
presented as recommended without that publication.

The empty option has one meaning per field, stated in its
text: no filter, off, none chosen, or not yet loaded are
four sentences, not one dash. A field whose list has not
loaded shows a loading state in words and is disabled
honestly rather than accepting a pick against unread state;
a field whose list failed to load shows the mapped error
beside the field with a retry, never the raw Backend string
as an option. When the underlying list changes — a server
added, a core installed, a link removed — the refill
preserves the operator's current value where it still
exists, and where it no longer exists says so in words and
falls back to the published default or to none, never
silently to the first option. A background refresh never
rebuilds the list under an open popup or a focused control
without preserving focus and value.

Immediacy is declared on the field, in words, before the
first pick: filters this view, applies immediately, applies
on save, or performs an action. An immediate select states
its persistence and shows its pending and failure states on
the control, with the previous value restored on failure. A
deferred select keeps its unsaved state visible from the
first change until save or discard, inside the one
unsaved-changes rule. An action select — pick-to-mutate —
is the exception, not a convenience: it is named as an
action, its placeholder states the action and its scope,
browsing the list with keyboard or touch never commits, and
where the mutation is destructive or hard to reverse the
pick arms a confirmation with focus on Cancel instead of
executing. Geometry meets the 32px fine-pointer and 44px
touch floors on the closed control; the chevron or affordance
is never the only cue that the field opens; long option text
truncates in the closed control only with the full text
reachable in the open list and announced in full; and the
field never scrolls the page sideways or hides its label at
the acceptance widths 1440, 1024, 768, and 375 or at 200%
zoom. State — current, default, ineligible, unsaved,
loading — survives in forced-colors system colours with
words, not colour alone.

## 4. States on the select surface

The five states reach the field honestly. Empty states which
emptiness it is — no options exist yet, none eligible, list
not yet loaded, or none chosen where Backend allows none —
each with its own copy and, where one exists, its next
action, never a dash doing that work. Loading of the option
list reserves the field's geometry and disables selection
honestly. Error names the field and the failed rule — list
failed to load, pick rejected, save refused — beside the
field through the shared field-error path, with the
operator's pick preserved for correction and no raw Backend
text as an option or a message. Partial outcomes — picked
but not saved, applied to one side of a pair, current value
no longer in the list — are named as the partial states they
are, with what remains stated. State text comes from the
single copy system in section 7; a select is never a second
wording for a state.

## 5. What this process forbids

- A section-local closed-list dialect beside the shared
  family; the same list as a native select, a custom
  listbox, and an unlabelled bare element on different
  surfaces, or a named class defined and never used.
- A field named only by proximity or by an invisible
  `aria-label` where no visible context names the choice.
- An ineligible option omitted or disabled without its
  reason in words; option order re-sorted in presentation.
- One empty option meaning all, off, loading, and none on
  different fields; a loading placeholder selectable as a
  value; a raw Backend error string rendered as an option.
- Immediacy left to discovery: a filter, immediate,
  deferred, or action select that does not say which it is,
  or a deferred pick with no visible unsaved state.
- Pick-to-mutate without the action named, browsing that
  commits on keyboard selection, or a destructive mutation
  executed by the pick instead of armed behind a
  confirmation with focus on Cancel.
- A refill that drops the operator's value silently, falls
  back to the first option unnamed, or rebuilds the list
  under focus or an open popup.
- A custom listbox without the full keyboard model —
  arrows, Home/End, Escape, type-ahead where the list is
  long — or selection carried by tint alone.

## 6. Acceptance evidence

A select change is accepted on evidence, not on one happy
pick: every variant proving its field name in markup and
each option's consequence reachable before selection; the
same list on two surfaces proving one grammar from one
declaration; eligibility proving an ineligible option
present, disabled, and its reason reachable by keyboard,
touch, and assistive technology; immediacy proving itself
per field, filter changing only the view, immediate applying
with pending shown and failure restoring the previous value,
deferred showing unsaved state until save, action browsing
without committing and confirming where destructive; refill
proving value and focus preserved, and a vanished value
named with its fallback stated; empty, loading, and failed
lists proving four distinct sentences and no raw Backend
text; keyboard only at the 32px/44px floors, custom listbox
arrows in FA/RTL and EN/LTR with Home/End and Escape; both
themes, every accent preset, and forced-colors with current,
default, and ineligible readable in words; and the
acceptance widths and 200% zoom with no label hidden and no
page sideways scroll. Green CI alone is not acceptance, and
no tally moves without merged evidence re-measured on its
own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Field names, option text, empty-option sentences, immediacy
  sentences, and eligibility reasons are copy and follow the
  same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A select inside that drawer or a
  confirmation dialog keeps this contract at that width, with
  its field name, immediacy, and unsaved state intact, and a
  custom listbox stays inside the surface it opens from; until
  the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. An action select
  confirmed through a dialog whose danger action takes
  initial focus, or an immediate select whose pending state
  nobody can announce, inherits both wounds and is not
  accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk assignment is dressed as a select and
  option order is Backend truth, never re-sorted in
  presentation. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so a current value is aged or
  forgiven only on published evidence, never from how long
  the list has been on screen.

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
one number score. A select change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one select family with named variants,
C3 field named in markup, option consequence before pick,
C4 immediacy declared: filter, immediate, deferred, action,
C5 eligibility and empty-option meaning stated in words,
C6 refill preserves value and focus, vanished value named,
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
the only pass; the one-family, naming, immediacy,
eligibility, and refill checks are partial because no select
component ships and the closed list today is 63 native
elements in local skins — a `.quantum-select` class defined
and used by zero elements, `.ctun-sel` and `.cl-sel` local
grammars, bare unclassed selects, and one `appearance:none`
filter whose affordance is a funnel — named by wired label,
invisible `aria-label`, unwired `.qs-label`, or nothing,
with no `optgroup` anywhere and no disabled option anywhere,
so eligibility is omission and no reason is ever stated,
while immediacy is nowhere declared: filters change the
view, pool mode patches the server at 32px, add-server
selects mutate membership on pick with browsing able to
commit, and deferred form selects wait for a save nothing
on the field announces, the empty option means all, off,
loading, and a bare dash on different fields, and one
failure path renders the raw Backend error as the sole
option, while real strengths exist locally: the country
listbox proves the full custom keyboard model, the history
and transport refills prove value preservation with a named
fallback, and wired `.fg` labels prove the naming pattern,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SLT1 | Manager verdict adopting this select process | Manager, UI/UX |
| SLT2 | One select family: native, listbox, filter, action variants | Frontend #1, QA |
| SLT3 | Published options, default, eligibility, effect per field | Backend, Frontend #1 |
| SLT4 | Field named in markup; consequence before pick | Frontend #1, UI/UX |
| SLT5 | Immediacy declared; action select named and gated | Frontend #1, Backend |
| SLT6 | Ineligible option present with reason; grouped lists | Frontend #2, QA |
| SLT7 | Empty, loading, failed lists in distinct words | Frontend #2, UI/UX |
| SLT8 | Refill preserves value and focus; vanished value named | Frontend #2, QA |
| SLT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SLT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next settings, wizard, toolbar, or
closed-list surface change so option meaning, eligibility,
and immediacy apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
