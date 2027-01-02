# Health process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (health presentation, naming,
health variants, subject/evidence/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every health verdict shown to or acted on by an operator — a
named system, fleet, server, agent, topology, tunnel, core, or
carrier judged healthy, degraded, down, unknown, or not
monitored from named evidence: system-health and fleet
rollups, per-tunnel and doctor verdicts, topology pills,
cluster member ladders, and any future health verdict. It is
distinct from status/badge presentation and from the
failover/standby processes: those govern state display and
takeover; health governs what evidence earns a verdict, what
the verdict covers, and how fresh it is. It changes no surface,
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
| Health presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared health treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Health identity, subject, scope, evidence, thresholds, freshness, scope, and verdict semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each verdict covers, which evidence and thresholds earn it,
how fresh the evidence is, and what consequence applies;
UI/UX states how that verdict is presented, named, and
reached. Neither may invent the other's half: a health
verdict never states healthy, degraded, down, a score, or a
last-checked time Backend did not publish, and no verdict is
derived from a browser timer, a browser threshold, a colour,
or a guess that silence means healthy.

## 2. Health on merged `dev` today

No health component ships, and verdict meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `health` appears
237 times, `Health` 70, `healthy` 79, `degraded` 50, and
`vitals` 5, while `unhealthy` and `forced-colors` are zero;
whether a verdict covers alerts, a fleet, one tunnel's
service/session/data layers, a topology's tunnels, or a
cluster member's service check is carried by adjacency,
local labels, and styling.

System health is the fullest grammar and still local. The
card ships with bare dashes (`index.html:1601-1604`) and
honestly names Unknown, Not monitored, Healthy, Critical,
and Warning with "Could not load alerts", "Alert monitoring
is off", or "No open alerts" beside it (`app.js:12380-12387`)
— the honest exception proving the rule is local — yet its
verdict is the alert engine alone: offline agents and down
tunnels are explicitly excluded (`app.js:12372-12379`), so
"System health: Healthy" can sit above a down tunnel, and
no checked-at time or alert-rule scope is named beside it.
The dashboard hero is a second verdict for a narrower
subject: HEALTHY/DEGRADED map to Healthy/Degraded/Down with
only the first reason shown (`app.js:1527-1530`, `3191-3195`),
while a missing health field falls back to online alone, so
unreported and healthy can be one word.

Fleet and tunnel health are a third grammar of fractions
and layers. Fleet health ships as a 0/0 ring and a bare dash
(`index.html:1915-1917`), then honestly counts healthy of
total with checked time and snapshot age (`app.js:9144-9155`);
but the rollup is browser arithmetic — all healthy, all
down, otherwise degraded — reasons live only in `title`
(`app.js:9165`), and a server card's unreported latency,
average, loss, and uptime collapse to bare dashes
(`app.js:9167-9169`). Tunnel Health honestly names service,
session, and data layers with Working/Failing/Unreachable
and a checked time (`app.js:8517-8536`), yet it is cached on
open (`app.js:8538-8540`), a failed cached read is only
reported to the console path, empty rows after a check and
never-tested are different silences, and the reason is
marked no-i18n. Per-tunnel chips collapse the same evidence
to connected/degraded/down or a ping value (`app.js:2367-2376`),
and reasons again live only in `title` (`app.js:3656`, `3660`).

Topology and cluster health are a fourth grammar where
healthy is renamed. A topology is Active when at least one
tunnel is up, Down only when every tunnel is cut, and
Unknown otherwise (`topology.js:133-145`), so one healthy
tunnel among down ones and all tunnels healthy are one
Active pill, and degraded tunnels vanish from the verdict;
unread and no-tunnels are honestly separated
(`topology.js:1178-1181`, `1443-1447`) — another local
exception. Cluster members use a word ladder — Tunnel
removed, Draining, Not serving this port, Service down, Up,
Down — with the check reason or "service check passes"
beside it (`app.js:11091-11099`), while the same member in
the inspector is Up or "Up, no working tunnel"
(`app.js:11825`). Agent tunnels count healthy/degraded/down
honestly (`meshtabs.js:1242-1255`) but disabled and unknown
are outside the count, and vitals hide zero loss and missing
latency alike, with `tuNoVitals` as the only empty word
(`meshtabs.js:1658`, `1677`, `1752-1756`). `title=` appears
114 times across the checked files, with no declared rule
for which signal a health verdict uses.

## 3. The health contract

- **Health must earn its verdict.** A health verdict is
  presented only when it names a real, Backend-published
  subject, scope, evidence, thresholds, and freshness, and a
  manager verdict records why that variant, rather than a
  state word or direct labelling, carries the meaning. Health
  never creates a healthy, degraded, down, score, or
  last-checked claim Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by colour or a badge
  alone. Inventing a health dialect per section, and calling
  an alert rollup, a fleet fraction, a layered tunnel probe,
  and a topology pill the same health without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.** Health
  is exactly one of: rollup health (a system or fleet judged
  from named members, denominator and exclusions named);
  subject health (one server, agent, tunnel, or core judged
  from named evidence, scope named); layered health
  (service, session, and data layers judged separately,
  verdict named); or check health (a configured check with
  interval, fall, and rise named, never dressed as a
  verdict). Each variant states its subject, scope, evidence,
  thresholds, freshness, and consequence in the same
  declaration and is never a second badge, ring, or bare
  fraction in health clothing.
