# Content style guide — Quantum UI Lead, UI/UX

Status: proposal for the six owned sections — dashboard, agents, topologies,
tunnels, cores and benchmark. Evidence is merged `dev` only; open pull
requests receive no credit. This guide governs how interface text is written
and accepted. It does not create a second copy system, invent Backend
semantics, or claim implementation, compliance or sign-off.

Related merged sources:
[state copy FA/EN](state-copy-fa-en.md),
[dashboard copy pack](i18n-copy-pack-dashboard.md),
[status and badge standard](status-badge-standard.md),
[form and validation standard](form-validation-standard.md),
[feedback and toast standard](feedback-toast-standard.md) and
[empty and error state standard](empty-error-state-standard.md).

## 1. One copy system (SC9)

- The 62 approved `state.*` keys and their exact FA/EN text in #77 are the
  single source for state text.
- No parallel system, synonymous key or new hardcoded state text is allowed.
- Add `tuNoVitals` only with the approved #200 text.
- Remove the 29 dead keys only after proving no consumption, with tests.
- Frontend #1 and Frontend #2 wire the same keys in their own sections;
  UI/UX owns the text and acceptance; QA verifies.
- A wording change edits the approved key once. It never forks a local
  variant for one section, toast, dialog or empty state.

## 2. Voice

- Plain, direct and calm. State what happened, what it affects and what the
  user can do next, in that order.
- Address the user only when an action is theirs. Prefer the object and the
  verb: "Tunnel stopped", not "You have successfully stopped the tunnel".
- No blame, no apology theatre, no exclamation marks, no marketing adjectives.
- Never present an unknown as zero, an estimate as a measurement, or a
  pending operation as done.
- Technical identifiers stay exact and untranslated inside `<bdi>`; the
  sentence around them is localized.

## 3. Persian and English parity

- Every user-visible string exists in FA and EN with the same meaning, the
  same placeholders and the same scope. A string present in one language only
  is a defect, not a fallback.
- FA uses Jalali dates and EN uses Gregorian dates with an explicit locale
  (Q4). A timezone is named whenever a time can be misread.
- Latin technical values inside FA text are wrapped in `<bdi>`; numbers,
  units and identifiers never reorder the sentence.
- Sentence case in EN headings and buttons. No title case, no ALL CAPS except
  established acronyms.
- Plural, count and duration forms are selected by the locale, never built by
  concatenating fragments.

## 4. Labels and actions

- A button names its verb and, where ambiguity is possible, its object:
  "Restart tunnel", not "Restart" beside three other restarts.
- The same action keeps the same label in the row, the detail drawer, the
  command palette and the confirmation. Synonyms for one action are forbidden.
- Destructive actions name the destructive verb. "OK", "Yes" and "Confirm"
  alone are forbidden on a destructive confirmation.
- A disabled control states its reason in text reachable by keyboard and
  assistive technology; `title=` never carries the only explanation.
- Links describe their destination. "Click here" and a bare URL as link text
  are forbidden.

## 5. Errors and validation

- Field errors sit under the field, name the rule that failed and say how to
  fix it. A toast alone never carries a field error.
- Raw Backend text never reaches the user. Server failures map to an approved
  key; the unmapped case uses the approved generic state text.
- An error message never echoes a secret, token, password or full bundle.
- Retry wording names exactly what will be retried. A dead Retry control is
  forbidden; if retry is impossible, say so and name the alternative.
- Partial success is stated as partial, with the failed part named. It is
  never rounded up to success or down to total failure.

## 6. States

- Loading, empty, filtered-empty, partial, stale, error and offline are
  distinct states with distinct approved text. One generic message must not
  cover two of them.
- Empty states name what is absent and offer the one primary action that
  creates or connects it, when such an action truly exists.
- Filtered-empty echoes the active filter and offers Clear filters; it never
  implies the underlying data is gone.
- Stale text carries the Backend last-success timestamp. No stale threshold
  is invented in copy (D3, D12, Q1); the limit comes from Backend/QA evidence.
- Status words follow the merged status vocabulary exactly; colour, icon or
  shape never carries status without text.

## 7. Numbers, units and time

- Missing is `—`, never `0`. Zero is shown only for a measured zero.
- One formatter owns bytes, rates, durations and percentages; the same value
  renders identically in every section.
- Units sit beside the value with a non-breaking space; a rate always names
  its per-second unit.
- Relative time is always paired with the absolute time, and the absolute
  time carries a machine-readable `datetime`.
- Counts that a filter changed are shown as visible-of-total, never as a bare
  number whose scope is unstated.

## 8. Safety and destructive copy

- A confirmation body states scope, consequence and reversibility before the
  verb button. If reversibility is unknown, the copy says so; undo is
  promised only with Backend proof and a stated window.
- Initial focus in a destructive confirmation is Cancel. The current
  `entConfirm` focus on the danger button (`app.js:260`) is a P0 gate; no
  copy approval closes it.
- The shadowed `setBtnLoading` with dead `aria-busy` is the second P0 gate;
  busy wording must be announced, not only shown.
- Secret reveal, copy and export copy never includes the secret value in a
  toast, log-facing message or confirmation body.

## 9. Detail surfaces (DD1)

- DD1 option B formally amends D5: agent detail is an inline-end detail
  drawer, the separate detail page is removed, and a dialog is used only for
  confirmation or a limited form.
- Drawer shell and agent-detail connection are both owned by Frontend #1;
  text and acceptance by UI/UX; verification by QA; Frontend #2 owns drawer
  connection only in its own sections.
- Row, drawer and palette use identical action labels and identical state
  text from the single SC9 source. The decision is not an implementation
  claim.

## 10. Denominators kept separate

Unlike denominators are never added, averaged or merged into one content
score: criteria 7/41/11 of 59; keyboard 11/32/5 of 48; RTL/theme 12/35/1 of
48; pilot 0/48; SC9 wiring 0 of 62 keys; screenshots 0/108 taken
(94 shootable, 14 blocked). No sign-off is claimed.

## 11. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 terminology
from one source, C3 FA/EN parity, C4 action labels, C5 error and validation
copy, C6 SC9 state text wired, C7 numbers/dates/units, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | partial | partial | partial | fail | fail | partial | fail |
| agents | pass | partial | partial | partial | fail | fail | partial | fail |
| topologies | pass | partial | partial | partial | fail | fail | partial | fail |
| tunnels | pass | partial | partial | partial | fail | fail | partial | fail |
| cores | pass | partial | partial | partial | fail | fail | partial | fail |
| benchmark | pass | partial | partial | partial | fail | fail | partial | fail |

Tally: 6 pass / 24 partial / 18 fail of 48. Ownership passes everywhere;
error copy, SC9 wiring and screenshot evidence fail in all six sections.
Screenshots remain 0/108.

## 12. Queue

| ID | Item | Owner |
|---|---|---|
| CS1 | Close the `entConfirm` danger-focus P0; Cancel takes initial focus | Frontend #1 |
| CS2 | Close the `setBtnLoading` shadow P0; busy state announced | Frontend #1 |
| CS3 | Wire the 62 approved `state.*` keys; add `tuNoVitals` from #200 | Frontend #1/#2 |
| CS4 | Remove 29 dead keys only after proof of no consumption, with tests | Frontend #1/#2 |
| CS5 | Map every server failure to an approved key; raw text never shown | Frontend #1, Backend |
| CS6 | FA/EN parity audit per section, same placeholders and scope | UI/UX, QA |
| CS7 | One label per action across row, drawer, palette and confirmation | Frontend #1/#2 |
| CS8 | One number/unit/time formatter; missing is `—`, never zero | Frontend #1 |
| CS9 | DD1 drawer copy parity with row actions under SC9 | Frontend #1, UI/UX |
| CS10 | Screenshot evidence for copy in FA/EN, both themes | QA, DevOps |

Dependency: none hard. Preferably before Frontend copy wiring so CS3–CS5 gate
the work; exact place after a fresh manager verdict, with #190 last after a
recount.
