# Checkbox process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (checkbox anatomy, label and
group wording, immediacy presentation, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs how a binary choice the operator ticks —
an immediate setting, a deferred form field, a picker
selection, or an acknowledgement — is labelled, grouped,
saved, disabled, and reported, in FA/RTL and EN/LTR, both
themes, forced-colors, narrow width, and zoom. It changes
no setting meaning, eligibility, or endpoint, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Checkbox anatomy, immediacy wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Checkbox component, immediacy pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Setting meaning, effect, eligibility, default | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes what the tick means, whether it takes effect on
change or on save, what the unchecked state does, who is
eligible to change it, and what a rejection means. UI/UX
states how that truth is presented. Presentation never
invents an effect, a default, or an eligibility rule, never
lets one silhouette carry two save contracts silently, and
never decides immediacy per surface. A design token is
never a credential token; server and credential-token
matters stay with DevOps.

## 2. Checkbox surfaces on merged `dev` today

No checkbox component ships, and no switch ships either:
`role="switch"` appears nowhere in the ten panel files
read. What ships is 35 native checkboxes — 20 in
`index.html`, 13 in `app.js`, 1 each in `mesh.js` and
`topology.js` — sharing one 18px `accent-color` treatment
(`tokens.css:21`) and at least four different jobs with no
visible cue which contract governs. An immediate setting
saves on change: hub forwarding fires `clSettingsSave()` on
`onchange` (`index.html:2211`, `app.js:11417-11427`). A
deferred field waits for a save button elsewhere: the
alerts trio (`index.html:3329-3332`) is read only when Save
is pressed (`app.js:5521-5527`), and the performance
checkboxes (`index.html:2621-2688`) only mark the form
dirty (`app.js:5807`). A picker selection chooses targets
for a later action: the cores install rows
(`app.js:13060`). An acknowledgement gates a destructive
flow: "Swap this server anyway" (`app.js:6485`). The same
box, the same label row, four save contracts, and nothing
in the control itself says whether ticking it has already
changed the server, will change it on save, or merely
selects a row.

Immediacy, where it exists, is honest only by accident.
The hub-forward save announces "Saved" on success, but on
failure it toasts the raw Backend message
(`app.js:11425`) and the box the operator just flipped
stays flipped until a status reload happens to repaint it,
so the visible tick and the server truth can disagree with
only a transient toast between them. No immediate checkbox
has a pending or busy state of its own, none disables
itself while its save is in flight, and none states beside
the label that it applies immediately. The deferred fields
have the mirror problem: nothing beside the alerts or
performance boxes says the change is unsaved, so an
operator who ticks "Enable alerts" and navigates away has
been told nothing, in either direction. The one honest
immediacy cue in the panel is not a checkbox at all: the
log "Live" box (`index.html:2537`) at least names a
present-tense behaviour, and its effect is visible in the
surface it controls.

Grouping and labelling are local. Most boxes sit in a
wrapping label row (`.u-check-row`, `base.css:176`), some
in `.xr-check` rows with a 32px minimum height
(`enterprise.css:1107`), some as bare inputs beside a
separate label (the performance grid,
`index.html:2621-2688`), and one builder puts the label
above the box like a text field (`topology.js:2016`).
Related boxes — the alerts trio, the UDP/encryption/
compression set (`index.html:2365-2443`), the pool-member
flags (`app.js:11251`, `11901-11902`) — are grouped by
proximity only: `fieldset` and `legend` are effectively
absent, and `aria-describedby` appears six times in the
whole panel, so no checkbox hint or consequence sentence
is wired to its box. Several labels are hardcoded English
beside translated neighbours (`index.html:2211`, `3329`),
outside the single copy system. One box reveals dependent
options when ticked (`app.js:11244`) with no
`aria-expanded` or announcement of what appeared.

State vocabulary is binary only. `indeterminate` appears
nowhere in the ten files, so a partially selected group, a
mixed pool, or an unknown value has no presentation: it
renders as unchecked, which is a lie of the same shape as
unknown rendered as zero. Disabled exists once with a
reason, and the reason is hover-only: the blocked cores
picker row carries `disabled` plus a `title`
(`app.js:13060`), unreachable by keyboard and touch, while
the performance form disables its boxes on the Iran side
(`app.js:5944`) with no reason stated anywhere. Geometry
is uneven: the box is 18px, rising to 24px under
coarse-pointer or narrow width while its label row takes
the 44px touch floor (`base.css:192-194`) — a real
strength — but fine-pointer rows have no declared minimum
except where a local class adds one. `forced-colors`
appears nowhere in the ten panel files read, so the
checked, mixed, and disabled treatments are unproven
there, and the accent-coloured tick is the only state cue
beyond the native glyph.

