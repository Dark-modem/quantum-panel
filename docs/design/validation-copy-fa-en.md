# Validation copy FA/EN — exact strings, fields and errors

**Owner:** Quantum UI Lead — UI/UX
**Status:** design specification; no implementation, screen-reader, keyboard
or visual sign-off is claimed. Screenshots remain **0/108**.
**Evidence baseline:** merged `dev` `4c782e9`. Open pull requests receive no
credit.
**Related standards:** [form and validation](form-validation-standard.md),
[state copy](state-copy-fa-en.md), [accessibility](accessibility-standard.md),
[empty/error states](empty-error-state-standard.md), and
[feedback](feedback-toast-standard.md).

## 1. Decision summary

The validation rules are mostly known; the validation **words** are not one
system. On merged `dev` there are **zero `form.error.*` keys in code**, the
inline helper `setFieldError` (`internal/panel/app.js:122`) still has no call
site, and field errors reach the user as transient English toasts
(`app.js:4770-4774`, `app.js:6290`, `app.js:7871`, `app.js:8076`,
`app.js:8194`), as FA/EN pairs in a separate dictionary
(`internal/panel/meshtabs.js:181`, `meshtabs.js:207`, `meshtabs.js:284`,
`meshtabs.js:290`), as English literals passed to `tr('', …)`
(`internal/panel/topology.js:2110-2117`, `topology.js:2741-2749`), or as raw
backend text (`e.message` / `res.error`, e.g. `app.js:4786`,
`meshtabs.js:3377-3380` in the re-audit). The same rule is worded differently
per surface: a port is "Enter a port from 1 to 65535." in one place
(`app.js:6290`) and "Please select or enter a valid tunnel port (1-65535)."
in another (`app.js:7871`).

This specification therefore locks five things:

1. **Exact strings, owned here.** §4 is the single FA/EN text for every
   validation rule the merged code enforces. A rule with no row in §4 does
   not ship; a new rule gets a row here, in both languages, first.
2. **Errors live at the field.** Inline under the control, associated by
   `aria-describedby` (hint first, then error), `aria-invalid="true"`,
   persistent until fixed. Toast is for server/network failure only, never
   for a field the user can see and correct.
3. **No raw backend text.** A server field error maps to a §4 key; an
   unmapped failure shows `form.error.server` in a banner. Backend wording,
   codes and `e.message` never render to the user in either language.
4. **Required and format are stated before failure.** Required is text plus
   the `required` attribute, never an `aria-hidden` asterisk alone
   (`meshtabs.js:1146-1147`); the format rule is hint text, not a lesson
   learned by failing.
5. **One copy system (SC9).** The 62 approved `state.*` keys in
   [state copy](state-copy-fa-en.md) are the single source for state text:
   no parallel system, no synonymous key, no new hardcoded state text.
   `tuNoVitals` (`meshtabs.js:1756`) takes its approved text from the
   dashboard copy pack, and the 29 dead keys are removed only after proof
   of no consumption plus tests. Validation copy extends that same system
   under `form.*`; it does not fork it.

Both P0s gate acceptance: `entConfirm` focuses the danger button on open
(`app.js:260`), so a confirmation reached from a validation flow can be
confirmed by a stray Enter; and `setBtnLoading` is shadowed
(`app.js:117` versus `app.js:1542`), so the `aria-busy` pending path does
not run. Neither is fixed by this document and neither is credited to any
open PR.

## 2. Evidence on merged dev

### 2.1 What already works

- **Some exact FA/EN pairs exist.** The mesh dictionary carries real pairs
  for agent name (`meshtabs.js:181`), latin slug (`meshtabs.js:207`),
  tunnel weight 0–1000 (`meshtabs.js:284`) and tunnel key charset/length
  (`meshtabs.js:290`). These are the seed wording for §4.2, not a second
  system to keep.
- **Some errors state the rule.** Port range (`app.js:6290`), password
  minimum 12 (`app.js:4771`) and topology name charset
  (`topology.js:2520`, `topology.js:2741`) tell the user what would pass.
- **A backend-message translation table exists** for topology creation
  (`topology.js:2514-2524`): known English backend strings map to FA. It
  proves mapping is feasible; §5 generalises it to keys and forbids the
  unmapped fallthrough.
