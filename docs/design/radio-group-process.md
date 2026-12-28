# Radio group process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (one-of-many anatomy, group
naming, immediacy presentation, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`, and every settings,
wizard, and appearance surface that asks the operator to pick
exactly one of a named set. This document governs how a
one-of-many choice is grouped, named, selected by keyboard,
touch, and assistive technology, applied immediately or held
for a save, and reported, in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no option
meaning, default, or endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[component inventory](component-inventory.md),
[accessibility](accessibility-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[modal and dialog](modal-dialog-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Group anatomy, immediacy text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Radio component, settings pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option meaning, default, eligibility, effect | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each option means, which value is current, which is the
default, which options are eligible and why not, and what
selecting one does — immediately, on save, or only to the
view. UI/UX states how that truth is presented. Presentation
never invents an option, a default, or an effect, never makes
a deferred choice look applied or an immediate choice look
held, and never hides an ineligible option instead of naming
its reason. A design token is never a credential token;
server and credential-token matters stay with DevOps.

## 2. One-of-many surfaces on merged `dev` today

No radio component ships. One-of-many selection is carried by
four dialects, and no two declare the same contract. Native
radio inputs are the smallest: seven in total, in three
groups — Telegram route `wdRoute` (`index.html:2830`,
`2834`), backup schedule mode `wdSchedMode`
(`index.html:2896-2904`), and agent role `mtbRole` in the
add-agent wizard (`meshtabs.js:2446`, `2449`). None of the
three sits in a `fieldset` with a `legend`: the two watchdog
groups are named by a bare `<label>` with no `for` above a
`.wd-radio-group` div (`index.html:2827`, `2893`), and the
wizard group by a `.mtb-fl` span (`meshtabs.js:2444`), so the
group name reaches assistive technology by proximity, not by
markup. The only `fieldset` elements in the panel wrap
checkbox groups and setup fields (`index.html:2341`, `2617`,
`2684`), never a radio group. The native input itself is
18px with `accent-color` (`tokens.css:21`); on touch the
wrapping label reaches the 44px floor
(`base.css:193`) while the input stays 24px
(`base.css:194`), and on a fine pointer the option row has
no declared minimum height at all (`.wd-radio-opt`,
`index.html:814`). The wizard card variant hides its input
entirely — `position:absolute;opacity:0;pointer-events:none`
(`enterprise.css:2777`) — with no `:focus-within` rule
anywhere, so keyboard focus on the checked card is invisible
and selection is a border and tint class (`.on`,
`enterprise.css:2779`) maintained by script beside the real
checked state (`meshtabs.js:2518`).

Custom `role="radio"` groups are the second dialect, three
of them, each with a different keyboard model. The Matrix
family segment is the strongest pattern in the panel:
`role="radiogroup"` named by `aria-labelledby`
(`app.js:1964`), roving tabindex, and Arrow/Home/End handled
with focus following selection (`app.js:1933-1942`,
`1983-1990`) — but it declares `dir="ltr"` on the group, so
its arrow direction is fixed rather than following the
operator's language. The accent grid (`index.html:3377`,
`app.js:9081`) has the opposite strengths: its arrow handler
is RTL-aware (`app.js:9087-9092`) but there is no roving
tabindex and no Home/End, every swatch is its own Tab stop,
and each selection re-renders the grid's `innerHTML` and
re-focuses by query. The GRE wrap tiles
(`index.html:2018-2037`) declare `radiogroup` and
`aria-checked` honestly and separate the picked tile (`.sel`)
from the currently active wrap (`.cur` with an "Active"
badge, `enterprise.css:960-968`, `app.js:6203-6218`) — the
panel's best selected-versus-current distinction — but they
have no keyboard handler and no roving tabindex at all, so
four tiles are four Tab stops and arrow keys do nothing, and
the whole group is disabled without a stated reason when no
GRE interface exists (`app.js:6214`).

The third dialect announces one-of-many as independent
toggles. Segmented groups built on `.qs-seg` with
`role="group"` and `aria-pressed` carry server role, tunnel
engine, GRE wrap on/off, address family, table density, log
service, and the dashboard traffic range 24H/7D/30D
(`index.html:1653-1655`, `204-210`, `2304-2335`, `2544`,
`3379-3382`), so assistive technology hears pressed and
unpressed buttons where behaviour is exactly one of a set,
each segment is a separate Tab stop, and no arrow-key model
exists. The fourth dialect is class-only selection — `.on`
and `.sel` styling with no checked state in markup at all —
which the wizard cards and several chip rows already show.
`forced-colors` appears nowhere in the ten panel files read,
so every selected treatment above — tint, border, shadow,
accent dot — is unproven in that mode, and the native
checked dot is the only selection cue that survives it by
construction.

Immediacy is three contracts wearing one silhouette, and no
group says which one governs it. The accent grid and table
density apply on selection and persist to `localStorage`
(`app.js:9073-9077`, `9405-9412`), with storage failure
swallowed into a session-only choice and no announcement.
The watchdog route and schedule, the wizard role, the Matrix
family, and the GRE pick are deferred: selection only
reveals dependent fields (`app.js:7846-7851`,
`7907-7916`) or arms a Switch/Apply button
(`app.js:6217`), and nothing on the group states that a save
is still owed — the markup even hardcodes `checked` on
Direct and Disabled (`index.html:2830`, `2896`), so before
the saved state loads, the group asserts a current value it
has not read. The traffic range is view-only and resets on
reload. An operator cannot tell from the control whether
picking an option changed the server, changed this device,
changed only the chart, or changed nothing yet. Real
strengths exist locally: native groups get arrow-key
selection from the browser for free, the Matrix segment
proves roving tabindex with Home/End, the accent handler
proves RTL-aware arrows, the GRE tiles prove
selected-versus-active in words, and dependent-field reveal
on selection is consistent where it exists.

## 3. The radio group contract

One one-of-many family with named variants — native radio
group, card radio group, tile radio group, and segmented
radio group — built once and consumed by settings, wizards,
appearance, and section toolbars. A group declares its
options, its current value, its immediacy, and its
eligibility rule; it does not write its own checked grammar,
keyboard model, or selected styling. The variant is a
presentation contract over one Backend-published choice: the
same choice asked as native radios on one surface, pressed
buttons on another, and class-only cards on a third is a
defect, not a variant. `aria-pressed` never carries
one-of-many selection, and a class never carries it alone.

The group is named in markup, not by proximity: a `fieldset`
with a `legend`, or `role="radiogroup"` with
`aria-labelledby` pointing at the visible group label, in
the single copy system. Each option's label names the option
and, where Backend publishes a consequence, states it beside
the option — what it does, what it costs, what it requires —
before selection, not in a hint that appears only after.
The current value is stated as current where it differs from
the picked value, following the GRE tile pattern: selected
and active are two words, never one tint doing both jobs,
and a group whose saved state has not loaded yet shows a
loading state, never a hardcoded `checked` guess. A default
is labelled as the default where Backend publishes one; no
option is presented as recommended without that publication.

Immediacy is declared on the group, in words, before the
first selection: applies immediately, applies on save, or
changes only this view. An immediate group states its
persistence — this device, this account, the server — and a
storage failure is announced as session-only, never
swallowed. A deferred group keeps its unsaved state visible
from the first change until save or discard, its save action
names the group it saves, and leaving with an unsaved pick
follows the one unsaved-changes rule, never silent loss. A
view-only group states that it changes nothing beyond the
view and whether it survives reload. Selection that reveals
dependent fields moves no focus, announces the reveal, and
never discards values already entered in the fields it hides
without stating so. Where selecting an option is
destructive or disconnects something, the confirmation sits
on the apply action with focus on Cancel, never on the
option click that merely picks it.

The keyboard model is one model: the group is a single Tab
stop landing on the checked option, Arrow keys move and
select together with direction following the operator's
language — inline-end advances in FA/RTL and EN/LTR alike —
Home and End reach the ends, and Space selects the focused
option where focus and selection are ever separated. Native
inputs keep the browser's model and are never given a
second one; custom groups implement the same model with
roving tabindex and `aria-checked`, and re-rendering a group
never drops focus to the page. An ineligible option stays
visible and reachable, states its reason in words beside it,
and is announced as unavailable with that reason — never
removed, never greyed without explanation, and never
selectable into an error. Geometry meets the 32px
fine-pointer and 44px touch floors on the whole option row,
not only its dot; the checked cue is a word, shape, or
native dot first and colour third; focus is visible on card
and tile variants through the card itself; and the group
never scrolls the page sideways or hides an option at the
acceptance widths 1440, 1024, 768, and 375 or at 200% zoom.
State — checked, current, default, ineligible, unsaved —
survives in forced-colors system colours with words, not
colour alone.

## 4. States on the radio surface

The five states reach the group honestly. Empty states which
emptiness it is — no option eligible, current value not yet
loaded, or no value chosen where Backend allows none — each
with its own copy, never a pre-checked guess doing that work.
Loading of the current value reserves the group's geometry
and disables selection honestly rather than accepting a pick
against unread state. Error names the group and the failed
rule — ineligible pick, save rejected, storage blocked —
under the group through the shared field-error path, with
the operator's pick preserved for correction. Partial
outcomes — picked but not saved, saved on this device but
not the server, applied to one side of a pair — are named
as the partial states they are, with what remains stated.
State text comes from the single copy system in section 7;
a radio group is never a second wording for a state.

## 5. What this process forbids

- A section-local one-of-many dialect beside the shared
  family; the same choice as native radios, pressed buttons,
  and class-only cards on different surfaces.
- `aria-pressed` or a styling class carrying one-of-many
  selection; a group named only by a nearby label with no
  `fieldset`/`legend` or `aria-labelledby` wiring.
- A hardcoded `checked` or `aria-checked="true"` asserted
  before the saved state is read.
- Immediacy left to discovery: an immediate, deferred, or
  view-only group that does not say which it is, or a
  deferred pick with no visible unsaved state.
- A custom group with a Tab stop per option, no arrow model,
  arrows fixed against the operator's language, or a
  re-render that drops focus.
- A hidden radio input with no visible focus on its card;
  selection carried by tint, border, or shadow alone.
- An ineligible option removed or greyed without its reason
  in words; a destructive confirmation on the pick instead
  of the apply, or with focus on the danger action.
- Storage failure swallowed silently; dependent fields
  hidden with entered values discarded and nothing said.

## 6. Acceptance evidence

A radio change is accepted on evidence, not on one happy
click: every variant proving its group name in markup and
each option's consequence beside it; the same choice on two
surfaces proving one grammar from one declaration; keyboard
only — one Tab stop, arrows in FA/RTL and EN/LTR, Home/End,
focus visible on card and tile — at the 32px/44px floors;
immediacy proving itself per group, immediate applying and
persisting with storage failure announced, deferred showing
unsaved state until save and surviving a leave attempt,
view-only changing nothing beyond the view; selected versus
current proving two words where they differ, and a group
before load proving it asserts no value; an ineligible
option proving its reason reachable by keyboard, touch, and
assistive technology; dependent-field reveal proving focus
kept and entered values preserved; both themes, every
accent preset, and forced-colors with checked, current, and
ineligible readable in words; and the acceptance widths and
200% zoom with no option hidden and no page sideways scroll.
Green CI alone is not acceptance, and no tally moves without
merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Group names, option labels, immediacy sentences, and
  eligibility reasons are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A radio group inside that drawer or a
  confirmation dialog keeps this contract at that width, with
  its group name, immediacy, and unsaved state intact; until
  the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A destructive
  apply confirmed through a dialog whose danger action takes
  initial focus, or a save state nobody can announce,
  inherits both wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk selection is dressed as a radio group and
  option order is Backend truth, never re-sorted in
  presentation. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so a current value is aged or
  forgiven only on published evidence, never from how long
  the group has been on screen.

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
one number score. A radio change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one radio family with named variants,
C3 group named in markup, option consequence beside option,
C4 immediacy declared: immediate, deferred, or view-only,
C5 one keyboard model, one Tab stop, direction-aware arrows,
C6 selected, current, and ineligible stated in words,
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
the only pass; the one-family, group-naming, immediacy,
keyboard, and stated-state checks are partial because no
radio component ships and one-of-many today is four dialects
— seven native inputs in three groups with no
`fieldset`/`legend` among them, three custom radiogroups
with three keyboard models (Matrix roving with Home/End but
`dir="ltr"` fixed, accent RTL-aware arrows but a Tab stop
per swatch and an `innerHTML` re-render, GRE tiles with
honest selected-versus-active words but no arrow model at
all), segmented `aria-pressed` groups announcing exactly-one
as independent toggles, and class-only card selection whose
hidden input shows no focus — while immediacy is nowhere
declared: accent and density apply and persist with storage
failure swallowed, watchdog, wizard, Matrix, and GRE picks
wait for a save nothing on the group announces, the traffic
range is view-only, and hardcoded `checked` asserts Direct
and Disabled before saved state loads, while real strengths
exist locally: native arrow selection from the browser,
Matrix roving tabindex, accent RTL-aware arrows, GRE
selected-versus-current in words, and consistent
dependent-field reveal, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RAD1 | Manager verdict adopting this radio group process | Manager, UI/UX |
| RAD2 | One radio family: native, card, tile, segmented variants | Frontend #1, QA |
| RAD3 | Published options, default, eligibility, effect per group | Backend, Frontend #1 |
| RAD4 | Group named in markup; consequence beside each option | Frontend #1, UI/UX |
| RAD5 | Immediacy declared; unsaved and storage-failure states | Frontend #1, Backend |
| RAD6 | One keyboard model: one Tab stop, direction-aware arrows | Frontend #2, QA |
| RAD7 | Selected, current, ineligible in words; no pre-load guess | Frontend #2, UI/UX |
| RAD8 | Visible card focus; checked cue survives forced-colors | Frontend #2, QA |
| RAD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RAD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next settings, wizard, appearance, or
one-of-many surface change so group naming, immediacy, and
keyboard semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