## 3. The checkbox contract

One checkbox family with named variants — immediate
setting, deferred form field, picker selection, and
acknowledgement — built once and consumed by every
section. A checkbox declares its variant, label, group,
consequence, and eligibility; it does not write its own
save timing, disabled reason, or error sentence. The
variant is a presentation contract over one
Backend-published binary truth: the same setting ticked
immediately on one surface and deferred on another is a
defect, not a variant. One-of-many choice is never a
checkbox and never a toggle; it keeps radio semantics.

Immediacy is stated and honoured. An immediate setting
says beside its label, in the single copy system, that it
applies on change; ticking it starts a named pending state
on the box itself — busy announced, repeat flips prevented
or queued by a declared rule — and success is confirmed
in words, not only by the tick remaining. On failure the
box returns to the server truth and the failure is stated
inline beside the label with a mapped sentence; raw
Backend text is never the message, and a flipped box
never silently disagrees with the server. A deferred field
says it applies on save, the form's dirty state is visible
where the box is, and leaving with unsaved ticks warns
before discarding them. A picker selection states what
the selection is for, how many are selected, and that
nothing has happened yet. An acknowledgement states the
consequence it accepts in the label itself, and the gated
action stays disabled with its reason discoverable until
the box is ticked.

The label names the checked state and the consequence.
Every box has a visible, persistent, wired label stating
what checked means — "Forward a pool to another hub when
no foreign server here can serve it" is the shape to keep
— and where unchecked does something other than nothing,
the unchecked consequence is stated too. Related boxes
sit in a named group (`fieldset`/`legend` or the declared
equivalent) whose name is announced with each box, and a
hint or consequence sentence is wired with
`aria-describedby`, never left as nearby prose. Label,
hint, group name, and every state sentence come from the
single copy system; hardcoded English beside translated
text is a defect. A box that reveals dependent options
announces the reveal and names the relationship; hiding
options never silently discards values already entered
under them without stating so.

Unknown and mixed are states, not unchecked. Where
Backend publishes a mixed or partially applied value, the
box renders the indeterminate state with a word beside it
naming what is mixed; where the value has not loaded or
failed to load, the box shows a loading or unknown
presentation and is not operable as if it were off.
Unknown never renders as unchecked, and a background
refresh never flips a box under the operator's focus or
overwrites a tick being made; a value changed elsewhere
while the form is open is labelled with its Backend
timestamp rather than dressed as current.

Eligibility is discoverable without hover. A disabled box
states its reason in words reachable by keyboard, touch,
and assistive technology — beside the label or in the
wired description — never in `title` alone, and the
reason names the Backend-published condition that would
make it eligible. Disabled, busy-pending, and
not-yet-loaded are three separate announced states, never
one grey box. A dangerous flip — one that disables a
protection, drains a member, or accepts a destructive
consequence — keeps its consequence in the label and,
where the variant is immediate, confirms before applying
with focus on Cancel, never on the danger action.

Geometry and direction are declared, not local. One token
treatment for box, label row, group, hint, and error in
both themes and every accent preset; the label row meets
the 32px fine-pointer and 44px touch floors everywhere,
not only under coarse pointers, and the whole row is the
target. The box sits at the inline-start of its label in
FA/RTL and EN/LTR alike, technical values inside the
label are bidi-isolated, and the surface never scrolls
the page sideways at the acceptance widths 1440, 1024,
768, and 375 or at 200% zoom. State survives in
forced-colors system colours with words, not colour
alone: checked, unchecked, mixed, unknown, disabled, and
pending are each readable with colour removed, and the
focus indicator is never the only difference between
states.

## 4. States on the checkbox surface

The five states reach the checkbox honestly. Empty — no
value published yet — renders unknown, not unchecked, with
its own copy. Loading of the surrounding form reserves the
row's final geometry and never presents a default tick as
the server truth. Error after an immediate flip restores
the server value and names the failure inline; error after
a deferred save keeps the operator's ticks for correction
and marks the field that failed. A stale value — changed
elsewhere while the form is open — is labelled stale with
its Backend timestamp, and no stale threshold is invented
in presentation. Partial outcomes — a save where some
boxes applied and others were rejected, a picker where
some targets were ineligible — are labelled partial per
box, never collapsed into a clean success. State text
comes from the single copy system in section 7; a checkbox
is never a second wording for a state.

