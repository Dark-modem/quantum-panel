# Form and validation standard — six sections (phase 2)

Status: design standard for `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, `benchmark`. It extends
[component-inventory.md](component-inventory.md) §6,
[accessibility-standard.md](accessibility-standard.md) and
[state-copy-fa-en.md](state-copy-fa-en.md) (the component and
accessibility links resolve once PR #107 and PR #106 merge)
with a measured audit and the final validation contract. It
changes no code and claims no implementation: §2 states what
was measured in source, §3–§8 state the standard, and §9
lists what only real testing can settle.

Evidence base: `dev` at `f44a535`, read fresh through the
GitHub connector. Counts come from a scripted scan of eight
files in `internal/panel/` (`index.html`, `app.js`,
`meshtabs.js`, `topology.js`, `tokens.css`, `base.css`,
`enterprise.css`, `quantum-mesh.css`); other panel files
were not scanned, so counts are a floor, not a census. Line
numbers are that revision's. Nothing here was tested with a
screen reader or a keyboard-only pass over the running
panel — see §9.

## 1. Principles

1. **Errors live at the field.** A validation error is shown
   inline under its field, programmatically associated, and
   stays until fixed. Toast is reserved for server/network
   failure (decision A4, #66), never for a field the user
   can see and correct.
2. **Never lose input.** A failed submit preserves every
   value, including in wizards and across steps.
3. **Submit stays enabled.** The primary action is not
   disabled to pre-empt validation; pressing it surfaces
   every error at once and moves focus to the first one.
   Disabled is for pending and for U4 unavailable actions
   with a visible reason, not for "form incomplete".
4. **One wiring, everywhere.** Every form in the six
   sections uses the same field structure, the same error
   element, and the same copy keys (§5). Per-section error
   dialects are defects.
5. **Text, not colour.** Required, invalid, and pending are
   each conveyed in text or programmatic state, never by
   border colour or an asterisk alone.

## 2. Audit on dev

### 2.1 Measured inventory

| Item | Count | Note |
|---|---|---|
| `<input>` | 209 | `index.html` 143, `app.js` 43, `meshtabs.js` 20, `topology.js` 3 |
| `<select>` | 55 | |
| `<textarea>` | 26 | |
| `<label>` | 251 | only 178 carry `for=` |
| `<form>` | 1 | login only, `index.html:1471` |
| `type="submit"` | 1 | login, `index.html:1489` |
| `type="button"` | 423 | click-handler submits |
| `placeholder=` | 130 | |
| `required` on a control | 0 | no control carries the attribute |
| `aria-required` | 0 | |
| `aria-invalid` | 5 | 2 in `app.js`, 3 in CSS selectors |
| `aria-describedby` | 6 | 3 hints, 1 form, 2 in `setFieldError` |
| `aria-errormessage` | 0 | |
| `novalidate` / `checkValidity` / `reportValidity` | 0 / 0 / 0 | native validation unused |
| `pattern=` | 0 | format rules live in JS only |
| `minlength`/`maxlength` | 25 | mostly `maxlength` |
| `autocomplete` | 69 | login and settings are covered |
| `inputmode` | 55 | numeric fields largely covered |
| `toastWarn`/`toastErr` calls | 192 | the de-facto error channel |
| `aria-busy` | 10 | 1 in the shadowed helper, §2.3 |

### 2.2 What already works

- The login form is the reference implementation: a real
  `<form>` (`index.html:1471`), `sr-only` labels associated
  with `for=` (`index.html:1472,1480`), `autocomplete`
  tokens, a submit button, and an error region with
  `role="alert"` (`index.html:1491`) wired by
  `aria-describedby` on the form. Enter submits
  (`app.js:4434`).
- The inline-error helper exists and is correct in shape:
  `setFieldError` (`app.js:122-131`) creates a `.qs-error`
  element (`enterprise.css:2718`: block, 12px, `--er`),
  sets `aria-invalid="true"` and `aria-describedby`, and
  removes all three when cleared. The invalid border style
  exists in both dialects (`enterprise.css:2717`,
  `quantum-mesh.css:157`).
- Hint wiring exists where it was built: three numeric
  fields point `aria-describedby` at hint elements
  (`index.html:2716,2721,2745`), and `.field .hint` is
  styled (`quantum-mesh.css:148`).
- The tunnel parameter fields mark required visually and
  label correctly: `<label for=…>` plus an asterisk
  (`meshtabs.js:1146-1147`), with `dir="ltr"` on numeric
  inputs (`meshtabs.js:1157`).
- Modal-local error lines exist in places, e.g.
  `artModalErr` (`app.js:14600`) with specific messages
  (`app.js:14807-14827`) instead of a generic failure.

### 2.3 Gaps

- **FV-1 — one real form.** 290 controls, one `<form>`.
  Everything else is div groups with click handlers, so
  Enter-to-submit, native constraint validation, and
  password-manager/form semantics are absent outside
  login. 423 `type="button"` against 1 `type="submit"`.
- **FV-2 — the helper has no call sites.** `setFieldError`
  is defined once (`app.js:122`) and called nowhere; the
  scan finds exactly one occurrence, the definition.
  `aria-invalid` therefore never reaches the DOM, and the
  CSS for it (`enterprise.css:2717`) is dead in practice.
  This restates the #106 finding with the mechanism.
- **FV-3 — toast is the validation channel.** 192
  `toastWarn`/`toastErr` calls include field-level
  validation, e.g. password rules (`app.js:4770-4771`,
  `app.js:5546`), domain/IP presence (`app.js:8076,8194`),
  and 2FA (`app.js:8022`). The message is transient, not
  associated with the field, and focus does not move.
  A4 (#66) already decided against this for agents; the
  decision was never generalised.
- **FV-4 — required is invisible to AT.** No control
  carries `required` or `aria-required` (0 and 0). The
  only required marking in the scan is the asterisk in
  `tuParamFieldHTML`, and it is `aria-hidden="true"`
  (`meshtabs.js:1147`) with no text alternative, so a
  screen-reader user hears no required state at all.
- **FV-5 — labels are incomplete.** 251 `<label>` elements,
  178 with `for=`; #106 counted 39 inputs with no
  `label[for]`. 130 placeholders exist; where a placeholder
  is the only name, it disappears on input and is not a
  label (§3.1).
- **FV-6 — no error summary, no focus management.**
  Nothing in the scan renders a summary of field errors
  or moves focus to the first invalid field on a failed
  submit; `.focus()` (65 calls) serves modals and search,
  not validation. Multi-field forms (wizards, settings)
  leave the user to hunt for the problem.
- **FV-7 — pending submit is inconsistent.** The first
  `setBtnLoading` (`app.js:117-121`, sets `aria-busy` and
  disables) is shadowed by a second definition
  (`app.js:1542`), so the `aria-busy` path does not run
  (also noted in the visual delta, #82). Fields are not
  uniformly disabled in flight, so double-submit and
  edit-during-submit depend on each handler remembering
  to guard; 192 `.disabled =` assignments are hand-rolled
  per call site.
- **FV-8 — server errors are not mapped to fields.**
  Login writes the raw server message into the alert
  region (`app.js:4430`); elsewhere a failed request
  becomes a toast. No surface maps a server field error
  back to its input, and raw backend text can reach the
  user untranslated — the copy contract in §5 forbids
  inventing or leaking backend messages.
- **FV-9 — format rules are undiscoverable.** `pattern=`
  is unused (0) and hints are rare (2 hint-class hits
  outside `.field .hint` styling); rules such as the
  12-character password minimum (`app.js:4771`) or the
  version-tag format (`app.js:14809`) are learned only by
  failing.

## 3. Field contract

### 3.1 Structure

One field, everywhere (component-inventory §6): visible
label, control (`quantum-input`/`quantum-select`, height
`--ctl-h`), optional hint, error line. Rules:

- Label is always visible and associated by `for`/`id`;
  wrapping alone is not sufficient because templates
  reorder. Placeholder is an example value, never the
  label, and never carries required/format information.
- Hint text states the format rule before failure
  (FV-9): length, charset, range, or example. The hint
  element has an `id` and the control points
  `aria-describedby` at it.
- Required fields carry `required` on the control and a
  visible marker in the label: the word from
  `form.required.marker` (§5) or an asterisk **with** that
  word as visually hidden text. `aria-hidden` asterisk
  alone (FV-4) is a defect. Optional fields in a
  mostly-required form are marked optional instead;
  never mark both ways in one form.
- `autocomplete`, `inputmode`, and `type` follow the data:
  `type="number"` only where spinners/steppers help,
  otherwise text with `inputmode="numeric"`; secrets use
  `autocomplete="current-password"`/`new-password`/
  `one-time-code` as login already does.
- Disabled fields show the U4 reason as hint text, not
  only a `title`; a field disabled because another field
  must be filled first says so.

Acceptance: zero inputs without an associated label in
the six sections (grep + DOM check); every required
control carries `required`; placeholder-only naming = 0.

### 3.2 When validation runs

- **On submit/advance:** validate every field; show all
  errors at once (§4). Next/Save stays enabled (§1.3).
- **On blur:** validate the field just left, but only
  after it has been touched or a submit was attempted;
  never error a field the user has not reached.
- **On input:** once a field is showing an error,
  re-validate on each input so the error clears the
  moment it is fixed; do not introduce new errors while
  typing in a field that was valid.
- Client rules mirror server rules where known; where
  the server is the only authority (uniqueness, quotas),
  the field validates format locally and the server
  result maps back per §4.3. No rule is invented in the
  UI that the backend does not enforce, and no backend
  rule is hidden until submit if it can be stated as a
  hint.

Acceptance: invalid-advance screenshot per wizard shows
inline errors with focus on the first; typing the fix
clears the error without a second submit.

## 4. Error presentation

### 4.1 Inline error

- The error element is `.qs-error` (12px, `--er`,
  `enterprise.css:2718`), rendered under the control,
  replacing the hint visually while the hint stays in
  `aria-describedby` order: hint first, then error, so
  AT reads rule then violation. `setFieldError`
  (`app.js:122`) is the wiring; it gains call sites
  instead of new helpers (FV-2). Where both hint and
  error exist, `aria-describedby` lists both ids —
  the helper is extended, not forked.
- The control gets `aria-invalid="true"` and the `--er`
  border; the message names the field's problem in the
  active language from §5 keys, e.g. required, format,
  range, mismatch. Colour is never the only signal (§1.5).
- Errors persist until fixed or the form closes; they do
  not time out. Closing and reopening a form resets to
  prefilled values with no stale errors.

### 4.2 Summary and focus

- On a failed submit with **more than one** error, an
  error summary renders at the top of the form/modal
  body: `form.summary.title` with the count, then one
  link per error that focuses its field. The summary
  container receives focus (`tabindex="-1"`) so AT
  announces it; with exactly one error, focus moves
  directly to that field instead.
- Focus moves to the first invalid field in reading
  order in all cases after the summary is announced;
  in wizards, to the first error of the current step,
  and a step with errors is marked in the step list
  with text, not colour alone.
- The summary is not a second modal and not a toast
  (component-inventory §5). Server/network failure shows
  the §4.3 banner plus toast, per A4.

Acceptance: keyboard-only failed submit lands focus on
the summary (multi-error) or the field (single error);
summary links focus their fields; screenshot FA/EN.

### 4.3 Server and network errors

- A server response that identifies a field maps to that
  field's inline error using the §5 key for the rule;
  the raw backend message is never rendered (FV-8).
  Backend text that has no key is a bug to file, shown
  meanwhile as `form.error.server` in the banner.
- A failure with no field (network, 5xx, conflict) shows
  an error banner at the top of the modal/form body with
  `state.shared.retry` where retry is safe, values
  preserved, plus the A4 toast. The banner has
  `role="alert"`; the toast is not the only copy.
- Login keeps its alert region (`index.html:1491`) but
  renders keyed copy, not `e.message` (`app.js:4430`).

### 4.4 Pending and disabled on submit

- On submit: primary action shows the §2.1 loading state
  of the component contract (spinner + progress text,
  label kept), `aria-busy="true"` on the form or dialog,
  all fields and footer actions disabled, double-submit
  impossible by construction. One `setBtnLoading`
  definition survives (FV-7); the shadowed duplicate is
  deleted, not worked around.
- On failure: everything re-enables, values intact,
  errors per §4.1–§4.3, focus per §4.2. On success the
  pending state ends with the result surface, never a
  spinner left running behind a closed modal.
- Escape during pending follows the modal rule
  (component-inventory §5): it does not cancel a request
  already sent; if the request cannot be cancelled, the
  close affordance is disabled with the pending reason.

Acceptance: double-click/double-Enter submits once
(network count); fields are inert in flight; failure
restores editing with values and focus as specified.

## 5. Error copy keys (FA/EN)

Keys extend the #77 pattern (`state.*`); form keys live
under `form.*`. `{field}` is the field's localised label,
`{min}`/`{max}`/`{n}` are numbers rendered per §6. These
are UI copy for known rules; they do not invent backend
messages (§4.3).

| Key | فارسی | English |
|---|---|---|
| `form.required.marker` | اجباری | Required |
| `form.optional.marker` | اختیاری | Optional |
| `form.error.required` | {field} اجباری است. | {field} is required. |
| `form.error.format` | قالب {field} درست نیست. | {field} is not in the expected format. |
| `form.error.min_length` | {field} باید دست‌کم {n} نویسه باشد. | {field} must be at least {n} characters. |
| `form.error.max_length` | {field} باید حداکثر {n} نویسه باشد. | {field} must be at most {n} characters. |
| `form.error.range` | {field} باید بین {min} و {max} باشد. | {field} must be between {min} and {max}. |
| `form.error.min_value` | {field} باید دست‌کم {min} باشد. | {field} must be at least {min}. |
| `form.error.max_value` | {field} باید حداکثر {max} باشد. | {field} must be at most {max}. |
| `form.error.mismatch` | {field} با مقدار قبلی یکسان نیست. | {field} does not match the previous value. |
| `form.error.choice` | یک گزینه برای {field} انتخاب کنید. | Choose an option for {field}. |
| `form.error.file` | فایل انتخاب‌شده برای {field} پذیرفته نیست. | The selected file is not accepted for {field}. |
| `form.error.server` | ذخیره‌سازی ناموفق بود. مقادیر شما حفظ شده است؛ دوباره تلاش کنید. | Saving failed. Your values are kept; try again. |
| `form.summary.title` | {n} خطا در فرم هست. موارد زیر را اصلاح کنید: | There are {n} errors in this form. Fix the following: |
| `form.pending.saving` | در حال ذخیره‌سازی… | Saving… |
| `form.hint.required_note` | فیلدهای مشخص‌شده اجباری‌اند. | Marked fields are required. |

Field-specific rules (password length, version tag, port
range) compose these keys with their numbers; a rule
that cannot be expressed is added as a new key here
first, in both languages, before it ships in code.
Existing hard-coded strings such as
`app.js:4771` migrate to keys; untranslated validation
text in either language is a defect.

Acceptance: grep for validation `toastWarn`/`toastErr`
with literal text in the six sections = 0; every key
above exists in both dictionaries.

## 6. RTL and language

- Labels, hints, errors, and the summary align to reading
  start and follow the active language; switching
  language re-renders existing errors from keys, it does
  not clear them or the values.
- Numeric, IP, token, and code inputs are `dir="ltr"`
  with logical adornment placement (component-inventory
  §6); their error text is still in the UI language and
  reading direction, with the value in `<bdi>` where
  quoted.
- Numbers inside messages follow the typography standard
  (#102): tabular, units attached per its rules; the
  asterisk marker sits at the label's inline end in both
  directions.
- Focus order is reading order in FA and EN alike; the
  summary list order matches field order on screen.

Acceptance: FA RTL and EN screenshots of the same
invalid form show mirrored layout, localised errors, and
identical focus order.

## 7. Six-section mapping

| Section | Forms in scope | Contract notes | Owner |
|---|---|---|---|
| dashboard | range/filter controls, settings forms | no primary submit; filter errors inline, never toast | Frontend #2 |
| agents | add wizard, edit, delete confirm | A4 as decided; §4.2 step marking | Frontend #2 |
| topologies | create/edit wizard, member/link fields | required marking per §3.1 (FV-4 surface) | Frontend #2 |
| tunnels | create/edit, parameter fields | `tu-pfield` migrates to the one field; secret fields keep masking | Frontend #2 |
| cores | install/artifact forms, upload | file errors use `form.error.file`; `artModalErr` becomes summary+banner | Frontend #2 |
| benchmark | run setup, method options | pending per §4.4; no fake progress | Frontend #2 |

Shared field, summary, banner, and pending wiring are
Frontend #1 (component-inventory §6 migration); section
adoption is Frontend #2. Login is outside the six
sections but already conforms except §4.3 copy.

## 8. Migration order

1. **Wiring first (Frontend #1):** extend `setFieldError`
   for hint+error describedby, delete the shadowed
   `setBtnLoading`, add summary/banner components and
   the §5 keys to both dictionaries. No visual change
   yet; unit-visible in one pilot form.
2. **Pilot (Frontend #1 + #2):** agents add/edit (A4
   surface) end to end — real `<form>`, labels, required,
   inline + summary + focus, pending. Screenshot pack
   shots for invalid-advance in FA/EN.
3. **Wizards (Frontend #2):** topologies and tunnels,
   including `tu-pfield` required marking (FV-4).
4. **Remaining sections (Frontend #2):** cores/artifact,
   benchmark setup, dashboard/settings forms; convert
   div groups to `<form>` with submit buttons (FV-1).
5. **Toast sweep (Frontend #2):** every validation
   `toastWarn`/`toastErr` in the six sections becomes
   inline/summary/banner or is reclassified as a true
   server/network failure (FV-3). Grep gate in review.
6. **Server mapping (Backend + Frontend #2):** field
   errors in API responses map to §5 keys (§4.3); until
   the API identifies fields, the banner path is the
   honest interim and is labelled as such.

Each step ships with its screenshot evidence; a step is
not done while its surfaces still toast field errors.

## 9. Unknowns needing real testing

No conformance or behaviour claim is made for the
following; they need the running panel and QA:

- Screen-reader announcement of inline errors, summary
  focus, and `aria-busy` pending in FA and EN
  (NVDA/JAWS/VoiceOver), including whether hint+error
  describedby order reads as intended.
- Keyboard-only completion of each wizard with an
  induced error at every step, and focus visibility on
  the summary container.
- Whether Enter-to-submit conversion (FV-1) breaks any
  handler that relied on click-only submission, per
  form, before step 4 lands.
- Password-manager and autofill behaviour after real
  `<form>` conversion, especially secret/token fields.
- Backend field-error shape for §8 step 6: which
  endpoints can identify the failing field today is a
  Backend fact this document does not assert.

## 10. Gaps in this standard

- No density or multi-column form layout rule; long
  settings forms keep current layout until the
  component inventory density question is decided.
- File-upload progress and drag-and-drop validation are
  covered only for the error copy; the upload surface
  itself belongs to the cores spec.
- Inline editing (table-cell forms) is out of scope;
  D7 already decided wizard-only weight editing.
