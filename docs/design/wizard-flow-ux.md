# Wizard flow UX — Quantum UI Lead, UI/UX

Status: design specification and code audit on merged `dev` `4c782e9`.
Open/pending pull requests receive no credit. This document changes no panel
code, invents no entity, field, role, threshold or Backend contract, and
claims no browser, device, assistive-technology, screenshot or sign-off
execution. Screenshots remain **0/108**.

Related merged standards:
[modal/dialog](modal-dialog-standard.md),
[form/validation](form-validation-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md),
[accessibility](accessibility-standard.md), and
[keyboard/focus audit](keyboard-focus-audit.md).

## 1. What ships today

Six wizard families ship, each with its own shell, step indicator and
state model. No shared wizard component exists:

- **Agent** (3 steps, `.mtb-modal`): name → side/country/datacenter →
  expiry, then a token/install-command result page
  (`meshtabs.js:2424-2497`). It is the only wizard with a persisted
  draft: `quantum_agwiz` in localStorage, restored silently on reopen,
  cleared on mint (`meshtabs.js:2613-2670`). Step dots are plain divs
  with no `aria-current`; validation is a toast plus focus
  (`meshtabs.js:2585-2611`); every step change focuses the first input
  (`meshtabs.js:2580-2582`).
- **Mesh tunnel** (6 steps, `.mtb-modal`): topology → Iran → foreign →
  engine → method/params → key+review (`meshtabs.js:1892-2173`). A ring
  counter shows `step/6` with no `aria-current`
  (`meshtabs.js:2145-2160`). `valid()` gates Next per step
  (`meshtabs.js:2137-2144`), but failure is still a toast, there is no
  draft, and success closes the dialog with a toast — no result step,
  no summary of what was created (`meshtabs.js:2249-2252`).
- **Topology** (two `.ent-modal` wizards): new-tunnel type → settings →
  review, plus a bundle hand-off screen on the hub side
  (`topology.js:1790-2403`), and add-topology name → Iran DC → foreign
  DC → engine (`topology.js:2404-2845`). The tunnel wizard is the only
  one with `aria-current="step"` (`topology.js:1975-1980`); the
  add-topology dots carry the step name only in `title=`
  (`topology.js:2619-2623`). Back preserves typed values
  (`topology.js:2207-2211`); neither wizard persists a draft, and
  partial creation is reported honestly in a toast
  (`topology.js:2813-2824`).
- **Benchmark** (4 steps, in-page): topology → Iran agent → foreign
  agent → cores (`app.js:9764-10281`). The strongest flow: stepper
  buttons disable future steps, Next enables only on a valid pick,
  dependent picks revalidate when an earlier pick changes, and a
  running/finished run is resumed from server state on load
  (`app.js:9796-9813`, `app.js:9985-10007`). The stepper has no
  `aria-current`, step changes move no focus, and the picks themselves
  are not persisted — only the run is.
- **Xray** (4 steps, in-page): mode → profile/servers/ports → review →
  bring-up result with bundle (`app.js:7175-7600`). Step nav is an
  `<ol>` with classes only, no `aria-current` (`app.js:7206`); Cancel
  discards without a dirty check (`app.js:7201`, `app.js:7210`); no
  draft, no focus management on step change.
- **Setup** (7 steps, separate page `/mesh-wizard`): datacenters →
  Iran → foreign → slots → weights → forwards → review+create
  (`wizard.js:1-13`). The weakest flow: Next is never gated — the
  `need_dc`/`need_srv`/`need_engines` strings exist but only
  `need_dc` is ever shown, inside step 2 (`wizard.js:737`,
  `wizard.js:217`); state is memory-only, so a reload restarts at
  step 1 after real datacenters/servers may already have been created;
  errors are raw `e.message` (`wizard.js:125`, `wizard.js:676`); the
  status page polls with raw English state pills (`wizard.js:684-723`).
  It also carries a third, private FA/EN dictionary (`wizard.js:18-64`)
  and its own inline CSS with off-token colors (`wizard.html:14-43`).

Cross-cutting: `beforeunload` occurs zero times in the panel, so no
wizard warns before a reload/close discards progress. Two modal
systems host wizards (`.ent-modal`, `.mtb-modal`) against the merged
single-modal decision. Zero of the 62 `state.*` keys from
[state copy FA/EN](state-copy-fa-en.md) are wired into any wizard, and
`tuNoVitals` still renders as a raw key (`meshtabs.js:1756`).

## 2. One wizard shell

One wizard component on the single `.ent-modal` shell (in-page for
benchmark/xray, same contract), owned by Frontend #1; family adoption
by Frontend #2. A wizard is declared as data: ordered steps, each with
a title key, a `valid()` predicate over the draft, and an optional
review/result step. The shell renders the indicator, footer and focus
behaviour; families render only step bodies. No family keeps a private
stepper, ring, dots or footer again. The setup page either adopts the
shell inside the panel or is retired by manager verdict — it does not
keep a third dictionary and stylesheet (WZ1).

