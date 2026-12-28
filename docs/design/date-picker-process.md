# Date picker process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (picker anatomy, calendar and
timezone presentation, range and preset wording, validation
text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
how an operator picks a date, a month, a time of day, or a
date range — a billing month, a backup schedule time, a
token expiry, a traffic window, or another Backend-published
moment — in FA/RTL and EN/LTR, both themes, forced-colors,
narrow width, and zoom. It changes no endpoint, calendar
rule, or timezone, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[dashboard spec](dashboard-spec.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Picker anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Picker component, calendar pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Calendar rule, timezone, bounds, meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which calendar a value lives in, which timezone
its day boundary snaps to, what range of dates is valid,
whether a bound is inclusive, and what a picked moment
means — occurrence, expiry, schedule, or billing period.
UI/UX states how that truth is presented. Presentation
never invents a calendar, silently converts between
Jalali and Gregorian, or shows a day boundary in a
timezone Backend did not publish. A design token is never
a credential token; server and credential-token matters
stay with DevOps.

## 2. Date picking on merged `dev` today

No date picker ships. In the ten panel files read there is
no `type="date"`, `type="datetime-local"`, `type="month"`,
or `type="week"` input, no `showPicker` call, and no
calendar grid component; the word `datepicker` names
nothing. What exists is four local dialects for choosing
or bounding a moment, each with its own calendar,
timezone, and validation behaviour, and none of them
states the calendar or timezone it is using.

The only native time control is the watchdog backup
schedule: a labelled `type="time"` input defaulting to
`03:00` (`index.html:2915`) beside interval and off
radio modes. Its chrome is hardcoded English — "Daily at
HH:MM", "Daily Time (24h format HH:MM)" — next to
translated neighbours, and the value is sent as a bare
`HH:MM` string (`app.js:7930-7935`) with no statement of
whose clock that is: the server's, Tehran's, or the
operator's browser. An empty field silently becomes
`03:00` again (`app.js:7930`), so clearing the time is
indistinguishable from choosing the default, and no
next-run moment is ever shown back in words.

The billing month is a free-text field wearing a date's
clothes: a mono input with placeholder `1405-08`,
`inputmode="numeric"`, and no pattern, hint, or inline
validation (`meshtabs.js:3777`). The value is a Jalali
year-month in `Asia/Tehran` — that truth lives only in a
code comment (`meshtabs.js:394`) and in the Backend
conversion (`jalali.go`, month ranges snap to Tehran
midnight, fixed +03:30) — while the field itself never
says "Jalali", never names the timezone, and accepts any
string, which is sent to the report endpoint as typed
(`meshtabs.js:3822-3826`). A Gregorian-minded operator
typing `2026-12` gets a server error card, not a field
error naming the expected calendar. The current month is
computed correctly with the Persian calendar in Tehran
(`meshtabs.js:397-398`), but that correctness is
invisible: nothing on the surface distinguishes a Jalali
month from a Gregorian one.

Expiry is picked as a day count, not a date. The agent
token wizard takes `expires_days` as a number input,
1–365, default 365 (`meshtabs.js:2475`), with an honest
hint that the token expires after that many days
(`meshtabs.js:183`). But the resulting expiry moment —
the actual calendar date the operator is committing to —
is never computed or shown before the token is created,
and the shown-once screen does not restate it, so two
operators choosing "365" on different days hold different
expiries with no surface saying so. Certificate expiry
warning is likewise a bare day count in alert rules
(`meshtabs.js:318`), presented without the date it
implies for any real certificate.

Range choice is preset-only and honest within its fence:
the dashboard traffic window is three `aria-pressed`
buttons, 24H / 7D / 30D (`index.html:1653-1655`), matching
the fixed-cadence verdict, with no custom range offered.
That is a strength to keep, but the axis labels under the
presets are formatted with the browser's locale and
timezone and no named zone (`app.js:12506`, `12536`), so
the same 7D window draws different day boundaries for
operators in different timezones while the underlying
buckets are one Backend truth.

Underneath, formatting itself has two calendar
behaviours. The mesh surface honours a stored calendar
preference, Jalali or Gregorian, always in `Asia/Tehran`
(`mesh.js:10`, `423-435`), with a labelled preference
select (`mesh.js:1975`). The mesh-tabs surface ignores
that preference and always formats Jalali in Tehran
(`meshtabs.js:382-383`), so the same timestamp can read
in two calendars on two surfaces of one panel. The main
app formats with no timezone at all — bare
`toLocaleDateString()` and `toLocaleTimeString()` calls
(`app.js:3151`, `5207`, `5780`, `7884`) silently use the
browser's locale, calendar, and zone. No surface labels
the timezone it used, and `forced-colors` appears
nowhere in the ten panel files, so any future calendar
grid built on colour alone would vanish there.

## 3. The date picker contract

One family, named variants. Every moment an operator
picks is one of: a single date, a month, a time of day, a
date-time, or a range with named presets. A new variant
needs a manager verdict; a surface never grows a private
calendar, a private month field, or a private day-count
grammar beside the family.

Calendar and timezone are stated, not implied. Every
picker names its calendar in words beside the field —
Jalali or Gregorian — and its timezone by name, for
example `Asia/Tehran`, whenever a day boundary, a
schedule, or a billing period depends on it. The
calendar follows the operator's stored preference where
Backend accepts either; where Backend fixes the calendar
— the billing month is Jalali — the field says so and
the preference does not silently override it. FA presents
Jalali and EN presents Gregorian by default under the
dashboard verdict, with the other calendar's equivalent
shown in words when the value is a commitment such as an
expiry or a schedule, so no operator converts in their
head. Conversion is Backend truth: the client never
re-derives a Jalali boundary the server owns.

The picked value is restated before commitment. A day
count that creates an expiry shows the resulting date
and time, in the named calendar and timezone, before the
creating action and again on any shown-once screen. A
daily schedule time shows the next run moment in words
after saving. A month field shows the period it covers —
first and last day — once a valid month is entered. A
range preset states its window and bucket timezone in
its accessible name, not only its `7D` glyph.

Typed entry and picked entry are one value. Where a
calendar grid exists, the text field remains fully
typable in the stated format, with the format shown as a
hint before entry, never only as a placeholder. Invalid
input is an inline field error naming the expected
calendar and format — a Gregorian year in a Jalali month
field is told it is the wrong calendar, not sent to the
server to fail. Clearing a field is a real state with a
stated meaning; a cleared schedule time never silently
becomes a default. Bounds published by Backend — earliest,
latest, inclusive or exclusive — are stated in words and
enforced inline with the bound named in the error;
presentation invents no bound.

The calendar grid, when built, is a real grid. It has a
labelled month heading, weekday names in the operator's
language, one Tab stop with arrow-key movement in the
correct inline direction for FA/RTL and EN/LTR, PageUp
and PageDown for month movement, Home and End for week
edges, and Enter or Space to pick. Today, the selected
day, and days outside the valid range are three separate
presentations, each in words for assistive technology —
"today", "selected", "unavailable" with the reason —
never colour alone. Week start follows the calendar and
locale Backend publishes, stated once in the grid's
accessible description. The grid opens to the selected
month, or the current month in the named timezone, never
the browser's month when the two differ.

Range picking keeps the preset fence. Fixed windows stay
presets under the standing verdict; a custom range is
introduced only with a manager verdict and a Backend
statement of bucket boundaries. Where a range is picked,
start and end are two labelled fields with the inclusive
rule stated, an end before its start is an inline error
naming both values, and the chosen window's length in
days is restated in words.

Geometry and survival. Picker fields and grid cells meet
the 32px fine-pointer and 44px touch floors; the grid
fits the acceptance widths 1440/1024/768/375 and 200%
zoom without page horizontal scroll and without hiding
weekday names or the timezone statement. Selected,
today, and unavailable survive forced-colors with system
colours and a non-colour cue. The popover form follows
the overlay contract: named trigger, honest
`aria-haspopup` and `aria-expanded`, Escape closes one
layer and returns focus to the field, and picking a day
returns focus to the field with the value announced once.

## 4. States on the picker surface

Empty is a stated state: no date chosen, with the
consequence in words — unscheduled, no expiry, current
month assumed — never a silent default. Partial input
keeps what was typed and names what is missing. Invalid
input stays in the field with its inline error; the
surface never discards a typed value on a failed submit.
A value outside Backend bounds is refused inline with
the bound restated. Loading a computed restatement —
next run, expiry date, period span — shows a busy state
on that line only, and its failure leaves the picked
value intact with a retry, never a guessed date. A
stored value whose calendar or timezone rule has changed
is shown as stored, labelled with its original rule, and
only re-expressed on an explicit operator action.

## 5. What this process forbids

- A date, month, or time field that does not state its
  calendar, and its timezone where a boundary depends
  on it.
- Free-text month or date entry sent to the server
  unvalidated, or validated only by a placeholder.
- A day count that creates an expiry or schedule without
  the resulting moment restated in words before
  commitment.
- Clearing a field silently restoring a default value.
- Two surfaces formatting the same timestamp in
  different calendars or timezones without either
  surface saying which it used.
- Browser locale or timezone silently deciding a day
  boundary, a billing month, or a schedule.
- A calendar grid whose today, selected, or unavailable
  state is colour alone, or that is unreachable by
  keyboard in either direction.
- A custom range, a new preset, or a changed cadence
  introduced without a manager verdict and Backend
  bucket truth.
- Raw Backend error text as the only explanation of a
  rejected date.

## 6. Acceptance evidence

Acceptance is per variant and per section, in FA and EN,
both themes, at the acceptance widths and 200% zoom: the
stated calendar and timezone read correctly against a
Backend-published boundary case; a wrong-calendar entry
produces the inline error and no request; a day-count
expiry restates the exact date Backend later reports; a
saved daily time restates the next run Backend computes;
the grid is fully operable by keyboard in RTL and LTR
with today, selected, and unavailable announced in
words; forced-colors keeps all three states distinct.
Code reading alone passes nothing, and green CI alone is
not acceptance.

## 7. Standing verdicts this process must enforce

SC9 copy verdict: the 62 approved `state.*` keys of #77
are the single source for state text; no parallel system,
synonymous key, or new hardcoded text may be created.
`tuNoVitals` is added only with the approved #200 text,
and the 29 dead keys are removed only after proving no
consumption, with tests. Today 0 of the 62 keys are wired
into code, so picker state text joins that wiring queue
rather than inventing its own strings.

DD1 verdict: D5 is formally amended to an inline-end
detail drawer; the drawer shell and the agent-detail
connection are both owned by Frontend #1, text and
acceptance by UI/UX, verification by QA, and Frontend #2
owns drawer connection only in its own sections. The
decision is not an implementation claim, and a picker
opened from a drawer follows the same overlay and focus
contract as anywhere else.

Both P0 gates stand and block acceptance: `entConfirm`
focuses the danger button (`app.js:260`), and
`setBtnLoading` is shadowed so `aria-busy` is dead. A
picker confirmation — replacing a schedule, shortening
an expiry — inherits the danger-focus gate until it
closes with merged evidence. D1 (no bulk in phase 2) and
D4 (fixed order, no sorting for agents) are untouched.
No stale threshold is invented under D3/D12/Q1: a
restated moment is either Backend-computed or labelled
uncomputed, never estimated. Fixed traffic windows stay
fixed under D10; this process adds no custom range.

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

## 9. Readiness matrix

Six sections × eight checks = 48. C1 ownership stated;
C2 one picker family; C3 calendar and timezone stated;
C4 value restated before commitment; C5 typed entry
validated inline; C6 keyboard-complete grid or preset;
C7 P0 gates closed; C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: 6 pass / 30 partial / 12 fail of 48. Only
ownership passes; the family, stated calendar and
timezone, restated value, inline validation, and
keyboard checks are partial everywhere, and the P0 gate
and screenshot evidence fail in all six sections.
Screenshots stand at 0/108; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DTP1 | Manager verdict adopting this date picker process | Manager, UI/UX |
| DTP2 | One picker family: date, month, time, date-time, range variants | Frontend #1, QA |
| DTP3 | Published calendar, timezone, and bounds per picked value | Backend, Frontend #1 |
| DTP4 | Stated calendar and timezone on every existing field | Frontend #1, UI/UX |
| DTP5 | Restated expiry, next-run, and period moments in words | Frontend #1, Backend |
| DTP6 | Inline wrong-calendar and out-of-bounds field errors | Frontend #2, UI/UX |
| DTP7 | Keyboard-complete calendar grid, RTL and LTR | Frontend #1, QA |
| DTP8 | One formatting calendar and timezone rule panel-wide | Frontend #2, Backend |
| DTP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DTP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |
