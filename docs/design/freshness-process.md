# Freshness process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (freshness presentation,
naming, variants, subject/age/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every freshness, staleness, cache, age, live, paused, and
last-updated claim shown to or acted on by an operator —
a named subject whose displayed value was observed, checked,
cached, polled, or expired at a named time under a named
rule: release selections, dashboard and fleet snapshots,
tunnel-health results, agent last-seen, traffic counters,
chart history, and core version currency. It is distinct
from the health, probe, watchdog, keepalive, observation,
measurement, and realtime processes: those govern verdicts,
sent traffic, restart action, periodic signals, who saw a
fact, the claim of a number, and live updates; freshness
governs how old the displayed fact is, which clock says so,
what age still counts as current, and what consequence
follows when it no longer does. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Freshness presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared freshness treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Freshness identity, subject, source, observed-at, clock, cache rule, stale threshold, expiry, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject a value describes, when and by whom
it was observed, which clock stamped it, how long it stays
current, and what happens when it expires; UI/UX states how
that age is presented, named, and reached. Neither may
invent the other's half: a freshness surface never states
fresh, stale, live, current, or expired Backend did not
publish, and no freshness is derived from a browser poll, a
relative-age bucket, a colour, or a guess that a recent
render means a recent observation.

## 2. Freshness on merged `dev` today

No freshness component ships, and meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `fresh` appears
30 times, `stale` 33, `cached` 17, `cache` 54, `snapshot`
5, `last seen` 7, and `last_seen` 9, while `freshness` and
`forced-colors` are zero; whether a value is a release
selection inside its expiry, a cached check result, a
snapshot age, a last-seen age, a chart that stopped, or a
core whose version is outdated is carried by adjacency and
local labels, and `stale` alone means both too old to act
on and merely not the newest version.

Release selection is the most complete grammar and still
local. The hint honestly declares its cache rule — release
information cached for up to 10 minutes, Check again asks
GitHub for fresh data at most once every 30 seconds
(`index.html:3181`) — and freshness is a real expiry the
browser enforces: a selection is fresh only while its
`expires_at` is in the future (`app.js:4808`), an expired
one is named in words as no longer current with the next
action (`app.js:4809`), and the apply control is disabled
when the feed is not fresh (`app.js:13983-13991`). Yet the
expiry instant and remaining time are never shown beside
the selection, the last check is a relative age with a
bare dash when absent (`app.js:4930-4936`, `5157-5158`),
and no other surface inherits the pattern, so the one
place freshness has a consequence is the one place its
deadline is invisible.

Snapshots and cached checks are a second grammar of ages
without a shared rule. Fleet health honestly names checked
time, check interval, and snapshot age in seconds beside
healthy of total (`app.js:9154`) — the honest exception
proving age can be stated — but the interval silently
defaults to 15 in the browser when Backend omits it, the
snapshot age vanishes entirely when unreported, and node
reasons live only in `title`. Tunnel health opens on a
cached result and honestly labels it Checked with a
relative age or Not tested yet (`app.js:8516-8521`,
`8538-8540`), yet a failed cached read is only reported
and leaves the shipped hint standing, and no word says how
old a cached verdict may be before it stops describing the
tunnel. A cached page load makes traffic rates null and
shows a bare dash rather than a fabricated zero
(`app.js:1465-1471`), but unknown, never measured, and
cache-expired are the same dash.

Polling and Live are a third grammar, where the render is
fresh and the fact may not be. The poller honestly pauses
while hidden, backs off to 60 seconds after failures, and
resumes on visibility (`app.js:80-97`), with dashboard,
fleet, and other cadences chosen in code (`app.js:8913-8915`,
`9180`), and the chart honestly badges Live or Paused from
traffic-known and visibility (`app.js:3305-3311`,
`8917-8923`). But a failed poll only warns to the console
(`app.js:92`) while the last values stay dressed as
current, Live names the tab's visibility rather than the
age of the newest observation, and link rate honestly
derives from the server's `counters_at` rather than the
browser clock (`app.js:1617-1633`) beside an invisible
rule that a repeated reading is kept, then forced idle
after 30 seconds — so polling, paused, failed, and stale
are one picture with a badge.

