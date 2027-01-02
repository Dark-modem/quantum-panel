# Feed process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (feed and item presentation,
ordering and freshness wording, arrival behaviour, keyboard
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that presents a time-ordered stream of items —
events, alerts, notifications, audit entries, and log lines —
and how item identity, ordering, window, freshness, and new
arrivals are declared. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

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
| Feed/item presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared feed treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Item meaning, eligibility, ordering, retention, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
an item means, which items exist, their authoritative order
and time, how long they are retained, and any severity or
freshness threshold; UI/UX states how the stream, its window,
and its freshness are presented. Neither may invent the
other's half: presentation never reorders, drops, merges, or
relabels items Backend published, and no freshness limit,
retention window, or severity is derived from an invented
age or count.

## 2. Feeds on merged `dev` today

No feed component ships: `role="feed"` and `role="article"`
appear nowhere in the ten panel files, and time-ordered items
live in at least six dialects. The Live Activity Stream is a
`role="log"` region with `aria-live="off"` (`index.html:3504`)
polling the last 40 journal lines every 3 seconds
(`app.js:9000`, `9039`), newest first, with an All/Issues
filter, an issue count, an "Updated" clock, and a Live/Paused
word that follows hover and document visibility
(`app.js:8966-8972`). It is also unreachable: the aside ships
`display:none` (`index.html:3490`), refresh refuses under
1200px (`app.js:8998`), and `rsSet` forces `hidden = true`
with a "demo review" comment (`app.js:9050`), so the strongest
arrival behaviour in the panel — redraw only on change, hold
still under the pointer, keep last-good items behind a quiet
retry line on soft error (`app.js:9004-9025`) — serves a
surface no operator can open. The bell inbox is the strongest
reachable feed: cursor pagination with Older/Newest, an unread
badge capped at `9+`, read and delete actions with busy state,
focus restored to the same action after repaint, and a
`role="status"` line announcing the result
(`app.js:12294-12362`, `index.html:1555`). Beside it, the same
popover's open-alert list silently slices to four items with
no denominator or "more" path (`app.js:12289-12291`), and the
history argument passed to its renderer is never rendered
(`app.js:12461`).

The remaining dialects each keep a local window and a local
truth. Alerts history renders the first 30 records as a table
and reuses the open-alerts empty sentence for an empty history
(`meshtabs.js:3740-3763`). The watchdog mini-log is honestly
labelled "Last 10 events" (`index.html:2942-2946`,
`app.js:7806-7822`) but a failed refresh only toasts, leaving
whatever was already painted looking current. Cluster events
are a bare list with a level class, a mono time, and text
(`app.js:12089-12092`); error history fetches 50, reverses
them, and reports "n recorded" from the fetched window, not
from the record set (`app.js:4684-4695`). The dashboard audit
summary fetches four entries and shows only the first,
truncated to 140 characters, beside a "live" clock
(`app.js:3146-3152`). Item time is a bare clock or text almost
everywhere — the stream's `<time>` carries no `datetime`
(`app.js:8992`), watchdog and cluster times are spans — so an
item from yesterday and an item from a minute ago can read
identically, and no surface except the stream and that
dashboard clock states when its items were last refreshed.
`forced-colors` appears nowhere in the ten panel files, so
level dots and unread state have no system-colour survival
story.

Arrival is mostly silent replacement. Polls repaint lists by
`innerHTML`; only the unreachable stream holds still for
reading, and only the bell restores focus. New items are
announced nowhere: the stream's live region is off, the bell
status speaks only for the operator's own actions, and badge
counts change without a word. Unknown, empty, and stale are
routinely one silhouette — a failed bell fetch and an empty
inbox differ, but an empty history, an empty open list, and a
quiet system share a sentence, and last-good items kept after
a failed refresh are labelled stale on no reachable surface.

## 3. The feed contract

- **One family, named variants.** A feed is exactly one of:
  a live stream (items arrive by poll or push while visible);
  an inbox (items carry read/unread state and operator
  actions); a history list (a bounded window of past items);
  or a summary (the newest item or count, linking to the full
  feed). Each variant declares its semantics in markup — a
  labelled list, `role="log"` only where append order is the
  meaning, `role="feed"` with `article` items only where the
  full keyboard contract below ships — and never borrows
  table, menu, or tab naming for a stream. Inventing a fifth
  dialect, or a feed whose items are bare divs with no list
  semantics, is forbidden.
- **Order, window, and denominator are stated.** Every feed
  declares its ordering (newest first or oldest first) in
  words or unambiguous time labels, the window it shows
  ("last 10", "latest 40 lines", a page), and the denominator
  that window is drawn from where Backend publishes one.
  Slicing without a stated window, a count computed from the
  fetched window presented as a total, and a summary that
  truncates without saying so are forbidden. Pagination
  states direction and position; reaching the end of
  retention is a named state, distinct from an empty feed.
- **Freshness is stated, never implied.** Every feed states
  when its items were last successfully refreshed, in words
  with a clock, and what happens on failure: last-good items
  stay only behind a visible stale/retrying statement, never
  presented as current. "Live" is a claim with a declared
  cadence and pause conditions (hidden document, hidden
  panel, operator reading); a paused or failed feed says so
  in the same place the live claim sits. No stale threshold,
  cadence, or retention is invented here; D3/D12/Q1 require
  Backend/QA evidence, and until it exists the feed states
  its as-of time and lets the operator judge.
- **Items keep identity and time.** Each item states what
  happened, to what, and when, with a machine-readable
  `datetime` and a human time that includes the date whenever
  the item is not from today, in FA Jalali or EN Gregorian
  with explicit locale. Severity, recovery, and read state
  are words first and colour second; a dot, tint, or badge
  never carries meaning alone. Duplicate, coalesced, or
  recovered items follow the Backend-published rule and say
  so; presentation never merges or drops items silently, and
  raw backend text is mapped, never pasted as the item.
- **Arrival respects reading.** New items never move,
  repaint under, or steal focus from what the operator is
  reading, selecting, or acting on: a feed either holds new
  items behind a stated "n new" affordance, pauses while
  hovered, focused, or scrolled away from the head, or
  appends without disturbing position — and declares which.
  Arrival is announced once, politely, as a count with its
  denominator, never item by item and never assertively
  except for a Backend-published critical class. Focus,
  scroll, selection, and in-progress actions survive every
  refresh; an item that disappears under focus returns focus
  to its successor or the feed heading, never to the body.
- **States are named and distinct.** Loading, empty,
  filtered-empty, unavailable, failed, stale-with-last-good,
  paused, and end-of-retention are separate named states in
  words. Unknown is never zero, empty, healthy, or "all
  quiet"; a monitoring-off feed never reads as a quiet one;
  a filtered view states its filter and the unfiltered
  denominator. Read/unread, open/recovered, and
  eligible/ineligible items are distinguishable in words,
  and an action that is unavailable states why without
  hover.
- **Actions are honest and confirmed.** Item actions (mark
  read, delete, acknowledge, open) name their item, state
  their consequence before acting where the effect leaves
  the feed, confirm destructive actions with focus on
  Cancel, announce busy and result once, and never fire
  twice. Deleting a notification never implies changing the
  underlying alert, and the copy says which truth changed.
  Bulk actions follow D1: none are introduced in phase 2.
- **Geometry, language, and motion hold.** Item actions meet
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`); technical values
  sit in `<bdi>` or LTR-isolated mono inside FA text; level,
  unread, and focus survive forced-colors in system colours
  and words; arrival motion uses the motion tokens, stills
  under reduced-motion without removing the new-item signal,
  and never shifts layout under the reader. No feed causes
  page horizontal scroll or hides neighbouring data at
  1440/1024/768/375 or 200% zoom, and a feed that only
  exists on wide screens declares that limit where it is
  offered, with the same items reachable another way.

## 4. Proposal gate

Every feed change is one record naming: the change class
(add, re-variant, re-window, re-order, re-cadence, restyle,
remove); the item semantics and eligibility as published by
Backend, including ordering, retention, severity classes, and
what read/delete/acknowledge actually change; the variant;
the surfaces and sections affected; the item and call-site
denominator counted on merged `dev` before the change,
script-built items included; window, denominator, pagination,
and end-of-retention behaviour; refresh cadence, pause
conditions, as-of and stale wording, and failure behaviour;
arrival behaviour and announcement; item time format in FA
and EN; keyboard behaviour and focus survival; the executing
and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued.
Repurposing a feed to hide required state, or widening a
window to imply a total Backend did not publish, is
forbidden. No threshold, cadence, or retention is invented
here; an unproven feed stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Feed proof, every change

Proof is per surface, never per item in isolation, in FA and
EN, light and dark.

- With no pointer at all, the feed, its filter, its
  pagination, and every item action are reachable in logical
  order and named for their item; arrival during keyboard
  reading moves nothing and steals no focus.
- Order, window, and denominator read as declared; a sliced
  or paginated feed states what is not shown and how to reach
  it; end-of-retention, empty, filtered-empty, failed,
  unavailable, paused, and stale states each read as their
  named state, and unknown never reads as quiet or zero.
- As-of time updates on success and stops on failure;
  last-good items after a failed refresh carry the stale
  statement; a paused feed says paused where it claimed
  live; new items are announced once as a count.
- Item times carry `datetime`, include the date when not
  today, and render FA Jalali / EN Gregorian correctly;
  severity, recovery, and read state survive with colour
  removed.
- Item actions name their item, confirm destructive effects
  with focus on Cancel, announce busy and result, and cannot
  double-fire; deleting a message does not claim to change
  the underlying alert.
- At 1440/1024/768/375 and 200% zoom, actions meet the 32/44
  floors, arrival causes no layout shift under the reader or
  page horizontal scroll, and any wide-screen-only limit is
  declared with an alternate path to the same items.
- In forced-colors, level, unread, boundary, and focus
  survive in system colours and words; under reduced-motion,
  arrival stills without removing the new-item signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never feed acceptance, and code reading alone never
passes an arrival or freshness item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected items included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, window, and freshness effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared feed
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, window, freshness, and
   arrival change together, never the surface now and parity
   later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across refresh success and failure,
   pause and resume, and pagination to end-of-retention; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Feed state text, freshness
  wording, empty/error text, and item action labels are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A feed inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No feed change waives either gate; a destructive
  item action still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no feed is labelled fresh
  or stale from an invented age, and no bulk-selection feed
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

Unlike denominators are never added, averaged, or turned into
one feed score. A feed change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 order, window, and
denominator stated, C4 freshness and stale state stated,
C5 item identity, time, and state in words, C6 arrival,
keyboard, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family, order/window/denominator, freshness,
item identity/time, and arrival/keyboard/RTL/forced-colors
are partial because six feed dialects ship together — an
unreachable live stream, a paginated inbox beside a silently
sliced alert list, windowed tables and mini-logs with local
counts, and a truncated audit summary — with as-of wording on
almost no reachable surface, bare-clock item times, silent
arrival replacement, and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FED1 | Manager verdict adopting this feed process | Manager, UI/UX |
| FED2 | One feed family; retire local stream dialects | Frontend #1, UI/UX |
| FED3 | Order, window, and denominator stated per surface | Frontend #1, Backend |
| FED4 | As-of, pause, and stale wording on every feed | Frontend #1, QA |
| FED5 | Item time with `datetime` and date when not today | Frontend #2, Backend |
| FED6 | Arrival holds for reading; announced once as a count | Frontend #1, QA |
| FED7 | Named states distinct: empty, failed, unknown, stale | Frontend #2, Backend |
| FED8 | Feed copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| FED9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FED10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next feed, stream, inbox, or history
change so order, window, freshness, and arrival apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
