# Redundancy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (redundancy presentation, naming,
redundancy variants, member/trigger/state presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every redundancy shown to or acted on by an operator — a named
successor, standby member, pooled member, alternate path, or
backup copy that can take over when the primary cannot serve:
cluster pool standby and failover, DNS failover, carrier
failover, anti-loss resend, and encrypted backups. It changes
no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Redundancy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared redundancy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Redundancy identity, subject, members, eligibility, trigger, takeover, failback, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes which
members exist, which are eligible, what trigger causes takeover,
and what failback or restore consequence applies; UI/UX states
how that redundancy is presented, named, and reached. Neither
may invent the other's half: redundancy never states a member,
trigger, or eligibility Backend did not publish, and no ready,
degraded, or absent state is derived from a browser timer, a
browser default, or a guess about what probably would take over.

## 2. Redundancy on merged `dev` today

No redundancy component ships, and redundancy meaning is rebuilt
per surface under competing words. Across the eleven panel
script, markup, and style files checked, `redundan` appears
0 times, `standby` 19, `failover` 77, `backup` 145, and
`multipath` once, while `forced-colors` is zero; whether a
member is serving, held ready, pooled, an alternate path, or a
stored copy is carried by adjacency, local labels, and styling.

Cluster pools are the fullest grammar and still local. Failover
mode honestly states in words that all traffic sits on the first
healthy server and the next takes over within seconds
(`app.js:10978`), standby members carry a Standby badge
(`app.js:11102`) and the editor states standby takes traffic
only when no other server can (`app.js:11901`) — the honest
exception proving role and trigger can be stated. Yet member
health collapses to Tunnel removed, Draining, Not serving, Service
down, Up, or Down beside share or a bare dash (`app.js:11092-11104`),
the share bar carries member and percent only in `title`
(`app.js:11085`), healthy-pool KPI is a bare fraction coloured
warn in the browser (`app.js:11029-11033`), and a one-member pool
reads with the same card grammar as a truly redundant pool, so
absent redundancy and ready redundancy share one picture.

DNS and carrier failover are a second grammar of on/off. The DNS
KPI is On or Off (`app.js:11036`), its diagram edge is a dashed
standby line with the word only in `title` (`app.js:11653`), and
carrier detail reduces policy to an Automatic or Manual badge
beside the active carrier (`app.js:3507`, `3527`), with no named
successor, trigger threshold, last takeover, or failback rule
beside the badge; unreported, disabled, and ready-with-no-successor
are one absence.

Anti-loss resend is a third, purely adjectival grammar. KCP
options promise "Anti-Loss" (`index.html:2353`, `app.js:4018`)
and resending lost packets for lossy links (`app.js:6328`)
with no duplicate, retransmit, or overhead consequence beside
the claim, while Multipath TCP is a bare checkbox
(`app.js:7377`) with no path members or selection rule named.

Encrypted backups are a fourth grammar: copy redundancy. The card
honestly names FRP tomls, panel settings, peers registry, and
systemd units encrypted from the panel password
(`index.html:2884-2887`) and warns the key lives only on this
server (`index.html:2930-2931`), yet stored backups ship "No
backups yet" in markup (`index.html:2923-2925`) with schedule,
age, and restore consequence in separate local controls, so a
fresh copy, a stale copy, and no copy are not one declared state.
`title=` appears 115 times across the checked files, with no
declared rule for which signal redundancy uses.

## 3. The redundancy contract

- **A redundancy must earn its method.** A redundancy is presented only
  when it names a real, Backend-published measurement between
  named endpoints and a manager verdict records why that variant,
  rather than a state word, a count, or direct labelling, carries
  the meaning. A redundancy never creates a member, trigger, eligibility,
  age, or warning point Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational status
  is never carried by a redundancy alone. Inventing a redundancy dialect
  per section, and calling a standby member, a pooled member, or a
  backup copy the same redundancy without a published method,
  are forbidden.
- **One family, named variants, declared semantics.** A redundancy
  is exactly one of: standby redundancy (a named member held ready, eligibility and
  takeover trigger named); failover redundancy (a named primary
  and successor, trigger and failback named); pooled redundancy
  (named members sharing new connections, share rule named);
  path redundancy (a named alternate carrier or route, selection
  rule named); or copy redundancy (a named backup copy, age,
  location, and restore consequence named).
  Each variant states its subject, endpoints, method,
  member eligibility, age, and filtering/expiry consequence
  in the same declaration and is never a second toast, badge,
  or bare badge in redundancy clothing.
- **Ready, degraded, and absent are three facts.** Ready is a Backend-published eligible successor able to take over, degraded is redundancy present but impaired, and absent is no eligible successor; each is named in words and never
  collapsed into one toast, badge, or success signal. A measured zero
  redundancy is never hidden as absence, total redundancy (no reply) is
  never shown as a badge alone, and an aggregate names its
  population, member eligibility, and window.
