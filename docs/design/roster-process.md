# Roster process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (roster presentation,
naming, roster variants, population/count/order/
completeness/truncation/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every roster shown to an operator —
the named list itself, the population it claims to
cover, how many entries it holds and how many it
shows, in what order, whether it is complete,
filtered, truncated, stale, or unreadable, and what an
absent entry means: the agents on each side of a
topology, the tunnels listed as members of a cluster
pool, the fleet of enrolled agents counted on the
dashboard, and a forwarded-port or hub-link list cut
short with a "+N more" remainder. A roster is the list
and its completeness claim, never by itself one
entry's belonging (membership), admission (enrolment),
actually taking part (participation), permission
(consent), or proof that an entry is present, serving,
or healthy; a row on a roster is never proof the entry
still exists, and an entry missing from a roster is
never proof it does not. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts. Bot
tokens, webhook secrets, signatures, and other
credentials are never roster text and never appear in
logs, toasts, or copied reports governed here.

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
| Roster presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared roster treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Roster identity, population, inclusion rule, count, order, completeness, truncation, freshness, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which population a roster covers, which entries
belong on it and why, how many there are, in what order,
whether the list is complete or cut short, and how fresh
it is; DevOps owns credential and server-token matters;
UI/UX states how that roster is named and reached. Neither
may invent the other's half: a roster surface never states
a population, count, order, or completeness Backend did
not publish, and no complete, empty, or truncated state is
derived from a browser timer, a rendered row count, a
slice length, or a guess about what the operator probably
intended.

## 2. Roster on merged `dev` today

No roster component ships, and the list itself is rebuilt
per surface under competing grammars. Across the ten panel
files checked, `roster` appears zero times and
`membership` twice, both in code comments, while `member`
appears 169 times, `members` 110, `list` 1203, `count`
465, `total` 124, `empty` 289, `sort` 44, `showing` seven,
and `truncat` once, and `forced-colors` is zero; whether a
list means every agent on a topology side, every tunnel in
a pool, the whole enrolled fleet, or the first eight
forwarded ports is carried by adjacency and local labels,
and no surface names population, total, shown count,
order, completeness, and freshness beside the list itself.
Roster is distinct from membership and enrolment:
enrolment admits one entry, membership lists one entry in
one set, and roster is the whole list with its claim about
who is and is not on it.

The topology side roster is the fullest grammar and still
local: the members card honestly names both sides — Iran
side and foreign side — lists each agent with its status
word and datacenter, names the empty side in words, and
offers a named Add agent action per side
(`topology.js:979-997`), and the add wizard honestly
offers only that datacenter's non-members, so who is
missing from the roster is a real, stated rule
(`topology.js:1000-1002`). But the roster itself is derived
in the browser by filtering the loaded agents on role and
topology name (`topology.js:983`), so an agent list that
failed to load, an agent whose topologies were not
reported, and a side that is genuinely empty all render
the same "No agents on this side yet"; no count, total, or
completeness word sits beside either side, and removal is
an unnamed × glyph whose only words are an aria-label and
`title` (`topology.js:987`); complete roster, partial
roster, and unreadable roster are one card apart.

The pool roster is the second grammar, the list as checked
rows: member rows honestly name health in words — removed,
draining, not serving this port, service down, up, down —
beside connection counts and a share, standby and full are
named badges, non-members that serve the port can be added
from a named select, and the pool save honestly keeps
tunnels left out that serve the port from joining by
themselves, recording them as `excluded` beside the
checked members (`app.js:11089-11122`, `11315-11317`), so
deliberate absence from the roster is a stored fact, not
an omission. But a member whose tunnel was removed stays
on the roster saying only "Tunnel removed"
(`app.js:11092`), a peer whose id now names another server
keeps its row behind a warning badge, a zero share
collapses to a bare dash (`app.js:11104`), and no surface
names how many tunnels the pool roster holds, how many
serve the port but are excluded, or whether the roster
shown is the roster stored; roster, stale roster, and
roster with ghosts are one table apart.

The fleet roster is the third grammar, the list reduced to
a count: the dashboard honestly counts online over total
agents, names versions and revoked agents in words beside
the count, and names the empty fleet "No agents enrolled
yet" (`app.js:3125-3133`), and the agents list honestly
separates no agents at all from no agents matching the
search or filters (`meshtabs.js:134-135`, `331`), so empty
and filtered-empty are sayable. But a failed fleet read
collapses to a bare dash (`app.js:3133`), a second failed
read stays silent by comment, and no surface names the
population the count covers, when the roster was read, or
whether revoked and never-connected agents are inside the
total; complete fleet, partial fleet, and unreadable fleet
are one number apart.