- **Measured, healthy, and degraded are three facts.**
  Measured names that evidence was actually collected,
  healthy names that published evidence meets the declared
  threshold, and degraded names that it partly fails; down,
  unknown, not monitored, disabled, and unreported are
  further distinct facts. Each is named in words and never
  collapsed into one badge, ring, colour, or success signal.
  Unreported health is never shown as healthy, silence is
  never healthy, a cached verdict is never fresh, and one
  healthy member never makes a rollup healthy unless the
  declared rollup rule says so in words.
- **Subject, scope, and evidence are stated in words, never
  a bare badge.** Every verdict names its subject, what it
  covers and excludes, the evidence and threshold behind it,
  the denominator for a rollup, and when it was checked, in
  FA and EN where the surface does not already name them
  ("fleet: 3 of 4 servers healthy, checked 12:00 UTC;
  reasons beside the degraded server"), and any badge or
  ring only reinforces the word. Thresholds, freshness
  limits, and verdict semantics are Backend facts and are
  never decided by a browser timer, a hardcoded ratio, or
  colour alone; `title` alone is never the reason, and map
  drawing and map labelling never disagree about the verdict.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable verdict, evidence, reason, or
  last-checked result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale healthy claim dressed as
  current, and a cached verdict shown before fresh data is
  labelled with its age. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — run check now, open reasons, adjust
  check settings, or read-only declaration — with its
  keyboard model stated once; the same verdict is never a
  ring in one surface and a word ladder in another without a
  verdict recording why. Running a check or changing
  interval, fall, or rise states whether it applies
  immediately, on restart, or on next check, what it
  interrupts, and what the rollback is, before the operator
  commits; a destructive action beside health confirms with
  focus on Cancel.
- **Defaults and absence keep their meaning.** Healthy,
  degraded, down, unknown, not monitored, disabled, not
  applicable, zero measured loss, and unreported are
  different facts, each named in words; none is encoded only
  as 0, 0/0, an empty field, a missing row, a bare dash, a
  dim badge, or a default the browser supplies. A changed
  threshold or check setting is never applied silently: the
  current rule and the rule that will apply are both named
  before saving.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, scope, evidence, and
  verdict; a fraction is named with its denominator and
  never silently replaces the degraded member's name, a
  verdict is never shown without its subject and checked
  time, and a secret beside health is never health text.
  Card, table, map, inspector, and event log carry the same
  verdict, reasons, and checked time, or name why they differ.
- **Type and colour come from tokens only.** Health text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Healthy, degraded, down, unknown, and
  warning states are never carried by accent colour, badge,
  dot, ring, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical health names and values stay
  one token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses healthy
  and degraded, numerator and denominator, Iran and foreign,
  or checked and stale. Fixed agent order under D4 is never
  re-sorted by health.
- **Health keeps its identity and actions.** Each verdict
  names its subject in words; scope, evidence, reasons, and
  freshness are stated beside it and never by colour or glyph
  alone, and any action inside or beside health is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No verdict, reason, or member is reachable only by
  hover or `title`.
- **Size and survival are declared.** Health wraps with its
  surface without clipping subject, scope, verdict, reasons,
  freshness, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating rollup is a named variant with a
  keyboard-reachable path to the full member list, never an
  omitted row alone. In forced-colors, verdict identity and
  state survive in system colours and words; under
  reduced-motion, verdict changes still without moving
  content or implying a check that did not happen.

## 4. Proposal gate

Every health change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a restart, or direct labelling cannot carry the
meaning as well; the health identity, subject, scope, evidence,
scope, health evidence, and evidence/freshness, loss,
and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the health takes effect; the variant
and its control pattern and measured/healthy/degraded rule;
the surfaces and sections affected; the health and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; health wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a
health to fake evidence, hide a pending change, widen an
evidence rule silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven health
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Health proof, every change

Proof is per surface, never per health in isolation, in FA
and EN, light and dark.

- Every health actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  health, evidence rule, verdict state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The health is announced with its subject and scope;
  measured, healthy, and degraded read in words, and empty,
  loading, and failed states are named, never a stale
  health, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  subject/health, healthy/degraded, or evidence/freshness pair
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  degraded member, health, evidence rule, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  health; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; health controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a health change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, health
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never health acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared health
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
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
  of 62 keys are wired today. Health state and empty text
  follow the same rule; no health or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A health inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No health change waives either gate; a destructive
  health action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no health labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection health pattern is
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
one health score. A health change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, degraded member, and identity in words, C4 health,
freshness, and named states stated, C5 direction and values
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
the only pass; family and semantics, degraded identity,
health evidence and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because an alert-only system verdict honestly naming Unknown and
Not monitored beside a hero verdict falling back to online
alone, fleet reasons living only in title beside bare
dashes, a cached layered tunnel verdict, and a topology
Active pill hiding degraded tunnels, with unknown, loading, and failed collapsed
into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| HLT1 | Manager verdict adopting this health process | Manager, UI/UX |
| HLT2 | One health family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HLT3 | Subject, subject, health, scope, health evidence, and evidence/freshness declared for every variant, FA and EN | Frontend #1, Backend |
| HLT4 | Subject identity, verdict, reasons, checked time, and consequence in words, never a bare badge, ring, or fraction | Frontend #1, QA |
| HLT5 | Unknown, loading, and failed health states named | Frontend #2, Backend |
| HLT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HLT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| HLT8 | Health state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HLT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HLT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next rollup, subject, layered, or
check change so variant, degraded member, freshness,
and evidence apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