- **Subject, members, trigger, and eligibility are stated in words, never
  a bare badge.** Every redundancy names its subject,
  members, primary and standby roles, trigger, eligibility, and what happens on takeover, failback, or failure in
  FA and EN where the surface does not already name them
  ("pool redundancy: standby server ready; takes new connections only when no other server can"), and any badge only reinforces the word.
  Members, eligibility, trigger, and warning points are Backend facts and
  are never decided by a browser timer or hardcoded threshold; `title` alone is never the redundancy.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable redundancy, value, method, or
  age result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves a stale redundancy dressed as current,
  and a stale member list shown before fresh data is never
  shown as fresh. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit takeover action, read-only declaration, or member selection —
  with its keyboard model stated once; the same redundancy is
  never a hidden standby on one surface and a named successor
  on another without a verdict recording why.
  Reconfiguring a redundancy states whether it
  applies immediately, on restart, or on expiry, which members it will replace or retain, and what the rollback is,
  before the operator commits; a destructive action beside redundancy
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Ready, degraded, absent, standby, serving, draining, down, not applicable, and unreported are different facts, each named in words; none
  is encoded only as 0, an empty field, a missing row, a
  bare dash, or a default the browser supplies. A
  changed trigger is never applied silently: the current trigger and the trigger that will apply are both named
  before saving, and changing a pool states its members and trigger scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published members, roles, trigger, eligibility, and age; a share is named with its denominator and never silently replaces member identity, a member is never shown without its role, an aggregate names the population it sums,
  and a secret beside a redundancy is never redundancy text.
- **Type and colour come from tokens only.** Redundancy text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Ready, degraded, absent, standby, and warning states are never carried by accent colour, badge,
  dot, or glyph alone; the state reads in words and
  in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical redundancy values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses measured and stale, sent and
  received, Iran and foreign, inside and outside the tunnel, or member and aggregate.
  Fixed agent order under D4 is never re-sorted by redundancy.
- **A redundancy keeps its identity and actions.** Each redundancy
  names its subject in words, its subject, members, trigger, and eligibility,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside a redundancy is
  a real control keeping the 32px fine-pointer and 44px touch
  floors. No redundancy option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** A redundancy wraps with its
  surface without clipping subject, members, trigger,
  age, consequence, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll,
  and a truncating redundancy is a named variant with a
  keyboard-reachable path to the full member list, never an omitted
  row alone. In forced-colors, redundancy identity and state
  survive in system colours and words; under reduced-motion,
  redundancy changes still without moving content or implying a
  fresh measurement that did not happen.

## 4. Proposal gate

Every redundancy change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a count, or direct labelling cannot carry the meaning
as well; the redundancy identity, subject, members, trigger, eligibility, and age,
admission, and expiry semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the redundancy takes effect; the variant
and its control pattern and ready/degraded/unmeasured
rule; the surfaces and sections affected;
the redundancy and call-site denominator counted on merged `dev`
before the change, script-injected markup included; redundancy
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not measured. Repurposing
a redundancy to fake evidence, hide a pending change, widen
method silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven redundancy
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Redundancy proof, every change

Proof is per surface, never per redundancy in isolation, in FA and
EN, light and dark.

- Every redundancy actually takes effect with its declared
  variant and semantics: the declared subject, members, trigger, eligibility, and age, and
  consequence are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The redundancy is announced with its subject and scope;
  ready, degraded, and absent read in words, and empty,
  loading, and failed states are named, never a stale redundancy,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  ready/degraded, member/trigger, Iran/foreign, or Iran/foreign
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  value, age, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Subject identity and state read from words beside the
  redundancy; removing colour and badge styling loses no information.
- Focus survives update and re-render; redundancy controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a redundancy change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, redundancy
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never redundancy acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared redundancy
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
  of 62 keys are wired today. Redundancy state and empty text
  follow the same rule; no redundancy or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A redundancy inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No redundancy change waives either gate; a destructive
  redundancy action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no redundancy labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection redundancy pattern is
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
one redundancy score. A redundancy change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, method, and identity in words, C4 redundancy,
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
the only pass; family and semantics, member and identity,
redundancy and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because one meaning carries pool
failover honestly naming first-healthy takeover and standby
eligibility beside title-only share, bare-dash share, and a
browser-coloured healthy fraction, DNS and carrier on/off or
Automatic/Manual badges with no named successor, anti-loss and
multipath claims with no consequence, and backup copies with
schedule, age, and restore in separate controls, with unknown,
loading, and failed collapsed into dashes or absence and no
forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RDN1 | Manager verdict adopting this redundancy process | Manager, UI/UX |
| RDN2 | One redundancy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RDN3 | Subject, endpoints, members, eligibility, trigger, and warning-point declared for every variant, FA and EN | Frontend #1, Backend |
| RDN4 | Subject identity, members, eligibility, trigger, and consequence in words, never a bare badge | Frontend #1, QA |
| RDN5 | Unknown, loading, and failed redundancy states named | Frontend #2, Backend |
| RDN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RDN7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| RDN8 | Redundancy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RDN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RDN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next standby, failover, pooled, path, or copy redundancy change so variant, members, trigger, and eligibility
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
