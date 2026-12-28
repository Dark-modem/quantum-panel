# Component deprecation

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This document
defines how a UI component, dialect, or copy key is proposed for deprecation,
proved unused or replaced, removed, and verified. It removes nothing by
itself and claims no removal has happened: pending PRs receive no credit,
and only merged `dev` code and merged documents count as the current
product state.

## 1. Non-negotiable deprecation rules

- Nothing is deprecated by age, taste, or a newer design alone. Every
  candidate needs a named replacement or an explicit decision that the
  capability itself is retired, plus evidence of where it still ships.
- Deprecation is not deletion. A candidate passes through the lifecycle in
  section 4 and is deleted only in the removal step, after the proof step
  passes on merged `dev`.
- Unlike denominators are never summed, averaged, or converted into one
  deprecation score. A shell component used by six sections is one record
  at shell level, linked from the sections, never copied into six records.
- A pending PR that would replace or remove a candidate receives no credit.
  The candidate stays fully active in every denominator until the replacing
  or removing change is merged and re-measured on the same denominator.
- No removal may strand a user task: if the replacement lacks a capability
  the candidate still provides in any of the six sections, removal is
  blocked until parity is merged or the manager records a decision to drop
  that capability.
- Screenshots remain **0/108** (94 shootable, 14 blocked). A removal that
  changes a visible surface cannot be visually accepted until its
  screenshots exist; this document is not sign-off and claims no compliance.

## 2. Decisions deprecation must respect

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
wired, so no state-text surface may be deprecated in favour of the new keys
until the wiring itself is merged.

### DD1 — agent detail drawer

D5 is formally amended from dialog-only to an inline-end detail drawer for
agent detail; the separate detail page is removed; dialog is only for
confirmation or a limited form. Frontend #1 owns both the drawer shell and
the agent-detail connection; UI/UX owns text and acceptance; QA verifies;
Frontend #2 owns drawer connection only in its own sections. This is a
decision, not an implementation claim: the current agent detail page is a
deprecation candidate only on paper until the merged build contains the
drawer with task parity.

### Standing gates

- Both P0s gate every section: `entConfirm` initial focus on the danger
  button (`app.js:260`), and the shadowed `setBtnLoading`
  (`app.js:117` against `1542`) with dead `aria-busy`. A deprecation that
  touches confirmation or loading behaviour is linked to the P0 record and
  never used to close, downgrade, or route around it.
- D1 holds: no bulk selection in phase 2, so no selection component is
  deprecated or introduced under this document. D4 holds: fixed agent
  order. D3/D12/Q1 hold: no stale threshold is invented to justify removing
  a stale-state surface; the threshold field stays explicitly empty until
  Backend/QA evidence exists.

## 3. Current candidates on merged `dev`

Evidence below is from merged audits and standards only. "Candidate" means
the replacement standard is merged; it does not mean removal is approved,
scheduled, or partly done.

| Candidate | Replacement standard | Sections affected | Owner |
|---|---|---|---|
| `.mtb-modal` second modal system | `.ent-modal` sole modal, widths 520/640/760 | agents, tunnels | Frontend #1 |
| Legacy tunnels view beside `#tab-mtun` | `#tab-mtun` sole view, 9 columns | tunnels | Frontend #2 |
| Second toast system; error toast auto-dismiss | One toast + banner shell; error/action never auto-dismiss | all six (shell) | Frontend #1 |
| Retired status/badge dialects (3 still ship) | One badge, 5 variants ok/warn/err/info/dim | all six (shell) | Frontend #1 |
| Extra skeleton/loading systems (5 found) | One loading/skeleton standard | all six (shell) | Frontend #1 |
| Extra toolbar dialects (6 found) | One search/filter/toolbar standard | agents, topologies, tunnels, cores | Frontend #2 |
| Extra table dialects (4 found) | One table standard | all six | Frontend #2 |
| Agent detail page drill-in | Inline-end detail drawer under DD1 | agents | Frontend #1 |
| 29 dead `data-i18n` keys | Proof of no consumption, then removal with tests under SC9 | all six (shell) | Frontend #1 |
| `design-system.html` preview conflicts | Merged standards plus `tokens.css`; preview is not source of truth | none (not embedded) | UI/UX |

A candidate not in this table needs its own record with the same fields
before any work starts. A candidate in this table still needs the lifecycle
in section 4; the table is an inventory, not a removal order.

## 4. Lifecycle

