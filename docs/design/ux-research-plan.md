# UX research plan

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This plan
defines how user evidence may be collected and used. It records **no
participant, session, quotation, finding, satisfaction score, or usability
result**: none has been run for this plan, and none is invented here.

## 1. Non-negotiable evidence rules

- A research question is answered only by evidence collected under this plan
  or by already merged audit evidence, named with its denominator.
- Pending PRs receive no credit. Only merged `dev` code and merged documents
  are counted as the current product state.
- No participant count, recruitment source, incentive, session length,
  success rate, severity distribution, or completion threshold is asserted
  until the manager approves a study brief with those fields filled from a
  real source.
- A click, session length, traffic value, benchmark rank, or support absence
  is never presented as satisfaction, comprehension, or ease of use.
- Findings keep their denominator: attempted tasks, completed tasks,
  excluded sessions with reason, language, section, build SHA, and evidence
  type. Unlike denominators are never summed or averaged into one UX score.
- Screenshots remain **0/108** (94 shootable, 14 blocked). Research does not
  replace the screenshot, keyboard, assistive-technology, or device evidence
  required for sign-off, and this plan is not sign-off.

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

Research tasks therefore test comprehension of the approved copy route, not
a researcher-written paraphrase. A wording problem found in a session is
recorded against the exact key and returned to UI/UX; it never authorises a
session-local synonym.

### DD1 — agent detail drawer

D5 is formally amended from dialog-only to an inline-end detail drawer for
agent detail; the separate detail page is removed; dialog is only for
confirmation or a limited form. Frontend #1 owns both the drawer shell and
the agent-detail connection; UI/UX owns text and acceptance; QA verifies;
Frontend #2 owns drawer connection only in its own sections. This is a
decision, not an implementation claim, so no session may be reported as
testing the drawer until the merged build actually contains it.

### Other standing decisions

- D1: no bulk selection in phase 2; research must not present bulk as
  shipped or use it to bypass the verdict gate.
- D2: Backend owns the pending transition; no UI threshold is invented.
- D3/D12/Q1: stale presentation needs the Backend last-success timestamp and
  a limit from Backend/QA evidence; researchers do not choose a limit.
- D4: agents keep fixed order; no agent sorting task is written as if
  sorting exists.
- Q4: FA text with Latin technical values in `<bdi>`; FA Jalali and EN
  Gregorian dates with explicit locale.

## 3. Research questions by section

Each question is a question, not a finding. A study brief selects a subset,
states the decision each answer will inform, and names the owner who will
act on it before any recruitment begins.

| Section | Research questions | Decision the evidence informs |
|---|---|---|
| dashboard | Can an operator tell fleet health, stale data, and agent traffic rate apart? Which value is read first when a section is degraded? | Label and hierarchy acceptance under Q1–Q6 |
| agents | Can an operator find one agent, read its state, and open its detail without losing list context? Is fixed order understood? | Drawer acceptance under DD1; D4 confirmation |
| topologies | Can an operator trace a node/link relationship and return to the same list position? Is graph state distinguishable from tunnel state? | Graph/list parity and status vocabulary |
| tunnels | Can an operator identify the active tunnel, its engine, and a checking versus down state? Is the recommender understood as advice, not auto-decision? | Status wording and recommender acceptance |
| cores | Can an operator distinguish not-installed, outdated, running, and stopped, and predict what install/update will change? | Core state copy and confirmation tier |
| benchmark | Can an operator tell unmeasured from zero, partial from completed, and failed from error? Is rank understood only where measurement exists? | Benchmark state copy and no-fake-zero rule |

Cross-section questions cover the five states (empty, loading, error,
partial, stale/unknown), FA/EN comprehension of the same approved keys,
keyboard-only task completion, and recovery after a failed action. A
question that needs a Backend meaning is routed to Backend first; research
never supplies the missing semantics.

## 4. Study types and when each is allowed

| Study | Use | Gate before starting |
|---|---|---|
| Moderated task session | Comprehension, navigation, recovery, drawer and dialog behaviour | Approved brief, consent text, seeded non-production data, exact build SHA |
| Unmoderated task session | Only tasks with no destructive action and no secret entry | Same gates, plus a stop rule for data exposure |
| Diary / field note | Operational context over time | Manager verdict on data handling and retention |
| Survey | Only questions whose population and denominator are known | Manager verdict; no score without a defined population |
| Analytics review | Only events already defined and approved for collection | Backend/DevOps evidence of the event contract |

No study type is pre-approved by this document. The manager verdict names
the study, owner, population source, and decision deadline. QA evidence
(keyboard, AT, device, screenshots) stays a separate track with its own
denominators; a research session never closes a QA item by itself.

## 5. Participant and ethics contract

- Eligibility is written as observable criteria in the study brief. This
  plan invents no persona, role, employer, or participant.
- Recruitment source, consent wording, recording choice, data retention,
  and deletion route are named before contact. Any field left blank blocks
  recruitment.
