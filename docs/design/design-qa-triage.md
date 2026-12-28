# Design QA triage

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This document
defines how a design or UX defect is recorded, severity-rated, routed to one
owner, and closed. It records no new defect count and no execution result:
pending PRs receive no credit, and only merged `dev` code and merged
documents count as the current product state.

## 1. Non-negotiable triage rules

- Every item has exactly one record, one severity, one accountable owner,
  one denominator, and one named closing evidence type. An item without all
  five is not triaged; it is returned to its reporter, not silently queued.
- Severity follows observed user impact, never reporter seniority, effort,
  or how visible the defect is in a screenshot. Effort is recorded
  separately and never lowers severity.
- Unlike denominators are never summed, averaged, or converted into one
  quality score. A defect found in one section is not multiplied by six;
  a shell defect is recorded once at shell level and linked, not copied
  into six section records.
- Closing requires merged evidence on a named build SHA, re-measured on the
  same denominator that opened the item. A pending PR, a green CI run
  alone, a code read, or a reporter's assertion never closes an item.
- Duplicate items merge into the earliest record; the duplicate keeps a
  pointer and is never counted again. Superseded items stay visible with a
  link to their replacement and leave every active denominator.
- Screenshots remain **0/108** (94 shootable, 14 blocked). Triage does not
  replace screenshot, keyboard, assistive-technology, or device evidence,
  and this document is not sign-off and claims no compliance.

## 2. Decisions triage must respect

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
wired, so every state-copy defect routes to that single wiring item instead
of opening a per-surface wording item.

### DD1 — agent detail drawer

D5 is formally amended from dialog-only to an inline-end detail drawer for
agent detail; the separate detail page is removed; dialog is only for
confirmation or a limited form. Frontend #1 owns both the drawer shell and
the agent-detail connection; UI/UX owns text and acceptance; QA verifies;
Frontend #2 owns drawer connection only in its own sections. This is a
decision, not an implementation claim: a defect against the drawer cannot
be opened, severity-rated as shipped behaviour, or closed until the merged
build actually contains it.

### Standing gates

- Both P0s gate every section: `entConfirm` initial focus on the danger
  button (`app.js:260`), and the shadowed `setBtnLoading`
  (`app.js:117` against `1542`) with dead `aria-busy`. Any new defect that
  depends on either is linked to the P0 record, never severity-downgraded
  because the P0 already exists, and never closed before its P0 closes.
- D1 holds: no bulk selection in phase 2, so a missing-bulk report is
  closed as a recorded decision, not queued as a defect. D4 holds: fixed
  agent order, so a missing agent sort is likewise a decision, not a
  defect. D3/D12/Q1 hold: no stale threshold is invented in triage; an
  item needing one routes to Backend/QA evidence with the threshold field
  left explicitly empty.

## 3. Severity scale

| Severity | Meaning | Examples | Release effect |
|---|---|---|---|
| S0 blocker | Data loss, secret disclosure, destructive action without safe confirmation, or a section unusable | Both current P0s; a restore confirmed by one Enter press | Blocks release; no waiver |
| S1 major | A primary task cannot be completed, or completes with wrong or misleading state | Dead Retry; stale values shown as live; raw key rendered to the user | Blocks section acceptance |
| S2 minor | Task completes, but with avoidable friction, inconsistency, or a workaround | Unnamed clear-filters control; uneven `<bdi>` handling | Queued with owner and denominator |
| S3 cosmetic | Presentation only, no task, comprehension, or accessibility effect | Off-grid spacing with no overlap or truncation | Batched; never displaces S0/S1 |

- Severity is assigned from the worst credible observed impact on the
  merged build, with the evidence named. Unknown impact is recorded as
  unrated and routed for reproduction; unrated is never displayed as low.
- Accessibility impact is severity, not a separate discount: a keyboard or
  assistive-technology path that cannot complete a primary task is S1 even
  when the pointer path works.
- A defect affecting FA/RTL only, or EN only, keeps its full severity;
  language scope is a field on the record, not a severity reduction.

## 4. Intake record

