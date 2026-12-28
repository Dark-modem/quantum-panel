# Heuristic evaluation plan

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This plan
defines how a heuristic evaluation may be run and reported. It records
**no evaluator, session, finding, severity score, or pass rate**: none has
been run under this plan, and none is invented here.

## 1. Non-negotiable evidence rules

- A finding exists only when an evaluator observed it on a named build SHA,
  in a named section, language, theme, and viewport, and recorded the
  reproduction steps. A plan, a pending PR, or a code reading alone is not
  a finding and is never reported as one.
- Pending PRs receive no credit. Only merged `dev` code and merged
  documents count as the current product state.
- No evaluator count, session length, severity distribution, or completion
  threshold is asserted until the manager approves an evaluation brief with
  those fields filled from a real source.
- Unlike denominators are never summed or averaged into one UX score.
  Criteria, screenshots, pilot, keyboard, RTL/theme, and heuristic results
  keep separate denominators.
- Screenshots remain **0/108** (94 shootable, 14 blocked). A heuristic
  evaluation does not replace screenshot, keyboard, assistive-technology,
  or device evidence, and this plan is not sign-off or compliance.

## 2. Decisions this plan must respect

### SC9 — one copy system

The approved `state.*` keys and exact FA/EN text in
[`state-copy-fa-en.md`](state-copy-fa-en.md) (#77) are the single source for
state text: **62 keys**, wired exactly as approved. No parallel system,
synonymous key, or new hardcoded state text is allowed. Add `tuNoVitals`
only with the approved text in
[`i18n-copy-pack-dashboard.md`](i18n-copy-pack-dashboard.md) (#200). Remove
the 29 dead keys only after proof of no consumption, with tests. Frontend #1
and Frontend #2 execute in their own sections; UI/UX owns text and
acceptance; QA verifies. Current honest state: 0 of 62 `state.*` keys are
wired.

An evaluator who finds unclear state wording records it against the exact
approved key and returns it to UI/UX; the evaluation never authorises a
session-local synonym or a second copy system.

### DD1 — agent detail drawer

D5 is formally amended from dialog-only to an inline-end detail drawer for
agent detail; the separate detail page is removed; dialog is only for
confirmation or a limited form. Frontend #1 owns both the drawer shell and
the agent-detail connection; UI/UX owns text and acceptance; QA verifies;
Frontend #2 owns drawer connection only in its own sections. This is a
decision, not an implementation claim, so no evaluation may be reported as
testing the drawer until the merged build actually contains it.

### Other standing decisions

- D1: no bulk selection in phase 2; evaluators must not score bulk as
  shipped or missing against a verdict that forbids it.
- D2: Backend owns the pending transition; no UI threshold is invented.
- D3/D12/Q1: stale presentation needs the Backend last-success timestamp
  and a limit from Backend/QA evidence; evaluators do not choose a limit.
- D4: agents keep fixed order; absence of agent sorting is not a finding.
- Q4: FA text with Latin technical values in `<bdi>`; FA Jalali and EN
  Gregorian dates with explicit locale.

## 3. Heuristic set

The evaluation brief selects the heuristic set before any session. The
default candidate set is the ten usability heuristics (visibility of system
status; match with the real world; user control and freedom; consistency
and standards; error prevention; recognition rather than recall;
flexibility and efficiency; aesthetic and minimalist design; help users
recognise, diagnose, and recover from errors; help and documentation),
each mapped to the merged design standard for the section under review.
A heuristic with no merged standard behind it is reported as a question
for UI/UX, never as a product defect.

| # | Heuristic | Quantum Panel check |
|---|---|---|
| H1 | Visibility of system status | Five states (empty, loading, error, partial, stale/unknown) distinguishable; no fake zero |
| H2 | Match with the real world | FA/EN wording from the single SC9 copy system; technical values in `<bdi>` |
| H3 | User control and freedom | Cancel/close returns focus; destructive action focus on Cancel, never on danger |
| H4 | Consistency and standards | One modal, one badge, one toast, one table dialect per the merged standards |
| H5 | Error prevention | Confirmation tier follows reversibility; no one-click destructive path |
| H6 | Recognition rather than recall | Status shown as token colour + text + shape, never colour alone |
| H7 | Flexibility and efficiency | Keyboard path exists for every pointer path; shortcuts discoverable |
| H8 | Aesthetic and minimalist design | Token-only type/spacing; no data hidden to look clean |
| H9 | Error recovery | Exact retry of the failed loader; no dead Retry; no raw Backend text |
| H10 | Help and documentation | Inline help localised; `title=` never carries help |

## 4. Evaluation protocol

- The brief names the build SHA, sections, languages, themes, viewports,
  seeded data set, evaluator roles, and the decision each result informs,
  before any session starts. Any blank field blocks the session.
- Each evaluator works independently first and records findings without
  seeing another evaluator's list; consolidation happens after, so overlap
  is measured, not manufactured.
- Every finding records: section, heuristic, exact location, reproduction
  steps, observed behaviour, expected behaviour with the merged standard it
  rests on, language/theme/viewport, and evidence type. A finding without
  a merged standard is labelled a question, not a defect.
- Severity is assigned only under a scale named in the approved brief.
  Until then findings carry impact description only; no severity number,
  distribution, or heat map is invented.
- FA and EN results are reported separately before any combined statement,
  and a combined statement is allowed only when both denominators are shown.
- Seeded or synthetic data only. Real credentials, bundles, keys, terminal
  input, search text, and production identifiers are never evaluation
  material and never enter notes or recordings.
- A stopped or incomplete session is recorded as excluded with reason,
  never counted as pass or fail.

## 5. Known gates the evaluation cannot waive

- Both P0s are gates: `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` with dead `aria-busy`
  (`app.js:117` versus `1542`). An evaluation that observes them records
  them as already-known gates; it cannot close or waive them.
- SC9 wiring is 0 of 62 keys; state-text findings are recorded against the
  approved keys, not against invented wording.
- Screenshots are 0/108; no visual baseline exists to compare against, and
  the evaluation must not describe one as if it did.

## 6. Denominators kept separate

| Denominator | Current honest state |
|---|---|
| Visual criteria | 7 pass / 41 partial / 11 fail of 59 |
| Screenshots | 0 taken of 108 (94 shootable, 14 blocked) |
| Frontend pilot | 0 pass of 48 |
| Keyboard/focus | 11 pass / 32 partial / 5 fail of 48 |
| RTL/theme | 12 pass / 35 partial / 1 fail of 48 |
| Fix queue 1 | 2 closed / 14 partial / 12 open of 28 |
| SC9 copy wiring | 0 wired of 62 keys |
| Heuristic evaluation | 0 sessions run; no findings recorded |

## 7. Readiness matrix

Six sections × eight checks = 48. Checks: brief gate defined; heuristic
set mapped to merged standard; seeded data route named; FA/EN reporting
split defined; severity scale approved; P0 gate recorded; SC9 key route
recorded; screenshot evidence available.

| Section | Brief | Mapping | Seed | FA/EN split | Severity | P0 gate | SC9 route | Screenshots |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | pass | partial | pass | fail | fail | fail | fail |
| agents | pass | pass | partial | pass | fail | fail | fail | fail |
| topologies | pass | pass | partial | pass | fail | fail | fail | fail |
| tunnels | pass | pass | partial | pass | fail | fail | fail | fail |
| cores | pass | pass | partial | pass | fail | fail | fail | fail |
| benchmark | pass | pass | partial | pass | fail | fail | fail | fail |

Tally: **18 pass / 6 partial / 24 fail of 48**. Severity scale, P0 closure,
SC9 wiring, and screenshot evidence fail in all six sections because no
approved scale, merged fix, wired key, or taken screenshot exists yet.
This matrix measures plan readiness only; it is not an evaluation result,
section acceptance, compliance, or sign-off.

## 8. Queue

| ID | Item | Owner |
|---|---|---|
| HE1 | Approve evaluation brief fields and decision owners | Manager |
| HE2 | Approve severity scale or keep impact-only reporting | Manager, UI/UX |
| HE3 | Provide seeded non-production data set per section | Backend, DevOps |
| HE4 | Confirm evaluator roles and independence protocol | UI/UX, QA |
| HE5 | Close P0 `entConfirm` danger focus | Frontend #1 |
| HE6 | Close P0 `setBtnLoading` shadow and dead `aria-busy` | Frontend #1 |
| HE7 | Wire the 62 SC9 `state.*` keys exactly as approved | Frontend #1, Frontend #2 |
| HE8 | Take the 108 screenshots under the seed/fixture spec | QA, DevOps |
| HE9 | Run first evaluation only under an approved brief | UI/UX, QA |
| HE10 | Re-measure findings on the same denominator after fixes | UI/UX, QA |

## 9. Dependency and order

No hard dependency: this plan is independent and should land before any
heuristic session is scheduled, so HE1–HE4 gate the first session. It
takes its exact place after a fresh manager verdict; the design-docs index
update (#190) remains last, after a recount. Screenshots 0/108; no
sign-off.
