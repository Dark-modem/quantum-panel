# Form and validation re-audit — six sections (phase 2)

Author: Quantum UI Lead — UI/UX. Re-measurement against
[form-validation-standard.md](form-validation-standard.md)
(#118) on live `dev` `97f84ab`. Open PRs were verified
pending and given **no credit**, including #176, #177,
#184, #188, #190, #193, #196, #198, #200, #201 and the
form-adjacent #172 (agents a11y), #179 (validation error
codes) and #207 (entConfirm focus). Only merged code on
`dev` is scored. This document changes no code, claims no
compliance, no device/screen-reader/keyboard test, and no
visual sign-off: real screenshots remain **0/109**.

Method: scripted scan of `index.html`, `app.js`,
`meshtabs.js`, `topology.js`, `enterprise.css` and
`base.css` at the revision above, plus targeted reading
of the wizard, artifact and benchmark flows. Counts are a
floor for those files, not a census of every panel file.

## 1. Measured inventory, then vs now

| Item | #118 (`f44a535`) | Now (`97f84ab`) |
|---|---|---|
| `<input>` / `<select>` / `<textarea>` | 209 / 55 / 26 | 209 / 54 / 26 |
| `<label>` / with `for=` | 251 / 178 | 251 / 178 |
| `<form>` / `type="submit"` | 1 / 1 | 1 / 1 |
| `placeholder=` | 130 | 130 |
| `required` / `aria-required` on a control | 0 / 0 | 0 / 0 |
| `aria-invalid` (all files) | 5 | 4 (2 JS, 2 CSS) |
| `aria-describedby` | 6 | 6 |
| `aria-errormessage` / `pattern=` | 0 / 0 | 0 / 0 |
| `autocomplete` / `inputmode` | 69 / 55 | 69 / 54 |
| `toastWarn`/`toastErr` calls | 192 | 191 |
| `setFieldError` occurrences | 1 (definition) | 1 (definition) |
| `form.error.*` keys in code | 0 | 0 |

The form surface is effectively unchanged since #118.
Controls with an `id` but no `label[for]` still number 45
in `index.html` alone (e.g. search/filter and checkbox
controls), 26 in `app.js` templates, 13 in `meshtabs.js`
and 1 in `topology.js`; wrapping labels and `aria-label`
cover some of these, so this is an upper bound, not a
count of unnamed controls.

## 2. Findings against #118

- **FV-1 one real form — open.** Still one `<form>`,
  login only (`index.html:1471`), one submit button, and
  click-handler submits everywhere else. Enter-to-submit
  and native constraint validation remain absent in the
  six sections.
- **FV-2 helper has no call sites — open, P0.**
  `setFieldError` (`app.js:122`) is still defined once
  and called nowhere. Its `.qs-error` style exists
  (`enterprise.css:2718`) and the invalid border exists
  (`enterprise.css:2717`), but `aria-invalid` never
  reaches the DOM from validation. Note a latent defect
  for whoever wires it: clearing removes
  `aria-describedby` wholesale (`app.js:126`), which
  would also drop a hint association; #118 §4.1 requires
  hint+error describedby, so the helper must be extended,
  not just called.
- **FV-3 toast is the validation channel — open.**
  191 `toastWarn`/`toastErr` calls remain, including
  field-level validation: password rules
  (`app.js:4770-4774`, `app.js:5546`), port ranges
  (`app.js:6290`, `app.js:7871`, `app.js:12027`),
  domain/IP presence (`app.js:8076`, `app.js:8194`) and
  agent update fields (`meshtabs.js:3526`). Errors are
  transient, unassociated, and focus does not move.
- **FV-4 required invisible to AT — open.** Zero
  `required`, zero `aria-required`. The tunnel parameter
  asterisk is still `aria-hidden="true"` with no text
  alternative (`meshtabs.js:1146-1147`), although its
  `label for=` association is correct.
- **FV-5 labels incomplete — partial.** 178 of 251
  labels carry `for=`; placeholder count is unchanged
  at 130. Positive exceptions: artifact file field is
  labelled (`app.js:13879`), tunnel parameters are
  labelled (`meshtabs.js:1146`), login labels are
  associated (`index.html:1471-1491`).