Each item records: identifier; section or shell; build SHA; language,
theme, and viewport; steps and expected versus observed behaviour; the
denominator it was found in; severity with its impact evidence; accountable
owner; closing evidence type; links to the governing decision or standard;
and status. A report missing build SHA or reproduction steps is returned
for completion, except an S0 report, which is routed immediately and
completed in parallel.

Status flow: `new` → `triaged` → `routed` → `fixed-pending-merge` →
`closed-merged` or `reopened`. `fixed-pending-merge` is inventory only and
earns no credit in any tally. `reopened` restores the original denominator
and severity unless new evidence changes them, with the change recorded.

## 5. Owner routing

| Defect class | Accountable owner | Verifies |
|---|---|---|
| Design standard, token, copy text, acceptance wording | UI/UX | QA |
| Design-system shell, modal, drawer shell, agent-detail connection | Frontend #1 | QA |
| Section adoption in Frontend #2 sections | Frontend #2 | QA |
| Missing data, timestamp, threshold, or error contract | Backend | QA |
| Environment, seed, screenshot host, release mechanics | DevOps | QA |
| Evidence quality, denominator, re-measurement | QA | UI/UX |
| Severity dispute, waiver, merge order | Manager | — |

Routing names one owner; contributors are listed separately and never share
accountability. A misrouted item is re-routed with its history intact, not
closed and reopened, so its age and denominator survive.

## 6. Denominators triage reports against

Kept separate, never summed: visual criteria 59 (7 pass / 41 partial /
11 fail); screenshots 108 with **0 taken** (94 shootable, 14 blocked);
pilot 48 with 0 pass; keyboard 48 (11/32/5); RTL/theme 48 (12/35/1);
accessibility audit 48 (0/43/5); fix queue 1 of 28 (2 closed / 14 partial /
12 open); SC9 wiring 0 of 62 keys. A triage report states movement per
denominator and names any denominator it could not re-measure instead of
carrying a stale figure forward as current.

## 7. Readiness matrix

Six sections × eight checks = 48. Checks: C1 intake record complete,
C2 severity from observed impact, C3 single accountable owner,
C4 denominator named and not double-counted, C5 closing evidence defined,
C6 P0 gate honoured, C7 SC9 single copy route, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | pass | partial | partial | fail | fail | fail |
| agents | partial | partial | pass | partial | partial | fail | fail | fail |
| topologies | partial | partial | pass | partial | partial | fail | fail | fail |
| tunnels | partial | partial | pass | partial | partial | fail | fail | fail |
| cores | partial | partial | pass | partial | partial | fail | fail | fail |
| benchmark | partial | partial | pass | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail** of 48. Ownership routing is the
only pass; the P0 gate, SC9 wiring, and screenshot evidence fail in all
six sections because both P0s are open, 0 of 62 keys are wired, and
screenshots are 0/108. No section acceptance, compliance, or sign-off is
claimed.

## 8. Queue

| ID | Item | Owner |
|---|---|---|
| DQ1 | Adopt this intake record for every new design defect | QA |
| DQ2 | Close P0 `entConfirm` danger focus; re-measure keyboard denominator | Frontend #1 |
| DQ3 | Close P0 shadowed `setBtnLoading`; restore `aria-busy` evidence | Frontend #1 |
| DQ4 | Wire the 62 SC9 `state.*` keys; add `tuNoVitals` with #200 text | Frontend #1/#2 |
| DQ5 | Prove and remove the 29 dead keys, with tests | Frontend #1/#2 |
| DQ6 | Implement DD1 drawer shell and agent-detail connection | Frontend #1 |
| DQ7 | Produce the 108 screenshots on the seeded build | DevOps/QA |
| DQ8 | Re-measure criteria 59 and queue 28 after the merge wave | QA/UI/UX |
| DQ9 | Publish per-denominator triage movement, never a summed score | QA |
| DQ10 | Manager verdict on severity disputes and any waiver request | Manager |

## 9. Dependency and order

No hard dependency: this triage contract is independent and should land
before the next merge wave is re-measured, so DQ1–DQ10 govern that
re-measurement. It takes its exact place only after a fresh manager
verdict; the design-docs index update remains last, after a recount.
