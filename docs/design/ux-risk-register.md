# UX risk register

**Owner:** Quantum UI Lead — UI/UX
**Scope:** dashboard, agents, topologies, tunnels, cores, benchmark
**Evidence base:** merged `dev` at `4c782e9` when this register was written.
Open pull requests are pending inventory only: they receive no credit, close
no risk, and supply no mitigation until merged and remeasured.

This register names the UX risks that can still harm a user or invalidate a
release decision, who owns each one, what observable trigger exposes it, and
what evidence would close it. It does **not** estimate probability. No
telemetry, incident history, support volume, or user sample has been merged
as evidence, so every likelihood below is **not estimated** rather than a
fabricated percentage, score, or heat-map colour. Severity is stated only
from observed impact in merged code and audits. A risk with unknown
likelihood and observed destructive impact stays blocking; unknown must
never be rendered as low.

## 1. Ownership and decision rights

The senior manager owns risk acceptance, waiver, and release verdicts.
UI/UX owns this register, risk wording, design mitigation, and acceptance.
Frontend #1 owns shared shells and implementation in its sections; Frontend
#2 owns adoption in its sections. Backend owns data contracts, timestamps,
semantics, and error evidence. DevOps owns environment, access, and
recovery execution. QA verifies with reproducible evidence and reports
blocked or not-run honestly; QA does not accept risk on behalf of the
manager. No owner may close a risk with a pending pull request, green CI
alone, or a code read where the closing evidence requires keyboard,
assistive-technology, device, or screenshot execution.

## 2. Denominators, kept separate

| Evidence | Denominator | Current result | Risk meaning |
| --- | ---: | --- | --- |
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail | Most criteria are not yet met |
| Screenshot pack | 108 | 0 taken; 94 shootable / 14 blocked | No visual baseline exists |
| Frontend pilot acceptance | 48 | 0 pass | No pilot acceptance yet |
| Keyboard and focus audit | 48 | 11 pass / 32 partial / 5 fail | Focus risk is measured, not closed |
| RTL and theme review | 48 | 12 pass / 35 partial / 1 fail | Localisation risk remains partial |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open | Delivery inventory, not risk closure |
| State copy | 62 keys | 0 wired in merged code | Copy gate remains open |
| P0 defects | 2 | 2 open | Blocking safety defects |

These denominators measure different things. They must never be added,
averaged, weighted, or converted into one risk score or percentage. Each
risk below cites its own denominator and evidence type; closing one item in
one denominator closes nothing in another.

### P0 blockers

1. `entConfirm` focuses the danger action when it opens
   (`internal/panel/app.js:260`). A single Enter can execute a destructive
   action the user meant only to inspect. Until Cancel receives initial
   focus and the fix is merged and keyboard-verified, every destructive
   flow carries this risk.
2. `setBtnLoading` is defined twice (`internal/panel/app.js:117` and
   `internal/panel/app.js:1542`), leaving the intended `aria-busy`
   behaviour dead. Loading, duplicate-submit, and recovery feedback cannot
   be trusted until one contract is merged and observed.

### SC9 copy verdict

There is one copy system only. The approved `state.*` keys and exact FA/EN
text in [state-copy-fa-en.md](./state-copy-fa-en.md) are the single source
for state text. No parallel system, synonymous key, or new hardcoded state
text may be created for a risk mitigation, empty state, stale state, or
error. Implementation must wire the same 62 keys into code, add
`tuNoVitals` with the approved dashboard copy-pack text, and remove the 29
dead keys only after proving no consumption, with tests. Frontend #1 and
Frontend #2 execute in their own sections; UI/UX owns text and acceptance.

### DD1 drawer verdict

DD1 option B is approved: D5 is formally amended from dialog-only agent
detail to an inline-end detail drawer, with no separate agent-detail page.
Dialogs remain for confirmation and bounded forms. Frontend #1 owns both
the drawer shell and the agent-detail connection; UI/UX owns text and
acceptance; QA verifies; Frontend #2 owns drawer connection only in its
own sections. This is a recorded decision, not evidence that the drawer
exists; until it is merged and verified, agent detail still ships as the
page drill-in the audits measured.

## 3. Risk register

Severity uses observed impact only: **blocking** (can destroy data, expose
a secret, or invalidate a release verdict), **major** (can make a task
fail, mislead a decision, or exclude a user group), **minor** (friction
with a working alternative). Likelihood is **not estimated** for every row;
the trigger column states how the risk would be observed, not how often.