- **The inline helper shape is right.** `setFieldError` (`app.js:122-131`)
  creates `.qs-error`, sets `aria-invalid` and `aria-describedby`, and
  clears all three. It needs call sites and hint+error describedby, not a
  replacement.
- **Login is the reference form**: real `<form>`, associated labels,
  `autocomplete`, `role="alert"` region — except it still renders raw
  `e.message` (re-audit FV-8).

### 2.2 Measured gaps

- **Zero keyed validation copy.** `form.error.*`, `form.required.*` and
  `form.summary.*` occur 0 times in `app.js`, `meshtabs.js`, `topology.js`,
  `mesh.js`, `wizard.js` and `index.html` at this revision. The 16 keys of
  the form standard §5 exist only on paper.
- **Toast is the validation channel.** `app.js` alone has 33 `toastWarn`
  and 128 `toastErr` call sites; field-level rules among them include
  current-password required and password length/classes
  (`app.js:4770-4774`), port (`app.js:6290`, `app.js:7871`,
  `app.js:12027`), domain (`app.js:8076-8084`) and IP (`app.js:8194`).
  The message is transient, unassociated, and focus does not move.
- **English-only literals.** Validation toasts above are hardcoded English
  with no FA pair; `tr('', …)` English literals number in the hundreds in
  `app.js` and `topology.js`. In FA the user reads English or nothing.
- **Raw backend text leaks.** `toastErr(…, e.message)` is a repeated
  pattern (e.g. `app.js:4786`, `app.js:5562`, `app.js:8012`); agent update
  toasts render `res.error`/`e2.body.error`. Escaping prevents markup
  injection; the defect is untranslated, unmapped wording.
- **Required is invisible to AT.** No control in the six sections carries
  `required`/`aria-required` as a system; the tunnel asterisk is
  `aria-hidden="true"` with no text alternative (`meshtabs.js:1147`).
- **No summary, no focus management.** Multi-field wizards leave the user
  to hunt; modal-local error lines (`artModalErr`, topology wizard block
  `topology.js:2489-2496`) are partial exceptions, not summaries.
- **Duplicate wording for one rule.** Port, password-required and
  name-required each have two or more wordings across surfaces
  (`app.js:4770` vs `app.js:5546` are identical only by copy-paste).

## 3. Copy rules

1. **Name the field, state the rule, say what passes.** Every message
   contains the localised field label (`{field}`) or is field-specific
   (§4.2). "Invalid input" alone is forbidden.
2. **One rule, one string.** The same rule on any surface renders the same
   key with the same numbers. Per-section rewording is a defect.
3. **Numbers come from the rule, not the copy.** `{min}`/`{max}`/`{n}` are
   interpolated from the enforced constant so text and code cannot drift;
   digits render per the active locale, technical values (IP, port list,
   charset) in `<bdi dir="ltr">`.
4. **No blame, no jargon, no backend vocabulary.** No "error 422", no
   field JSON names, no stack or code. A support code may appear only as a
   separate labelled line if Backend publishes one — none is invented here.
5. **Hint before error, same words.** The hint states the rule in the same
   terms the error later uses, so failure reads as a reminder, not a new
   rule.
6. **Language switch re-renders, never clears.** Existing errors re-render
   from keys in the new language; values and focus are preserved.
7. **Secrets are never echoed.** A validation message never contains the
   entered password, token, key or bundle, in either language, in toast,
   banner, summary or log-facing text.

## 4. Exact strings (FA/EN)

`{field}` is the field's localised label; `{min}`/`{max}`/`{n}` are the
enforced numbers. These rows extend the form standard §5 without changing
its approved wording; §4.2 adds field-specific rows for rules measured in
merged code. No backend rule is invented: every number below is read from
the cited line.

### 4.1 Generic keys

| Key | فارسی | English |
|---|---|---|
| `form.required.marker` | اجباری | Required |
| `form.optional.marker` | اختیاری | Optional |
| `form.hint.required_note` | فیلدهای مشخص‌شده اجباری‌اند. | Marked fields are required. |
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
| `form.error.duplicate` | {field} قبلاً استفاده شده است. مقدار دیگری وارد کنید. | {field} is already in use. Enter a different value. |
| `form.error.server` | ذخیره‌سازی ناموفق بود. مقادیر شما حفظ شده است؛ دوباره تلاش کنید. | Saving failed. Your values are kept; try again. |
| `form.summary.title` | {n} خطا در فرم هست. موارد زیر را اصلاح کنید: | There are {n} errors in this form. Fix the following: |
| `form.pending.saving` | در حال ذخیره‌سازی… | Saving… |

