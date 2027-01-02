# Standby process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (standby presentation, naming,
standby variants, eligibility/readiness/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every standby shown to or acted on by an operator — a named
member, hub, carrier, agent, or core held ready to take
traffic or service only when a named condition is met:
cluster-pool standby members, DNS and linked-hub standby
paths, idle-but-eligible members, and any future standby.
It is distinct from the standby process: standby governs
the takeover event; standby governs who is held, whether
they are actually ready, and when they may serve. It changes no surface,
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
| Standby presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared standby treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Standby identity, subject, primary, eligibility, readiness, health evidence, admission, and return semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each standby protects, which primary it waits behind, what
eligibility and health evidence make it ready, when it is
admitted to serve, how it returns to waiting, and what
consequence applies; UI/UX states how that standby is
presented, named, and reached. Neither may invent the
other's half: a standby never states readiness, eligibility,
admission order, or a last admission Backend did not
publish, and no ready, waiting, serving, or ineligible state
is derived from a browser timer, a browser threshold, a
configured flag alone, or a guess about which server would
probably take over.

## 2. Standbys on merged `dev` today

No standby component ships, and waiting meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `standby` appears
6 times, `Standby` 13, `backup` 89, `idle` 67, `Draining` 6,
and `serving` 10, while `cold standby`, `hot standby`, and
`forced-colors` are zero; whether a member is configured to
wait, actually ready, merely idle, draining, full, down, or
already serving is carried by a flag, adjacency, local
labels, and styling. The field itself is named `backup`
(`app.js:11102`, `11251`, `11901`), a word that elsewhere
means config backup, so the stored name and the shown name
already disagree.

The cluster-pool member is the fullest grammar and still
local. A dim Standby badge sits beside the member name in
the pool table and the inspector list (`app.js:11102`,
`11792`), the inspector checkbox honestly states the rule —
traffic only when no other server can take it
(`app.js:11901`) — and the pool dialog help repeats it
beside the connection-limit rule (`index.html:3995`). Yet
the badge is the configured flag alone: it renders beside
Tunnel removed, Draining, Not serving this port, Service
down, Up, and Down alike (`app.js:11092-11102`), beside a
Full badge (`app.js:11103`), and beside a live share, so
configured-to-wait, ready-to-serve, ineligible, and already
serving are one badge. The pool-dialog checkbox is the bare
word Standby with no rule beside it (`app.js:11251`), and
neither editor names the primary waited behind, the
admission order among several standbys, the health evidence
that would admit this one, or what happens to open
connections when it is admitted or returns to waiting.

The cluster map is a second grammar for the same member.
Its legend folds three different facts into one dashed
swatch — "Standby, DNS or linked hub" (`index.html:2166`) —
and DNS and linked-hub edges take the `standby` class
whenever they are not in error (`app.js:11653`, `11660`),
so a path that is not a standby at all is drawn as one. For
pool members the edge class checks share before the flag
(`app.js:11688-11690`), so a serving standby is drawn as
carrying traffic, while the edge label checks the flag
before share (`app.js:11692`), so the same member is
labelled Standby in words; drawing and naming disagree
about whether it is waiting or serving. A healthy member
with no share and no flag is `idle` (`app.js:11690`,
`11692`) and the legend calls it "Healthy, idle"
(`index.html:2165`), a third waiting word with no stated
difference from standby: nothing says whether idle means
eligible-but-unneeded, unconfigured, or simply unmeasured.

Readiness vocabulary exists without a readiness surface.
The Persian table carries "Standby / Ready" and "Standby"
(`i18n-fa.js:1738`, `1747`) and the full rule sentence
(`i18n-fa.js:2722`), but no surface states ready, not
ready, or readiness unknown for a standby member; health
is the pool health ladder, share and connections collapse
to a bare dash when unreported (`app.js:11104-11105`), and
the share bar carries member and percent only in `title`
(`app.js:11085`). An operator cannot tell whether the
standby would actually take traffic, in what order, or
whether it has ever been admitted. `title=` appears 114
times across the checked files, with no declared rule for
which signal a standby uses.

## 3. The standby contract

- **A standby must earn its waiting.** A standby is presented
  only when it names a real, Backend-published subject,
  primary waited behind, eligibility and readiness evidence,
  and admission behaviour, and a manager verdict records why
  that variant, rather than a state word, an idle label, or
  direct labelling, carries the meaning. A standby never
  creates readiness, eligibility, admission order, or a
  last-admission claim Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a standby alone.
  Inventing a standby dialect per section, and calling a
  configured flag, an idle member, a DNS path, and a linked
  hub the same standby without declared semantics, are
  forbidden.
- **One family, named variants, declared semantics.** A
  standby is exactly one of: pool standby (a member held
  until no other server can take traffic, primary, order,
  and readiness named); hub standby (a linked hub held to
  forward or answer when this hub cannot, current target
  named); carrier standby (an exit path held behind the
  active carrier, trigger named); or idle-eligible (a
  healthy member taking no traffic, with the reason it is
  not serving named, never dressed as configured standby).
  Each variant states its subject, primary, eligibility,
  readiness evidence, admission and return behaviour, and
  consequence in the same declaration and is never a second
  badge, dashed edge, or bare checkbox in standby clothing.
- **Configured, ready, and serving are three facts.**
  Configured names the stored flag, ready names published
  health and eligibility evidence that it could serve now,
  and serving names that it is taking traffic; each is named
  in words and never collapsed into one badge, edge class,
  or success signal. A configured standby that is down,
  draining, full, or not serving its port is never shown as
  ready, a serving standby is never labelled only Standby,
  and an unreported standby is never shown as ready.
- **Subject, primary, and admission rule are stated in
  words, never a bare badge.** Every standby names its
  subject, who serves now, the condition that admits it, its
  order among standbys, and what happens to open and new
  connections on admission and return in FA and EN where the
  surface does not already name them ("pool 443: A serving,
  B standby ready; admitted only when no other server can
  take traffic; new connections move, open ones finish"),
  and any badge or dashed edge only reinforces the word.
  Eligibility, health verdict, admission order, and return
  timing are Backend facts and are never decided by a
  browser timer, a hardcoded threshold, or the flag alone;
  `title` alone is never the standby, and map drawing and
  map labelling never disagree about waiting versus serving.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable standby, readiness, eligibility,
  or last-admission result is named in words and never a
  bare dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale ready claim dressed as
  current, and a cached standby state shown before fresh
  data is never shown as fresh. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — arm/disarm standby, drain/resume
  member, admit now, return to waiting, or read-only
  declaration — with its keyboard model stated once; the
  same standby is never a bare checkbox in one editor and a
  rule sentence in another without a verdict recording why.
  Arming, draining, or admitting states whether it applies
  immediately, on restart, or on next trigger, what happens
  to open connections, and what the rollback is, before the
  operator commits; a destructive action beside standby
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Configured,
  ready, not ready, idle-eligible, serving, draining, full,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as 0, an empty
  field, a missing row, a bare dash, a dim badge, or a
  default the browser supplies. A changed standby flag or
  order is never applied silently: the current rule and the
  rule that will apply are both named before saving, and a
  standby that is off by default stays off until the
  operator arms it in words.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, primary, standby,
  eligibility, and readiness state; a share or priority is
  named with its denominator and never silently replaces
  the serving member's name, a standby is never shown
  without its subject and admission rule, and a secret
  beside a standby is never standby text. Card, table, map,
  inspector, and event log carry the same serving member,
  standby readiness, and last admission, or name why they
  differ.
- **Type and colour come from tokens only.** Standby text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Configured, ready, serving, draining,
  full, down, and warning states are never carried by accent
  colour, badge, dot, dash pattern, or glyph alone; the
  state reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical standby names and values stay
  one token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses primary
  and standby, ready and serving, Iran and foreign, or
  admission and return. Fixed agent order under D4 is never
  re-sorted by standby.
- **A standby keeps its identity and actions.** Each standby
  names its subject in words; who serves, who waits, the
  admission rule, and consequence are stated beside it and
  never by colour or glyph alone, and any action inside or
  beside a standby is a real control keeping the 32px
  fine-pointer and 44px touch floors. No standby option,
  member, or readiness state is reachable only by hover or
  `title`.
- **Size and survival are declared.** A standby wraps with
  its surface without clipping subject, serving member,
  standby, admission rule, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating standby is a
  named variant with a keyboard-reachable path to the full
  member list, never an omitted row alone. In forced-colors,
  standby identity and state survive in system colours and
  words; under reduced-motion, standby changes still
  without moving content or implying an admission that did
  not happen.

## 4. Proposal gate

Every standby change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a restart, or direct labelling cannot carry the
meaning as well; the standby identity, subject, primary, standby,
eligibility, health evidence, and admission/return, loss,
and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the standby takes effect; the variant
and its control pattern and configured/ready/serving rule;
the surfaces and sections affected; the standby and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; standby wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing a
standby to fake evidence, hide a pending change, widen an
admission rule silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven standby
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Standby proof, every change

Proof is per surface, never per standby in isolation, in FA
and EN, light and dark.

- Every standby actually takes effect with its declared
  variant and semantics: the declared subject, endpoints,
  standby, admission rule, serving state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The standby is announced with its subject and scope;
  configured, ready, and serving read in words, and empty,
  loading, and failed states are named, never a stale
  standby, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  primary/standby, ready/serving, or admission/return pair
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  serving member, standby, admission rule, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  standby; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; standby controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a standby change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, standby
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never standby acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared standby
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
  of 62 keys are wired today. Standby state and empty text
  follow the same rule; no standby or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A standby inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No standby change waives either gate; a destructive
  standby action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no standby labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection standby pattern is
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
one standby score. A standby change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, serving member, and identity in words, C4 standby,
readiness, and named states stated, C5 direction and values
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
the only pass; family and semantics, serving identity,
standby readiness and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one flag carries a pool
member honestly stating its admission rule in one editor
beside a bare checkbox in another, a dim badge rendered
beside down, draining, full, and serving alike, a map
legend folding standby, DNS, and linked hub into one dash
while drawing and labelling disagree about waiting versus
serving, and idle as a third waiting word with no stated
difference, with unknown, loading, and failed collapsed
into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| STB1 | Manager verdict adopting this standby process | Manager, UI/UX |
| STB2 | One standby family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| STB3 | Subject, primary, standby, eligibility, health evidence, and admission/return declared for every variant, FA and EN | Frontend #1, Backend |
| STB4 | Serving identity, standby readiness, admission rule, last admission, and consequence in words, never a bare badge or On/Off | Frontend #1, QA |
| STB5 | Unknown, loading, and failed standby states named | Frontend #2, Backend |
| STB6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| STB7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| STB8 | Standby state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| STB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next pool, hub, carrier, or
idle-eligible change so variant, serving member, readiness,
and admission apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains
last, after a recount.