| ID | Risk | Trigger (observable) | Impact if realised | Owner | Closing evidence |
| --- | --- | --- | --- | --- | --- |
| UR-01 | Destructive confirmation executes on Enter (P0) | Keyboard opens any `entConfirm` dialog | Irreversible delete/uninstall without intent; blocking | Frontend #1 | Merged Cancel-focus fix + keyboard run per section |
| UR-02 | Loading state lies; duplicate submit (P0) | Slow mutation with dead `aria-busy` | Double apply, silent failure, false success; blocking | Frontend #1 | One `setBtnLoading` contract merged + observed busy state |
| UR-03 | State text diverges across three copy systems | Empty/error/stale state in FA or EN | Wrong or raw-key text (`tuNoVitals`) misleads recovery; major | Frontend #1/#2, UI/UX text | 62 `state.*` keys wired, dead keys proven and removed with tests |
| UR-04 | No visual baseline; regression ships unseen | Any shell or token change | Layout/RTL/theme breakage found by users first; blocking for sign-off | QA + UI/UX | 108 screenshots taken, approved baseline, diff policy |
| UR-05 | Stale data presented as live | Poll failure or hidden-tab return | Operator acts on old agent/tunnel state; major | Backend evidence, Frontend #1/#2 | Last-success timestamp + stale style, no invented threshold (D3/D12/Q1) |
| UR-06 | Secret or bundle exposed in toast, print, or copy fallback | Copy failure, print, share action | Credential disclosure; blocking | Frontend #1/#2 | Payload-class copy contract + print redaction verified |
| UR-07 | Agent detail pattern contradicts DD1 during transition | Drawer work merges partially | Two detail grammars, focus loss, deep-link breakage; major | Frontend #1 | Drawer shell + agent connection merged, page removed, QA run |
| UR-08 | Keyboard/AT exclusion in charts, tables, palette | Keyboard-only or screen-reader task | Task impossible without pointer; major | Frontend #1/#2 | Accessibility scripts executed in FA and EN, not code-read |
| UR-09 | Mobile data hidden instead of stacked | 375px viewport on agents/tunnels/benchmark | Operator cannot see the field that decides the action; major | Frontend #2 | Stacked layout verified at 375/768/1024/1440, no hidden data |
| UR-10 | Raw backend error reaches the user | Any failed mutation or load | Unactionable message, possible internal detail leak; major | Backend contract, Frontend #1/#2 | Errors mapped to approved keys; raw text never rendered |
| UR-11 | Parallel dialects re-enter through new work | New modal/toast/table/toolbar variant | Inconsistent focus, copy, and states return; major | UI/UX acceptance, Frontend #1 | Single-shell contract enforced in review + grep evidence |
| UR-12 | Release declared ready on pending evidence | Verdict cites open PRs or green CI alone | NO-GO conditions shipped as GO; blocking | Senior manager | Verdict cites merged SHA + denominators + QA evidence only |

No row may be downgraded because time passed, a related document was
written, or a fix is believed to be in flight. Downgrade requires the
closing evidence in the same row, on a merged commit, remeasured after the
merge. Residual risk after mitigation is **unknown** until that
remeasurement exists; it is never recorded as zero.

## 4. Mitigation and contingency rules

- Mitigation is the smallest merged change that removes the trigger, not a
  warning label around it. A confirmation that still focuses danger is not
  mitigated by stronger wording.
- Contingency (rollback, disable, manual recovery) must be rehearsed or
  explicitly recorded as absent. An unrehearsed rollback is a second risk,
  not a contingency.
- Waivers are manager verdicts with a named risk ID, scope, and expiry
  trigger. UR-01, UR-02, UR-04, UR-06, and UR-12 cannot be waived for a
  release verdict; they can only be closed by evidence.
- New risks enter with an owner, an observable trigger, a denominator or
  an explicit "no denominator yet", and closing evidence. A risk without
  an owner is escalated to the manager, never left unowned.
- Review is event-driven: after every merge wave, after any incident, and
  before any release verdict. A review with no new evidence reports "no
  movement" with the same denominators; it does not refresh dates to look
  current.

## 5. Readiness matrix

Checks per section: C1 owner named, C2 trigger observable, C3 impact
evidence merged, C4 mitigation defined, C5 contingency rehearsed,
C6 denominator explicit, C7 P0/SC9 gate cleared, C8 screenshot evidence.
Ownership is the only pass: triggers, impact, mitigation, and denominators
are partial because they rest on merged audits without execution evidence;
contingency, the P0/SC9 gate, and screenshots fail everywhere because no
rollback has been rehearsed, both P0s and the unwired copy system remain
open, and 0 of 108 screenshots exist.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | fail | partial | fail | fail |
| agents | pass | partial | partial | partial | fail | partial | fail | fail |
| topologies | pass | partial | partial | partial | fail | partial | fail | fail |
| tunnels | pass | partial | partial | partial | fail | partial | fail | fail |
| cores | pass | partial | partial | partial | fail | partial | fail | fail |
| benchmark | pass | partial | partial | partial | fail | partial | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Screenshots remain
**0/108** (94 shootable, 14 blocked). No section acceptance, compliance,
or sign-off is claimed.

## 6. Queue

| ID | Action | Owner |
| --- | --- | --- |
| UQ1 | Close UR-01: Cancel initial focus in `entConfirm`, keyboard-verified | Frontend #1 |
| UQ2 | Close UR-02: one `setBtnLoading` contract, observed `aria-busy` | Frontend #1 |
| UQ3 | Wire the 62 SC9 keys; prove and remove 29 dead keys with tests | Frontend #1/#2 |
| UQ4 | Take the 108 screenshots and approve a baseline with QA | QA + UI/UX |
| UQ5 | Publish last-success/stale evidence; no invented threshold | Backend |
| UQ6 | Enforce payload-class copy and print redaction for secrets | Frontend #1/#2 |
| UQ7 | Land DD1 drawer and remove the separate agent-detail page | Frontend #1 |
| UQ8 | Execute accessibility scripts in FA and EN; record not-run honestly | QA |
| UQ9 | Verify stacked layouts hide no data at 375/768/1024/1440 | Frontend #2 |
| UQ10 | Rehearse rollback/contingency or record its absence per release | DevOps + manager |

## 7. Dependency and order

This register has no hard dependency and changes no code. It should land
before the next release verdict so UR-01 to UR-12 are the named risks that
verdict must answer, and it takes its exact place only after a fresh
manager verdict. The design-docs index update remains last, after a
recount. Closing any risk above requires merged evidence and
remeasurement; this document alone closes none of them.
