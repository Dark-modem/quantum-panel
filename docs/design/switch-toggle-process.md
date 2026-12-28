# Switch and toggle process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (binary-state semantics, switch and
toggle presentation, immediate-versus-deferred contract, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
two-state setting, feature, or view option enters, changes, or
leaves the panel. It changes no control, implements nothing,
waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[status badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Switch/toggle semantics, presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Switch/toggle implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Setting meaning, eligibility, effect, persistence | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what a setting means, when
it takes effect, and whether it may change; UI/UX states how its
state is labelled, announced, and reached. Neither may invent the
other's half: a switch never promises an effect, immediacy, or
eligibility Backend has not published, and a real Backend setting
is never hidden behind a decorative toggle.

## 2. Switch and toggle behaviour on merged `dev` today

No switch ships at all: `role="switch"` and `aria-checked` on a
binary control appear nowhere in the ten panel files, and there is
no track-and-thumb component, token, or class. Two-state meaning
is carried by four unrelated dialects instead. Native checkboxes
are the largest: 35 `type="checkbox"` carriers (20 in
`index.html`, 13 in `app.js`, one each in `mesh.js` and
`topology.js`) at 18px with `accent-color:var(--ac-fill)`
(`tokens.css:21`), growing to a 24px box inside a 44px label row
on coarse pointers (`base.css:192-194`) — honest native semantics,
but the same control means three different things: an immediate
setting saved on change (`clHubForward` with
`onchange="clSettingsSave()"`, `index.html:2211`), a deferred form
field applied only on save (tunnel `enabled` read from `tuSetEn`
inside the save handler, `meshtabs.js:4143`), and a selection in a
picker (cores install rows, `app.js:13060`), with nothing in the
presentation telling the operator which contract applies.

Toggle buttons are the second dialect: `aria-pressed` appears 78
times across five files, correctly on the password reveal
(`index.html:1482`), sidebar collapse (`index.html:1509`), chart
series legends (`index.html:1661-1664`), and swap options
(`app.js:6465`), but the same pressed state is also used for
one-of-many segmented choices (metric range `24H`/`7D`/`30D`,
`index.html:1653-1655`; setup role and engine picks,
`index.html:2305-2317`), where radio semantics with
`aria-checked` already exist elsewhere (`index.html:2019-2034`,
`app.js:1965-1966`). Verb buttons are the third dialect: cores
start, stop, install, and uninstall are plain action buttons whose
label flips with state (`meshtabs.js:3191-3200`), so current state
is inferred from the offered verb and never stated. Label-flipping
preference toggles are the fourth: theme and language buttons
announce the destination, not the current value, carry no pressed
or checked state, and the theme label is hardcoded English with
`data-i18n` removed at runtime (`app.js:568-581`). No dialect has
a pending, busy, or failed state of its own: a save disables its
button (`meshtabs.js:4150`) while the checkbox that carries the
setting stays live and already flipped, `indeterminate` appears
nowhere, disabled reasons ride in `title` alone
(`app.js:13060`), and `forced-colors` appears nowhere in the ten
panel files, so every accent-coloured checked state is unproven
there.

## 3. The switch and toggle contract

- **One binary control, three named kinds.** An immediate setting
  is a switch: flipping it applies the change. A deferred setting
  is a checkbox inside a form with an explicit save. A view option
  is a toggle button with `aria-pressed`. One-of-many choice is
  never a toggle; it is a radio group or segmented control with
  `aria-checked`. The kind is chosen by contract, never by habit,
  and the same setting never changes kind between sections.
- **Immediacy is stated, never implied.** A switch applies on
  flip and says so by its placement outside any form; a checkbox
  never applies until save, and its form states that. A control
  that looks immediate but waits, or looks deferred but saves on
  change, is forbidden.
- **State is named in words.** Every switch and toggle has a
  visible label naming the setting, and its current state is
  announced to assistive technology (`aria-checked` on a switch,
  `aria-pressed` on a toggle button, native checked on a
  checkbox). The label names the setting, never only the
  destination; a verb button that flips state also states the
  current state in adjacent text.
- **Pending and failure are first-class.** While a flip is being
  applied the control shows a busy state and cannot be flipped
  again; on failure it returns to the previous state and the
  error is announced, never left showing a state Backend did not
  accept. Optimistic display without rollback is forbidden.
- **Eligibility is discoverable.** A setting that cannot change
  is disabled with its reason reachable by keyboard, touch, and
  assistive technology, never `title` alone. Backend owns why;
  UI/UX owns how the reason is reached. Unknown or unloaded state
  renders as unknown, never as off.
- **Geometry and keyboard are declared.** The whole label row is
  the target, meeting the 32px fine-pointer and 44px touch
  floors; Space flips a switch, checkbox, or toggle button, focus
  is visible, and flipping never moves focus or scrolls the page.
  Controls wrap with their labels at 1440/1024/768/375 and 200%
  zoom and read correctly in FA/RTL and EN/LTR, with the switch
  thumb travelling on the inline axis.
- **Appearance is tokenised and survives.** Track, thumb, checked
  fill, and label from tokens in both themes and every accent
  preset; on/off is never colour alone (thumb position plus state
  word or icon), text contrast at least 4.5:1, state cue at least
  3:1 against adjacent colours, and in forced-colors the boundary,
  thumb, and state survive in system colours (`Canvas`,
  `CanvasText`, `Highlight` for the on state and focus). Reduced
  motion removes thumb travel without removing the state change.
- **Dangerous flips confirm.** Turning off a protection, alert,
  or live service follows the confirmation contract with initial
  focus on Cancel; a switch is never the confirmation.

## 4. Proposal gate

Every switch or toggle change is one record naming: the change
class (add, remove, re-kind, make-immediate, make-deferred,
restyle); the section and the Backend-published setting it
controls; the kind (switch, deferred checkbox, toggle button) and
why; the exact FA and EN label and state words; the effect and
its timing as Backend publishes them; the pending, failure, and
rollback behaviour; the eligibility rule and disabled reason; the
surfaces and sections affected; the call-site denominator counted
on merged `dev` before the change, checkbox, `aria-pressed`,
verb-button, and label-flipping carriers included; the keyboard,
touch, and assistive-technology path; contrast pairs in both
themes; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned,
not queued. Repurposing a toggle to carry a one-of-many choice,
or a checkbox to carry an immediate setting, is forbidden. No
effect, immediacy, or eligibility is invented here; an unproven
setting stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Non-colour, keyboard, and failure proof, every change

Proof is per surface, never per component in isolation, in FA and
EN, light and dark.

- With colour removed entirely, on, off, disabled, and unknown
  are still distinguishable from thumb position, state word, or
  shape alone.
- A screen reader hears the setting name and its current state
  for every switch, checkbox, and toggle button, hears busy while
  a flip applies, and hears the failure and restored state when
  Backend refuses.
- With no pointer at all, Tab reaches every control, Space flips
  it, focus stays put and visible, and the disabled reason is
  reachable; on touch, the label row meets the 44px floor and a
  tap flips exactly once.
- A failed, timed-out, or refused flip returns the control to
  its previous state with an announced error; no surface keeps
  showing an unaccepted state, and a reload shows the Backend
  state, not the last flip.
- An immediate switch and a deferred checkbox are distinguishable
  before touching either, and leaving a form with an unsaved
  checkbox change warns instead of silently discarding it.
- In forced-colors the boundary, thumb, and on state survive in
  system colours; with reduced motion nothing travels and every
  state word remains.

A switch or toggle that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass. Green
CI alone is never switch acceptance, and code reading alone never
passes a keyboard or failure item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all four dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kind, immediacy, and failure contract before the verdict, not
   after.
3. **Implement** — Frontend #1 builds the shared switch and
   toggle treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts in
   its own sections. Semantics, state announcement, and rollback
   change together, never the thumb now and the announcement
   later.
4. **Verify** — QA re-checks every named surface by keyboard, by
   touch, with colour removed, in forced-colors, and against a
   refused flip; the denominator never silently shrinks, and a
   removed dialect carrier needs scripted proof its setting and
   state announcement live on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Switch state words are state copy and follow the same rule; a
  toggle never introduces a synonymous on/off word, and the
  hardcoded English theme label is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Switches inside the drawer follow this same
  contract, and the row state and drawer state for one entity
  never disagree. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No switch or toggle
  change waives either gate; a dangerous flip still confirms with
  focus on Cancel, and a busy switch still announces busy — which
  the shadowed helper cannot do today.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no switch states an age, freshness, or
  pending limit Backend has not published, and no toggle selects
  in bulk or reorders what D1 and D4 fix.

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

Unlike denominators are never added, averaged, or turned into one
switch score. A switch or toggle change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one binary control in three named kinds only,
C3 immediacy stated and honoured,
C4 state named and announced,
C5 pending, failure, and rollback honest,
C6 tokenised appearance with forced-colors survival,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-component, stated immediacy, announced state,
honest failure, and tokenised appearance are partial because no
switch component ships and binary state is split across immediate
checkboxes, deferred checkboxes, `aria-pressed` toggle buttons
that also carry one-of-many choices, verb buttons that never
state current state, and label-flipping preference toggles with
hardcoded English, with no pending or rollback state and
`forced-colors` absent panel-wide, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SWT1 | Manager verdict adopting this switch/toggle process | Manager, UI/UX |
| SWT2 | One switch component; retire the four binary dialects | Frontend #1, UI/UX |
| SWT3 | Declared immediacy: switch applies, checkbox waits for save | Frontend #1, Backend, QA |
| SWT4 | State named and announced on every binary control | Frontend #1, QA |
| SWT5 | Pending, failure, and rollback on every flip | Frontend #1, Backend, QA |
| SWT6 | One-of-many choices to radio semantics, off `aria-pressed` | Frontend #2, QA |
| SWT7 | Tokenised track/thumb; forced-colors system-colour layer | Frontend #1, QA |
| SWT8 | Switch/toggle copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| SWT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SWT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next setting, feature toggle, or view option
change so kind, immediacy, and failure behaviour apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
