# Observation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (observation presentation,
naming, observation variants, subject/observer/method/
observed-at/age/source/state presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every fact shown to an operator as having been seen: agent
and hub last-seen, last observed IPv4/IPv6 addresses, fleet
and tunnel-health check results, dashboard snapshot badges,
and historical benchmark observations. It is distinct from
the probe process, which governs sending traffic, and from
the measurement process, which governs what a resulting
number may claim; observation governs who saw a fact, by
what method, when, and how old that sighting is when it is
shown. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Observation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared observation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Observation identity, subject, observer, method, observed-at time, age, source, and freshness semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes what was observed, on which subject, by which
observer and method, at what time, and from which source;
UI/UX states how that observation is presented, named, and
reached. Neither may invent the other's half: an observation
never states an observer, method, observed-at time, or age
Backend did not publish, and no observed, stale, or
unobserved state is derived from a browser clock, a browser
default, or a guess that silence probably means absence.

## 2. Observation on merged `dev` today

No observation component ships, and observation meaning is
rebuilt per surface under competing words. Across the eleven
panel script, markup, and style files checked, `observ`
appears 15 times, `observed` 6, `observation` 2, `seen` 51,
`last_seen` 7, `snapshot` 6, `cached` 14, and `stale` 27,
while `unreported`, `observed_at`, `seen_at`, and
`forced-colors` are all zero; whether a fact was seen just
now, seen long ago, read from a cache, or never seen at all
is carried by adjacency, local labels, and styling. Most
`observ` hits are not operator observations at all:
`MutationObserver` and `ResizeObserver` watch the DOM
(`index.html:4072-4075`, `app.js:1421-1461`), so the word an
operator reads and the mechanism that re-renders it share
one name with no declared rule.

Agent presence is the fullest grammar and still local. The
agent list honestly names a Last seen column in FA and EN
(`meshtabs.js:107`, `306`) and renders a relative age beside
the status badge (`meshtabs.js:2838`), and agent detail
repeats last connection in the head card and an info tile
(`meshtabs.js:3022-3032`, `3057`) — the honest exception
proving presence can be stated. Yet a missing `last_seen`
is a bare dash in both places, indistinguishable from never
enrolled, never connected, and not reported; the age is
computed against the browser clock with `justNow` under
60 s and day granularity after 24 h (`meshtabs.js:386-394`),
so clock skew and observation age are one number; and the
same detail honestly labels Last observed IPv4 and IPv6 in
FA and EN inside `<bdi>` (`meshtabs.js:66`, `3053-3054`)
while naming no observer, no method, and no observed-at
time beside the address, and collapsing an unobserved
address into the same unknown-fact word as an unknown
datacenter.

Hub and fleet sightings are a second grammar of raw times.
The cluster member table honestly prints `last seen` beside
the status (`app.js:11361`) and the inspector repeats Last
seen (`app.js:11828`), but both print the raw stored string
or a bare dash, never the relative age the agent list uses
for the same fact, so one sighting is an age on one surface
and a timestamp on another with no declared rule. Fleet
honestly names its check time, interval, and snapshot age
in seconds (`app.js:9154`) — the honest exception proving
age can be stated — yet the check time is sliced from a
string and labelled UTC, the interval silently defaults to
15 in the browser, the snapshot age vanishes entirely when
unreported, and each node card carries its reasons only in
`title` (`app.js:9165`).

Cached checks are a third grammar where age is optional.
Tunnel Health honestly names Checked with a relative age
or Not tested yet (`app.js:8520`) and names service,
session, and data layers beside the verdict
(`app.js:8524-8535`), but the card opens on a cached result
(`app.js:8538-8540`), so a sighting from minutes ago and a
fresh run are one picture apart from the meta line, and a
failed cached read is only reported to the console, leaving
the shipped hint in place. The dashboard nav badge is
derived in the browser from the last dashboard snapshot —
bad peers counted, matrix state folded in — with no
observed-at time or age beside the count (`app.js:9357-9366`),
so a stale snapshot and a live sighting raise the same
badge. Release information honestly declares its cache:
cached for up to 10 minutes, check again at most once every
30 s (`index.html:3181`) — the honest exception proving a
freshness rule can be stated — while no tunnel, fleet, or
agent surface states its own.

Historical observation is a fourth grammar. The method
board honestly declares Historical observations only; this
page never starts a measurement (`app.js:10347`) and its
code comment repeats that historical CTunnel observations
are read-only (`app.js:10281`), yet the same board picks
live Iran and foreign agents by an Online/Offline badge
with no last-seen age beside the pick (`app.js:10308-10316`),
so a historical sighting and a current presence claim sit
in one flow with only a hint separating them. `title=`
appears 98 times across the checked files, with no declared
rule for which signal an observation uses.

## 3. The observation contract

- **An observation must earn its sighting.** Observation is
  presented only when it names a real, Backend-published
  subject actually observed, its observer and method, and a
  manager verdict records why that variant, rather than a
  state word, a count, or direct labelling, carries the
  meaning. An observation never creates a subject, observer,
  method, observed-at time, age, or source Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  observation alone. Inventing an observation dialect per
  section, and calling a configured value, a claimed effect,
  or a cached result the same observation without a
  published sighting rule, are forbidden.
- **One family, named variants, declared semantics.**
  Observation is exactly one of: presence observation (a
  subject last seen by a named observer, age named); address
  observation (an address last observed for a named subject,
  observer and observed-at time named); check observation
  (a result from a named check, checked-at time and cache
  state named); snapshot observation (a derived view of a
  named snapshot, snapshot age named); or historical
  observation (a past sighting shown read-only, run age
  named). Each variant states its subject, observer, method,
  observed-at time, age, and source in the same declaration
  and is never a second toast, badge, or bare value in
  observation clothing.