## 5. What this process forbids

- A section-local checkbox beside the shared family; one
  silhouette carrying immediate and deferred contracts
  with no stated difference.
- An immediate flip left standing after a failed save, or
  a failure reported only by a transient toast carrying
  raw Backend text.
- A deferred tick with no unsaved indication, discarded
  silently on navigation.
- Unknown or mixed rendered as unchecked; a background
  refresh flipping a box under focus.
- A disabled reason carried by `title` or hover alone;
  disabled, pending, and unloaded collapsed into one grey.
- A group of related boxes with no announced group name;
  a hint or consequence left as unwired nearby prose.
- Hardcoded label text outside the single copy system;
  a label naming neither the checked meaning nor the
  consequence.
- Checked, mixed, or disabled carried by colour or glyph
  alone; one-of-many choice dressed as checkboxes.

## 6. Acceptance evidence

A checkbox change is accepted on evidence, not on one
happy tick: every variant proving its visible wired label,
group name, consequence, and stated immediacy against the
Backend-published truth; the same setting on two surfaces
proving one variant, one label, and one save contract from
one declaration; an immediate flip proving pending
announced, success confirmed in words, and failure
restoring the server value with an inline mapped sentence;
a deferred form proving dirty state visible at the box and
a warning before discarding unsaved ticks; boundary values
— unknown before load, mixed from a partial group,
ineligible with its reason, dangerous flip with Cancel
focus — proving each state is named in words; keyboard-only
operation at the 32px/44px floors with the whole row as
target; FA/RTL proving box at inline-start and label
unreordered; both themes, every accent preset, and
forced-colors with every state readable in words; and the
acceptance widths and 200% zoom with no page sideways
scroll. Green CI alone is not acceptance, and no tally
moves without merged evidence re-measured on its own
denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Labels, group names, immediacy sentences, disabled reasons, and
  validation sentences are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A checkbox inside that drawer keeps this
  contract at drawer width, and closing the drawer with unsaved
  deferred ticks warns before discarding; until the drawer lands,
  the page drill-in is recorded debt, and this document claims no
  drawer exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A dangerous flip whose
  confirmation focuses the danger action, or an immediate save
  whose pending state nobody can announce, inherits both wounds
  and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk-selection checkbox column and no
  presentation-side reordering is introduced; picker selection
  stays the named flow selection it already is. No stale threshold
  is invented; D3/D12/Q1 require Backend/QA evidence, so no tick
  is aged or expired from presentation judgement.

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
one number score. A checkbox change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one checkbox family with named variants,
C3 immediacy stated and honoured, failure restores truth,
C4 label, group, and consequence wired in the copy system,
C5 unknown and mixed named, never rendered unchecked,
C6 eligibility reason discoverable without hover,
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
the only pass; the one-family, immediacy, labelling,
unknown-state, and eligibility checks are partial because
no checkbox component and no switch ships and the 35 native
boxes across four files carry four save contracts — immediate
hub forwarding saving on change, deferred alerts and
performance fields waiting for a save button, cores picker
selection, and the swap acknowledgement — in one silhouette
with no stated difference, an immediate failure toasting raw
Backend text while the flipped box stands, no pending state
on any box, related boxes grouped by proximity with no
announced group name, `indeterminate` nowhere so mixed and
unknown render unchecked, and the one disabled reason carried
by `title` alone, while real strengths exist locally: labels
that name the checked consequence, the log Live box naming a
present-tense behaviour, dirty marking on the performance
form, the 44px label-row touch floor, and one token
`accent-color` treatment, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CHB1 | Manager verdict adopting this checkbox process | Manager, UI/UX |
| CHB2 | One checkbox family: immediate, deferred, picker, ack | Frontend #1, QA |
| CHB3 | Published meaning, effect, eligibility, default per box | Backend, Frontend #1 |
| CHB4 | Immediacy stated; pending announced; failure restores | Frontend #1, UI/UX |
| CHB5 | Label, group name, consequence wired, single copy | Frontend #1, UI/UX |
| CHB6 | Unknown and mixed named, never rendered unchecked | Frontend #2, Backend |
| CHB7 | Disabled reason discoverable without hover | Frontend #2, QA |
| CHB8 | Deferred dirty state visible; discard warning | Frontend #2, QA |
| CHB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CHB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next setting, picker, acknowledgement,
or form-field surface change so immediacy, grouping, and
eligibility semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
