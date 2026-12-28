# Time picker process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (picker anatomy, schedule
and timezone presentation, duration and interval wording,
validation text, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs how an operator picks a time of day, a
recurring schedule, an interval, or a duration — a daily
backup time, a restart cadence, a session idle timeout, a
token validity, or another Backend-published moment or
span — in FA/RTL and EN/LTR, both themes, forced-colors,
narrow width, and zoom. It changes no endpoint, schedule
rule, or timezone, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Picker component, schedule pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Schedule rule, timezone, bounds, meaning | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes whose clock a picked time lives on, which
timezone its day boundary snaps to, what granularity and
range are valid, whether a bound is inclusive, and what
a picked moment or span means — occurrence, schedule,
expiry, cadence, or timeout. UI/UX states how that truth
is presented. Presentation never invents a timezone,
silently converts between the server clock and the
operator's browser clock, or shows a next run Backend
did not compute. A design token is never a credential
token; server and credential-token matters stay with
DevOps.

## 2. Time picking on merged `dev` today

No time picker component ships. In the ten panel files
read there is exactly one native time control, no
`showPicker` call, and no hour/minute grid, dial, or
stepper component; the word `timepicker` names nothing.
What exists is five local dialects for choosing or
bounding a moment or span, each with its own clock,
granularity, and validation behaviour, and none of them
states whose clock it is using.

The only native time control is the watchdog backup
schedule: a labelled `type="time"` input defaulting to
`03:00` (`index.html:2915`) beside off and interval
radio modes (`index.html:2893-2907`). Its chrome is
hardcoded English — "Daily at HH:MM", "Daily Time (24h
format HH:MM)" (`index.html:2905`, `2914`) — next to
translated neighbours, and the value is sent as a bare
`HH:MM` string (`app.js:7930-7933`) with no statement of
whose clock that is: the server's, Tehran's, or the
operator's browser. An empty field silently becomes
`03:00` again (`app.js:7930`), so clearing the time is
indistinguishable from choosing the default, and no
next-run moment is ever shown back in words: after
saving, the operator gets a generic toast and a badge
whose human schedule text is Backend-composed
(`app.js:7755`, `7934-7935`) without the surface ever
naming the timezone that text was computed in.

Cadence is picked as an hour count, in two grammars on
one card. The tunnel auto-restart schedule is a select
of presets — off, every 1, 3, 6, 12, or 24 hours, plus a
custom-hours number field bounded 1–720
(`index.html:2864-2873`) — while the backup interval
beside it is a bare number input bounded 1–168 with a
silent fallback to 6 when unparseable
(`index.html:2909-2911`, `app.js:7927`). The restart
surface is the strongest schedule dialect in the panel:
it restates the next restart and last run in words from
Backend fields (`app.js:7751`) and refuses a custom
value below 1 with a named warning before sending
(`app.js:7956-7960`). But neither grammar states its
anchor — from save time, from last run, or from a fixed
clock boundary — so "every 6 hours" does not tell the
operator at which clock times the work will happen, and
the backup interval has no next-run restatement at all.

Duration is picked as a bare number with the unit only
in the label. The session idle timeout is a minutes
field, 0 or 5–1440 (`index.html:3350-3352`), whose help
text honestly states what counts as activity and that
0 means off, but whose in-between values 1–4 are
accepted by the field's own `min`/`max` and refused, if
at all, only by a server round-trip. Token validity is
a day count, 1–365 (`meshtabs.js:2475`), whose resulting
expiry moment is never computed or shown before the
token is created. A history window is a three-preset
select, 1, 6, or 24 hours (`index.html:3313`), honest
within its fence, with sampling and retention stated in
its hint (`index.html:3315`) — the one duration surface
that says how the span is filled.

Underneath, clock formatting has three behaviours. The
mesh and mesh-tabs surfaces format in `Asia/Tehran`
with an explicit calendar (`mesh.js:428-432`,
`meshtabs.js:382-383`), while chart hour labels on the
same surfaces drop the timezone again
(`meshtabs.js:1586`, `1810`). The main app formats with
no timezone at all — bare `toLocaleTimeString()` calls
(`app.js:3151`, `3537`, `7884`, `8009`) silently use the
browser's locale, hour cycle, and zone, so "saved at"
and "done at" read on the operator's clock beside a
schedule that runs on the server's. No surface labels
the clock it used, the 24-hour promise in the backup
label is honoured by the field but not by the
browser-formatted times around it, and `forced-colors`
appears nowhere in the ten panel files, so any future
hour grid built on colour alone would vanish there.