Truncated rosters are the fourth grammar, completeness
cut without a contract: forwarded ports honestly show the
first eight with a "+N" remainder chip (`app.js:1660`,
`1674`), the hub diagram honestly caps its links and
offers a "+N more" button (`app.js:3754-3790`), and the
log view honestly names lines and showing count
(`app.js:4670`), so a remainder is at least countable.
But no truncated roster names its population, its order,
why these entries survived the cut, or a keyboard path to
the entries behind "+N" as entries rather than a tab jump,
and the port remainder is a bare chip with no action at
all; complete list, first-page list, and arbitrarily cut
list are one chip apart. `title=` appears 99 times.

## 3. The roster contract

- **Roster must earn its completeness claim.** A roster
  surface is presented only when it names a real,
  Backend-published roster fact for a named population
  and a manager verdict records why that variant, rather
  than a state word, a toast alone, or direct labelling,
  carries the meaning. It never creates a population,
  inclusion rule, count, order, or completeness Backend
  did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is
  never carried by a roster alone. Inventing a roster
  dialect per section, and calling a rendered row count,
  a slice, and a stored member list the same roster
  without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Roster is exactly one of: side roster (named topology,
  Iran or foreign side, datacenter basis, and who is
  missing and why); pool roster (named pool, member and
  excluded tunnels, and the stored list versus the shown
  list); fleet roster (named population, total, online,
  revoked, and never-connected counts with their
  inclusion rule); or truncated roster (named population,
  total, shown count, order, cut rule, and the path to
  the remainder). Each variant states its population,
  total, shown count, order, completeness, and freshness
  in the same declaration and is never a second toast,
  badge, toggle, or bare button in roster clothing.
- **Complete, partial, and unreadable are three facts.**
  Complete is the published whole population, partial is
  the published subset with its filter, cut, or missing
  part named, and unreadable is the published failure to
  read the list, each named in words and never collapsed
  into one empty state, dash, chip, or absence; empty —
  a complete roster with zero entries — filtered-empty,
  and truncated are further distinct facts. A ghost entry
  is never shown as a live entry, an absent entry is
  never shown as non-existent without published evidence,
  one side's roster is never shown as both, a partial
  roster is never shown as total, and a stale roster is
  never shown as fresh.
