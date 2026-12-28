# Schedule process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (schedule presentation, naming,
schedule variants, subject/cadence/next-run presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every schedule shown to or set by an operator — a declared
recurrence that runs a subject without the operator present:
interval restarts, daily backups, monthly usage resets,
health-check cadences, and renewal windows. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Schedule presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared schedule treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Schedule identity, subject, eligibility, cadence, timezone, next/last run, and effect semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
runs, on what cadence, in which timezone, when it next runs,
and what it does to running work; UI/UX states how that
schedule is presented, named, and reached. Neither may invent
the other's half: a schedule never states a cadence, timezone,
next run, or consequence Backend did not publish, and no
schedule state is derived from a badge colour, a toast, or a
browser guess.

## 2. Schedules on merged `dev` today

No schedule component ships, and schedule meaning is rebuilt
per surface under competing names. Across the eleven panel
script, markup, and style files checked, the word `schedule`
appears 31 times, while `interval` appears 61, `daily` 22,
`monthly` 12, and `timezone` 7, and `cron`, `weekly`,
`cadence`, `recurring`, `next run`, and `forced-colors`
appear nowhere; whether a recurrence is armed, when it next
runs, and in whose clock is carried only by adjacency, local
labels, and styling.

The tunnel auto-restart schedule is the fullest dialect, and
still local. A select offers Disabled / Every 1, 3, 6, 12, or
24 Hours / Custom Hours beside a hidden custom-hours input
(`index.html:2860-2875`), the badge collapses the whole
schedule to "Every Nh" or "Disabled" (`app.js:7729-7737`),
and the status line honestly names "Next restart" and "Last
run" from Backend strings with "Not scheduled" as the only
empty word (`app.js:7750-7752`). But the consequence — GRE
interfaces refreshed, FRP/Backhaul relay services restarted —
lives in a hint above the control (`index.html:2859`), the
custom range 1–720 h is stated only in input attributes
(`index.html:2873`), an unparseable custom value is refused
with an English-only toast (`app.js:7959-7962`), and no
surface says which timezone "next restart" is counted in or
what a missed run does.

The backup schedule speaks a second grammar for the same
fact. Three radios — Disabled / Every N hours / Daily at
HH:MM — drive two hidden groups (`index.html:2893-2917`),
the badge prints a Backend human string or "Off"
(`app.js:7754-7756`), and saving silently substitutes 6 h or
03:00 when the field is empty or unparseable
(`app.js:7923-7931`), so an operator who cleared the field
arms a schedule they never typed. The daily time carries no
timezone word beside it, the interval range 1–168 h lives
only in attributes (`index.html:2908`), there is no next-run
or last-run line at all, and the card's own labels ship
without the `data-i18n` wiring its restart neighbour has
(`index.html:2884-2918` versus `2857-2878`), so one schedule
is translated by key and the other by dictionary luck.

Monthly usage reset is a third dialect. A pressed-button
group offers Every month / Only by hand with an "On day"
select (`index.html:3590-3596`), the row honestly says
"Resets on" a date or "Reset by hand" with a counted-since
date (`app.js:8706`), and the day options stop at 28 with
today silently clamped into range (`app.js:8748-8751`), so
the 29th–31st simply do not exist as choices and no word
says why. The schedule exists only while a volume quota
exists (`app.js:8759-8761`), turning the quota off silently
disarms the reset (`app.js:8775`), and which calendar and
timezone the reset day is counted in is never stated beside
the control, while the date itself is formatted Jalali in FA
and Gregorian in EN (`app.js:8686`) under Q4 without saying
which calendar the day number belongs to.

Check cadences and renewal windows each keep their own
grammar. The watchdog checks every minute, stated as hint
prose and a "Runs every 1 min" sub-label with the alert
threshold hardcoded in markup (`index.html:2782`,
`2796-2801`); cluster service checks are a bare seconds
field defaulting to 3 in three editors with the consequence
in help text (`index.html:3989`, `app.js:11140`,
`11874`); health-check interval is a bare milliseconds field
(`index.html:2247`, `app.js:11937`); certificate renewal is
a window the operator cannot see — "certbot auto-renew",
"renews in the last 30 days", expiry named only inside
toasts (`app.js:8069`, `8116`); and the panel's own refresh
cadences are invisible `setInterval` literals — 10 s, 5 s,
60 s (`app.js:12702-12709`) — with no word to the operator
that a surface is polling, paused, or stale. `title=`
appears 114 times across the checked files, with no declared
rule for which signal a schedule uses.

## 3. The schedule contract

- **A schedule must earn its recurrence.** A schedule is
  presented only when it names a real, Backend-published
  subject and a manager verdict records why that variant,
  rather than a manual action, a state word, or direct
  labelling, carries the meaning. A schedule never runs,
  restarts, backs up, or resets anything Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  a schedule alone. Inventing a schedule dialect per
  section is forbidden.
- **One family, named variants, declared semantics.** A
  schedule is exactly one of: interval (every N published
  units from a published anchor); daily-at (a published
  wall-clock time in a named timezone); monthly-on-day (a
  published day in a named calendar and timezone);
  check-cadence (a published probe interval with its
  consequence); or renewal-window (a published window
  before expiry in which renewal may run). Each variant
  states its subject, cadence, timezone or calendar, next
  run, last run, and effect on running work in the same
  declaration and is never a second badge or toast in
  schedule clothing.
- **Configured, armed, and ran are three facts.**
  Configured is the cadence the operator saved, armed is
  the subject reporting the schedule active, and ran is
  what the subject reports after the last run; each is
  named in words and never collapsed into one badge,
  toast, or colour. A schedule is never shown as armed
  until the subject reports it, next run and last run are
  named where Backend publishes them, and a missed,
  skipped, or failed run keeps that outcome named with
  what did and did not run.
