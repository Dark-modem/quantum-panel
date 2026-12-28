# Capacity process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (capacity presentation, naming,
capacity variants, total/used/headroom presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every capacity shown to or set by an operator — how much of a
named resource exists, how much is in use, how much headroom
remains, and what happens when it runs out: connection pools
and their maxima, host CPU/RAM/disk, kernel connection
tracking, buffers, backlog and open-file bounds, fleet
resource totals, admission maxima, and declared link
capacity. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Capacity presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared capacity treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Capacity identity, total, usage, headroom, eligibility, saturation threshold, scaling, and admission semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each capacity counts, over what scope and window, what the
total and headroom are, and what happens at saturation;
UI/UX states how that capacity is presented, named, and
reached. Neither may invent the other's half: a capacity
never states a total, warning point, scaling decision, or
saturation consequence Backend did not publish, and no full,
saturated, or healthy state is derived from a browser ratio,
a gauge colour, or a guess about what the resource probably
did.

## 2. Capacity on merged `dev` today

No capacity component ships, and capacity meaning is rebuilt
per surface under competing names. Across the eleven panel
script, markup, and style files checked, `capacity` appears
9 times and `headroom` 3, while `pool` appears 533 times,
`saturation` and `utilization` zero, and `forced-colors`
zero times; whether a resource is merely configured,
currently running, nearly full, already refusing work, or
unreported is carried by adjacency, local gauges, and
styling.

The work-connection pool is the most complete dialect and
still local. Its overview is a bare fraction of effective
pool over effective maximum, or a bare dash, with only Auto
Pool or Manual beneath it (`app.js:5910-5911`); the manual
bounds are browser constants — pool 2–1000, max 10–2000 —
validated inline, with the max silently raised to 1.5 × pool
in a note (`app.js:5771`, `6017-6030`), and headroom is a hint
sentence, "always at least 1.5 × poolCount"
(`index.html:2722`, `app.js:919`), not a stated remainder.
Auto Pool reports its last decision and reason in words —
Holding, Scaled up, Scaled down, Waiting, Max raised
(`app.js:5772`, `5952`) — the honest exception that proves
the rule is local, while its errors, active connections, and
last check collapse to bare dashes before the first tick.
Saving capacity restarts the tunnel, said only in the success
toast after the fact (`app.js:6056`), and the Backhaul pool
is a second grammar for the same fact: a 1–64 field, a
running value in a status line, and a restart confirmation
only when the value differs from the running one.

Host and kernel capacity are gauge and row dialects whose
warning points are decided in the browser. Dashboard CPU,
RAM, and disk are ring gauges coloured at 75% and 90% in the
browser (`app.js:3463-3477`); RAM states used over total,
CPU states cores and load, and disk states only "Root
partition", so three capacities share one gauge and three
different denominators, and an unreported value is a bare
dash at zero fill. Kernel rows state connection tracking as
used over maximum with warning at 70%, error at 90%, and a
warning below a hardcoded table size, socket buffers warned
below a hardcoded byte size (`app.js:5813-5828`), and the
doctor surface repeats backlog and open-file capacity as
mono values or bare dashes (`index.html:3094`,
`app.js:8417-8418`) with no usage, headroom, or consequence
beside them. A failed kernel read is an empty sentence and a
bare-dash badge, indistinguishable at a glance from a small
table.

Fleet, admission, and declared capacity are further
grammars. The agents strip sums fleet disk, RAM, and cores
into three totals that ship as bare dashes and refill after
every render; a total is shown only when the agent count is
positive and the sum is finite and positive, and a failed
overview read paints dashes with no word said
(`meshtabs.js:2308-2332`), so an empty fleet, an unreported
fleet, and a failed read are one dash, and no used or free
share ever appears beside the total. Cluster admission shows
connections over an optional maximum, or a bare dash when
unreported, with Full as a badge (`app.js:11101-11105`),
while its consequence lives in pool help text. Declared link
capacity is two bare numeric fields, upload and download
MB/s with placeholder defaults (`app.js:7364`), with no word
whether the value is measured, declared to the engine, or
merely a starting guess. `title=` appears 114 times across
the checked files, with no declared rule for which signal a
capacity uses.

## 3. The capacity contract

- **Capacity must earn its total.** A capacity is presented
  only when it names a real, Backend-published resource,
  total, and usage basis and a manager verdict records why
  that variant, rather than a setting, a state word, or
  direct labelling, carries the meaning. A capacity never
  creates a total, warning point, scaling decision, or
  saturation consequence Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by capacity alone.
  Inventing a capacity dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  capacity is exactly one of: pool (pre-opened connections
  against a published maximum); headroom (the published
  remainder above current use, with its basis); host
  resource (CPU, RAM, or disk against its published total);
  kernel (connection tracking, buffers, backlog, or open
  files against the published kernel bound); fleet aggregate
  (a published sum over a named population); admission (a
  published maximum with its refusal consequence); or
  declared link capacity (a value declared to an engine,
  named as declared, never as measured). Each variant states
  its subject, total, scope, window, and saturation
  consequence in the same declaration and is never a second
  gauge, badge, or bare fraction in capacity clothing.
- **Configured, running, and saturated are three facts.**
  Configured is what the operator saved, running is what the
  subject last applied or reported, and saturated is whether
  usage has met the total; each is named in words and never
  collapsed into one fraction, gauge, or badge. A saved pool
  is never shown as running until the subject reports it, a
  scaling decision names what changed, why, and when it
  takes effect, and a failed apply keeps the previously
  running capacity named with the failure.
- **Total, used, and headroom are stated in words, never a
  bare fraction.** Every capacity names its subject, the
  exact scope it covers, usage against the total with its
  denominator and unit, the remaining headroom, and what
  happens at saturation in FA and EN where the surface does
  not already name them ("work connections: 180 of 240 in
  use on this server; 60 headroom; new connections wait at
  240"), and the gauge only reinforces the word. Warning
  points are Backend facts and are never decided by a
  browser ratio; `title` alone is never the capacity.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable capacity, usage, or apply result
  is named in words and never a bare dash, a zero-fill gauge,
  an empty fleet dressed as a failed read, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale capacity dressed as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one edit pattern — numeric field with stated range,
  pressed-button group with value field, slider, select, or
  explicit apply action — with its keyboard model stated
  once; the same capacity is never a ranged field on one
  surface and a placeholder-default field on another without
  a verdict recording why. Changing capacity states whether
  it applies immediately, on save, or on restart, what it
  will drop, refuse, or admit, and what the rollback is,
  before the operator commits; a destructive capacity edit
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No capacity,
  unlimited, disabled, not running, and unreported are
  different facts, each named in words; none is encoded only
  as 0, an empty field, a missing row, a placeholder, or a
  default the browser supplies. A raised or clamped value is
  never submitted silently: the typed value and the capacity
  that will apply are both named before saving, and widening
  capacity states the widened scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published total, usage, unit, scope, and
  window; a converted unit is named as converted beside the
  published value and never silently replaces it, usage is
  never shown without its denominator, an aggregate names
  the population it sums, and a secret inside a capacity is
  never capacity text.
- **Type and colour come from tokens only.** Capacity text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Near, saturated, refused, and warning
  states are never carried by accent colour, gauge fill,
  dot, or glyph alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical capacity values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses used and
  total, configured and running, or current and scaled
  capacity. Fixed agent order under D4 is never re-sorted by
  capacity.
- **Capacity keeps its identity and actions.** Each capacity
  names its subject in words, its total, usage, headroom,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a capacity
  is a real control keeping the 32px fine-pointer and 44px
  touch floors. No capacity option, threshold, or exact
  value is reachable only by hover.
- **Size and survival are declared.** A capacity wraps with
  its surface without clipping subject, total, usage,
  headroom, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating capacity is a named variant with a
  keyboard-reachable path to the full capacity, never an
  omitted row alone. In forced-colors, capacity identity and
  state survive in system colours and words; under
  reduced-motion, capacity changes still without moving
  content or implying an apply that did not happen.

## 4. Proposal gate

Every capacity change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a setting,
a state word, or direct labelling cannot carry the meaning
as well; the capacity identity, total, usage basis, scope,
window, eligibility, saturation threshold, scaling, and
admission semantics as published by Backend, including what
happens on failure, refusal, saturation, and rollback and
when the capacity takes effect; the variant and its control
pattern and configured/running/saturated rule; the surfaces
and sections affected; the capacity and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; capacity wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a capacity to fake
evidence, hide a pending change, widen a total silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven capacity stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Capacity proof, every change

Proof is per surface, never per capacity in isolation, in FA
and EN, light and dark.

- Every capacity actually takes effect with its declared
  variant and semantics: the declared subject, total, usage,
  headroom, and consequence are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The capacity is announced with its subject and scope;
  configured, running, and saturated read in words, and
  empty, loading, and failed states are named, never a stale
  capacity, a bare dash, a zero-fill gauge, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  used/total, configured/running, or current/scaled pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, total,
  usage, headroom, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  capacity; removing colour and gauge styling loses no
  information.
- Focus survives update and re-render; capacity controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a capacity change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, capacity
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never capacity acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared capacity
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and
   parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Capacity state and empty text
  follow the same rule; no capacity or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Capacity inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No capacity change waives either gate; a
  destructive capacity action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no capacity labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection capacity pattern is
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
one capacity score. A capacity change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 total,
usage, and identity in words, C4 capacity, transitions, and
named states stated, C5 direction and values honest in FA/RTL
and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, total and identity,
capacity and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because capacity is rebuilt per
surface as a pool fraction whose bounds and raise are browser
constants, host gauges whose warning points are decided in
the browser with three different denominators, kernel rows
warned below hardcoded sizes, fleet totals that collapse
empty, unreported, and failed into one dash, and declared
link capacity as placeholder fields, with unknown, loading,
and failed collapsed into dashes and zero-fill gauges and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CPT1 | Manager verdict adopting this capacity process | Manager, UI/UX |
| CPT2 | One capacity family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CPT3 | Total, usage basis, scope, window, and saturation declared for every variant, FA and EN | Frontend #1, Backend |
| CPT4 | Subject identity, usage, total, headroom, and consequence in words, never a bare fraction | Frontend #1, QA |
| CPT5 | Empty, loading, and failed capacity states named | Frontend #2, Backend |
| CPT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CPT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| CPT8 | Capacity state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CPT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CPT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next pool, headroom, host-resource,
kernel, fleet-aggregate, admission, or declared-link-capacity
change so variant, total, usage, and headroom apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
