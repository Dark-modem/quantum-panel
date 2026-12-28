# Status timeline process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (timeline anatomy, event and
time presentation, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a status timeline — an ordered list of events that changed or
reported the state of an entity — states what happened, to
what, from which source, and at what time, and how it is read
in FA/RTL and EN/LTR, both themes, forced-colors, narrow
width, and zoom. It changes no event behaviour, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[status and badge](status-badge-standard.md),
[table standard](table-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[dashboard spec](dashboard-spec.md),
[agents spec](agents-design-spec.md),
[tunnels spec](tunnels-design-spec.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Timeline anatomy, event/time presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Timeline component, pilot, time rendering | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Event identity, source, ordering, timestamps, retention | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what an
event is, which entity and source it belongs to, whether its
timestamp is when it occurred, was detected, or was recorded,
how events order and group, and how long they are retained;
UI/UX states how that truth is presented. Neither may invent
the other's half: no event, recovery, actor, cause, or
retention claim is drawn that Backend does not publish, and no
timestamp is relabelled to make a list look more precise than
its source. A design token is never a credential token; server
and credential-token matters stay with DevOps.

## 2. Event lists on merged `dev` today

No status timeline ships. The word `timeline` appears nowhere
in the ten panel files read, and no shared component renders
an entity's events in order. What ships instead is at least
six event dialects, each with its own source, truncation,
time format, and state vocabulary, so the same incident reads
differently depending on which surface the operator opened
first.

The dashboard fetches four audit entries and renders only the
first, truncated to 140 characters, into an element that does
not exist in `index.html` (`app.js:3146-3149`), so the fetch
reaches no visible surface and the `dash_events` copy
(`app.js:802-803`) is dead. The bell inbox is the strongest
dialect: cursor pagination, read state in words, mark-read
and delete with focus restoration, and an honest failure state
with retry (`app.js:12300-12357`) — but severity is an 8px
coloured dot with no severity word, the time is hour and
minute only from the browser's local clock (`app.js:12177`),
and on load failure the unread badge hides, so unknown reads
as zero. The alerts tab truncates history silently to 30 rows
(`meshtabs.js:3741`) in a table whose full message lives only
in a hover `title` (`meshtabs.js:3734`), and a recovery is a
badge reading `OK` while an open warning is a bare glyph
(`meshtabs.js:3730`), so the two halves of one incident do
not share a vocabulary.

The remaining dialects are plainer and no more alike. Panel
errors are a sortable table of 50 with code badge, raw time
string, endpoint, and detail (`app.js:4683-4691`) — the only
sortable event list in the panel, with no declared order
contract. Watchdog events are unlabelled divs of time and
detail with hardcoded English empty copy (`app.js:7806-7822`).
The audit page is a searchable table of the latest 200 with
actor, action pill, and JSON detail truncated behind `title`
(`mesh.js:1800-1836`), honestly labelled with its count, but
a second audit surface beside the dead dashboard fetch, with
a different limit, different fields, and no shared event
identity between them.

Time itself has three grammars. Bell and open-alert rows show
browser-local hour and minute with no date, calendar, or
timezone (`app.js:12177`, `12290`). Alert history and audit
rows use a medium date and short time pinned to `Asia/Tehran`
(`meshtabs.js:377-386`, `mesh.js:423-435`), but the two
formatters disagree on calendar: one always renders Jalali,
the other follows a stored preference, so FA and EN do not
follow one declared rule. Panel errors and watchdog rows print
the Backend time string verbatim, unlabelled. No surface
states whether its time is occurrence, detection, or record
time, none groups by day, none marks where a truncated list
ends, and `forced-colors` appears nowhere in the ten panel
files read, so every severity dot and state colour is
unproven in that mode.

## 3. The status timeline contract

One timeline family with named variants — entity history,
alert and recovery history, audit activity, and notification
inbox — built once and consumed by every section. A timeline
declares its entity or scope, its event source, its ordering,
and its coverage; it does not write its own event row, time
format, severity mark, or truncation rule. A list that cannot
state its source and coverage is a log excerpt, is named as
such, and never sits where a complete history is read as
evidence.

Every event is one named record: a stable identity where
Backend publishes one, the entity it concerns, the source
that reported it, the state or action in words, and its
timestamp with its meaning. Severity and recovery are stated
in words first, with shape or icon second and token colour
third; a coloured dot alone never carries severity, and a
recovery names the condition it recovered from in the same
vocabulary as the alert that opened it. An event whose state
Backend does not classify is shown as unclassified with its
published text, never folded into the nearest known state,
and detail text is complete or expandable in place — never
silently truncated, and never carried only by `title`.

Time is one grammar panel-wide. Each timestamp renders
through the single formatter: FA Jalali and EN Gregorian with
explicit locale, the timezone named where it is not the
operator's declared zone, and a `<time datetime>` carrying
the absolute instant for assistive technology and copy. A
relative age may accompany the absolute time, never replace
it, and an hour-and-minute-only rendering is allowed only
inside a day group whose date is printed. Ordering is
Backend truth — newest first or oldest first, declared on the
surface — with a stated tiebreak for equal timestamps, and
day grouping follows the same calendar and timezone as the
timestamps it groups. A future or clock-skewed timestamp is
shown as published and marked, never clamped into the
present.

Coverage is stated, never implied. A timeline prints how
many events it shows of how many Backend reports for its
scope and window, where a page or truncation ends, and how
to reach older events; a silent cap — thirty rows, fifty
rows, two hundred rows — without that statement is forbidden.
Retention wording appears only where Backend publishes it;
where retention is unpublished, the surface says the window
it actually shows and claims nothing about what was kept or
discarded. Filtering and search declare their scope, keep the
count honest under the filter, and an empty filtered result
is distinct from an empty history.

Refresh is honest. New events arriving under polling are
announced once, in words, without re-reading the whole list,
and never move focus or scroll away from the event the
operator is reading; a failed refresh keeps the last honest
list only under a stale label with its Backend timestamp, and
an unknown unread or event count is never rendered as zero.
Read, acknowledged, and dismissed are separate states with
separate words, each reversible or labelled irreversible
before the action, and none of them changes the underlying
alert or entity state unless Backend says it does.

Geometry is honest at the acceptance widths 1440, 1024, 768,
and 375 and at 200% zoom: the host reserves its final
geometry so arrival of events never shifts the page, the
time column and state word are never dropped at narrow width
— rows stack with labelled fields instead — long entity names
and detail wrap or expand without eating the timestamp, and
interactive rows keep the 32px fine-pointer and 44px touch
floor. Time and order direction are declared and do not flip
silently with interface direction: which end is newest is
unambiguous in FA/RTL and EN/LTR, technical values are
bidi-isolated, and the connecting rail, where drawn, is
decorative for assistive technology, which reads the same
events as a labelled list. Reduced motion removes any entry
transition without removing the event, and in forced-colors
severity, recovery, and read state survive in system colours
and words; a timeline that reads only as coloured dots there
has failed, not degraded.

## 4. States on the timeline

The five states reach the timeline honestly. Loading reserves
the final row geometry with no invented events. Empty states
that no event is recorded for the named scope and window,
with the collecting or not-yet-monitored case worded
differently where Backend distinguishes it. Error keeps the
last honest list only if labelled stale with its Backend
timestamp; otherwise the host clears rather than certifying
old events as current. Partial coverage — one source loaded,
another failed, or a window only partly retained — marks
which share is missing in text. State text comes from the
single copy system in section 7; a timeline row is never a
second wording for a state.

## 5. What this process forbids

- A section-local event row, time format, or truncation rule
  beside the shared timeline family.
- Severity, recovery, or read state carried only by a
  coloured dot, glyph, or colour.
- A silent cap on shown events without shown-of-total,
  window, and a way to reach older events.
- Event detail silently truncated, or carried only by
  `title` or hover.
- An unclassified event folded into a known state, or a
  recovery worded in a different vocabulary from its alert.
- Hour-and-minute-only time outside a dated group, an
  unnamed timezone, or a relative age replacing the absolute
  timestamp.
- Retention, completeness, or cause claimed beyond what
  Backend publishes.
- Unknown counts rendered as zero, or a stale list presented
  as current after a failed refresh.

## 6. Acceptance evidence

A timeline change is accepted on evidence, not on one calm
list: an alert and its recovery proving one vocabulary and
severity in words; a truncated history proving shown-of-total
and a working path to older events; equal, future, and
day-boundary timestamps proving declared order, grouping, and
calendar in FA and EN; a filtered-empty and a truly empty
history proving different copy; a failed refresh proving the
stale label and timestamp, and a failed first load proving
unknown never reads as zero; keyboard and touch proving full
detail without hover and focus kept across polling arrival;
both themes, every accent preset, and forced-colors with
severity and read state distinguishable; and the acceptance
widths and 200% zoom with reserved geometry, stacked labelled
rows, and no dropped time or state. Green CI alone is not
acceptance, and no tally moves without merged evidence
re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Empty, stale, collecting, and recovery summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An agent timeline inside that drawer keeps
  this contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A timeline whose
  loading or arrival nobody can announce, or whose delete
  confirms through the shared confirmation, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk acknowledge or dismiss is
  introduced and event order stays Backend truth. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no stale age is drawn on any timeline from presentation
  judgement.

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

Unlike denominators are never added, averaged, or turned into
one timeline score. A timeline change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one timeline family with named variants,
C3 event identity, source, and state in words,
C4 one time grammar with named timezone and calendar,
C5 coverage stated, no silent truncation,
C6 geometry at narrow width and zoom, reserved host kept,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, event-identity, time-grammar,
coverage, and geometry checks are partial because no timeline
ships at all and events today are scattered local dialects — a
dead dashboard audit fetch truncated into a missing element, a
bell inbox with cursor pagination and focus restoration but
severity as a coloured dot and browser-local hour-and-minute
time, alert history silently capped at 30 rows with detail
only in `title`, a sortable 50-row error table, unlabelled
watchdog divs, and a second 200-row audit surface — three
time grammars disagree on calendar and timezone, no surface
states occurrence versus record time or where its list ends,
and `forced-colors` is absent panel-wide, while real strengths
exist locally: read state in words, honest inbox failure with
retry, and an audit count printed beside its limit, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| STL1 | Manager verdict adopting this timeline process | Manager, UI/UX |
| STL2 | One timeline family: variants, row, and rail rules | Frontend #1, QA |
| STL3 | Event identity, source, and timestamp meaning per list | Backend, Frontend #1 |
| STL4 | One time formatter: calendar, timezone, `<time>` | Frontend #1, QA |
| STL5 | Severity and recovery in words, one vocabulary | Frontend #2, UI/UX |
| STL6 | Shown-of-total coverage; silent caps removed | Backend, Frontend #2 |
| STL7 | Full detail without `title`; expandable in place | Frontend #1, QA |
| STL8 | Token severity marks; forced-colors survival | Frontend #1, UI/UX |
| STL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next event list, alert history, or
activity surface change so identity, time, and coverage
semantics apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