### 4.2 Field-specific keys (measured rules)

| Key | فارسی | English | Rule source |
|---|---|---|---|
| `form.error.password.current_required` | رمز فعلی را وارد کنید. | Enter your current password. | `app.js:4770` |
| `form.error.password.min_length` | رمز عبور باید دست‌کم ۱۲ نویسه باشد. | Password must be at least 12 characters. | `app.js:4771` |
| `form.error.password.classes` | رمز عبور باید حرف بزرگ، حرف کوچک، عدد و نماد داشته باشد. | Password must include uppercase, lowercase, numbers, and symbols. | `app.js:4774` |
| `form.error.port.range` | پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد. | Port must be a number from 1 to 65535. | `app.js:6290` |
| `form.error.port.list` | یک پورت، فهرستی از پورت‌ها (مانند 443, 8443) یا بازه‌ای (مانند 2000-2005) وارد کنید؛ حداکثر ۵۰ پورت. | Enter a port, a list (443, 8443) or a range (2000-2005), at most 50 ports. | `app.js:11290` |
| `form.error.domain.format` | فقط نام دامنه را وارد کنید، مانند panel.example.com. | Enter only the domain name, for example panel.example.com. | `app.js:8084` |
| `form.error.ip.format` | نشانی IP معتبر وارد کنید. | Enter a valid IP address. | `app.js:8194`, `app.js:6266` |
| `form.error.name.slug` | نام باید اسلاگ لاتین باشد: a-z، 0-9 و -. | Name must be a Latin slug: a-z, 0-9 and -. | `meshtabs.js:207` |
| `form.error.topology.name` | نام توپولوژی باید ۱ تا ۶۴ نویسه از a-z، 0-9، - و _ باشد. | Topology name must be 1–64 characters of a-z, 0-9, - and _. | `topology.js:2520` |
| `form.error.tunnel.weight` | وزن باید عددی بین ۰ تا ۱۰۰۰ باشد. | Weight must be a number between 0 and 1000. | `meshtabs.js:284` |
| `form.error.tunnel.key` | کلید تانل باید ۱ تا ۱۲۸ نویسه از a-z، 0-9، -، _ و . باشد. | Tunnel key must be 1–128 characters of a-z, 0-9, -, _ and .. | `meshtabs.js:290` |
| `form.error.tunnels_per_pair` | تانل به ازای هر جفت باید بین ۱ تا ۲۶ باشد. | Tunnels per pair must be between 1 and 26. | `topology.js:2521` |
| `form.error.choice.at_least_one` | دست‌کم یک گزینه برای {field} انتخاب کنید. | Choose at least one option for {field}. | `meshtabs.js:206`, `topology.js:2746` |
| `form.error.confirm_name` | برای فعال شدن حذف، نام دقیق را وارد کنید. | Enter the exact name to enable Delete. | `meshtabs.js:104` |

Hints use the same rows without the failure framing where the rule is
stated up front (password length/classes, slug charset, tunnel key,
weight range, port range); the hint element is referenced by
`aria-describedby` before any error exists.

## 5. Presentation contract

- **Inline first.** On submit/advance every field validates; all errors
  show at once under their fields via the extended `setFieldError`
  (hint+error describedby; clearing must not drop the hint). Submit stays
  enabled; pressing it surfaces errors, it is not disabled to pre-empt
  them.
- **Summary and focus.** More than one error: `form.summary.title` with
  the count at the top of the form/modal body, one link per error focusing
  its field, summary container focused (`tabindex="-1"`). Exactly one
  error: focus moves to that field. Wizard steps with errors are marked
  in text in the step list.
- **Timing.** Blur validates a touched field; input re-validates a field
  already showing an error so it clears the moment it is fixed; no new
  error appears while typing in a previously valid field. Values are
  never lost on failure, including across wizard steps.
- **Server mapping.** A response identifying a field renders that field's
  §4 key inline. A known backend string maps through a key table (the
  `topology.js:2514-2524` pattern, generalised); an unknown string renders
  `form.error.server` in a `role="alert"` banner with retry where safe —
  never the raw text. Which endpoints can identify fields is a Backend
  fact (VC8), not asserted here.