- **Population, count, order, and completeness are stated
  in words, never a bare chip.** Every roster surface
  names its population, total, shown count, order,
  inclusion and exclusion rule, completeness, and
  freshness, in FA and EN where the surface does not
  already name them ("topology mesh-1, Iran side: 3 of 3
  agents, complete, read just now"), and any badge or
  "+N" chip only reinforces the word. Population, count,
  order, completeness, and warning points are Backend
  facts and are never decided by a browser timer, markup
  constant, slice length, or hardcoded preference;
  `title` alone is never the roster.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable population, total, order, or
  roster state is named in words and never a bare dash, a
  bare `?`, a hidden hint, an empty side, or a silently
  swallowed fetch; a failed read names the failure, what
  was attempted, that the roster is unreadable rather
  than empty, and the retry, a partial read names which
  part is missing, and a stale roster shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — side roster with named
  side and datacenter basis, pool roster with named
  member and excluded lists, fleet roster with named
  population, or truncated roster with a named remainder
  path — with its keyboard model stated once; the same
  roster is never an unnamed glyph on one surface and a
  named pair on another without a verdict recording why.
  Adding, removing, filtering, and expanding state what
  changes, what stays, and how the operator returns to
  the whole roster, before the operator commits; a
  destructive or irreversible removal confirms with focus
  on Cancel, never on the danger button.
- **Defaults and absence keep their meaning.** Complete,
  partial, truncated, filtered, empty, filtered-empty,
  excluded, removed, revoked, never-enrolled,
  unavailable, not applicable, and unreported are
  different facts, each named in words; none is encoded
  only as a missing row, a zero, an empty field, a "+N"
  chip, or a bare dash. A changed order, filter, or cut
  is never applied silently: the roster before and the
  roster that will show, over the same population, are
  both named before applying, a limit is never silently
  defaulted, clamped, or converted, and emptying a field
  is rejected in words or named as the filtering or
  clearing it performs, never read back as a browser
  default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published population, entries, order,
  and roster state; a converted or truncated value is
  named as transformed beside the published spelling and
  never silently replaces it, a roster is never shown
  without its population and completeness, a count names
  the population it counts over and is never derived from
  a neighbouring count or a rendered row count, and a
  credential is never roster text. Card, table, list, and
  copied report carry the same state at the same declared
  meaning, or name why they differ.
- **Type and colour come from tokens only.** Roster text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Complete, partial,
  truncated, empty, excluded, removed, failed, and
  warning states are never carried by accent colour,
  badge, dot, or glyph alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical roster values stay one
  token isolated in `<bdi>` under Q4, population and
  completeness words stay with them, and no mirroring
  reverses complete and partial, shown and hidden, roster
  and entry, Iran and foreign side, or first and last.
  Fixed agent order under D4 is never re-sorted by a
  roster.
- **Roster keeps its identity and actions.** Each roster
  surface names its population in words; its total, shown
  count, order, completeness, freshness, state, and
  remainder path are stated beside it and never by colour
  or glyph alone, and any action inside or beside it is a
  real control keeping the 32px fine-pointer and 44px
  touch floors. No roster entry, remainder, or exact
  value is reachable only by hover or `title`.
- **Size and survival are declared.** Roster wraps with
  its surface without clipping population, total, shown
  count, order, completeness, freshness, state, remainder,
  or actions at 1440/1024/768/375 and 200% zoom, never
  pushes the page into horizontal scroll, and a truncating
  roster surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, roster identity
  and state survive in system colours and words; under
  reduced-motion, roster changes still without moving
  content or implying an entry arriving or leaving that
  did not happen.

## 4. Proposal gate

Every roster change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a toast alone, or direct labelling cannot carry the
meaning as well; the roster identity, population, inclusion
rule, count, order, completeness, truncation, freshness,
and persistence semantics as published by Backend,
including what happens on failure, an entry leaving
mid-read, revocation racing the roster, and rollback and
when the roster takes effect; the variant and its control
pattern and complete/partial/unreadable rule; the surfaces
and sections affected; the roster and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; roster wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not measured. Repurposing a roster to fake
completeness, hide a missing entry, widen a population
silently, or carry state is forbidden. No data, threshold,
or population is invented here; an unproven roster stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Roster proof, every change

Proof is per surface, never per roster in isolation, in FA
and EN, light and dark.

- Every roster surface actually takes effect with its
  declared variant and semantics: the declared population,
  total, shown count, order, completeness, freshness,
  state, and remainder path are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- Roster is announced with its population; complete,
  partial, and unreadable read in words, a failed read
  states the roster is unreadable rather than empty, a
  partial read names which part is missing, and empty,
  loading, and failed states are named, never a stale
  roster, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no complete/partial, shown/hidden, roster/entry, or
  Iran/foreign side pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no population,
  total, shown count, order, completeness, freshness,
  state, remainder, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Population identity and state read from words beside the
  roster; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; roster controls are
  reachable by keyboard with effect announced, a
  destructive removal confirms with focus on Cancel, and a
  roster change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, roster transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never roster acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared roster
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
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Roster state and empty text follow the same rule; no
  roster or population word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail drawer
  connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own
  sections. Roster inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No roster change waives either gate; a
  destructive removal still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no roster labels a
  surface complete, partial, or fresh from an invented
  comparison, and no bulk-selection roster pattern is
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

Unlike denominators are never added, averaged, or turned
into one roster score. A roster change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 population, roster, and identity in words, C4
roster count, order, completeness, truncation, freshness,
and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics,
population and identity, roster count/order/completeness/
truncation/freshness and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a topology side roster derived in the
browser where unreadable and empty render the same, a pool
roster keeping ghost rows with exclusion stored without a
roster count, a fleet roster reduced to a count collapsing
to a bare dash on failure, and truncated rosters cut by
slice with a bare remainder chip, with unknown, loading,
and failed collapsed into empty sides and swallowed reads
and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ROS1 | Manager verdict adopting this roster process | Manager, UI/UX |
| ROS2 | One roster family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ROS3 | Population, inclusion rule, count, order, completeness, truncation, freshness, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| ROS4 | Roster identity, population, total, shown count, order, completeness, state, and remainder in words, never a bare chip, dash, or `?` | Frontend #1, QA |
| ROS5 | Unknown, loading, and failed roster states named, unreadable-not-empty and partial part stated | Frontend #2, Backend |
| ROS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ROS7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| ROS8 | Roster state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ROS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ROS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next side roster, pool roster,
fleet roster, or truncated roster change so variant,
population, count, order, completeness, and remainder apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
