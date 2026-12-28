# Multi-select process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (many-of-many choice anatomy,
selection presentation, eligibility text, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`, and every
settings, wizard, toolbar, and dialog surface that asks the
operator to pick any number of values from a published set —
including none and including all. This document governs how
the set is published, how selection, pre-selection, and
ineligibility are stated, how select-all and clear behave,
how a partial outcome is reported, and how the choice is
applied, in FA/RTL and EN/LTR, both themes, forced-colors,
narrow width, and zoom. It changes no option meaning,
default, cap, or endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Multi-select anatomy, selection text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Multi-select component, cores pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option set, meaning, cap, eligibility, effect | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
set itself — which values exist, what each means, which are
eligible and why not, any minimum or maximum count, in what
order, and what applying the selection does to each member.
UI/UX states how that truth is presented. Presentation never
invents an option, a cap, an eligibility rule, or an effect,
never pre-selects beyond a published rule, and never lets a
many-of-many choice quietly become a bulk action. A design
token is never a credential token; server and
credential-token matters stay with DevOps.

## 2. Many-of-many surfaces on merged `dev` today

No multi-select component ships, and the native many-of-many
element does not exist in the panel at all: `multiple` on a
select, `aria-multiselectable`, and `selectedOptions` appear
nowhere in the ten panel files read, and there is no
select-all or clear-all control anywhere — the only
`select-all` in the codebase is the CSS `user-select:all`
utility on copyable text (`index.html:1329`). Choosing many
is therefore improvised from parts built for other jobs.
The one true many-of-many picker is the cores install
dialog: a checkbox row per agent with name, role, state, and
version (`app.js:13060`), a live "{n} of {m} agents selected"
count that arms and labels the Install button
(`app.js:13074-13082`), and a confirmation naming every
target before the parallel install runs (`app.js:13092-13096`)
— the strongest selection pattern in the panel, built for
exactly one surface. Everywhere else, many-of-many is a
checkbox group that is really several independent settings
wearing one silhouette — performance toggles
(`index.html:2621-2688`), alert channels
(`index.html:3329-3332`), pool-member flags
(`app.js:11901-11902`) — or a single-pick select pressed into
membership duty one server at a time (`app.js:11121`,
`11879`), or a comma-joined string the operator must
punctuate correctly. Nothing on any surface says which of
these grammars governs it.

Eligibility is stated once, in the weakest channel. The
cores picker is the only surface that keeps an ineligible
member present: an agent that may not install fresh gets a
disabled checkbox (`app.js:13058-13060`) — but the reason,
"Fresh installation is restricted", lives only in a hover
`title`, unreachable by touch and unannounced to assistive
technology, and the count's denominator is every agent
(`app.js:13038`), including the blocked ones, so "{n} of {m}"
can never reach m and nothing says why. Elsewhere
eligibility is omission: the add-server list silently
excludes servers already in the pool (`app.js:11120-11122`),
so ineligible and nonexistent are indistinguishable and no
reason is ever stated. No surface publishes a minimum or
maximum count; the cores picker enforces only "at least one"
by disabling Install at zero (`app.js:13079`), without ever
saying so in words.

Pre-selection is a side effect of how the operator arrived.
Opening the cores picker from the outdated or installed
filter pre-checks every installed agent with an update
available (`app.js:13039`, `13060`); opening it from any
other filter pre-checks nobody. The dialog never states that
a rule selected these agents, which rule it was, or that the
operator may clear them — a selection the operator did not
make presents itself as the operator's own. The update-all
path goes further: it acts on every stale agent with no
picker, no count, and no confirmation at all
(`app.js:13110-13122`), while the picker's own bulk install
confirms its targets by name — two bulk paths for the same
operation, one gated and one not.

The outcome is reported as one sentence for many results.
The picker installs in parallel and settles all
(`app.js:13099-13100`), which is honest engineering, but a
partial failure collapses into a single error toast joining
the raw failure messages (`app.js:13101`), the dialog closes
regardless (`app.js:13103-13104`), and no surface states
which agents succeeded, which failed, or that retrying means
re-selecting from scratch. Success is likewise one toast
with a count (`app.js:13102`). The checkbox geometry is the
shared 18px native box; the picker row is a grid label with
padding but no declared minimum height (`enterprise.css:2060`),
so the touch target is whatever the content makes it.
`forced-colors` appears nowhere in the ten panel files read,
so checked, disabled, and pre-selected are unproven in that
mode, and no selection state anywhere is carried by words
beside the box.

## 3. The multi-select contract

One many-of-many family with named variants — checkbox-group
multi-select, listbox multi-select, and picker-dialog
multi-select — built once and consumed by settings, wizards,
toolbars, and dialogs. A multi-select declares its option
source, its eligibility rule, its count bounds, its
pre-selection rule, and its immediacy; it does not write its
own count grammar, select-all behaviour, or partial-outcome
report. The variant is a presentation contract over one
Backend-published set: the same set asked as a picker dialog
on one surface, a single-pick select repeated per member on
another, and a comma string on a third is a defect, not a
variant. The checkbox group is the default where the set is
short enough to show; a listbox variant implements the full
keyboard model with `aria-multiselectable` and
`aria-selected` stated honestly; a picker dialog is for sets
whose members carry state the operator must read before
choosing, as the cores picker proves.

The group is named in markup, not by proximity: a visible
group label wired with `fieldset`/`legend` or
`aria-labelledby`, in the single copy system, stating what
is being chosen and, where Backend publishes bounds, the
minimum and maximum count before the first pick. Each
member's label names the value and, where Backend publishes
a consequence, states it beside the member — never only
after applying. An ineligible member stays in the set,
disabled, with its reason stated in words beside the member,
reachable by keyboard, touch, and assistive technology —
never only in a hover `title`, never omitted so that
ineligibility reads as nonexistence, and never selectable
into an error. The count is stated as selected of eligible,
with ineligible members counted and named separately, so
the denominator is always reachable and a shortfall always
explained.

Select-all and clear are named controls with a stated scope:
all eligible members, all members matching the current
filter, or all members in the set are three different
sentences, and the control says which one it performs.
Select-all never selects an ineligible member, never
exceeds a published maximum without saying so in words, and
its state — none, some, all — is carried by words and the
mixed state, never by tint alone. Clear returns the
selection to none or to the published default, and says
which. Pre-selection is a published rule, stated on the
surface in words — which members were selected, by what
rule, and that the operator may change them — never a
silent consequence of the filter the operator arrived from.
A selection the operator did not make never presents itself
as the operator's own, and no path applies a set-wide action
without the same confirmation, naming the targets, that the
picker path requires.

Immediacy is declared on the surface, in words, before the
first pick: filters this view, applies immediately per
member, applies on save, or arms an action. An action
multi-select confirms its targets by name and count before
executing, with focus on Cancel where the action is
destructive or hard to reverse. The outcome of a many-member
action is reported per member: which succeeded, which
failed and why in mapped words, and what remains selected
for retry — never one toast joining raw Backend messages,
never a dialog that closes over an unreported partial
failure. Geometry meets the 32px fine-pointer and 44px
touch floors on the whole member row; long member text
truncates only with the full text reachable and announced in
full; and the set never scrolls the page sideways or hides
its group label at the acceptance widths 1440, 1024, 768,
and 375 or at 200% zoom. State — selected, pre-selected,
ineligible, mixed, unsaved — survives in forced-colors
system colours with words, not colour alone.

## 4. States on the multi-select surface

The five states reach the set honestly. Empty states which
emptiness it is — no members exist yet, none eligible, set
not yet loaded, or none selected where Backend allows none —
each with its own copy and, where one exists, its next
action. Loading of the set reserves the surface's geometry
and disables selection honestly rather than accepting picks
against unread state. Error names the set and the failed
rule — set failed to load, count below the published
minimum or above the maximum, apply refused — beside the
group through the shared field-error path, with the
operator's selection preserved for correction and no raw
Backend text. Partial outcomes — some members applied and
some refused, a pre-selected member since become ineligible,
a selected member vanished from the set — are named as the
partial states they are, with what remains stated and the
surviving selection kept for retry. State text comes from
the single copy system in section 7; a multi-select is never
a second wording for a state.

## 5. What this process forbids

- A section-local many-of-many dialect beside the shared
  family; the same set as a picker dialog, a repeated
  single-pick select, and a comma string on different
  surfaces.
- An ineligible member omitted, or disabled with its reason
  only in a hover `title`; a count denominator that includes
  members who can never be selected, unexplained.
- Select-all or clear without its scope stated in words;
  select-all that selects ineligible members or silently
  stops at a cap; a mixed state carried by tint alone.
- Pre-selection by arrival path, unstated; a selection the
  operator did not make presented as the operator's own.
- A set-wide action path without the confirmation naming
  its targets that the picker path requires.
- A partial outcome collapsed into one toast of raw Backend
  messages, or a surface that closes over unreported
  failures with the selection discarded.
- Count bounds enforced only by a disabled button, never
  stated in words before the first pick.
- A listbox variant without the full keyboard model —
  arrows, Home/End, Space to toggle, Escape — or selection
  carried by colour alone.

## 6. Acceptance evidence

A multi-select change is accepted on evidence, not on one
happy pick: every variant proving its group name in markup
and each member's consequence reachable before selection;
the same set on two surfaces proving one grammar from one
declaration; eligibility proving an ineligible member
present, disabled, and its reason reachable by keyboard,
touch, and assistive technology, with the count denominator
reachable; select-all and clear proving their stated scope,
never selecting the ineligible, and the mixed state in
words; pre-selection proving its rule stated on the surface
and clearable; immediacy proving itself per surface, action
confirming targets by name with focus on Cancel where
destructive, and no ungated set-wide path beside a gated
one; a forced partial failure proving per-member results in
mapped words with the surviving selection kept for retry;
empty, loading, and failed sets proving distinct sentences
and no raw Backend text; keyboard only at the 32px/44px
floors, listbox arrows in FA/RTL and EN/LTR with Home/End
and Escape; both themes, every accent preset, and
forced-colors with selected, mixed, and ineligible readable
in words; and the acceptance widths and 200% zoom with no
group label hidden and no page sideways scroll. Green CI
alone is not acceptance, and no tally moves without merged
evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Group names, member text, count sentences, select-all scope,
  pre-selection rules, and eligibility reasons are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A multi-select inside that drawer or a
  picker dialog keeps this contract at that width, with its
  group name, count, and eligibility reasons intact; until
  the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A many-member
  action confirmed through a dialog whose danger action
  takes initial focus, or an applying set whose pending state
  nobody can announce, inherits both wounds and is not
  accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so this process governs selection presentation
  only and introduces no new bulk action; the one existing
  many-member install path is recorded as evidence, not
  extended, and member order is Backend truth, never
  re-sorted in presentation. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so a member's state
  is aged or forgiven only on published evidence, never from
  how long the set has been on screen.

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
one number score. A multi-select change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one multi-select family with named variants,
C3 group named in markup, member consequence before pick,
C4 eligibility and count bounds stated in words,
C5 select-all/clear scope and pre-selection rule stated,
C6 partial outcome reported per member, selection kept,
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
the only pass; the one-family, naming, eligibility,
select-all, and partial-outcome checks are partial because
no multi-select component ships and the native many-of-many
element does not exist in the panel — no `multiple` select,
no `aria-multiselectable`, no select-all or clear-all
control anywhere — so choosing many is improvised: one true
picker dialog for cores install with a live selected-of-total
count and a confirmation naming every target, checkbox
groups that are really independent settings, single-pick
selects pressed into membership duty one member at a time,
and comma strings, while eligibility is stated once and
only in a hover `title` on a disabled checkbox whose count
denominator includes the blocked members and can never be
reached, and omitted everywhere else, pre-selection is a
silent side effect of the filter the operator arrived from,
the update-all path acts on the whole stale set with no
picker, count, or confirmation beside the gated picker path,
and a partial failure collapses into one toast of raw
Backend messages as the dialog closes and discards the
selection, while real strengths exist locally: the cores
picker proves the member row with state, the live count
arming the action, and target-naming confirmation, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| MSL1 | Manager verdict adopting this multi-select process | Manager, UI/UX |
| MSL2 | One multi-select family: group, listbox, picker variants | Frontend #1, QA |
| MSL3 | Published set, bounds, eligibility, effect per surface | Backend, Frontend #1 |
| MSL4 | Group named in markup; consequence before pick | Frontend #1, UI/UX |
| MSL5 | Ineligible present with reason in words; honest count | Frontend #1, Backend |
| MSL6 | Select-all/clear scope stated; mixed state in words | Frontend #2, QA |
| MSL7 | Pre-selection rule stated and clearable; no ungated path | Frontend #2, UI/UX |
| MSL8 | Partial outcome per member; selection kept for retry | Frontend #2, QA |
| MSL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| MSL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next picker, membership, settings-group,
or many-of-many surface change so selection meaning,
eligibility, and partial-outcome reporting apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