Last-seen and version currency are the fourth grammar,
where age and outdated share words. Agents honestly name
Last seen and render a relative age beside the status
badge (`meshtabs.js:2838`), but the age is computed from
the browser clock in just-now/minute/hour/day buckets
(`meshtabs.js:386-394`), a missing value is a bare dash,
and no cadence or silence threshold sits beside it, so
clock skew, never seen, and long silent are one age or one
dash. A stopped tunnel greys its history lines because
the history is stale, not an alarm (`app.js:2857-2861`),
with a light-theme rule that stale traffic must not grey
the legend (`index.html:487`) — freshness carried by
colour alone. Cores call an installed-but-not-latest
version stale in code and outdated in words
(`app.js:12942`, `12966-12971`), so stale-the-expiry,
stale-the-history, and stale-the-version are three facts
with one name. `title=` appears 114 times across the
checked files, with no declared rule for which age a
freshness surface uses.

## 3. The freshness contract

- **Freshness must earn its claim.** A freshness surface
  is presented only when it names a real, Backend-published
  subject, source, observed-at time and clock, cache or
  poll rule, stale threshold or expiry, and consequence,
  and a manager verdict records why that variant, rather
  than a timestamp, a state word, or direct labelling,
  carries the meaning. Freshness never creates a fresh,
  stale, live, current, or expired claim Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  freshness alone. Inventing a freshness dialect per
  section, and calling a release expiry, a cached check, a
  snapshot age, a browser poll, a last-seen age, and an
  outdated version the same freshness without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Freshness is exactly one of: expiry (a selection or
  credential valid until a named instant, consequence
  named); cached result (a stored verdict with checked-at
  and maximum usable age named); snapshot (a picture of a
  subject with snapshot age and interval named); live poll
  (a browser re-read with cadence, last success, and
  failure named, never dressed as observation freshness);
  last-seen age (a subject's last contact with cadence and
  silence threshold named); or version currency (installed
  against latest, never dressed as age). Each variant
  states its subject, source, clock, age, threshold, and
  consequence in the same declaration and is never a second
  badge, age, or bare dash in freshness clothing.
- **Observed, rendered, and current are three facts.**
  Observed names when the fact was seen, rendered names
  when the browser drew it, and current names that the age
  is inside its published threshold; fresh, stale, expired,
  cached, paused, failed, unreported, and outdated are
  further distinct facts. Each is named in words and never
  collapsed into one badge, toast, age, or success signal.
  A recent render is never a recent observation, a cached
  result is never fresh, silence is never current, and an
  outdated version is never a stale observation.