| Stage | Entry evidence | Exit evidence | Owner |
|---|---|---|---|
| Proposed | Candidate, replacement or retirement decision, sections affected | Manager verdict recorded | UI/UX proposes, manager decides |
| Announced | Verdict plus migration note naming every call site class | No new usage rule recorded in the owning standard | UI/UX |
| Migrating | Call-site inventory with an explicit denominator | Every call site moved or explicitly excepted with reason | Frontend #1 or #2 per section |
| Proven unused | Zero remaining call sites on merged `dev` by scripted search | Search output attached to the record, same denominator | QA verifies |
| Removed | Proven-unused record plus parity check | Removal merged; no task regression in affected sections | Frontend #1 or #2 per section |
| Verified | Merged removal SHA | Re-measurement on the opening denominator; screenshots where visible | QA, UI/UX acceptance |

Rules for every stage:

- The call-site denominator is declared before migration starts and never
  quietly shrinks: an excepted call site stays in the denominator with its
  reason until the manager accepts the exception.
- "Proven unused" means a scripted search over the merged tree, not a code
  read and not a search over a pending branch. Dynamic references (string
  built class names, `data-i18n` keys, hash routes) need their own named
  check; a plain text search alone never proves a copy key unused.
- Rollback is a revert of the removal merge, rehearsed by naming the exact
  merge SHA in the record before removal. If rollback would reintroduce a
  P0 behaviour, the removal does not proceed until the P0 closes.
- A deprecated-but-present component keeps its accessibility behaviour: it
  may not lose focus handling, names, or contrast while awaiting removal,
  and its known defects stay in their original denominators.

## 5. Denominators kept separate

| Denominator | Current honest state | Deprecation use |
|---|---|---|
| Visual criteria 59 | 7 pass / 41 partial / 11 fail | Re-measure after a visible removal |
| Screenshots 108 | 0 taken, 94 shootable / 14 blocked | Visual acceptance of a removal |
| Frontend pilot 48 | 0/48 pass | Entry gate for shell replacements |
| Keyboard 48 | 11 / 32 / 5 | Focus parity of the replacement |
| RTL/theme 48 | 12 / 35 / 1 | Direction/theme parity of the replacement |
| Accessibility audit 48 | 0 / 43 / 5 | No compliance claim from a removal |
| Fix queue 1, 28 items | 2 closed / 14 partial / 12 open | Historical; never added to newer queues |
| SC9 state keys 62 | 0 wired | Copy-key removal proof under SC9 |

## 6. Readiness matrix

Six sections by eight checks. Pass means merged evidence exists today;
partial means the standard or inventory exists but removal proof does not;
fail means a gate blocks deprecation work in that section.

| Section | Candidate named | Replacement merged | Call-site denominator | No-new-usage rule | Parity evidence | Unused proof | Screenshot evidence | Owner named |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | fail | fail | fail | fail | fail | pass |
| agents | pass | partial | fail | fail | fail | fail | fail | pass |
| topologies | partial | partial | fail | fail | fail | fail | fail | pass |
| tunnels | pass | partial | fail | fail | fail | fail | fail | pass |
| cores | partial | partial | fail | fail | fail | fail | fail | pass |
| benchmark | partial | partial | fail | fail | fail | fail | fail | pass |

Tally: **8 pass / 10 partial / 30 fail of 48**. No section is ready for a
removal today: every section lacks a call-site denominator, a no-new-usage
rule in force, parity evidence, unused proof, and screenshot evidence.

## 7. Queue

| ID | Item | Owner |
|---|---|---|
| DEP1 | Record manager verdict per candidate in section 3, one by one | Manager, UI/UX |
| DEP2 | Declare call-site denominator per candidate before migration | Frontend #1 |
| DEP3 | Declare call-site denominator for section-owned candidates | Frontend #2 |
| DEP4 | Add no-new-usage rule to each owning merged standard | UI/UX |
| DEP5 | Parity checklist per candidate against the six-section tasks | UI/UX, QA |
| DEP6 | Scripted unused-proof checks, including dynamic references | QA |
| DEP7 | Copy-key proof for the 29 dead keys under SC9, with tests | Frontend #1, QA |
| DEP8 | Drawer parity evidence before agent detail page removal under DD1 | Frontend #1, QA |
| DEP9 | Screenshot evidence for every visible removal, 0/108 today | QA, DevOps |
| DEP10 | Re-measure opening denominators after each merged removal | QA, UI/UX |

Backend owns any evidence a candidate needs about server semantics (for
example whether a retired surface is the only caller of an endpoint);
DevOps owns the screenshot environment. Neither invents a threshold, a
retention period, or a removal date: dates come only from a manager verdict
recorded against a named candidate.

## 8. Acceptance

This document is accepted when the manager records a verdict and its exact
place in the merge order. A candidate is deprecated only through the
lifecycle above; this document alone deprecates and removes nothing.
Screenshots remain 0/108, both P0s remain open gates, SC9 wiring remains
0 of 62, and there is no sign-off and no compliance claim.
