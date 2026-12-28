# Activity feed process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (feed anatomy, entry and
source-label presentation, time and grouping text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
an activity feed — a newest-first stream of recorded events
from one or more named sources — states its source, actor,
action, and time, how it pages, filters, and refreshes, and
how it is read in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no event
behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Feed anatomy, entry presentation, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Feed component, pilot, paging and refresh | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Event sources, actor/action meaning, retention | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states which
sources feed a stream, what each entry records, who or what
acted, how long entries are kept, and what is redacted before
an entry reaches the panel; UI/UX states how that truth is
presented. Neither may invent the other's half: no source is
merged into a feed Backend does not publish, no retention or
completeness claim is implied that the data does not carry,
and a redacted or truncated entry is never presented as the
whole record. A design token is never a credential token;
server and credential-token matters stay with DevOps.

## 2. Activity feeds on merged `dev` today

No unified activity feed ships. The word `timeline` appears
nowhere in the ten panel files read, and no component renders
a source-labelled event stream. What ships instead is at
least six event dialects, each with its own source, cap,
time format, and truncation rule, and no shared entry
anatomy joins them — so the first real feed would inherit
whichever local dialect its author copied unless this
contract is decided first.

The strongest stream is the right-sidebar Live Activity
Stream (`index.html:3493-3509`): a labelled region with a
live/paused state, an All/Issues filter with `aria-pressed`
and an issue count, and `role="log"` with `aria-live="off"`,
so new lines never interrupt. It pauses on hover and in a
hidden tab, keeps last-good entries under a quiet retry line
on failure, and reverses forty journal lines newest-first
(`app.js:8992-9026`). But it exists only at 1200px and wider
(`index.html:1023-1025`), its filter buttons are 26px tall
(`index.html:1000-1002`), entry text is clamped to three
lines and unclamped only on hover (`index.html:1018-1022`),
severity is a coloured edge bar with the level word stripped
from the message, and the source is a locally guessed label
from the unit name (`app.js:8958-8962`).

The bell carries two more dialects in one panel
(`index.html:1549-1555`): open alerts capped silently at
four rows with an 8px severity dot and a bare `HH:MM` time
(`app.js:12283-12294`), and a notification inbox with cursor
paging, read/unread state in words, mark-read and delete,
focus restoration after re-render, and an unread badge
capped at `9+` (`app.js:12304-12354`, `bell_inbox.go:35-55`).
The inbox is the honest paging model in the panel, but its
time is the same dateless `HH:MM` (`app.js:12177`), severity
is again only the dot, and on load failure the badge hides,
so unknown reads as zero unread.

The audit record is real and unreachable as a feed. Every
state-changing API call is recorded with method, path, and
status, never the body (`audit.go:13-15`, `75-82`), rotation
is size-based at 2 MiB keeping three files (`audit.go:17-20`),
and `GET /api/audit` returns newest-first redacted entries
with a text filter (`audit.go:104-121`). The dashboard
fetches four entries and renders only the first, truncated
to 140 characters, into an element that does not exist in
`index.html` (`app.js:3146-3149`), so the activity render is
dead and the `dash_events` copy (`app.js:802-803`) reaches no
visible surface. A second, structured audit table with
search and CSV export ships in the legacy mesh surface
(`mesh.js:1799-1836`), with actor, action pill, and detail
truncated to 360px behind a hover `title` — a different
record, a different cap of 200, and no statement of which
audit is authoritative.

The remaining dialects are smaller and equally local: alert
history silently sliced to thirty rows in a table
(`meshtabs.js:3741`, `3756-3759`), watchdog recent events
capped at ten with raw time and detail strings
(`watchdog.go:243-252`, `app.js:7806-7822`), and per-agent
recent errors as code pill, date, and text (`mesh.js:874-881`).
No surface groups by day, states its window or cap, offers
load-more except the bell inbox, or says whether an empty
stream means nothing happened, monitoring is off, or the
source failed. `forced-colors` appears nowhere in the ten
panel files read, so every dot, edge bar, and pill is
unproven in that mode.

## 3. The activity feed contract

One feed family with named variants — live stream, inbox,
audit record, and section history — built once and consumed
by every section. A feed declares its sources by name, its
window or cap, and its order; it does not write its own
entry anatomy, time format, or paging rule. A stream that
cannot state its source is decoration, is named as such, and
never sits where entries are read as evidence.

Every entry is one structured record, not a raw line wearing
a label: source, actor where Backend publishes one, action
or event kind in words, the object it concerns, severity
where the source carries one, and time. Severity is stated
in a word first, shape second, colour third; an 8px dot or
edge bar alone never carries it. Raw detail, where shown,
sits in a labelled expansion under the structured entry,
server-redacted, and is never silently truncated: a cut
entry says it is cut and offers the whole redacted text
without hover. A locally guessed source, level, or actor is
labelled as derived or does not ship.

Time is complete and honest. Each entry carries an absolute
time with date, in the declared calendar — FA Jalali, EN
Gregorian — with the timezone named where the feed mixes
sources, and a `<time datetime>` value in UTC. Relative age
may accompany the absolute time, never replace it; a bare
`HH:MM` is forbidden on any entry older than the current
day, and day grouping, where used, names the day in words
rather than implying it from position. Order is Backend
truth, newest-first unless the variant declares otherwise,
and entries arriving during reading never reorder what is
already on screen: new entries wait behind a stated
"N new" affordance or arrive only on explicit refresh,
with focus and scroll position preserved.

Paging and caps are stated, never silent. A capped preview
says how many of how many it shows and where the rest live;
load-more follows the bell inbox cursor model, one declared
page size, with the end of the record stated in words when
reached. Retention is Backend meaning: the feed prints the
published window or rotation rule beside the stream, and no
surface implies a complete history the source does not
keep. Filtering declares its scope — which sources, which
severities, which text — shows the filtered count against
the unfiltered count, and a filtered-empty stream is a
different state from an empty record, with one labelled
clear action.