- **Subject, age, and consequence are stated in words,
  never a bare age.** Every surface names its subject and
  source, the observed-at time and its clock, the age, the
  threshold or expiry it is measured against, and what
  happens next, in FA and EN where the surface does not
  already name them ("tunnel health checked 12:00 UTC,
  4 min ago, usable for 10 min"), and any badge or age only
  reinforces the word. Threshold, expiry, cache, and
  freshness semantics are Backend facts and are never
  decided by a browser timer, a relative-age bucket, a
  hardcoded interval, or colour alone; `title` alone is
  never the reason, and map drawing and map labelling never
  disagree about the age.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable age, observed-at time, cache
  state, or expiry result is named in words and never a
  bare dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale value dressed as current,
  and a cached result shown before fresh data is labelled
  with its age. State text follows the single copy system
  in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — check again, run now,
  extend validity, open history, or read-only declaration —
  with its keyboard model stated once; the same fact is
  never an age in one surface and a badge in another
  without a verdict recording why. Changing a cache rule,
  poll cadence, threshold, or expiry states whether it
  applies immediately, on next check, or on restart, what
  it interrupts, and what the rollback is, before the
  operator commits; a destructive action beside freshness
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Fresh,
  stale, expired, cached, paused, failed, unreported, not
  applicable, never observed, and outdated are different
  facts, each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a dim badge, a
  greyed line, or a default the browser supplies. A changed
  threshold or expiry is never applied silently: the
  current rule and the rule that will apply are both named
  before saving, and an empty or invalid field is rejected
  in words, never parsed into off or fresh.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, observed-at, age,
  threshold, and consequence; a relative age is named with
  its clock and never silently replaces the observed-at
  time, an age is never shown without its subject and
  threshold, and a secret beside freshness is never
  freshness text. Card, table, map, inspector, and event
  log carry the same age and threshold, or name why they
  differ.
- **Type and colour come from tokens only.** Freshness
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Fresh, stale, expired, cached,
  paused, and failed states are never carried by accent
  colour, badge, dot, ring, greyed line, or glyph alone;
  the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical freshness names and values
  stay one token isolated in `<bdi>` under Q4, subject and
  age words stay with them, and no mirroring reverses
  observed and rendered, fresh and stale, cached and live,
  Iran and foreign, or age and threshold. Fixed agent order
  under D4 is never re-sorted by freshness.
- **Freshness keeps its identity and actions.** Each
  surface names its subject in words; age, threshold, and
  consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside freshness is
  a real control keeping the 32px fine-pointer and 44px
  touch floors. No age, reason, or expiry is reachable only
  by hover or `title`.
- **Size and survival are declared.** Freshness wraps with
  its surface without clipping subject, age, threshold,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating history is a named variant with a
  keyboard-reachable path to the full age list, never an
  omitted row alone. In forced-colors, freshness identity
  and state survive in system colours and words; under
  reduced-motion, age changes still without moving content
  or implying an observation that did not happen.

## 4. Proposal gate

Every freshness change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
timestamp, a state word, or direct labelling cannot carry
the meaning as well; the freshness identity, subject,
source, observed-at and clock, cache or poll rule, stale
threshold or expiry, and consequence semantics as published
by Backend, including what happens on silence, refusal,
failure, expiry, and rollback and when the freshness takes
effect; the variant and its control pattern and
observed/rendered/current rule; the surfaces and sections
affected; the freshness and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; freshness wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing freshness to fake
currency, hide a failed poll, widen an expiry silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven freshness stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Freshness proof, every change

Proof is per surface, never per freshness in isolation, in
FA and EN, light and dark.

- Every freshness actually takes effect with its declared
  variant and semantics: the declared subject, source,
  clock, age rule, threshold state, and consequence are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The freshness is announced with its subject and age;
  observed, rendered, and current read in words, and empty,
  loading, and failed states are named, never a stale value,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  observed/rendered, fresh/stale, or age/consequence pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, age,
  threshold, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  freshness; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; freshness controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  freshness change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  freshness transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never freshness acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared freshness
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Freshness state and empty text follow the same rule; no
  freshness or age word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  freshness surface inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No freshness change waives either gate; a
  destructive freshness action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no freshness surface
  labels a value fresh, stale, live, current, or expired
  from an invented comparison, and no bulk-selection
  freshness pattern is introduced under D1.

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
into one freshness score. A freshness change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, source, and identity in words, C4
freshness, age, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, source identity,
freshness evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because a
release expiry with an invisible deadline, cached checks
and snapshots without a shared usable-age rule, a Live
badge naming tab visibility beside console-only poll
failure, last-seen ages from the browser clock without a
silence threshold, and stale meaning expiry, history, and
outdated version at once, with unknown, loading, and failed
collapsed into dashes and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| FRS1 | Manager verdict adopting this freshness process | Manager, UI/UX |
| FRS2 | One freshness family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FRS3 | Subject, source, observed-at, clock, threshold, expiry, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| FRS4 | Subject identity, age, threshold, and consequence in words, never a bare age or badge | Frontend #1, QA |
| FRS5 | Unknown, loading, and failed freshness states named | Frontend #2, Backend |
| FRS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FRS7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| FRS8 | Freshness state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FRS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FRS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next expiry, cached-result,
snapshot, live-poll, last-seen, or version-currency change
so variant, subject, age, threshold, and consequence apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
