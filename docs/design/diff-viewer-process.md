# Diff viewer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (change presentation, added /
removed / changed wording, redaction presentation, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a proposed or applied change — a dry-run plan, an import, a
restore, a config edit, a repair — is shown before and after
it lands: what is added, removed, and changed, what is
unchanged, what is redacted, and how the operator reads that
in FA/RTL and EN/LTR, both themes, forced-colors, narrow
width, and zoom. It changes no change semantics, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[table](table-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Change presentation, wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Diff component, pilot, plan rendering | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Change truth, plan actions, redaction, rollback | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
change itself: the plan actions, which entities are added,
removed, or changed, the before and after values, what is
redacted and why, whether apply is atomic, and whether
rollback exists. UI/UX states how that truth is presented.
Neither may invent the other's half: presentation never
recomputes a diff the Backend did not publish, never guesses
that an unlisted entity is unchanged, and never un-redacts a
value for readability. A design token is never a credential
token; server and credential-token matters stay with DevOps.

## 2. Change views on merged `dev` today

No diff viewer ships. The word `diff` names no component in
the ten panel files read — its only occurrences are a canvas
distance variable (`app.js:4552`) and one button label,
"Dry-run diff" (`mesh.js:110`) — and there is no added /
removed / changed grammar, no before/after pairing, and no
unchanged count anywhere. What ships instead is at least four
local dialects for "here is what will happen", each answering
a different subset of the question.

The closest dialect is the PasarGuard reconcile plan
(`mesh.js:1583-1584`, `1636-1652`): a "Dry-run diff" button
beside an always-enabled primary "Apply plan", rendering the
Backend plan actions as a three-column table of `op`, `name`,
and `detail` with English headers, warnings below as muted
text, and an empty plan as a bare dash. It is honest that the
plan comes from the Backend, but nothing distinguishes a
dry-run result from an applied result on screen — the same
table renders both — apply needs no prior dry run and no
confirmation, no row says added, removed, or changed in
words, and unchanged entities are absent without a count, so
an operator cannot tell "nothing else changes" from "the
rest was not checked".

The second dialect is the reverse-path repair
(`app.js:8476-8516`): "Show plan" and "Apply fix" buttons at
30px, below the 32px fine-pointer and 44px touch floors,
rendering steps as check/cross lines inside a hint-styled
`<pre>`, headed "Plan (nothing applied)" for a dry run or
"Before: verdict → After: verdict" once applied. The
before/after verdict pair is the strongest change statement
in the panel, but it is plain text in a hint block, the step
detail is raw Backend text, a failed plan writes the raw
error message into the same block, and apply is one click
from the card with no confirmation and no statement of what
else the fix touches.

The remaining dialects show a destination without a change.
The setup wizard ends in a "Review & create" step
(`wizard.js:9`, `562-582`) that summarises what will be
created but never what already exists, so a re-run over
existing state reads identically to a first run. The client
config preview dumps the whole resulting JSON into a
`.jsonpre` block (`mesh.js:1892`, `quantum-mesh.css:298`)
with copy and download — the full after-state, no before, no
highlighting of what differs from what is live, and any
secret inside rendered in the same plain text as everything
else. Bundle import is one click from decode to start with
no add/update preview at all, and restore and network
optimize confirm in prose through `entConfirm`
(`app.js:6106`, `6119`) — a paragraph naming the change in
general, never the entities it touches. `forced-colors`
appears nowhere in the ten panel files read, so every colour
that might carry added-versus-removed meaning is unproven in
that mode, and today no surface even attempts that encoding:
change kind, where it exists at all, is an `op` string or a
check mark.

## 3. The diff viewer contract

One change family with named variants — dry-run plan, import
preview, restore preview, applied result, and config
comparison — built once and consumed by every section. A
change view declares its variant, its source, and its moment;
it does not compute its own diff, write its own table, or
invent its own redaction. A prose confirmation is not a
change view and never substitutes for one where entities
change.

Every change view opens with a summary in words before any
row: how many entities are added, removed, and changed, how
many are unchanged, and whether this is a plan (nothing
applied yet) or a result (already applied, with its Backend
timestamp). The summary is the accessible name of the region.
"Nothing changes" is a stated result with its checked scope,
never an empty table or a bare dash. A plan that could not
check everything says which part is unchecked; partial
knowledge is labelled partial, never presented as a complete
diff.

Rows state change kind in words first — Added, Removed,
Changed — with shape or sign second and colour third; colour
alone never carries the kind, and the same kind reads the
same in both themes, every accent preset, and forced-colors
system colours. A changed row pairs before and after values
under named headings; a removed row shows what is lost; an
added row shows what arrives. Entity identity is the
Backend-published name, bidi-isolated, never a bare internal
id where a name exists. Unchanged entities collapse behind a
labelled disclosure carrying their count, so absence from the
visible rows always means "counted unchanged", never
"unknown".

Redaction is Backend truth applied before the view. A
redacted value renders as a labelled redaction in both the
before and after position — "redacted" in words, never a
blank, a dash, or a mask whose length leaks the secret — and
the view states that redaction happened and under whose
rule. A secret that changes is shown as changed without
either value; copy, download, and screenshot fixtures of a
change view carry the redacted form only. An unclassified
value is treated as secret until Backend classifies it.

Apply is gated by the view, not beside it. Where a dry run
exists, apply is offered from the plan itself, names its
scope in the action label, and confirms through the shared
confirmation with initial focus on Cancel whenever the plan
removes or overwrites anything; an always-enabled apply
button beside an unrun dry run is forbidden. If the
underlying state moved since the plan was computed, the plan
is stale: it says so with its computed-at timestamp, apply
is withdrawn, and re-planning is the offered action — a
stale plan is never silently applied or silently refreshed
under the operator. Atomicity and rollback are stated in
words from Backend publication; where rollback does not
exist, the view says so before apply, never after.

Geometry and reading are declared. One token surface and
table treatment in both themes; mono values at or above the
12px floor; before/after pairing survives the acceptance
widths 1440, 1024, 768, and 375 and 200% zoom by stacking
with named headings, never by hiding the before column.
Long values wrap or scroll inside a labelled region with
contained overscroll; the page never scrolls sideways.
Values, paths, and identifiers are `dir="ltr"` and
bidi-isolated inside FA text; the summary, kind words, and
headings follow the interface language. The view is fully
keyboard reachable, its summary and counts are announced
once when a plan arrives, and re-planning never moves focus
without landing it on the new summary.

## 4. States on the change view

The five states reach the view honestly. Loading reserves
the summary and table geometry with no invented rows or
counts. Empty distinguishes "plan computed, nothing changes"
from "nothing to plan yet" and from "plan unavailable", each
with its own copy. Error keeps no stale plan dressed as
current: a failed re-plan clears or labels the previous plan
with its timestamp and withdraws apply. Partial — an
unchecked scope, a redacted section, a plan covering one
side of a pair — is labelled partial with its boundary
stated. State text comes from the single copy system in
section 7; a change view is never a second wording for a
state.

## 5. What this process forbids

- A section-local plan table, step list, or prose summary
  beside the shared change family.
- Apply enabled before a plan exists, or apply that does not
  name its scope, where a dry run is possible.
- Change kind carried by colour, sign, or `op` string alone,
  without the word.
- Unchanged entities absent without a count, or an empty
  plan rendered as a dash.
- A redacted value as blank, dash, or length-leaking mask,
  or a secret shown to make a diff readable.
- A stale plan applied, or refreshed silently under the
  operator.
- Rollback implied where Backend has not published it, or
  its absence stated only after apply.
- The before column hidden at narrow width, or values
  reordered by page direction.

## 6. Acceptance evidence

A change-view change is accepted on evidence, not on one
calm plan: every variant proving summary counts, kind in
words, and before/after pairing; a plan with removals
proving Cancel-focused confirmation and scope-named apply;
a stale plan proving withdrawn apply and re-plan offer; a
redacted secret proving labelled redaction in both positions
and redacted copy; an unchanged majority proving the counted
disclosure; keyboard and touch proving summary, disclosure,
and apply without hover; FA/RTL proving values unreordered
inside Persian summaries; both themes, every accent preset,
and forced-colors with kind still readable in words; and
the acceptance widths and 200% zoom with stacked pairing
and no page sideways scroll. Green CI alone is not
acceptance, and no tally moves without merged evidence
re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Plan, partial, stale, and nothing-changes summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A change view inside that drawer keeps this
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A plan whose apply
  confirms through the shared confirmation, or whose planning
  state nobody can announce, inherits both wounds and is not
  accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk apply or reordering of plan rows
  is introduced. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so a plan is aged only by its
  Backend computed-at timestamp and state version, never by
  presentation judgement.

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
one diff score. A change-view change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one change family with named variants,
C3 summary counts and plan/result stated in words,
C4 kind in words with before/after pairing,
C5 redaction labelled, secret never shown,
C6 apply gated, stale plan withdrawn, geometry holds,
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
the only pass; the one-family, summary, kind, redaction, and
apply checks are partial because no diff viewer ships and
change today is scattered local dialects — a Backend plan
table whose dry-run and applied results render identically
beside an always-enabled apply, repair steps as check/cross
text in a hint block with a before/after verdict pair, a
wizard review that summarises creation without existing
state, a whole-config JSON dump with no before, one-click
bundle import, and prose confirmations for restore — while
real strengths exist locally: the plan actions and verdict
pair come from the Backend rather than presentation
computation, and the dry-run heading states that nothing was
applied, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DFP1 | Manager verdict adopting this diff viewer process | Manager, UI/UX |
| DFP2 | One change family: variants, summary, pairing | Frontend #1, QA |
| DFP3 | Plan truth, counts, redaction per change | Backend, Frontend #1 |
| DFP4 | Kind in words; unchanged counted disclosure | Frontend #1, UI/UX |
| DFP5 | Apply gated by plan; stale plan withdrawn | Frontend #1, Backend |
| DFP6 | Scope-named apply at 32px/44px floors | Frontend #2, UI/UX |
| DFP7 | Atomicity and rollback stated before apply | Backend, Frontend #2 |
| DFP8 | Fixed LTR values; forced-colors survival | Frontend #1, UI/UX |
| DFP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DFP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next dry-run, import, restore, repair,
or config-change surface change so summary, kind, redaction,
and apply semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
