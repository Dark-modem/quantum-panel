# Log viewer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (viewer anatomy, tail and
filter presentation, line and level text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a log viewer — a tail of raw service lines with a source
picker, a line window, search, and a level filter — states
which source and window it shows, whether it is following,
paused, or stale, how filtering narrows without lying about
the whole, and how lines are read, copied, and scrolled in
FA/RTL and EN/LTR, both themes, forced-colors, narrow width,
and zoom. It changes no log behaviour, implements nothing,
waives no gate, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[dashboard spec](dashboard-spec.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[search, filter, toolbar](search-filter-toolbar-standard.md),
[table standard](table-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Viewer anatomy, tail/filter presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Viewer component, pilot, follow and scroll behaviour | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Log sources, level meaning, redaction, retention | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states which
sources exist, what a level means, what is redacted before a
line leaves the host, how far back lines reach, and whether a
cursor can page older lines; UI/UX states how that truth is
presented. Neither may invent the other's half: no level is
inferred from a keyword Backend does not publish, no
completeness claim is implied that the window does not carry,
and a redacted line is never presented as the raw record. A
design token is never a credential token; server and
credential-token matters stay with DevOps.

## 2. Log viewers on merged `dev` today

One real log viewer ships, and several surfaces borrow its
silhouette. The Logs tab (`index.html:2533-2581`) offers a
service segment (`frps`, `frpc`, `panel`, plus one button per
peer tunnel appended at runtime, `app.js:4727-4745`), a search
field, a level select, a line-window select (last 50, 100,
300, or 1000), a meta line, a findings block, and the lines
themselves in one `<pre id="logs">`. A Live checkbox, checked
by default, re-fetches every five seconds while the tab is
visible (`app.js:4715-4722`). Below it, Panel errors is a
second, structured dialect — a sortable table of the last
fifty recorded failures (`app.js:4683-4694`) — sharing the tab
but no anatomy with the raw tail above it. The same
`pre.logs` class also renders action, setup, join, and peer
command output (`index.html:1799`, `2412`, `2462`, `2520`), so
command output and service logs are visually one thing. The
right-sidebar Live Activity Stream is a fourth dialect: forty
journal lines parsed into time, guessed source, and message,
newest first (`app.js:8934-9026`), existing only at 1200px
and wider. No shared viewer component joins these; the next
log surface inherits whichever local dialect its author
copied unless this contract is decided first.

The tail does not behave like a tail. `paintLogs`
(`app.js:4664-4682`) replaces the whole `<pre>` text on every
fetch and filter keystroke; nothing records or restores
`scrollTop`, pins to the newest line, or offers a jump to the
end, so a following viewer repaints under the reader every
five seconds and the reading position is whatever the browser
keeps. There is no paused state in words: Live is a bare
checkbox beside hardcoded English, unchecking it states
nothing about how old the frozen lines are, and scrolling up
to read does not pause the follow. On fetch failure with lines
already shown, the old text stays silently (`app.js:4704-4707`)
— no stale word, no last-success time — so a frozen tail and
a live one are pixel-identical. The `<pre>` has no `role`,
no `aria-live`, no label, and no `tabindex`, so the scroll
region is not keyboard-reachable as a region and new lines
are announced to nobody; its type is a half-pixel 12.5px
(`index.html:231-234`), wrapping is always on with no
no-wrap choice, and the region caps at 340px with no expand.

Filtering is a client-side keyword guess dressed as a level.
`logLevelMatch` (`app.js:4658-4663`) classifies a line as an
error if it contains `error|fail|refus|denied|panic|fatal`,
as a warning if it contains those plus `warn|retry|timeout`,
and offers Logins / auth — not a level at all — beside them,
so the three options overlap, none is a Backend-published
severity, and a line saying "no errors" is an error line.
Search and level narrow only the already-fetched window, but
nothing says so: the meta line counts fetched lines and shown
lines (`app.js:4670`) without naming the window as the scope,
and when filtering empties the view the same "No log lines —
Nothing to show for this service yet" empty state renders as
for a genuinely empty service (`app.js:4669`), so
filtered-empty and truly empty are one message with a retry
action that cannot fix a filter. There is no clear-filters
action, no match highlighting, and no statement of whether
search is case-insensitive substring only. The findings block
above the lines is the honest part — known error signatures
with code, count, hint, and the offending line
(`app.js:4671-4681`) — but it is computed over the fetched
window while search narrows below it, so findings and shown
lines can disagree without either saying why.

Copy and export do not exist. A `logs_copy_btn` copy key is
defined (`app.js:1039`) and no button renders it; there is no
download, no copy-visible-lines, and no statement of what a
manual selection would contain. That silence matters because
redaction is real but partial by design: `logredact.go`
masks bearer tokens and `token|password|secret` assignments
before log text leaves the host, which is exactly the kind of
guarantee a copy affordance must state rather than imply.
Chrome text is hardcoded English — Logs, Live, Search
(filters lines), Level, Lines, Panel errors
(`index.html:2535-2570`) — while the empty-state copy beside
it is translated, so the viewer chrome and its states speak
different languages in FA. `forced-colors` appears nowhere
in the ten panel files read, so the sunk surface, findings
tint, and badge dots are unproven in that mode.

## 3. The log viewer contract

### 3.1 One viewer, named variants

One log viewer component with named variants: service tail
(the Logs tab), embedded tail (a section or drawer showing
one source), command output (a finished command's text, never
following), and structured error list (Panel errors, which
keeps table anatomy and is never dressed as raw lines). A
variant is chosen by source and liveness, never by which
surface copied it. Command output states the command, its
exit outcome in words, and that it does not refresh; a tail
states its source and window. The activity stream is a feed,
not a viewer, and keeps its own contract; where both show
the same journal, source names agree word for word.

### 3.2 Source, window, and completeness stated

The viewer always states, in words beside the lines: the
source unit as Backend publishes it, the window actually
held ("last 100 lines" is a request, not a fact — the held
count and the oldest and newest line times are the fact),
and whether older lines exist beyond the window. A window
select changes the request; the meta line reports what
arrived. If Backend cannot page older than the window, the
viewer says the window is the whole reach; it never implies
history it cannot show. Switching source keeps search, level,
and window, states that it did, and never mixes lines from
two sources in one paint. Peer sources are named by the
entity they belong to, not only by unit name.

### 3.3 Follow, pause, and scroll honesty

Following is a named state in words — Following, Paused, or
Stale — never a bare checkbox. While following, new lines
append without moving a reader who has scrolled away from
the end: scrolling up pauses follow and says so, a visible
"jump to latest" action with a count of lines arrived since
the pause returns to the end and resumes, and keyboard and
touch reach the same actions. Repaint never resets scroll
position, selection, or focus. Pause on hidden tab, on
hover, and on text selection is stated behaviour, and
resuming states how many lines arrived meanwhile or that the
window was refetched whole. The refresh cadence is a
Backend/QA-evidenced value stated in the viewer, not a
presentation guess; no cadence or stale threshold is
invented here.

### 3.4 Filter scope and level truth

Search and level state their scope in the control's label or
the meta line: they narrow the held window only, unless
Backend publishes a server-side search, in which case the
scope widens in words at the same time. Shown-of-held counts
are always visible and announced once per change, a
clear-filters action sits in the toolbar and inside the
filtered-empty state, and filtered-empty ("no lines in the
last 100 match …") is a different message from empty ("this
service has produced no lines in the window") and from
failed. Level options are Backend-published severities with
a stated inclusion rule — whether Warnings includes Errors
is printed, not discovered — and a keyword heuristic, if one
must ship before Backend publishes levels, is labelled as a
text match ("lines containing error words"), never as a
level. Auth/login is a topic filter, named separately from
severity. Match highlighting, if offered, survives
forced-colors and never recolours severity.

### 3.5 Lines: time, level, and text

Each line keeps its raw text selectable and copyable exactly
as received after redaction; wrapping is a stated toggle
(wrap / no-wrap with horizontal scroll inside the region),
line numbers, if shown, count within the held window and
say so, and long lines are never silently truncated — a
clamp states itself and expands in place. Where time or
level is parsed out of the line for presentation, the raw
line remains reachable and the parse never deletes the only
copy of a fact; a line that does not parse renders whole,
not dropped. Severity, where shown, is word first, shape
second, colour third. Log text stays LTR and untranslated
inside FA chrome; chrome, states, and counts are fully
localized, and timestamps follow the FA Jalali / EN
Gregorian rule with a named timezone wherever a time is
presented as a fact rather than quoted raw.

### 3.6 Copy and export with the redaction stated

Copy states its payload before it acts: visible lines,
held window, or selection — three different payloads, three
different labels. The redaction guarantee travels with the
affordance in words ("secrets masked before lines reach the
panel" only while Backend evidence supports it), copy
success names what was copied and how many lines, and copy
failure never falls back to putting the payload in a toast.
Download, if offered, names source, window, and time range
in the filename and the confirmation, and is gated on the
same redaction evidence. No copy or export path reaches
unredacted text, and none is implied by a defined-but-dead
copy key.

### 3.7 Region semantics and geometry

The line region is a labelled, keyboard-focusable scroll
region (`role="log"` with `aria-live="off"` while following,
or an equivalent declared pattern) so new lines never
interrupt a screen-reader user and the region is reachable
without a pointer. Follow/pause changes and filter counts
announce once through a polite live region; line arrivals
do not. Controls meet the 32px fine / 44px touch floor, the
source picker is a declared single-choice group with arrow
keys, and geometry is reserved so findings, meta, and lines
do not shift the page on refresh. At acceptance widths
1440/1024/768/375 and 200% zoom the viewer keeps source,
state, counts, and lines reachable with internal scroll
only — no page horizontal scroll, no hidden filter, no
line region shrunk below readability. Token surface in both
themes and every preset, with system colours in
forced-colors and no meaning carried by tint alone.

## 4. States on the log viewer

- **Loading (first):** skeleton in the line region's final
  geometry, source and window stated, no fake lines.
- **Following:** state word, cadence, held count, newest
  line time; appends without moving a scrolled-up reader.
- **Paused:** state word, since when, lines arrived since,
  jump-to-latest action; lines held are the paused window.
- **Stale / refresh failed:** last-good lines stay only
  under a stale word with last-success time and a retry;
  never silently frozen, never replaced by an error that
  destroys the evidence the operator was reading.
- **Empty:** the source produced no lines in the window,
  stated with the window; distinct from filtered-empty.
- **Filtered-empty:** the held window and the active search
  and level named, clear-filters inside the state.
- **Partial:** fewer lines than requested, a source that
  answered with a truncated window, or findings computed
  over a different scope than the shown lines — each stated
  where it applies.
- **Error (first load):** error state with retry of the
  exact source and window; raw Backend text never shown.

## 5. What this process forbids

- A bare Live checkbox, or any follow state not stated in
  words with its age.
- Repaint that resets scroll, selection, or focus, or follow
  that drags a reading operator to the end.
- Silent freeze on refresh failure; stale lines presented
  as live.
- Keyword heuristics labelled as severity levels, and topic
  filters dressed as levels.
- Filtered-empty and truly empty sharing one message.
- Search or level scope left unstated, or findings and
  shown lines computed over different scopes silently.
- Copy or download whose payload or redaction is unstated,
  and dead copy keys implying an affordance that is absent.
- Truncated, clamped, or parsed-away line text with no way
  back to the whole line.
- Hardcoded-English viewer chrome beside translated states.
- A line region unreachable by keyboard, or arrivals
  announced line by line to assistive technology.

## 6. Acceptance evidence

Acceptance is per section on merged evidence: the viewer in
FA/RTL and EN/LTR, both themes and forced-colors, at
1440/1024/768/375 and 200% zoom, with keyboard-only follow,
pause, jump-to-latest, filter, clear, and copy; a seeded
source with known lines proving window counts, oldest/newest
times, filter scope, and filtered-empty versus empty; a
refresh-failure run proving stale labelling with last-good
lines kept; and a redaction run proving copy payloads carry
masked text. Green CI alone is not acceptance, a screenshot
of a paused tail proves nothing about follow, and no
cadence, retention, or level claim is accepted without
Backend/QA evidence naming it.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  of #77 are the single source for state text; no parallel
  system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the
  29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Viewer state, count, and
  follow summaries are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX
  owns text and acceptance; QA verifies; Frontend #2 owns
  drawer connection only in its own sections. An embedded
  tail inside that drawer keeps this contract at drawer
  width; until the drawer lands, the page drill-in is
  recorded debt, and this document claims no drawer exists.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. A viewer whose clear or retry confirms through
  the shared confirmation, or whose loading state nobody can
  announce, inherits both wounds and is not accepted while
  they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk line action is introduced and
  line order stays Backend order. No stale threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  stale age is drawn on any viewer from presentation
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
one viewer score. A viewer change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one viewer family with named variants,
C3 source, window, and completeness stated,
C4 follow/pause/stale in words with scroll honesty,
C5 filter scope, level truth, and counts stated,
C6 geometry at narrow width and zoom, region reachable,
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
the only pass; the one-family, stated-window, follow-state,
filter-scope, and geometry checks are partial because one
real viewer ships beside borrowed silhouettes — a Logs tab
whose five-second repaint keeps no scroll position and
states no paused or stale word, a keyword heuristic labelled
as level beside an auth topic filter, filtered-empty and
empty sharing one message, findings and shown lines scoped
differently in silence, a defined copy key with no copy
affordance, hardcoded-English chrome beside translated
states, and a line region with no role, label, or keyboard
reach — while real strengths exist locally: a stated window
select with held/shown counts, honest findings with code and
offending line, server-side secret redaction before lines
leave the host, and a non-interrupting parsed stream, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LGV1 | Manager verdict adopting this log viewer process | Manager, UI/UX |
| LGV2 | One viewer family: variants, region semantics | Frontend #1, QA |
| LGV3 | Source, level, redaction, and reach per source | Backend, Frontend #1 |
| LGV4 | Follow/pause/stale in words; scroll honesty | Frontend #1, UI/UX |
| LGV5 | Filter scope stated; filtered-empty separated | Frontend #2, QA |
| LGV6 | Level truth or labelled text match; topic separated | Backend, Frontend #2 |
| LGV7 | Copy/download payloads with redaction stated | Frontend #1, QA |
| LGV8 | Localized chrome; forced-colors survival | Frontend #1, UI/UX |
| LGV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LGV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next log tail, embedded log, or command
output surface change so source, follow, and filter semantics
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