- **Subject, cadence, and consequence are stated in words,
  never a bare label.** Every schedule names whose work it
  runs, how often, in which timezone or calendar, when it
  next runs, and what it does to connections, services,
  and counted amounts in FA and EN beside the control, not
  only in a hint ("restart tunnel every 6 hours; next run
  03:00 Asia/Tehran; relay services restart, connections
  drop"), and the badge only reinforces the word. A
  cadence, timezone, clamp, or default is a Backend fact
  and is never decided by the browser or implied by
  colour; `title` alone is never the schedule.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable schedule state, next run, or
  last outcome is named in words and never a bare dash, an
  "Off" badge, a silently substituted default, or a
  swallowed read; a failed save names the failure and the
  retry and never leaves a stale cadence dressed as armed.
  State text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one pattern — select with custom value, radio
  group with revealed field, pressed-button group with day
  select, or explicit cadence field — with its keyboard
  model stated once; the same schedule is never a select
  on one surface and radios on another without a verdict
  recording why. Saving a schedule states what runs, when
  it next runs, what restarts or drops, and what turning
  it off does, before the operator commits; an empty or
  unparseable field is refused in words, never silently
  replaced with a default.
- **Defaults and absence keep their meaning.** No schedule
  armed, manual only, not counted, and not evaluated are
  four different facts, each named in words; none is
  encoded only as a hidden group, a missing line, or a
  clamped day. A defaulted cadence is never dressed as an
  operator choice, disarming a schedule as a side effect
  of another control is stated before it is saved, and
  widening a schedule's scope or shortening its cadence
  states the immediate effect before it is saved.
- **Type and colour come from tokens only.** Schedule text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Configured, armed, ran,
  missed, and failed states are never carried by badge
  colour, shadow, dot, or glyph alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical schedule values stay one
  token isolated in `<bdi>` under Q4, subject and unit
  words stay with them, FA dates are Jalali and EN dates
  Gregorian with the calendar named where a day number is
  chosen, and no mirroring reverses last run and next run,
  configured and armed, or current and next period. Fixed
  agent order under D4 is never re-sorted by a schedule.
- **Schedules keep their identity and actions.** Each
  schedule names its subject in words, its cadence,
  timezone, next run, and consequence are stated beside
  it and never by colour or glyph alone, and any action
  inside or beside a schedule is a real control keeping
  the 32px fine-pointer and 44px touch floors. No
  schedule option, cadence, or exact value is reachable
  only by hover.
- **Size and survival are declared.** A schedule wraps
  with its surface without clipping subject, cadence,
  timezone, next run, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating schedule is a
  named variant with a keyboard-reachable path to the
  full cadence, never an omitted line alone. In
  forced-colors, schedule identity and state survive in
  system colours and words; under reduced-motion,
  schedule changes still without moving content or
  implying a run that did not happen.

## 4. Proposal gate

Every schedule change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a manual
action, a state word, or direct labelling cannot carry the
meaning as well; the schedule identity, subject, eligibility,
cadence, timezone or calendar, next/last run, and effect
semantics as published by Backend, including what happens on
a missed run, failure, refusal, and disarm and when the
schedule takes effect; the variant and its control pattern
and configured/armed/ran rule; the surfaces and sections
affected; the schedule and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; schedule wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a schedule to fake
evidence, hide a pending change, widen scope silently, or
carry state is forbidden. No data, cadence, or effect is
invented here; an unproven schedule stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Schedule proof, every change

Proof is per surface, never per schedule in isolation, in FA
and EN, light and dark.

- Every schedule actually takes effect with its declared
  variant and semantics: the declared subject, cadence,
  timezone, next run, and effect are present at that call
  site, verified in the rendered layout, not assumed from
  the badge name.
- The schedule is announced with its subject and
  consequence; configured, armed, and ran read in words,
  and empty, loading, and failed states are named, never a
  stale cadence, a bare dash, a silently substituted
  default, or a swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no last/next or configured/armed pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, cadence,
  timezone, next run, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  schedule; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; schedule controls
  are reachable by keyboard with consequence announced, a
  destructive disarm or scope change confirms with focus
  on Cancel, and a schedule change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, schedule transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never schedule acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared schedule
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old
   behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Schedule state and empty text follow
  the same rule; no schedule or consequence word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Schedules inside
  that drawer follow this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No schedule change waives either gate;
  a destructive schedule action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no schedule
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection schedule
  pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one schedule score. A schedule change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, cadence, and identity in words, C4
schedules, transitions, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, subject and
identity, schedules and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
schedules are rebuilt per surface as an interval select
whose consequence lives in a hint, a backup radio group
that silently substitutes defaults and names no next run, a
monthly reset whose day silently clamps at 28, and bare
check-cadence fields and invisible polling literals, with
unknown, loading, and failed collapsed into "Off" badges
and substituted defaults and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SCH1 | Manager verdict adopting this schedule process | Manager, UI/UX |
| SCH2 | One schedule family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SCH3 | Subject, cadence, timezone/calendar, next/last run, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| SCH4 | Subject identity, schedule, and consequence in words beside the control, never only in a hint | Frontend #1, QA |
| SCH5 | Empty, loading, and failed schedule states named; no silent default substitution | Frontend #2, Backend |
| SCH6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SCH7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| SCH8 | Schedule state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SCH9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SCH10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next interval, daily-at,
monthly-on-day, check-cadence, or renewal-window schedule
change so variant, subject, cadence, and state apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
