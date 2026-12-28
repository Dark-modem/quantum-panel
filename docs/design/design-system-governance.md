# Design system governance — Quantum Panel

Owner: Quantum UI Lead — UI/UX (design standard, text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how the design system
changes; it does not implement a change, waive a gate, or claim sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[component inventory](component-inventory.md),
[typography and spacing](typography-spacing-standard.md),
[iconography](iconography-standard.md),
[status and badge](status-badge-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Design standard, tokens, component states, copy text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 / #2 in their sections | QA |
| Design-system implementation and pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption outside the pilot, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, timestamps, thresholds, error contracts | Backend | Backend | QA |
| Release, server, and token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner may approve its own exception. A change that crosses ownership is
split into one record per owner; a shared record names one accountable owner,
never "the team". QA only verifies and does not own a fix. UI/UX does not
implement panel code unless a manager task explicitly expands scope.

## 2. What is governed

The governed surface is exactly: design tokens, component contracts and
states, section specifications, status vocabulary, state copy, iconography,
typography and spacing, motion, responsive behaviour, accessibility
behaviour, and the screenshot/acceptance evidence that proves them. A topic
standard wins over the component inventory for its topic; code on merged
`dev` wins over any preview page. A conflict between two merged documents is
recorded as a question for the manager, not silently resolved by editing
one side.

## 3. Versioning

No design-system version exists on merged `dev` today; this section is a
proposal that takes effect only with a manager verdict. Until then every
change is identified by its pull request and merge commit, and no version
number may be quoted.

- **Major** — a breaking change: a token, component, state, or copy key is
  removed or renamed, a required behaviour changes, or a section must
  migrate. Requires a manager verdict, a migration note per affected
  section, and re-measurement on the affected denominators.
- **Minor** — an additive change: a new token, component, variant, or key
  that existing sections may adopt without migration.
- **Patch** — a correction that restores documented behaviour or fixes text
  without changing a contract.
- Every version has a changelog entry naming the pull requests, the owners,
  the denominators re-measured, and the evidence. A version is never
  announced from a pending pull request.
- Copy keys follow the same classes: adding a key is minor, changing the
  approved text of a key is major for every surface that renders it, and
  removing a key is major and needs proof of no consumption plus tests.

## 4. Change lifecycle

1. **Propose** — one record: problem, affected sections, owner, denominator
   that will move, and the evidence that will prove it.
2. **Verdict** — the senior manager decides; a proposal without a verdict
   changes nothing and receives no credit.
3. **Implement** — the executing owner changes code or documents in one
   pull request per task branch, titled with name and role.
4. **Verify** — QA verifies against the named denominator; green CI alone
   is never acceptance, and code reading alone never passes a visual,
   keyboard, assistive-technology, or device item.
5. **Accept** — UI/UX accepts text and visual behaviour; the manager gives
   the final verdict and exact merge order.
6. **Record** — the changelog and decision log are updated in the same
   change or a named follow-up; a superseded decision links to its
   replacement and is never deleted.
7. **Re-measure** — after a merge wave, affected tallies are re-measured on
   the same denominators; a tally never moves on pending work.

## 5. Deprecation and removal

- A token, component, variant, or key is deprecated only by a recorded
  verdict naming its replacement or stating that none exists.
- Deprecated items stay working until removal; removal is a major change
  with proof of no consumption and tests, per section.
- No deprecation period is invented here. Any duration, warning surface, or
  forced migration date needs a manager verdict with Backend/Frontend
  evidence.
- Dead code that contradicts the standard (a second modal, toast, badge, or
  copy system) is debt with a named owner, not a supported alternative.

## 6. Exceptions

An exception is a written record with: the rule, the section and surface,
the reason, the accountable owner, the evidence that the exception is
needed, the expiry condition, and the manager verdict. An exception without
an expiry condition is a proposed standard change and must be decided as
one. Exceptions never apply to the two P0 gates, to SC9 copy wiring, or to
missing screenshot evidence in a release verdict.

## 7. Standing verdicts that governance must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved #200 text, and
  removes the 29 dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections; UI/UX owns
  text and acceptance; QA verifies. Zero of 62 keys are wired today.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the agent-detail
  connection; UI/UX owns text and acceptance; QA verifies; Frontend #2 owns
  drawer connection only in its own sections. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA evidence.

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

Unlike denominators are never added, averaged, or turned into one design
score. A governance change names the single denominator it moves; moving a
tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 token and
component contract, C3 version and changelog, C4 deprecation path,
C5 exception record, C6 P0 gate closed, C7 SC9 copy wired,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | fail | fail | partial | fail | fail | fail |
| agents | pass | partial | fail | fail | partial | fail | fail | fail |
| topologies | pass | partial | fail | fail | partial | fail | fail | fail |
| tunnels | pass | partial | fail | fail | partial | fail | fail | fail |
| cores | pass | partial | fail | fail | partial | fail | fail | fail |
| benchmark | pass | partial | fail | fail | partial | fail | fail | fail |

Tally: **6 pass / 12 partial / 30 fail of 48**. Ownership is the only pass;
versioning, deprecation, both P0 gates, SC9 wiring, and screenshot evidence
fail in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| GV1 | Manager verdict on the versioning proposal in section 3 | Manager, UI/UX |
| GV2 | Changelog record format bound to merge commits and denominators | UI/UX, QA |
| GV3 | Token/component deprecation register with replacement or none | UI/UX, Frontend #1 |
| GV4 | Exception record template with expiry condition | UI/UX, Manager |
| GV5 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GV6 | Wire the 62 SC9 keys and `tuNoVitals`; remove dead keys after proof | Frontend #1, Frontend #2 |
| GV7 | Implement the DD1 drawer shell and agent-detail connection | Frontend #1, QA |
| GV8 | Resolve merged-document conflicts by manager verdict, not silent edits | Manager, UI/UX |
| GV9 | Re-measure affected denominators after each merge wave | QA, UI/UX |
| GV10 | Produce the 108 screenshots and baseline before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this governance proposal is independent and should
be decided before the next design-system change so versioning, deprecation,
and exception records apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains last, after a
recount.