- **Pending.** One `setBtnLoading` definition (spinner + `aria-busy` +
  disable), fields inert in flight, double-submit impossible by
  construction; failure re-enables with values, errors and focus as
  above. This is gated by the shadow P0.
- **RTL.** Labels, hints, errors and summary align to reading start;
  numeric/IP/token inputs are `dir="ltr"` with error text in the UI
  language and quoted values in `<bdi>`. Focus order is reading order in
  FA and EN alike.

## 6. Six-section matrix

Checks: C1 exact FA/EN keyed copy; C2 inline error at field; C3 required
in text/AT; C4 summary + focus to first error; C5 no raw backend text;
C6 hint states rule before failure; C7 SC9 single copy system; C8 pending
state + values preserved. Pass = contract met on merged code; partial =
real mechanism, incomplete; fail = absent or contrary.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | fail | fail | fail | partial | partial | fail | partial |
| agents | partial | fail | fail | fail | fail | partial | fail | partial |
| topologies | partial | partial | fail | partial | fail | partial | fail | partial |
| tunnels | partial | fail | partial | fail | fail | partial | fail | partial |
| cores | partial | fail | fail | partial | fail | partial | fail | partial |
| benchmark | partial | fail | fail | fail | partial | partial | fail | partial |

Denominator 48 (6 sections × 8 checks):
**0 pass / 24 partial / 24 fail.** C7 fails everywhere: 0 of the 62
`state.*` keys are wired and validation copy is not keyed at all. Tunnels
earn the only C3 partial (visual asterisk, `meshtabs.js:1147`) and the
strongest C1 seed pairs; topologies/cores earn C2/C4 partial only for
modal-local error blocks, not field wiring.

## 7. Fix queue

| # | Item | Owner | Gate |
|---|---|---|---|
| VC1 | Add §4 keys (generic + field-specific) to both dictionaries with exact FA/EN; key-parity test FA=EN | Frontend #1 | parity script |
| VC2 | Extend `setFieldError` hint+error describedby; wire call sites in all six sections; delete shadowed `setBtnLoading` (P0) | Frontend #1 | grep: one definition, call sites > 0 |
| VC3 | Error summary + banner components, focus rules §5; `entConfirm` danger-focus P0 fixed before any validation-reached confirmation ships | Frontend #1 | keyboard QA |
| VC4 | Agents add/edit pilot: keyed copy end to end, inline + summary + pending | Frontend #1 + #2 | FA/EN invalid-advance shots |
| VC5 | Tunnels/topologies: migrate `meshtabs.js` pairs and `topology.js` literals to §4 keys; required text + attribute | Frontend #2 | grep: no validation literal |
| VC6 | Dashboard/cores/benchmark: inline filter/setup errors, file error key, no validation toast | Frontend #2 | grep gate = 0 |
| VC7 | Toast sweep: every validation `toastWarn`/`toastErr` in six sections → inline/summary/banner or reclassified server failure | Frontend #2 | grep gate = 0 |
| VC8 | Server field-error contract: endpoints identify field + rule code; UI maps code → §4 key; unknown → `form.error.server`, raw text never renders | Backend + Frontend #2 | API contract evidence |
| VC9 | SC9 wiring: 62 `state.*` keys exact FA/EN, `tuNoVitals` approved text, 29 dead keys removed only after proof + tests | Frontend #1 + #2 | missing-key test |
| VC10 | QA: keyboard-only failed submit per wizard, screen reader FA/EN, language switch with errors showing, induced server field error per section | QA; UI/UX acceptance | evidence pack, 0/108 → shots |

Order: VC1–VC3 wiring, VC4 pilot, VC5–VC7 adoption/sweep, VC8 in parallel
(Backend evidence), VC9 with the copy-system migration, VC10 last.
UI/UX owns §4 text and acceptance; Frontend #1 owns shared wiring and its
sections, Frontend #2 section adoption; QA only verifies.

## 8. Unknowns and non-claims

- Which endpoints can return a field-identified error today is a Backend
  fact; until VC8 evidence exists the banner path is the honest interim.
- No screen-reader, keyboard-only, device or compliance claim is made;
  announcement of summary, describedby order and `aria-busy` in FA/EN
  needs the running panel and QA (VC10).
- Screenshots remain **0/108**; no visual sign-off. A step is not done
  while its surfaces still toast field errors or render raw backend text.