## 3. Steps and indicator

- The indicator is an ordered list; the current step carries
  `aria-current="step"`, completed steps are marked done with text,
  not color alone, and future steps are not focusable until reached.
  Completed steps may be revisited by click/keyboard; revisiting never
  discards later values, it revalidates them (§5).
- "Step x of n" is visible text and part of the dialog's accessible
  description. A ring/dot graphic is decorative (`aria-hidden`) and
  never the only carrier of progress or step names; `title=` never
  carries a step name.
- Step count is fixed for a given entry path and declared up front.
  A conditional step (bundle hand-off, foreign paste) is announced in
  the count from the start or labelled as a result screen, never
  silently inserted so the denominator changes mid-flow.
- One decision per step stays the rule the mesh-tunnel wizard already
  follows; a step that needs scrolling at 375px or 200% zoom is split,
  not shrunk. Footer actions stay visible without scrolling the page
  behind the dialog.

## 4. Navigation, cancel and dirty state

- Back always preserves every typed/picked value, including values on
  later steps. Back is hidden (not disabled) on step 1; the header ×
  and an explicit Cancel are the exit affordances, identical in
  behaviour.
- Exiting with unsaved input asks once — keep editing / discard /
  save draft where §6 applies — with initial focus on the safe
  choice. Exiting with no input, or after a completed result, never
  asks. Escape behaves exactly like Cancel.
- Next is never a dead button: it is enabled and, when the step is
  invalid, moves focus to the first invalid field with its inline
  error (§5); or it is disabled only alongside visible text naming
  what is missing. A disabled Next with no reason, and a toast as the
  only reason, are both forbidden.
- The final action is labelled with its verb and object (Create
  tunnel, Mint token, Start benchmark), never "Next" or "Done" on the
  step that commits. While committing, the footer is busy-locked
  (§8) and Back/Cancel cannot abandon a half-applied create silently.

## 5. Validation

- Per-step validation follows the
  [form/validation standard](form-validation-standard.md): inline error
  under the field, `aria-describedby` joining hint + error,
  `aria-invalid`, and focus to the first error on a failed Next.
  Toast-only validation (agent, mesh tunnel today) is retired.
- Changing an earlier pick revalidates dependent later picks the way
  benchmark already does: an invalidated pick is cleared with a
  visible note on its step, never silently kept into the payload and
  never silently dropped without a trace.