Refresh is honest about liveness. A live variant states
whether it is live, paused, or stale, pauses on hover,
focus within, and hidden tab without losing entries, and
announces arrival at most as a count, never entry by entry;
the stream itself is a labelled log region that does not
interrupt. A failed refresh keeps last-good entries only
under a stale label with the Backend timestamp of the last
success; otherwise the host clears rather than certifying
old entries as current, and an unknown unread or issue
count is never rendered as zero. Read, dismiss, and delete
are distinct actions with distinct words, each reversible
or confirmed according to its consequence, and none of them
rewrites the underlying audit record.

Geometry is honest at the acceptance widths 1440, 1024,
768, and 375 and at 200% zoom: the host reserves its final
geometry so arrival never shifts the page, the stream
scrolls inside its own labelled region with contained
overscroll, entries wrap rather than truncate identity or
time, controls keep the 32px fine-pointer and 44px touch
floors, and no feed exists only above a width breakpoint
without a stated narrow-width home. Entry text is
bidi-isolated where it carries Latin identifiers, paths, or
raw detail inside FA text, and mirroring never reverses
what newest-first means. In forced-colors the stream
survives in system colours with severity, source, and
read state still distinguishable in words; a feed that
reads only as coloured dots there has failed, not degraded.

## 4. States on the activity feed

The five states reach the feed honestly. Loading reserves
the final entry geometry with no invented entries. Empty
states which emptiness it is — no events recorded, source
not monitored, or filter matched nothing — each with its
own copy and, where one exists, its next action. Error
keeps last-good entries only labelled stale with their
Backend timestamp; otherwise the host clears. Partial
coverage, where one source of several failed, names the
missing source in text and marks the stream partial rather
than quietly complete. State text comes from the single
copy system in section 7; a feed is never a second wording
for a state.

## 5. What this process forbids

- A section-local entry anatomy, time format, or paging rule
  beside the shared feed family.
- A silent cap, slice, or truncation: four bell rows, thirty
  history rows, ten watchdog events, or 140 characters
  presented as the record.
- Severity, source, or read state carried only by a dot,
  edge bar, pill colour, or hover.
- A bare `HH:MM`, relative age alone, or day grouping
  implied by position instead of named in words.
- Entries reordering, arriving, or expiring under the
  reader without a stated affordance and preserved focus.
- Unknown counts rendered as zero, or a failed source
  silently absent from a multi-source stream.
- Retention, completeness, actor, or severity invented in
  presentation code without Backend meaning.
- A feed that exists only on wide screens, or entry text
  unclamped only on hover.

## 6. Acceptance evidence

A feed change is accepted on evidence, not on one calm
stream: entries from every declared source proving source,
actor, action, and severity in words; an entry older than
a day proving dated absolute time in FA and EN; a capped
preview and cursor paging proving stated counts and a
stated end of record; a filtered-empty and a truly empty
stream proving two different states; a failed source in a
multi-source feed proving the partial label; refresh during
reading proving no reorder, no focus loss, and a stated
new-entry count; a failed refresh proving stale labelling
with timestamp or an honest clear; keyboard and touch
proving expansion, paging, and read/delete without hover;
both themes, every accent preset, and forced-colors with
severity and read state distinguishable; and the acceptance
widths and 200% zoom with reserved geometry, internal
scroll, and a narrow-width home. Green CI alone is not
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
  Empty, stale, partial, and filtered-empty summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. An agent activity history inside that
  drawer keeps this contract at drawer width; until the drawer
  lands, the page drill-in is recorded debt, and this document
  claims no drawer exists. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A feed whose
  delete confirms through the shared confirmation, or whose
  loading state nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk read, dismiss, or delete is
  introduced and entry order stays Backend order. No stale
  threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no stale age is drawn on any feed from presentation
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
one feed score. A feed change names the single denominator
it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one feed family with named variants,
C3 source, actor, action, and severity stated in words,
C4 dated absolute time and stated cap or window,
C5 paging, filter scope, and refresh without reorder,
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
the only pass; the one-family, stated-source, dated-time,
paging, and geometry checks are partial because no unified
feed ships and events today are scattered local dialects —
a wide-screen-only live stream with hover-unclamped text and
26px filter buttons, bell rows capped silently at four with
dot-only severity and dateless time beside an honest cursor
inbox whose badge hides on failure, a real audit record
whose dashboard render is dead and whose structured table
lives on a second surface, alert history sliced to thirty,
watchdog events capped at ten — no surface states its cap,
window, or retention, none groups by named day, and
`forced-colors` is absent panel-wide, while real strengths
exist locally: a non-interrupting log region with pause and
last-good retry, cursor paging with read state in words and
focus restoration, and server-side redaction on the audit
record, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| AFP1 | Manager verdict adopting this activity feed process | Manager, UI/UX |
| AFP2 | One feed family: variants, entry anatomy, paging | Frontend #1, QA |
| AFP3 | Source, actor, retention, and redaction per stream | Backend, Frontend #1 |
| AFP4 | Dated absolute time; named day grouping | Frontend #1, UI/UX |
| AFP5 | Stated caps and windows; silent slices removed | Frontend #2, QA |
| AFP6 | Severity and read state in words, not dot only | Frontend #2, UI/UX |
| AFP7 | Refresh without reorder; stale and partial labels | Frontend #1, QA |
| AFP8 | Narrow-width home; forced-colors survival | Frontend #1, UI/UX |
| AFP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| AFP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next activity stream, inbox, audit, or
history surface change so source, time, and cap semantics
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
