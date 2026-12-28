# Design decision log — Quantum Panel

Owner: Quantum UI Lead — UI/UX. Status: decision record and template; a
recorded decision is not an implementation claim. Pending PRs receive no
credit; only merged `dev` evidence closes an item.

## 1. Rules

- Every decision has one ID, one verdict, one owner and one acceptance path.
- A superseded decision stays visible and links to its replacement; it is
  never silently edited away.
- No threshold, retention, cadence or Backend semantic is invented here.
  Where evidence is required, the decision names the evidence owner.
- Denominators never merge: criteria 59 (7 pass / 41 partial / 11 fail),
  screenshots 108 with 0 taken (94 shootable, 14 blocked), pilot 48 with
  0 pass, keyboard 48 (11/32/5), RTL/theme 48 (12/35/1). No sign-off.
- Both P0s gate acceptance: `entConfirm` initial focus on the danger
  button (`app.js:260`) and shadowed `setBtnLoading` (`app.js:117` vs
  `1542`) with dead `aria-busy`.

## 2. Recorded verdicts D1–D12

| ID | Verdict | Owner of execution | Acceptance |
|---|---|---|---|
| D1(a) | No bulk selection/action in phase 2 | Frontend #1/#2 in own sections | UI/UX text/acceptance, QA verify |
| D2(c) | Backend owns pending transition; no UI threshold | Backend evidence, Frontend display | UI/UX, QA |
| D3(c) | Stale style, not suppression; limit from Backend/QA evidence; timestamp required | Backend/QA evidence, Frontend display | UI/UX, QA |
| D4(a) | Agents fixed order, no sorting | Frontend #1 | UI/UX, QA |
| D5 | **Amended by DD1** — see section 4 | Frontend #1 | UI/UX, QA |
| D6(a) | Force-directed topology; cap proven by large fixture | Frontend #1, QA fixture | UI/UX, QA |
| D7(a) | Tunnel weight edit in wizard only | Frontend #2 | UI/UX, QA |
| D8(a) | No templates | Frontend #1/#2 | UI/UX, QA |
| D9(b) | Start/stop in overflow only with real Backend semantics, else not shown | Backend evidence, Frontend display | UI/UX, QA |
| D10(a) | Fixed 7d/30d traffic ranges | Frontend #1 | UI/UX, QA |
| D11(b) | Uninstall non-ctunnel only with danger confirmation after Backend semantics; ctunnel excluded | Backend evidence, Frontend #2 | UI/UX, QA |
| D12(b) | Fixed cadence plus stale style; limit from Backend evidence | Backend/QA evidence, Frontend display | UI/UX, QA |

## 3. SC9 — one copy system

Manager verdict: only one copy system. The approved `state.*` keys and
exact FA/EN text of #77 are the single source for state text. No parallel
system, synonymous key or new hardcoded text may be created.
Implementation wires the same 62 keys into code, adds `tuNoVitals` with
the approved #200 text, and removes 29 dead keys only after proof of no
consumption, with tests. Execution: Frontend #1 and Frontend #2 in their
own sections. UI/UX owns text and acceptance. QA verifies.

## 4. DD1 — D5 formally amended

Manager verdict, option B: D5 is formally amended from dialog-only to an
inline-end detail drawer for agent detail. The separate detail page is
removed. Dialog is only for confirmation and limited forms. This is a
decision, not an implementation claim.

Ownership, exactly: Frontend #1 owns both the drawer shell and the
agent-detail connection. UI/UX owns text and acceptance. QA verifies.
Frontend #2 owns drawer connection only in its own sections.

## 5. Template for a new decision

| Field | Required content |
|---|---|
| ID | Next unused ID; never reuse a retired ID |
| Question | The decision needed, in one sentence |
| Options | Each option with benefit, cost, dependency and owner |
| Recommendation | UI/UX recommendation and why |
| Verdict | Manager verdict, verbatim where given, with date |
| Supersedes | ID replaced, or none |
| Execution owner | One named owner; shared only with named split |
| Acceptance | Evidence type: PR, grep, test, keyboard, AT, device, screenshot or QA |
| Denominator | Exact count affected; never added to unlike denominators |
| Stop/rollback | What halts or reverses execution |

## 6. Readiness matrix (6 sections x 8 checks = 48)

Checks: C1 decision recorded, C2 owner named, C3 acceptance evidence
defined, C4 P0 safety, C5 SC9 copy, C6 screenshot evidence, C7 no invented
threshold, C8 superseded wording aligned.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | pass | partial | fail | fail | fail | pass | partial |
| agents | pass | pass | partial | fail | fail | fail | pass | partial |
| topologies | pass | pass | partial | fail | fail | fail | pass | partial |
| tunnels | pass | pass | partial | fail | fail | fail | pass | partial |
| cores | pass | pass | partial | fail | fail | fail | pass | partial |
| benchmark | pass | pass | partial | fail | fail | fail | pass | partial |

Tally: 18 pass / 12 partial / 18 fail of 48. Screenshots 0/108; no
section acceptance, compliance or sign-off is claimed.

## 7. Queue DEC1–DEC10

| ID | Item | Owner |
|---|---|---|
| DEC1 | Close both P0s before any acceptance | Frontend #1 |
| DEC2 | Wire the 62 SC9 keys and `tuNoVitals` | Frontend #1/#2 own sections |
| DEC3 | Prove and remove 29 dead keys with tests | Frontend #1/#2, QA |
| DEC4 | Build drawer shell and agent-detail connection (DD1) | Frontend #1 |
| DEC5 | Drawer connection in own sections | Frontend #2 |
| DEC6 | Backend evidence for D2/D3/D9/D11/D12 semantics | Backend |
| DEC7 | Large-fixture cap proof for D6 | QA, Frontend #1 |
| DEC8 | Align superseded D5 wording in every affected doc | UI/UX |
| DEC9 | Screenshot evidence 108 with seed and frozen clock | QA, DevOps |
| DEC10 | Manager verdict and exact merge place for this log | Manager |

Dependency: none hard; independent. Preferably merged before further
decision records so IDs and supersession follow this template. The
design-docs index (#190) remains last, after recount.