- Sessions use seeded or synthetic data. Real credentials, bundles, keys,
  terminal input, search text, and production identifiers are never task
  material and never enter notes, recordings, or transcripts.
- A participant may stop at any time; a stopped session is recorded as
  excluded with reason, never counted as failure or success.
- FA and EN sessions are reported separately before any combined statement,
  and a combined statement is allowed only when both denominators are shown.
- Accessibility needs are accommodated by the session design; an
  accommodation is recorded as session context, not treated as a product
  pass. AT execution evidence remains QA-owned.

## 6. Task script contract

Every task in an approved brief carries: section, starting state, exact
build SHA, language, seed/fixture identifier, the user goal in neutral
words, allowed assistance levels, success evidence, failure evidence,
exclusion rule, and the decision the result informs. The script must not:

- name the control the participant is expected to find;
- paraphrase approved state copy into a hint;
- ask for a real secret or a destructive action on real data;
- present pending-PR behaviour, bulk selection, agent sorting, a stale
  threshold, or the DD1 drawer as shipped before it is merged;
- continue after a data-exposure or safety stop condition.

Assistance is logged by level. A task completed after the facilitator names
the control is not counted with unassisted completions.

## 7. Analysis and reporting contract

- Raw notes keep observation separate from interpretation. A quotation is
  used only with consent and only in the language spoken; translation is
  labelled as translation.
- Each finding states: section, task, denominator, language split, build
  SHA, evidence type, affected approved copy key or component where
  relevant, owner, and the decision requested.
- Severity is assigned by observed consequence (blocked, misled, delayed,
  cosmetic) with the observation attached. No frequency claim is made from
  a sample whose population is undefined.
- Contradictory observations are reported together; they are not averaged
  away. A finding that contradicts a merged audit result triggers
  re-measurement on the audit denominator, not silent replacement.
- The report ends with decisions taken, decisions deferred with owner and
  next step, and evidence still missing. “No finding” is reported as no
  evidence, never as proof that a problem is absent.

## 8. Gates that research cannot waive

Both P0s block acceptance in every section, whatever a session shows:

1. `entConfirm` initially focuses the danger action (`app.js:260`); safe
   focus must land on Cancel.
2. `setBtnLoading` is shadowed (`app.js:117` versus `app.js:1542`) and
   `aria-busy` is dead.

Denominators stay separate and are never summed: criteria 59 (7 pass /
41 partial / 11 fail), screenshots 108 with 0 taken, pilot 48 with 0 pass,
keyboard 48 (11/32/5), and RTL/theme 48 (12/35/1). No compliance claim is
made, and no research result converts these into a pass.

## 9. Readiness matrix

Checks: C1 research questions written, C2 approved recruitment source,
C3 consent/privacy contract, C4 task script contract, C5 denominator rule,
C6 analysis/reporting rule, C7 decision owner named, C8 executed session
evidence. C2 is partial everywhere because criteria exist but no approved
recruitment source does; C4 is partial because the contract exists but no
approved per-study script does; C8 fails everywhere because zero sessions
have been run.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | partial | pass | partial | pass | pass | pass | fail |
| agents | pass | partial | pass | partial | pass | pass | pass | fail |
| topologies | pass | partial | pass | partial | pass | pass | pass | fail |
| tunnels | pass | partial | pass | partial | pass | pass | pass | fail |
| cores | pass | partial | pass | partial | pass | pass | pass | fail |
| benchmark | pass | partial | pass | partial | pass | pass | pass | fail |

**Tally: 30 pass / 12 partial / 6 fail of 48.**

## 10. Queue

| ID | Work | Owner |
|---|---|---|
| RP1 | Approve the first study brief: decision, questions, population source, denominator | Manager, UI/UX |
| RP2 | Name recruitment source, consent wording, retention, and deletion route | Manager, UI/UX |
| RP3 | Provide seeded non-production fixtures for the six sections | Backend, DevOps, QA |
| RP4 | Write per-study task scripts under §6 without naming controls or paraphrasing copy | UI/UX |
| RP5 | Confirm the exact build SHA contains every behaviour a script assumes, including DD1 | Frontend #1, QA |
| RP6 | Close both P0 gates before any acceptance claim from sessions | Frontend #1 |
| RP7 | Wire the exact 62 SC9 `state.*` keys so sessions test shipped copy | Frontend #1/#2, own sections |
| RP8 | Run sessions only after RP1–RP5; report FA/EN denominators separately | UI/UX, QA |
| RP9 | Convert findings into owned decisions or explicit deferrals; re-measure audit conflicts | UI/UX, manager verdict |
| RP10 | Capture the 108 screenshots and QA evidence separately; no research substitution | QA, DevOps environment |

Dependency: this plan depends on merged #77 and #200 copy sources and on
the SC9/DD1 verdicts; execution depends on RP1–RP5 and on merged behaviour
matching each script. It should land before any recruitment so no session
starts without a denominator, consent contract, or decision owner; #190
remains last after a recount. No merge, `main`, or workflow change is
proposed here.