- **Observed, stale, and unobserved are three facts.**
  Observed is a sighting with its observer and time, stale
  is an older sighting shown with its age, and unobserved
  is a subject with no sighting; each is named in words and
  never collapsed into one dash, badge, or absence. A
  never-seen subject is never merely unreported, an
  unreported sighting is never absence, a cached result is
  never a fresh sighting, and an observation never masks
  down, check failure, or not-serving — those facts are
  named beside it.
- **Subject, observer, method, and age are stated in words,
  never a bare value.** Every observation names its subject,
  observer, method, observed-at time, age, and source in FA
  and EN beside the fact, not only in a toast or report
  after it ("observation: agent last seen by the hub
  2 min ago"), and any badge only reinforces the word.
  Subject, observer, method, observed-at time, age, source,
  and freshness rules are Backend facts and are never
  decided by a browser clock, a browser default interval,
  or a hardcoded threshold; `title` alone is never the
  observation.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable observation, observer, method,
  or age is named in words and never a bare dash, a hidden
  hint, an empty status, or a silently swallowed fetch; a
  failed read names the failure and the retry and never
  leaves a stale observation dressed as current, and a
  cached result shown before fresh data is never shown as
  fresh. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline fact with its declaration,
  table cell with its column declaration, or read-only
  summary — with its keyboard model stated once; the same
  sighting is never a relative age on one surface and a raw
  timestamp on another without a verdict recording why.
  Re-observing states whether it replaces the shown fact
  immediately, on completion, or on expiry, what it checks,
  and what stop does, before the operator commits; a
  destructive action beside an observation confirms with
  focus on Cancel.
- **Age and absence keep their meaning.** Observed, stale,
  unobserved, never enrolled, offline, stopped, serving,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as an empty
  field, a missing row, a bare dash, or a default the
  browser supplies. Declared age is part of the observation:
  card, table, chart, and copied report carry one sighting
  at one declared age basis, relative age never silently
  replaces the observed-at time where the exact time is the
  fact, and a sighting below display granularity is named
  as such, not printed as exact now.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, observer, method,
  observed-at time, source, and state; an age is named with
  its basis and never silently replaces the timestamp, a
  snapshot names the subjects it covers, a check names the
  layers it sighted, and a secret beside an observation is
  never observation text.
- **Type and colour come from tokens only.** Observation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Observed, stale, unobserved,
  offline, and warning states are never carried by accent
  colour, badge, dot, or glyph alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical observation values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses observed
  and stale, observer and subject, Iran and foreign, inside
  and outside the tunnel, or download and upload. Fixed
  agent order under D4 is never re-sorted by an observation.
- **An observation keeps its identity and actions.** Each
  observation names its subject in words, its observer,
  method, and age are stated beside it and never by colour
  or glyph alone, and any action inside or beside an
  observation is a real control keeping the 32px
  fine-pointer and 44px touch floors. No observation option,
  subject, or exact value is reachable only by hover or
  `title`.
- **Size and survival are declared.** An observation wraps
  with its surface without clipping subject, observer,
  method, age, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating observation is a named variant
  with a keyboard-reachable path to the full declaration,
  never an omitted row alone. In forced-colors, observation
  identity and state survive in system colours and words;
  under reduced-motion, observation changes still without
  moving content or implying a fresh sighting that did not
  happen.

## 4. Proposal gate

Every observation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a count, or direct labelling cannot carry the
meaning as well; the observation identity, subject,
observer, method, observed-at time,
age, and source semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the observation takes effect; the
variant and its presentation pattern and
observed/stale/unobserved rule; the surfaces and sections
affected; the observation and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; observation wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing an observation to fake
evidence, hide a pending change, widen method silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven observation stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Observation proof, every change

Proof is per surface, never per observation in isolation, in
FA and EN, light and dark.

- Every observation actually takes effect with its declared
  variant and semantics: the declared subject, observer,
  method, observed-at time, age, and source are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The observation is announced with its subject and scope;
  observed, stale, and unobserved read in words, and empty,
  loading, and failed states are named, never a stale value,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  observed/stale, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, observer, age, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  observation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; observation controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  observation change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  observation transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never observation acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared observation
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-observe** — after the merge wave, affected tallies are
   re-observed on the same denominators; screenshots are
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
  of 62 keys are wired today. Observation state and empty text
  follow the same rule; no observation or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A observation inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No observation change waives either gate; a
  destructive action beside an observation still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no observation labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection observation pattern is
  introduced under D1.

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
one observation score. A observation change names the single
denominator it moves; moving a tally requires merged evidence
re-observed on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, observer, and identity in words, C4 observation,
transitions, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, observer and identity,
observation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries agent last-seen rendered as a bare dash or a
browser-clock age beside a status badge, last observed
addresses with no observer or observed-at time, fleet and
tunnel-health checks whose cached age is named on one surface
and swallowed on another, historical benchmark observations
beside live picks, and a nav badge derived in the browser
from a snapshot with no age, with unknown, loading, and failed
collapsed into dashes or absence and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| OBS1 | Manager verdict adopting this observation process | Manager, UI/UX |
| OBS2 | One observation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| OBS3 | Subject, observer, method, observed-at time, age, source, and freshness rule declared for every variant, FA and EN | Frontend #1, Backend |
| OBS4 | Subject identity, observer, method, and age in words beside the value, never a bare number | Frontend #1, QA |
| OBS5 | Unknown, loading, and failed observation states named | Frontend #2, Backend |
| OBS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| OBS7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| OBS8 | Observation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| OBS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| OBS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next presence, address, check,
snapshot, or historical observation change so variant,
subject, observer, method, and age apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