## 3. The time picker contract

One family, named variants. Every moment or span an
operator picks is one of: a time of day, a daily
schedule, a fixed interval cadence, a duration or
timeout, or a preset window. A new variant needs a
manager verdict; a surface never grows a private clock
field, a private hour-count grammar, or a private
duration unit beside the family.

Whose clock is stated, not implied. Every picker names
its timezone in words beside the field — for example
`Asia/Tehran` — whenever the picked moment runs,
expires, or is compared on a clock other than the
operator's own, and names the server clock as the
server's where Backend publishes that truth. The
24-hour or 12-hour presentation follows the operator's
language under the dashboard verdict — FA and EN both
read the picked value back in the stated cycle — and
the stored value's cycle is never silently reinterpreted
by the browser's locale. Conversion between the
schedule's timezone and the operator's is Backend truth
restated in words; the client never re-derives a next
run the server owns.

The picked value is restated before commitment. A daily
schedule time shows the next run moment, in the named
timezone and calendar, before saving and again after
the save is confirmed. An interval cadence states its
anchor and the next two clock times it implies. A
duration that creates an expiry or a sign-out shows the
resulting moment or the exact idle consequence in words
before the committing action. A preset window states
its span and bucket timezone in its accessible name, not
only its `24h` glyph.

Typed entry and picked entry are one value. Where an
hour/minute grid or stepper exists, the text field
remains fully typable in the stated format, with the
format and timezone shown as a hint before entry, never
only as a placeholder or a label suffix. Invalid input
is an inline field error naming the expected format and
range — an hour of 25, a minute of 60, an idle timeout
of 3 minutes under a 5-minute floor — not sent to the
server to fail and not silently replaced by a fallback.
Clearing a field is a real state with a stated meaning;
a cleared schedule time never silently becomes a
default. Bounds and granularity published by Backend —
earliest, latest, step, inclusive or exclusive — are
stated in words and enforced inline with the bound
named in the error; presentation invents no bound and
no step.

The hour grid, when built, is a real grid. It has a
labelled heading naming the timezone, hour and minute
columns in the operator's language, one Tab stop with
arrow-key movement in the correct inline direction for
FA/RTL and EN/LTR, PageUp and PageDown for coarser
steps where Backend publishes them, Home and End for
column edges, and Enter or Space to pick. Now, the
selected time, and times outside the valid range are
three separate presentations, each in words for
assistive technology — "now", "selected", "unavailable"
with the reason — never colour alone. Midnight and
noon are named in words in the 12-hour presentation so
no operator converts AM/PM in their head. The grid
opens to the selected time, or the current time in the
named timezone, never the browser's time when the two
differ.

Cadence and duration keep their fences. Fixed windows
stay presets under the standing verdict; a custom
window, a new cadence preset, or a changed granularity
is introduced only with a manager verdict and a Backend
statement of anchor and bucket truth. Where a span is
picked, its unit is part of the value — stated beside
the field, restated in the accessible name, and never
changed silently between minutes, hours, and days on
neighbouring surfaces. Zero is a stated state with its
consequence in words — off, immediate, never — never a
magic number only the help text knows.

Geometry and survival. Picker fields, steppers, and
grid cells meet the 32px fine-pointer and 44px touch
floors; the grid fits the acceptance widths
1440/1024/768/375 and 200% zoom without page horizontal
scroll and without hiding the timezone statement or the
unit. Selected, now, and unavailable survive
forced-colors with system colours and a non-colour cue.
The popover form follows the overlay contract: named
trigger, honest `aria-haspopup` and `aria-expanded`,
Escape closes one layer and returns focus to the field,
and picking a time returns focus to the field with the
value and its timezone announced once.

## 4. States on the picker surface

Empty is a stated state: no time chosen, with the
consequence in words — unscheduled, no expiry, timeout
off — never a silent default. Partial input keeps what
was typed and names what is missing: an hour without
minutes is incomplete, not midnight. Invalid input
stays in the field with its inline error; the surface
never discards a typed value on a failed submit. A
value outside Backend bounds is refused inline with
the bound restated. Loading a computed restatement —
next run, expiry moment, anchor times — shows a busy
state on that line only, and its failure leaves the
picked value intact with a retry, never a guessed
moment. A stored schedule whose timezone rule has
changed is shown as stored, labelled with its original
rule, and only re-expressed on an explicit operator
action. A schedule that has never run, one whose next
run is overdue, and one that is off are three separate
presentations in words, never one badge.