- **FV-6 no summary, no focus management — open.**
  No error summary component exists; `.focus()` serves
  modals and search. Partial exceptions are modal-local
  error lines, not summaries: `artModalErr`
  (`app.js:13924`, used `app.js:14131-14151`) and the
  topology wizard's structured in-wizard failure block
  (`topology.js:2489-2496`). Neither moves focus to the
  first invalid field or links errors to fields.
- **FV-7 pending inconsistent — open, P0.**
  `setBtnLoading` is still defined twice: the
  `aria-busy` version (`app.js:117`) is shadowed by the
  spinner version (`app.js:1542`), so the `aria-busy`
  path does not run. 195 hand-rolled `.disabled =`
  assignments remain across the scanned JS. Benchmark
  re-run disabling (`app.js:10242`) shows per-handler
  guarding, not a construction guarantee against
  double-submit.
- **FV-8 server errors not mapped, raw text leaks —
  open.** Login still renders `e.message` raw
  (`app.js:4430`). The same pattern reaches users in
  the sections: artifact modal (`app.js:14194`), agent
  update toasts with `res.error`/`e2.body.error`
  (`meshtabs.js:3377-3380`, `meshtabs.js:3533-3536`),
  topology toasts (`topology.js:2321-2322`,
  `topology.js:2487`), tunnels status text
  (`meshtabs.js:3460`, `meshtabs.js:3480`) and dashboard
  chart error (`app.js:12575`). No `form.error.*` key
  from #118 §5 exists in code yet, so keyed copy cannot
  render. Escaping (`esc(...)`) prevents markup
  injection in most paths; the defect is untranslated,
  unmapped backend wording, not XSS.
- **FV-9 format rules undiscoverable — partial.**
  `pattern=` is still unused and hints are rare, but
  wizard help text exists for agent fields
  (`meshtabs.js:2403-2475`) and some errors now state
  the rule (`app.js:6290`, `app.js:14148`). Rules such
  as the 12-character password minimum
  (`app.js:4771`) are still learned by failing.

Re-score of FV-1…FV-9 (denominator 9): **0 closed,
2 partial (FV-5, FV-9), 7 open.** No #118 gap has
closed on merged code.

## 3. Six-section matrix

Checks: C1 labels associated; C2 required in text/AT;
C3 inline error wiring (`setFieldError`/`aria-invalid`);
C4 summary + focus to first error; C5 server errors
mapped, no raw backend text; C6 pending/disabled and
double-submit guard; C7 hint/format stated before
failure; C8 real `<form>`/Enter submit.
Pass = contract met on merged code; partial = real
mechanism present but incomplete; fail = absent or
contrary to #118.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | fail | fail | fail | partial | partial | partial | fail |
| agents | partial | fail | fail | fail | fail | partial | partial | fail |
| topologies | partial | fail | partial | partial | fail | partial | partial | fail |
| tunnels | partial | partial | fail | fail | fail | partial | partial | fail |
| cores | partial | fail | partial | partial | fail | partial | partial | fail |
| benchmark | partial | fail | fail | fail | partial | partial | partial | fail |

Denominator 48 (6 sections × 8 checks):
**0 pass / 25 partial / 23 fail.**

Section notes: dashboard range controls carry
`aria-pressed` (`index.html:1653`) but no form semantics;
agents wizard help text (`meshtabs.js:2440-2475`) is the
best hint surface, yet its errors toast raw server text;
topologies and cores earn C3/C4 partial only for
modal-local error blocks (`topology.js:2496`,
`app.js:13924`), not field wiring; tunnels earn the only
C2 partial for the visual asterisk
(`meshtabs.js:1147`) which AT cannot hear; benchmark
pending is handler-guarded (`app.js:10163`,
`app.js:10242`) with no `aria-busy` form state.

## 4. Fix queue

| # | Item | Owner | Gate |
|---|---|---|---|
| FQ1 | Delete shadowed `setBtnLoading`; one definition keeps spinner + `aria-busy` + disable (FV-7, P0) | Frontend #1 | merged fix + QA evidence; grep: one definition |
| FQ2 | Extend `setFieldError` for hint+error describedby; clearing must not drop hint (FV-2) | Frontend #1 | unit/DOM check |
| FQ3 | Wire #118 §5 `form.*` keys (separate namespace, same single registry; §6) in both dictionaries (FV-8) | Frontend #1 + #2 (own sections) | key parity FA/EN; 16/16 wired |
| FQ4 | Error summary + banner components, focus rules §4.2 (FV-6) | Frontend #1 | keyboard QA |
| FQ5 | Agents add/edit pilot: real form, labels, required, inline+summary+pending | Frontend #1+#2 | pilot pack shots |
| FQ6 | Tunnels `tu-pfield`: `required` + text marker, migrate to one field (FV-4) | Frontend #2 | grep + FA/EN shot |
| FQ7 | Topologies/cores wizards adopt FQ2–FQ4; modal-local lines become summary+banner | Frontend #2 | invalid-advance shots |
| FQ8 | Benchmark/dashboard controls: pending `aria-busy`, inline filter errors, no toast | Frontend #2 | double-submit count |
| FQ9 | Toast sweep: validation `toastWarn`/`toastErr` in six sections → inline/summary/banner (FV-3) | Frontend #2 | grep gate = 0 |
| FQ10 | Server field-error mapping to §5 keys; banner interim labelled until API identifies fields (FV-8) | Backend + Frontend #2 | API contract evidence |
| FQ11 | Label completion: zero placeholder-only naming, `label[for]` or equivalent everywhere (FV-5) | Frontend #2 | DOM check |
| FQ12 | Hint pass: format/length/range stated before failure (FV-9) | Frontend #2 | FA/EN review |

Order follows #118 §8: wiring (FQ1–FQ4), pilot (FQ5),
wizards (FQ6–FQ7), remaining sections (FQ8, FQ11–FQ12),
toast sweep (FQ9), server mapping (FQ10). Pending #179
may change FQ10's starting point once merged; it is not
credited here.

## 5. QA plan (real testing still owed)

- Keyboard-only failed submit per wizard: focus lands on
  summary (multi-error) or field (single error), summary
  links focus fields, Enter submits once, double-Enter
  submits once (network count).
- Screen reader (NVDA/JAWS/VoiceOver) in FA and EN:
  required announced, inline error + hint describedby
  order, `aria-busy` pending, summary announcement.
- Induced server field error and network failure per
  section: values preserved, keyed copy only, no raw
  backend text in either language.
- Language switch with errors showing: errors re-render
  from keys, values and focus preserved; RTL/LTR invalid
  form screenshots from the 109-shot matrix.
- Password-manager/autofill behaviour after real
  `<form>` conversion, especially secret/token fields.

Until these run on the panel, no conformance claim is
made. Screenshots 0/109; no visual sign-off.

## 6. Manager verdict — `form.*` registry and drawer form (2026-12-29)

`form.*` stays, like `badge.*`, a **separate namespace in the same
single copy registry** (SC9). Its denominator is **16 keys**,
independent of and **never counted inside** the 69 `state.*` keys;
implementation is **0/16 wired** today. No parallel or synonym copy
may be created. UI/UX (Quantum UI Lead — UI/UX) owns the exact text
and acceptance; Frontend #1 and Frontend #2 wire their own sections;
QA verifies. This is a decision, not an implementation claim.

Drawer form acceptance is scored in a **separate submatrix,
denominator 8, never summed with the main 48**:

| ID | Drawer form item | Score on merged evidence |
|---|---|---|
| DF1 | Every drawer field has an associated label; no placeholder-only naming | fail — drawer not implemented |
| DF2 | Required/optional stated in text and AT (`form.required.marker` / `form.optional.marker`) | fail — 0/16 keys wired |
| DF3 | Inline errors wired (`aria-invalid`, hint+error `aria-describedby`) | fail — helper has no call sites |
| DF4 | Error summary + focus to first error, values preserved | fail — no summary component |
| DF5 | Server errors mapped to `form.*` keys, no raw backend text | fail — raw text still rendered |
| DF6 | Pending state real: one `setBtnLoading`, spinner + `aria-busy` + disable, double-submit impossible | fail — P0 shadowing live |
| DF7 | Hint/format/range stated before failure from registry copy | fail — drawer surface absent |
| DF8 | Real `<form>`/Enter submit; bounded edit/confirm dialog over the drawer returns focus and values to the drawer | fail — drawer not implemented |

**Drawer form tally: 0 pass / 0 partial / 8 fail of 8.** No pass
without merged Frontend #1 drawer implementation, QA verification
and real evidence (screenshots 0/109). The Agents row of the main
48 matrix may not be reported pass until **all eight DF items pass**
with real evidence. The P0 `setBtnLoading` closes only with the
merged fix plus QA evidence, never on text or green CI alone.