- Server rejection lands back on the step and field it belongs to,
  mapped to a copy key; raw Backend text is never shown (setup
  wizard's `e.message` is the counterexample). If the server cannot
  attribute the error, it shows in the dialog's error region with the
  draft intact and retry possible without re-entry.
- Eligibility is shown before commitment: an unpickable option states
  its reason in place (benchmark's offline/same-datacenter cards are
  the model), not after a failed submit.

## 6. Resume and drafts

- Every wizard that collects more than one step of input persists a
  draft (the agent wizard's `quantum_agwiz` is the seed, generalised):
  step, values and picks, keyed per wizard and per target entity where
  one exists. Secrets are never persisted — tokens, keys, passwords
  and bundle contents stay memory-only, and a restored step that held
  one says so and asks again.
- Restore is announced, never silent: reopening shows "draft restored"
  with its age and a Start over action. A draft whose referenced
  entities no longer exist restores with those picks cleared and
  named, per §5.
- Drafts expire and are cleared on success, on explicit discard, and
  on logout/session change. The expiry value comes from Backend/QA
  evidence or manager verdict; none is invented here (WZ4). Storage
  being blocked is announced once, not swallowed.
- Server-side resume beats local drafts where the work already exists
  server-side (benchmark run, created topology): reopening reattaches
  to the real state and says what already happened, instead of
  offering to create it again. Re-running a create that the Backend
  makes idempotent must say it converges; where it is not idempotent,
  the result step (§7) is the guard.

## 7. Review and result

- Every committing wizard has a review step or review block naming
  exactly what will be created/changed, with secrets masked, before
  the final action. The mesh-tunnel key page and setup review are the
  seed; agent mint and benchmark start gain the same summary.
- The result is a step, not a toast: what was created (names/ids),
  what partially failed and what that means, and the next action
  (open the entity, copy the bundle/token, run again). Partial
  success is a first-class result with per-item status; "created but
  not pushed/recorded" is stated as plainly as add-topology already
  states it. Closing the dialog is never the success signal.
- One-time secrets on the result step (agent token, bundle) carry
  copy actions with honest feedback, a warning that they will not be
  shown again where that is true, and focus lands on the result
  heading. The result survives an accidental close only where the
  Backend can re-show it; otherwise the warning is explicit before
  closing.
- A failed commit keeps the user in the wizard on the review step
  with the draft intact; retry does not duplicate already-created
  items, or says plainly that it may and what to check.

## 8. Focus, keyboard and announcements

- Opening a wizard focuses the dialog heading or first field,
  consistently; closing returns focus to the opener. Step change
  focuses the step heading (programmatically, `tabindex="-1"`) and
  announces "Step x of n: title" in a polite live region — focusing
  the first input instead (agent today) is acceptable only where the
  step is a single field, and the announcement still happens.
- The dialog traps focus, Escape equals Cancel (§4), and Enter in a
  text field advances only where it cannot commit the final action.
  No keyboard shortcut commits a create.
- Busy state on commit uses the shared button-loading contract with
  `aria-busy`; the whole footer locks, progress is announced, and a
  long commit follows the long-operation contract rather than a
  frozen dialog.
- RTL mirrors the footer and indicator direction; step numbers and
  technical values stay Latin inside `<bdi>`. Touch targets meet the
  44px coarse-pointer floor, including stepper buttons and ×.

## 9. Copy: one system (SC9)

Per the SC9 verdict, the approved `state.*` keys and exact FA/EN text
of [state copy FA/EN](state-copy-fa-en.md) (#77) are the single source
for state text in every wizard: no parallel system, synonymous key or
new hardcoded text. Implementation wires the same 62 keys into code,
adds `tuNoVitals` with the approved #200 text, and removes the 29 dead
keys only after proving no consumption, with tests. The setup wizard's
private dictionary and the topology wizards' inline FA strings migrate
into the same system; wizard-specific labels follow the same key
discipline. UI/UX owns text and acceptance; Frontend #1/#2 execute
their own sections.

## 10. Gates

Both known P0s gate wizard acceptance: `entConfirm` initial focus on
the danger button (`app.js:260`) — any wizard discard/confirm sits on
it — and the shadowed `setBtnLoading` (`app.js:117` vs `app.js:1542`)
with dead `aria-busy`, which the commit busy state (§8) depends on.
No wizard is accepted while either stands.

## 11. Matrix — 6 families × 8 checks = 48

Checks: C1 indicator + `aria-current`; C2 Back preserves values;
C3 validation gating + inline errors; C4 resume/draft; C5 cancel +
dirty guard; C6 focus + announcement; C7 review + result step;
C8 SC9 single copy system.

| Family | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Agent | partial | pass | partial | partial | partial | partial | partial | fail |
| Mesh tunnel | partial | pass | partial | fail | fail | partial | fail | fail |
| Topology | partial | pass | partial | fail | partial | partial | partial | fail |
| Benchmark | partial | pass | pass | partial | partial | fail | pass | fail |
| Xray | partial | partial | partial | fail | partial | fail | partial | fail |
| Setup | partial | partial | fail | fail | fail | fail | partial | fail |

**Tally: 6 pass / 25 partial / 17 fail of 48.** Back-preservation is
the only near-universal pass; SC9 fails in all six families, resume
fails in four, and no family announces step changes.

## 12. Fix queue

| ID | Item | Owner |
|---|---|---|
| WZ1 | One wizard shell on `.ent-modal`; retire `.mtb-modal` wizards and the setup page's private dictionary/CSS, or retire the page by verdict | Frontend #1, manager verdict |
| WZ2 | Indicator contract: list + `aria-current="step"` + visible "x of n" in all six families | Frontend #1 |
| WZ3 | Inline validation + focus-first-error; retire toast-only validation; Next never dead without a reason | Frontend #1/#2 |
| WZ4 | Generalised drafts: announced restore, secret exclusion, expiry from Backend/QA evidence, clear on success/logout | Frontend #1, Backend evidence |
| WZ5 | Cancel/Escape dirty guard with safe initial focus; `beforeunload` while a dirty wizard is open | Frontend #1 |
| WZ6 | Review + result step for agent mint, mesh tunnel and benchmark start; partial as first-class result | Frontend #2 |
| WZ7 | Step-change focus to heading + live announcement; focus return to opener everywhere | Frontend #1 |
| WZ8 | Setup wizard gating (Next validates), raw-error removal, or retirement under WZ1 | Frontend #2 |
| WZ9 | SC9 wiring: 62 keys, `tuNoVitals` #200 text, dead-key removal after proof + tests | Frontend #1/#2, UI/UX text |
| WZ10 | Acceptance: matrix re-measure, keyboard/RTL/theme pass, screenshots when the 108-shot run executes | QA, UI/UX |

Screenshots remain **0/108**; no sign-off is claimed. This spec is
independent of other open design PRs and is proposed before the
Frontend shell/modal implementation wave so WZ1–WZ3 are in scope from
the start; #190 (design index) remains last.