## 5. What this process forbids

- A time, schedule, or duration field that does not
  state whose clock it runs on, and its timezone where
  a boundary or a next run depends on it.
- A bare `HH:MM`, hour count, or minute count sent to
  the server unvalidated, or validated only by a
  placeholder, a label suffix, or a silent fallback.
- A cadence or duration that creates a schedule,
  expiry, or sign-out without the resulting moment or
  anchor restated in words before commitment.
- Clearing a field silently restoring a default value.
- Two surfaces formatting the same moment on different
  clocks or hour cycles without either surface saying
  which it used.
- Browser locale or timezone silently deciding a
  schedule boundary, a next run, or an expiry.
- An hour grid whose now, selected, or unavailable
  state is colour alone, or that is unreachable by
  keyboard in either direction.
- A custom window, a new preset, or a changed cadence
  or granularity introduced without a manager verdict
  and Backend anchor truth.
- Raw Backend error text as the only explanation of a
  rejected time.

## 6. Acceptance evidence

Acceptance is per variant and per section, in FA and
EN, both themes, at the acceptance widths and 200%
zoom: the stated timezone and hour cycle read correctly
against a Backend-published boundary case; an
out-of-range or wrong-format entry produces the inline
error and no request; a saved daily time restates the
exact next run Backend later reports; a cadence states
the anchor Backend computes from; the grid is fully
operable by keyboard in RTL and LTR with now, selected,
and unavailable announced in words; forced-colors keeps
all three states distinct. Code reading alone passes
nothing, and green CI alone is not acceptance.

## 7. Standing verdicts this process must enforce

SC9 copy verdict: the 62 approved `state.*` keys of
#77 are the single source for state text; no parallel
system, synonymous key, or new hardcoded text may be
created. `tuNoVitals` is added only with the approved
#200 text, and the 29 dead keys are removed only after
proving no consumption, with tests. Today 0 of the 62
keys are wired into code, so picker state text joins
that wiring queue rather than inventing its own
strings.

DD1 verdict: D5 is formally amended to an inline-end
detail drawer; the drawer shell and the agent-detail
connection are both owned by Frontend #1, text and
acceptance by UI/UX, verification by QA, and Frontend
#2 owns drawer connection only in its own sections. The
decision is not an implementation claim, and a picker
opened from a drawer follows the same overlay and focus
contract as anywhere else.

Both P0 gates stand and block acceptance: `entConfirm`
focuses the danger button (`app.js:260`), and
`setBtnLoading` is shadowed so `aria-busy` is dead. A
picker confirmation — replacing a schedule, shortening
a timeout — inherits the danger-focus gate until it
closes with merged evidence. D1 (no bulk in phase 2)
and D4 (fixed order, no sorting for agents) are
untouched. No stale threshold is invented under
D3/D12/Q1: a restated moment is either
Backend-computed or labelled uncomputed, never
estimated. Fixed traffic windows stay fixed under D10;
this process adds no custom window.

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
C2 one picker family; C3 clock and timezone stated; C4
value restated before commitment; C5 typed entry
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
ownership passes; the family, stated clock and
timezone, restated value, inline validation, and
keyboard checks are partial everywhere, and the P0 gate
and screenshot evidence fail in all six sections.
Screenshots stand at 0/108; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TMP1 | Manager verdict adopting this time picker process | Manager, UI/UX |
| TMP2 | One picker family: time, schedule, cadence, duration, window variants | Frontend #1, QA |
| TMP3 | Published clock, timezone, anchor, and bounds per picked value | Backend, Frontend #1 |
| TMP4 | Stated timezone and hour cycle on every existing field | Frontend #1, UI/UX |
| TMP5 | Restated next-run, anchor, and expiry moments in words | Frontend #1, Backend |
| TMP6 | Inline wrong-format and out-of-bounds field errors | Frontend #2, UI/UX |
| TMP7 | Keyboard-complete hour grid, RTL and LTR | Frontend #1, QA |
| TMP8 | One clock-formatting timezone rule panel-wide | Frontend #2, Backend |
| TMP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TMP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |
