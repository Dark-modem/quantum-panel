# Gap process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (gap presentation, naming, variants,
identity/subject/signal/scope/cause/bounds/
expected-and-observed-counts/duration/treatment/consequence/
evidence-gap/residual/refusal presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs a gap itself: one published,
governed absence in which expected evidence, records, samples,
alerts, or actions for a named subject and signal are missing
between named bounds, for a named cause, with the expected and
observed counts, duration, treatment, and consequence stated — for
example link-history samples cleared by a panel restart, a fleet
bucket with no answered ping, a dashboard series absent because the
browser was closed, alerts held by a minimum interval, or methods
missing from a named set. It carries a published identity, subject,
signal, scope, cause, bounds, expected and observed counts,
duration, treatment of averages and charts, consequence, evidence
gaps, the clock and source, residual risk, and how the gap closes,
expires, or is superseded. It is distinct from layout spacing, the
CSS `gap` between elements rather than missing evidence; from a
minimum alert interval, a suppression guard rather than the held
items themselves; from sampling, the regime that takes values rather
than the absence inside it; from a sample, one taken value rather
than the values not taken; from evaluation, an assessment rather
than the missing inputs assessed; from unknown, a question presently
unanswerable rather than a bounded absence; from stale, an old
answer of known age rather than no answer between bounds; from
empty, a successful read that found nothing rather than expected
evidence missing; from loading and failed reads; from down, offline,
degraded, disabled, revoked, and not installed, subject states a gap
must never imitate; from not monitored, observation switched off
rather than evidence missing under observation; from a missing
record or method, one absent item rather than the governed absence
account; from interpolation, downsampling, averaging, and bucketing,
treatments that may hide a gap rather than the gap itself; and from
a dash, zero, blank, flat line, hidden row, or absent alert,
renderings that state no gap. Gap presentation governs the absence
itself: identity, subject, signal, scope, cause, bounds, counts,
duration, treatment, consequence, evidence gaps, residual risk, and
closure. A CSS spacing value was not a governed gap, a minimum
interval was not a held-item account, a restart caption was not a
missing-sample account, a dash was not an absence stated, a flat
line was not a steady subject, an average was not the gap behind it,
a missing count was not its bounds, no open alert was not
necessarily no gap, evidence present was not necessarily full
coverage, and silence, delay, repeated attempts, or an unverified
override never prove a gap is open, closed, planned, excluded,
partial, total, or superseded by themselves; that judgement is
published, never assumed, and a gap is never dressed as healthy
alone, unknown alone, degraded alone, down alone, offline alone,
disabled alone, loading alone, failed alone, empty alone, stale
alone, zero alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no gap, and claims no
sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md), [component
inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md), and [state copy
FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Gap presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared gap treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Gap identity, subject, signal, scope, cause, bounds, expected and observed counts, duration, treatment, consequence, evidence gaps, residual risk, closure, and gap eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a gap on its own say-so, and no owner treats
another owner's silence as proof a gap is open or closed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
the identity, subject, signal, scope, cause, bounds, counts,
duration, treatment, consequence, evidence gaps, residual, and
closure rules; UI/UX states how gap, open, closed, planned,
unplanned, excluded, partial, total, open-ended, unknown, loading,
failed, empty, and stale are presented, named, and reached. Neither
may invent the other's half: gap presentation never states a cause,
bound, count, duration, or treatment Backend did not publish, and no
surface presents spacing, a minimum interval, a dash, a flat line,
an average, or a missing list as a governed gap in a way another
surface contradicts. A secret beside a gap-bearing surface is never
gap text, and no credential, token, private key, or webhook secret
is ever rendered to prove evidence was missing.

## 2. Gap on merged `dev` today

No gap component ships, and whether an absence is layout spacing, a
suppression interval, a restart loss, a browser absence, a down
stretch, or merely an unread list is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `gap` appears 963 times and
`gaps` 11, almost all CSS layout spacing, utility classes such as
`u-gap-8`, or vendored terminal code, while `gapped` appears zero
times, `minimum gap` 2, `missing` 71, `missed` 3, `no data` 4,
`nodata` 7, `unknown` 153, `stale` 36, `dash` 550, `sample` 36,
`sampled` 11, `history` 91, `bucket` 10, `downsample` 2,
`interpolat` 1, `empty` 333, `not monitored` 2, `last check` 8,
`last seen` 7, `offline` 82, `restart` 281, `retention` 0, `cadence`
1, and `forced-colors` and `aria-keyshortcuts` appear zero times.
The near words that do appear mean something else: `gap` is spacing,
`minimum gap` is an alert guard, `missing` is an absent item or
method, and a dash is a rendering, never a published absence with
its cause, bounds, counts, duration, treatment, and consequence.
Whether a quiet chart means nothing was expected, samples were
missed, the subject is down, a restart cleared history, the browser
was absent, an average hid the absence, or a list was never read is
carried by adjacency and a local caption, and no surface names
identity, subject, signal, scope, cause, bounds, expected and
observed counts, duration, treatment, consequence, evidence gaps,
residual risk, and closure together beside the subject.

The minimum alert interval is the first dialect, a gap named in full
as a guard and the held items left unstated. Markup honestly says
only state changes are sent, with a minimum gap per link so a
flapping tunnel cannot spam, and the first reading after a restart
is only a baseline (`index.html:3328`), the field honestly names
minimum seconds between alerts per link with a 120-second default
(`index.html:3333`), FA honestly renders the same minimum interval
and restart baseline (`i18n-fa.js:769`), and the save path honestly
carries `min_gap_sec` (`app.js:5517`, `5524`). Yet no surface names
which alerts were held inside the interval, for which link, from
when to when, what still dispatched, or when the held absence
closes, so a suppression guard reads as the whole gap vocabulary and
a governed absence has no word of its own. Those local renderings
are existing presentation, never a gap record invented here; causes,
bounds, and held counts remain Backend facts.

The link history and fleet sparkline are the second dialect, restart
loss and loss marks stated in full and the absence account left
implied. Markup honestly says link latency is sampled every 30 s,
kept in memory for 24 h, and cleared on panel restart
(`index.html:3315`), the fleet card honestly names an updated time,
a sampled-every-seconds cadence, and a last-hour window
(`app.js:1097`), a history shorter than two points honestly reads
collecting data (`app.js:9105`), the sparkline honestly downsamples
to at most 60 buckets averaging answered pings while a bucket with
any loss keeps a loss mark and breaks the line where no ping
answered (`app.js:9106`), and the footer honestly shows average,
loss, and uptime only when samples exist, a dash otherwise
(`app.js:9170-9172` in the rendered card). Yet no surface names the
expected count beside the observed count, how many samples a restart
removed against a down stretch, which buckets were excluded from the
average, or what the dash means beside a down subject, so a loss
tick reads as a gap account and a dash reads as an absence stated.

The dashboard sparkline is the third dialect, browser absence
accumulated in full and the gap left to a code comment. A comment
honestly says sparklines are sampled live from dashboard open
because there is no host history API (`app.js:12183`), history
honestly persists in browser storage and restarts when storage is
blocked, null values honestly break a run, one sample honestly draws
a flat line at the current level (`app.js:12209`), and the
connection split honestly says the panel keeps no per-side history
and buckets live samples into about fourteen groups (`app.js:12606`,
`12618`). Yet no surface names whether a break is browser absence,
storage blockage, a missing host value, or a down subject, how long
the absence lasted, or what closing the dashboard does to the
account, so a flat line reads as a steady subject and a broken run
reads as subject absence.

The missing-methods cell and the health summary are the fourth
dialect, a missing set and a quiet summary delivered in full and the
absence behind them left invisible. The checker honestly renders a
dash when the missing list is not an array, zero when it is empty,
and a counted disclosure naming each missing method when it is not
(`app.js:14305-14309`), the column honestly names missing methods
(`app.js:14405`, `14414`), the health summary honestly separates
unknown when alerts could not load, not monitored when alert
monitoring is off, and healthy when there are no open alerts
(`app.js:12386-12387`), and a tunnel with no findings honestly reads
everything checks out (`app.js:8293`). Yet no surface names whether
the dash means unread, unreported, excluded, or not applicable,
which expected set the missing methods are missing from, or whether
no open alert hides a suppressed, unmonitored, or evidence gap, so
one dash carries several absences and a quiet summary reads as full
coverage.

## 3. The gap contract

- **A gap must earn its authority.** A gap is presented as effective
  only at a strength that names a real, Backend-published identity,
  subject, signal, scope, cause, bounds, expected and observed
  counts, duration, treatment, consequence, evidence gaps, residual
  risk, and closure rules, and a manager verdict records why that
  variant, rather than layout spacing, a minimum interval, a dash, a
  flat line, an average, an empty state, or direct labelling,
  carries the meaning. Gap presentation never creates a cause,
  bound, count, duration, or treatment Backend did not publish,
  never declares a gap from one dash, count, line, silence, delay,
  or repeated attempts, never extends one gap account to a
  neighbouring connection, session, cache entry, engine, or record,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or refresh
  alone. Presenting an average as gap-free coverage, a missing count
  as its bounds, silence as gap acknowledgement, a loading account
  as already gapped, no record as zero or full coverage,
  interpolation as observed evidence, and a subject with a gap as
  healthy are forbidden.
- **One family, named variants, declared semantics.** A gap is
  exactly one of: data gap (expected samples or values absent
  between named bounds for a named subject and signal); coverage gap
  (expected subjects, records, or methods absent from a named set);
  restart gap (absence caused by a named panel, agent, or engine
  restart, with baseline consequences declared apart);
  browser-absence gap (absence because the dashboard was closed,
  storage was blocked, or the browser series restarted, never
  dressed as subject absence); suppression gap (a named minimum
  interval or guard holding alerts or actions, with held and still-
  dispatched items declared apart); evidence gap (a named question
  the available evidence cannot answer, with the missing proof
  named); record gap (named records absent, unread, or unreachable,
  the secret itself never rendered); or no gap, declared as such
  (expected evidence present for the named bounds, in words). Each
  variant states its subject, signal, scope, cause, bounds, counts,
  duration, treatment, consequence, and closure in the same
  declaration and is never a second badge, dash, or refresh button
  in gap clothing.
- **Gap, open, closed, planned, unplanned, excluded, partial, total,
  open-ended, unknown, loading, failed, empty, and stale are
  fourteen facts.** A named absence between bounds, an absence still
  running, an absence ended by a named present record, an absence
  declared in advance, an absence not declared, an absence removed
  by a named rule, part of the expected evidence absent, all of it
  absent, an absence with no named end, a question presently
  unanswerable, a read still in flight, a read that ended in error,
  a successful read that found nothing, and an old answer of known
  age are each named in words and never collapsed into one dash,
  zero, pill, dot, flat line, toast, or absence. Collecting,
  insufficient, paused, stopped, sampling-failed, expired,
  superseded, queued, waiting, remaining, recurred, shared,
  unreported, and unread are distinct further facts, a gap is never
  dressed as safe or as healthy without the published record, and a
  gap never masks degraded, down, cut, expired, revoked, or
  not-serving — those facts are named beside it, including an alert
  that was already open when the gap ran.
- **One gap, one gap record.** The same gap keeps one declared
  subject, signal, scope, cause, bounds, counts, duration,
  treatment, consequence, and closure on card, table, chart, list,
  tooltip, and copied report, or the difference is a declared
  variant with its rule named in words where the values are
  compared. An average beside a subject judged not covered, a bucket
  beside the gap it reduces never named, a dash beside its subject,
  and a subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the gap
  account. Repeated gaps state whether they are one gap continued,
  several gaps, or a recurrence after closure, never a count whose
  rule is unstated.
- **A gap is a Backend fact, and says so.** A subject, signal,
  scope, cause, bounds, counts, duration, treatment, and consequence
  run on the exact Backend-published clock, records, and rules,
  never on a browser timer, a toast arrival time, a string
  comparison of loaded reports, a source enum the browser maps to a
  friendlier word, or an unaccepted offer, and the surface names
  that basis — and what backing up, restoring, rolling back,
  reconnecting, starting, cancelling, purging, or deleting the
  subject does to the gap record — in words where a gap label could
  appear to contradict the evidence. Causes, bounds, counts,
  durations, treatment, and consequences are Backend facts and are
  never decided by a browser percent, a list length, a chart
  rescale, or a refresh habit. A browser-absence gap is named as
  browser absence, with its storage and restart behaviour, and is
  never dressed as subject absence.
- **Gap, loading, and failed are three states.** An unreported
  subject, signal, scope, cause, bound, count, duration, treatment,
  consequence, exclusion, or evidence gap is named in words and
  never a bare dash, a hidden hint, an empty plan, a time the
  browser supplies, or a silently swallowed fetch; a failed gap read
  names the failure, which part of the account still stands, and the
  retry, and never leaves a stale count dressed as current. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant declares
  one pattern — agent surface with subject, signal, scope, bounds,
  and counts reachable, tunnel surface with subject, forwarding,
  degraded, down, and disabled declared apart, engine surface with
  subject, unread-versus-not- installed declared, panel surface with
  restart and browser absence declared apart, or record surface with
  subject, missing set, and unreachable reachable — with its
  keyboard model stated once; the same gap never has a current
  record on one surface, merely stale on another, and absent on a
  third without a verdict recording why. Acting on a gap state
  states whether it bounds, fills, excludes, closes, or deletes,
  what evidence it re-reads, and what stop and rollback do to the
  account, before the operator commits; a destructive closure
  confirms with focus on Cancel and names the account it withdraws.
  A manual fill or interpolation control, where one exists, is named
  as manual and its value is never dressed as observed evidence.
- **A gap is a promise kept in words.** A subject, signal, scope,
  cause, bounds, treatment, consequence, or closure rule is never
  changed without the old and new rules both named in words before
  the change, and past gaps keep the rule they were measured under;
  a partial rule names which subjects moved and which did not, an
  empty or invalid gap field is uncovered in words, never parsed as
  no subject, full coverage, accepted, or a default, and an open,
  failed, expired, or closed gap account is a named state, never a
  silent absence. A declared gap state is part of the value: card,
  table, chart, list, and copied report carry one gap under one
  declared gap record, and gap presentation never turns a missing
  count into an evaluation or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published subject, signal, scope, cause, bounds,
  counts, duration, treatment, consequence, and state; an agent gap
  names its subject, signal, and counts, a tunnel gap its subject
  and forwarding-versus-degraded-versus-down-versus-disabled apart,
  a credential gap its subject and former scope apart, an engine gap
  its subject and unread-versus-not-installed apart, panel gap its
  restart and browser absence apart, a record gap its subject and
  missing set, and a secret beside a gap-bearing surface is never
  gap text. A gap account is never auto-corrected by a decision;
  forcing a gap declaration, fill, exclusion, or closure is a
  separate, confirmed operator action on the exact subject and
  account.
- **Type and colour come from tokens only.** Gap text is set from
  the declared token at or above the 12px floor, selected geometry
  comes from spacing tokens, and literal sizes and literal state
  colours are closed. Gap, open, closed, planned, unplanned,
  excluded, partial, total, open-ended, unknown, loading, failed,
  empty, stale, warning, and critical states are never carried by
  accent colour, badge, dot, ring, glyph, or disabled styling alone;
  the state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM order, tab
  order, and assistive-technology order agree in FA/RTL and EN/LTR;
  technical gap values stay one token isolated in `<bdi>` under Q4,
  subject and signal words stay with them, and no mirroring reverses
  subject and scope, observed and expected, before and after, start
  and end, Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is never re-sorted
  by a gap state.
- **Gap keeps its identity and actions.** Each gap-bearing subject
  or chart names its subject in words, its signal, scope, cause,
  bounds, counts, duration, treatment, and consequence are stated
  beside it and never by colour or glyph alone, and any action
  inside or beside a gap-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No gap option,
  subject, scope, or rollback path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A gap-bearing subject wraps
  with its surface without clipping subject, signal, scope, cause,
  bounds, counts, duration, treatment, consequence, closure, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating gap surface is a named
  variant with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, gap identity and
  state survive in system colours and words; under reduced-motion, a
  gap-bearing word still updates in words without moving content or
  implying an account that has not been accepted.

## 4. Proposal gate

Every gap change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why layout spacing, a
minimum-alert interval, a dash, a flat line, an average, a missing
list, an empty state, or direct labelling cannot carry the meaning
as well; the gap identity, subject, signal, scope, cause, bounds,
expected and observed counts, duration, treatment, consequence,
evidence gaps, residual risk, closure, and gap semantics as
published by Backend, including what happens on loss, pending,
partial rule, refusal, open-ended exposure, rollback, and
re-verification and when the gap state takes effect; the variant and
its presentation pattern and
gap/open/closed/planned/unplanned/excluded/partial/
total/open-ended/unknown/loading/failed/empty/stale rule; the
surfaces and sections affected; the gap and call-site denominator
counted on merged `dev` before the change, script-injected markup
included; gap wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a gap to
fake a declared account, hide an absence, overwrite an account
silently, spend a confirmation window silently, declare a value
without its evidence path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned gap account
stays unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Gap proof, every change

Proof is per surface, never per gap state in isolation, in FA and
EN, light and dark.

- Every gap state actually takes effect with its declared variant
  and semantics: the declared subject, signal, scope, cause, bounds,
  counts, duration, treatment, consequence, and closure are present
  at that call site, verified in the rendered layout, not assumed
  from the control name.
- The gap state is announced with its subject and state; subject,
  signal, scope, gap, open, closed, planned, unplanned, excluded,
  partial, total, open-ended, unknown, loading, failed, empty,
  stale, and current read in words, and empty, loading, and failed
  states are named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a silently
  swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  bounds, at the scope edge, at the start and end edges, at the
  minimum-interval and retention edges, planned, unplanned,
  excluded, unread, no expected evidence, one missing item, a signal
  unreachable, a missing sample inside and outside the window, a
  restart gap beside a down stretch, a manual fill beside observed
  evidence, a browser absence beside a server gap, an alert already
  open when the gap occurs, and across a recurrence render the
  declared state, verdict, and label, a gap claim follows exactly
  the declared rule, a partial rule names every subject's counts,
  confirmation expiry rolls back in words, a failed read names which
  part of the account still stands, and one gap keeps one gap record
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no observed/expected,
  start/end, giver/receiver, sent/received, preserved/deleted, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, signal, scope,
  cause, bounds, counts, duration, treatment, consequence, closure,
  or action control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the gap state;
  removing colour and badge styling loses no information.
- Focus preserves update and re-render; gap controls are reachable
  by keyboard with effect announced, a destructive closure confirms
  with focus on Cancel, and a gap change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, gap-bearing updates still
  read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never gap acceptance, and code reading alone never passes an effect
or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
  counted on merged `dev`, script literals and injected markup
  included.
2. **Verdict** — the senior manager decides; UI/UX states the
  variant, presentation pattern, and state rule before the verdict,
  not after.
3. **Implement** — Frontend #1 changes the shared gap treatment and
  the pilot surface in one pull request per task branch, titled with
  name and role; Frontend #2 adopts in its own sections. Variant,
  semantics, effect, and parity change together, never the surface
  now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
  forced-colors, across collapse widths and both plans; the
  denominator never silently shrinks, and a removed dialect needs
  scripted proof of no consumption on the merged tree, including
  dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
  manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
  re-measured on the same denominators; screenshots are re-taken,
  never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Gap
  state and empty text follow the same rule; no gap or state word is
  baked into markup in one language only, and the existing FA
  rendering of minimum-gap, missing, collecting, and dash wording is
  reconciled through that one system, never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A gap for a subject inside that drawer
  follows this process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No gap change waives
  either gate; a destructive action beside a gap-bearing surface
  still confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no gap label calls a surface fresh, stale,
  online, or offline from an invented comparison, and no
  bulk-selection gap pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual fill control; any
  shortcut follows its own governed process.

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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into one
gap score. A gap change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
signal, scope, cause, bounds, expected and observed counts,
duration, treatment, consequence, evidence gaps, residual risk,
closure, and identity in words, C4 gap state, consequence, and named
states stated, C5 direction and values honest in FA/RTL and EN/LTR,
C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and scope and identity, gap
state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries layout-spacing, minimum-alert-interval,
link-history-restart, fleet-dash, dashboard-flat-line, and
missing-methods dialects with no declared identity, subject, signal,
scope, cause, bounds, expected and observed counts, duration,
treatment, consequence, evidence gaps, or residual risk, a gap word
that almost always means layout spacing, a minimum interval with no
held-item account, a restart caption with no missing-sample account,
a dash with no absence stated, a flat line merged with a steady
subject, and a missing list whose unread state is the same dash as
other absences, with gap, open, closed, planned, unplanned,
excluded, partial, total, open-ended, loading, and failed collapsed
into dashes, absence, flat lines, averages, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| GAP1 | Manager verdict adopting this gap process | Manager, UI/UX |
| GAP2 | One gap family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| GAP3 | Identity, subject, signal, scope, cause, bounds, expected and observed counts, duration, treatment, consequence, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| GAP4 | Subject identity, scope, signal, and cause in words beside the gap-bearing form, never a bare number or badge | Frontend #1, QA |
| GAP5 | Gap, open, closed, planned, unplanned, excluded, partial, total, open-ended, loading, and failed gap states named | Frontend #2, Backend |
| GAP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| GAP7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| GAP8 | Gap labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| GAP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GAP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, signal,
scope, cause, bounds, expected and observed counts, duration,
treatment, consequence, and exclusions apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
