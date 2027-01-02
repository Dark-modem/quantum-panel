# Retransmission process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (retransmission presentation, naming,
variants, identity/subject/source/destination/direction/path/protocol/
trigger/original-units/retransmitted-units/bytes/attempts/
acknowledgement/ordering/duplicate-handling/window/samples/derivation/
exclusions/unit/rounding/freshness/evidence-gap/residual/refusal
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`.

This document governs retransmission itself: one published, governed
account of repeated transmission of named data units for a named
subject, from a named source to a named destination, in a named
direction over a named path and protocol, stating trigger, original
units, retransmitted units and bytes, attempts, acknowledgement rule,
ordering and duplicate handling, window, samples, derivation,
exclusions, unit, rounding, freshness, evidence gap, residual risk,
and change. An engine name, anti-loss label, loss percentage, retry
control, or dash may cite retransmission, but none is the account.

Retransmission is distinct from retry, a repeated operation or request
rather than a repeated data unit; from redundancy and forward error
correction, extra coded data sent before loss is known; from a
duplicate, a received copy whose origin still needs naming; from
packet loss, units not delivered rather than units sent again; from
goodput, useful delivered data excluding retransmissions; from
throughput, wire, overhead, payload, traffic, usage, and billable,
carrier or accumulated quantities; from ping, latency, jitter, probe,
diagnostics, and benchmark, examinations that may observe it; from
health, healthy, unknown, stale, empty, loading, and failed, states it
must never imitate; from evaluation, acceptance, and sign-off; from a
recommendation, rank, or best method; from applying, switching,
failover, repair, or any fix; and from a dash, zero, blank, badge, or
absent value, renderings that state no governed account.

A resend claim was not proof any unit was retransmitted, an anti-loss
label was not proof loss was prevented, zero loss was not proof zero
retransmission, a duplicate was not proof of its trigger, retry was
not packet retransmission, FEC was not retransmission, and silence,
delay, repeated attempts, or an unverified override never prove
retransmission is unmeasured, measuring, measured, zero, partial,
failed, stale, unknown, empty, blocked, legacy, unsupported, or absent
by themselves; that judgement is published, never assumed. It changes
no surface, implements nothing, declares no retransmission account,
and claims no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Retransmission presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared retransmission treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Retransmission identity, subject, source, destination, direction, path, protocol, trigger, original units, retransmitted units and bytes, attempts, acknowledgement, ordering, duplicate handling, window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, change, and retransmission semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a retransmission account on its own say-so, and no
owner treats another owner's silence as proof retransmission is
unmeasured, measuring, measured, zero, partial, failed, stale,
unknown, empty, blocked, legacy, or unsupported. QA only verifies and
does not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes identity,
subject, source, destination, direction, path, protocol, trigger,
original units, retransmitted units and bytes, attempts,
acknowledgement, ordering, duplicate handling, window, samples,
derivation, exclusions, unit, rounding, freshness, evidence gap,
residual, and change rules; UI/UX states how unmeasured, measuring,
measured, zero, partial, failed, stale, unknown, loading, empty,
blocked, legacy, and unsupported retransmission are presented, named,
and reached. Neither may invent the other's half: presentation never
states a trigger, count, acknowledgement rule, or duplicate rule
Backend did not publish, and no surface presents retry, FEC, loss, or
an engine label as governed retransmission in a way another surface
contradicts. A secret beside a retransmission-bearing surface is never
retransmission text, and no credential, token, private key, or webhook
secret is ever rendered or copied to prove retransmission.

## 2. Retransmission on merged `dev` today

No governed retransmission component ships, and whether
retransmission means a KCP resend claim, an ARQ anti-loss option, an
mKCP tuning field, a packet-loss percentage, or a neighbouring retry
is rebuilt surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `retransmission` and `retransmit` appear zero times, `resend`
2, `retry` 112, `duplicate` 5, `acknowledgement` and
`acknowledgment` zero, `arq` 12, `anti-loss` 5, `anti-packet-loss` 3,
`kcp` 55, `mkcp` 14, `loss` 92, `packet loss` 17, `goodput` 4,
`throughput` 38, `payload` 116, `wire` 241, `overhead` 63,
`benchmark` 111, `diagnostics` 46, `ping` 233, `jitter` 21, `rtt`
61, `sample` 36, `average` 1, and `avg` 49, while `forced-colors`
and `aria-keyshortcuts` appear zero times. No surface names identity,
subject, source, destination, direction, path, protocol, trigger,
original units, retransmitted units and bytes, attempts,
acknowledgement, ordering, duplicate handling, window, samples,
derivation, exclusions, unit, rounding, freshness, evidence gap,
residual risk, and change together beside the subject.

The KCP engine card is the first dialect, resend by description. It
honestly says KCP runs over UDP and resends lost packets for lossy
links (`app.js:6328`), with the same claim in FA (`i18n-fa.js:2785`),
but no surface beside the card names which subject, direction, path,
trigger, timeout, acknowledgement, attempt limit, original units,
retransmitted units or bytes, ordering, duplicate handling, window,
or freshness applies, so a capability description borrows the
authority of a measured retransmission account.

ARQ option labels are the second dialect, anti-loss by name. Tunnel
and core choices honestly name KCP ARQ UDP and anti-loss or
anti-packet-loss for unstable links (`index.html:2353`, `2427`,
`2500`; `app.js:4018`), with FA equivalents (`i18n-fa.js:413`, `432`,
`892`, `1943`), but anti-loss does not state whether loss was
prevented, repaired by retransmission, masked by redundancy, or
merely retried, and no selected option declares its trigger,
acknowledgement rule, attempt ceiling, added bytes, added delay, or
evidence window beside the subject.

mKCP tuning fields are the third dialect, mechanism by parameters.
The editor honestly exposes MTU, TTI, upload and download capacity,
and congestion beside mKCP (`app.js:7363`, `7420`) and honestly seeds
defaults when mKCP is chosen (`app.js:7436`), but none of those fields
is labelled as the retransmission trigger, acknowledgement interval,
attempt limit, duplicate rule, or ordering rule, and no account states
how a parameter change changes retransmitted units, bytes, delay, or
goodput exclusion.

Packet-loss surfaces are the fourth dialect, loss beside the family.
Diagnostics honestly heads a packet-loss row (`index.html:3036`),
probe rows honestly publish received over sent beside loss percent
(`app.js:6856`), fleet and benchmark surfaces honestly dash loss when
no sample or completed row stands (`app.js:9171`, `10222`), and tunnel
vitals publish loss only above zero (`meshtabs.js:1669`), but loss is
not retransmission: no loss value states how many units were sent
again, recovered, duplicated, reordered, abandoned, or excluded from
goodput, and a zero or absent loss row cannot prove zero
retransmission.

Retry, BBR, and goodput copy are the fifth dialect, neighbouring
recovery claims. The panel uses retry widely for operations, honestly
says BBR keeps speed up on lossy links (`app.js:5817`;
`i18n-fa.js:2019`), and publishes a goodput cell whose derivation must
exclude retransmissions, but no surface declares whether a given
retry repeats an operation, a request, or a data unit, whether BBR
changed retransmission or only congestion behaviour, or which
retransmitted bytes were excluded from goodput beside the subject.

## 3. The retransmission contract

- **Retransmission must earn its authority.** Retransmission is
  presented as effective only at a strength that names a real,
  Backend-published identity, subject, source, destination, direction,
  path, protocol, trigger, original units, retransmitted units and
  bytes, attempts, acknowledgement rule, ordering, duplicate handling,
  window, samples, derivation, exclusions, unit, rounding, freshness,
  evidence gap, residual risk, and change rules, and a manager verdict
  records why that variant, rather than an engine label alone, a loss
  percentage alone, a retry control, a qualitative claim, an empty
  state, or direct labelling, carries the meaning. Presentation never
  creates a trigger, count, acknowledgement effect, or recovery claim,
  and never derives retransmission from one label, heading, badge, or
  loss value.

- **No silent upgrade or downgrade.** Retry is never dressed as packet
  retransmission, FEC or redundancy is never dressed as
  retransmission, loss is never dressed as recovery, zero loss is
  never dressed as zero retransmission, an unsupported protocol is
  never dressed as zero, a partial window is never dressed as
  complete, a legacy row is never dressed as a fresh account, a stale
  value is never dressed as current, and an anti-loss label is never
  dressed as measured prevention by adjacency. Presenting a resend
  capability as an observed count, silence as acknowledgement, a
  loading read as measured, a neighbour subject's account as this
  subject's account, and a copied value as current are forbidden.

- **One family, named variants.** Every retransmission variant is
  declared as one of: measured account (identity, subject, source,
  destination, direction, path, protocol, trigger, original units,
  retransmitted units and bytes, attempts, acknowledgement, ordering,
  duplicate handling, window, samples, derivation, exclusions, unit,
  and sampled-at named); measuring account (identity, subject,
  direction, protocol, samples so far, window so far, and completion
  rule named, never final by adjacency); zero account (attempted
  subject, direction, window, samples, original units, and why no unit
  was sent again named); partial account (covered and missing samples,
  directions, protocols, or window named); capability account
  (protocol mechanism, trigger, acknowledgement, attempt ceiling, and
  unmeasured boundary named, never an observed count); historical
  account (identity, sampled-at, age, subject, derivation, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the retransmission account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, direction,
  protocol, trigger, retransmitted units or their absence, window,
  samples, derivation, exclusions, unit, freshness, and change beside
  the subject.

- **Unmeasured, measuring, measured, zero, partial, failed, stale,
  unknown, loading, empty, blocked, legacy, and unsupported are
  distinct facts.** No account yet, an account in progress, a
  completed retransmission account, an attempted account sending no
  unit again, incomplete coverage, an account that failed, an old
  account, a question presently unanswerable, a read still in flight,
  no account loaded, an account prevented by a named blocker, a legacy
  row, and a protocol with no retransmission mechanism never share one
  dash, zero, badge, label, or sentence. A state that cannot be
  returned is named unreturned with its owner and next step, never
  rounded up to measured or zero.

- **Identity survives comparison.** One retransmission account keeps
  one declared identity, subject, source, destination, direction,
  path, protocol, trigger, original units, retransmitted units and
  bytes, attempts, acknowledgement, ordering, duplicate handling,
  window, samples, derivation, exclusions, unit, freshness, evidence
  gap, and change rule wherever it is compared. An engine card beside
  a loss row, a before-switch account beside an after-switch account,
  a capability claim beside a measured count, and a copied account
  beside the rendered account name whether they are one account
  continued, several accounts, or a remeasurement after new evidence,
  never a count whose direction, protocol, trigger, or window silently
  changed.

- **Trigger, denominator, and exclusions carry the account.** Every
  retransmission value names original units, retransmitted units and
  bytes, attempts per unit or their distribution, trigger, source,
  destination, direction, path, protocol, window, sample count,
  derivation, and what was excluded: original transmissions, FEC or
  redundancy, duplicates not caused by retransmission, control
  traffic, unacknowledged units still pending, abandoned units, and
  units outside the window. Unit declares units, bytes, or percent and
  its denominator; rounding and tie handling are published beside the
  value, never only in a formatter. A percent without its denominator
  and window is a claim, and an anti-loss label without its mechanism
  is not an account.

- **Absence is stated, never implied.** An unreported identity,
  subject, source, destination, direction, path, protocol, trigger,
  original-unit count, retransmitted count, attempt count,
  acknowledgement rule, ordering rule, duplicate rule, window, sample
  count, derivation, exclusion, unit, rounding, freshness, evidence
  gap, or change is named in words and never a bare dash, supplied
  zero, hidden denominator, absent row, swallowed read, or label that
  quietly absorbed the gap. Samples expected but none taken,
  directions expected but not measured, protocols expected but
  unsupported, and history expected but none recorded are part of the
  account, and the retry or remeasurement path is named without
  leaving a stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, direction, protocol, state, trigger,
  retransmitted units, window, samples, derivation, unit, freshness,
  and actions reachable, and dashboard, agent, topology, tunnel, core,
  and benchmark surfaces do not each invent a retransmission dialect.
  A surface with subject, direction, protocol, trigger, denominator,
  and window in words is never replaced by an engine label alone on
  one surface, loss alone on a second, and absence on a third without
  a verdict recording why.

- **Change is a new account.** A remeasurement, subject change,
  direction change, path change, protocol change, trigger change,
  attempt-limit change, acknowledgement change, ordering or duplicate
  rule change, sample or window change, derivation change, exclusion
  change, unit change, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-verification works. A manual
  measure control, where one exists, is named as manual, names its
  subject, direction, path, protocol, samples, and traffic consequence
  before it runs, and never silently spends a confirmation window,
  starts a switch, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Retransmission state, subject,
  direction, protocol, trigger, denominator, window, sample,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries retransmission meaning in one language only, and resend,
  anti-loss, retry, duplicate, and loss wording is reconciled through
  that one system. Technical values, method and engine names,
  addresses, units, and timestamps inside FA sentences are isolated
  with `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  retransmission-bearing subject names its subject, source,
  destination, direction, path, protocol, state, trigger,
  retransmitted units, window, samples, derivation, unit, and
  freshness in words and never by colour, glyph, numeral, label, or
  bold weight alone, and any action inside or beside a
  retransmission-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No retransmission option,
  subject, direction, protocol, derivation explanation, retry path, or
  rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A retransmission-bearing
  subject wraps with its surface without clipping subject, source,
  destination, direction, path, protocol, trigger, original units,
  retransmitted units and bytes, attempts, acknowledgement, ordering,
  duplicate handling, window, samples, derivation, exclusions, unit,
  rounding, freshness, evidence gap, change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a retransmission-bearing
  word still updates in words without moving content or implying
  recovery that is not published.

## 4. Proposal gate

Every retransmission change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an engine label
alone, a loss percentage alone, a retry control, a qualitative claim,
an empty state, or direct labelling cannot carry the meaning as well;
the retransmission identity, subject, source, destination, direction,
path, protocol, trigger, original units, retransmitted units and
bytes, attempts, acknowledgement, ordering, duplicate handling,
window, samples, derivation, exclusions, unit, rounding, freshness,
evidence gap, residual risk, change, and retransmission semantics as
published by Backend, including what happens on partial coverage,
failed measurement, zero retransmission, unsupported protocol, stale
evidence, open-ended exposure, switch, rollback, and re-verification
and when the state takes effect; the variant and its presentation
pattern and unmeasured/measuring/measured/zero/partial/failed/stale/
unknown/loading/empty/blocked/legacy/unsupported rule; the surfaces
and sections affected; the retransmission and call-site count counted
on merged `dev` before the change, script-injected markup included;
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing retransmission to fake a declared
account, hide an unmeasured direction, overwrite an account silently,
spend a confirmation window silently, declare recovery without its
evidence path, or carry state is forbidden. No data, state, rule, or
effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Retransmission proof, every change

Proof is per surface, never per retransmission state in isolation, in
FA and EN, light and dark.

- Every retransmission state actually takes effect with its declared
  variant and semantics: the declared subject, source, destination,
  direction, path, protocol, trigger, original units, retransmitted
  units and bytes, attempts, acknowledgement, ordering, duplicate
  handling, window, samples, derivation, exclusions, unit, rounding,
  and freshness are present at that call site, verified in the
  rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject,
  direction, protocol, unmeasured, measuring, measured, zero, partial,
  failed, stale, unknown, loading, empty, blocked, legacy, unsupported,
  and current read in words, and empty, loading, and failed states are
  named, never an exact numeral, a bare dash, a bare question mark, a
  supplied zero, a hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  history value, a history value beside a fresh account, every sample
  completed, exactly one sample missing, exactly one direction
  unmeasured, original units with zero retransmission, exactly one
  retransmitted unit, one unit at its attempt ceiling, one unit
  abandoned after the ceiling, a duplicate received after
  acknowledgement, an out-of-order recovery beside an in-order
  recovery, a value at its rounding bound, one unit below the bound, a
  partial window beside a complete window, a failed measurement beside
  a completed account, a stale account beside the previous account,
  loss beside retransmission, FEC beside retransmission, retry beside
  retransmission, goodput beside the retransmitted bytes it excluded,
  a capability claim beside a measured count, an unsupported protocol
  beside a supported protocol, a copied account beside the rendered
  account, samples expected but none taken, a subject added while
  retransmission measures, monitoring off beside a measured subject, a
  manual measurement beside automatic measurement, a browser fallback
  beside a server value, an alert already open for a measured subject,
  and across a remeasurement render the declared state, verdict, and
  label, a retransmission claim follows exactly the declared rule, a
  partial account names every missing sample or direction,
  confirmation expiry rolls back in words, a failed read names which
  part of the account still stands, and one retransmission account
  keeps one retransmission record wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject, source, destination,
  direction, path, protocol, trigger, original units, retransmitted
  units and bytes, attempts, acknowledgement, ordering, duplicate
  handling, window, samples, derivation, exclusions, unit, rounding,
  freshness, evidence gap, change, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and actions keep the
  32/44 floors.

- Subject identity and state read from words beside the
  retransmission state; removing colour, badge, numeral, label, and
  bold styling loses no information.

- Focus preserves update and re-render; retransmission controls are
  reachable by keyboard with effect announced, a destructive removal
  confirms with focus on Cancel, and a retransmission change never
  strands focus or removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, retransmission-bearing
  updates still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never retransmission acceptance, and code reading alone never passes
an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the retransmission
   call sites counted on merged `dev`, script literals and injected
   markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared retransmission
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its own
   sections. Variant, semantics, effect, and parity change together,
   never the surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans;
   retransmission never silently shrinks, and a removed dialect needs
   scripted proof of no remaining references on the merged tree,
   including dynamically built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same retransmission accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Retransmission state and
  empty text follow the same rule; no retransmission or state word is
  baked into markup in one language only, and existing resend,
  anti-loss, retry, duplicate, and loss wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections.
  Retransmission for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No retransmission change waives either
  gate; a destructive action beside a retransmission-bearing surface
  still confirms with focus on Cancel, and a busy action still
  announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no retransmission label calls an account
  fresh, stale, online, or offline from an invented comparison, and no
  bulk-selection retransmission pattern is introduced under D1.
  `aria-keyshortcuts` is not invented for a manual retransmission
  control; any shortcut follows its own governed process.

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
retransmission score. A retransmission change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
source, destination, direction, path, protocol, trigger, original
units, retransmitted units and bytes, attempts, acknowledgement,
ordering, duplicate handling, window, samples, derivation, exclusions,
unit, rounding, freshness, evidence gap, residual risk, change, and
identity in words, C4 retransmission state, consequence, and named
states stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and direction and identity,
retransmission state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries KCP-resend, ARQ-anti-loss, mKCP-parameter, packet-loss, and
retry/BBR/goodput dialects with no declared identity, subject, source,
destination, direction, path, protocol, trigger, original units,
retransmitted units and bytes, attempts, acknowledgement, ordering,
duplicate handling, window, samples, derivation, exclusions, unit,
rounding, freshness, evidence gap, or residual risk, a capability
claim shared with an observed count, an anti-loss claim carried only
by a label, loss and retry beside the retransmission family, and
goodput exclusion with no retransmitted-byte account, with unmeasured,
measuring, measured, zero, partial, failed, stale, unknown, loading,
empty, blocked, legacy, and unsupported collapsed into labels,
numerals, dashes, absence, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RTM1 | Manager verdict adopting this retransmission process | Manager, UI/UX |
| RTM2 | One retransmission family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RTM3 | Identity, subject, source, destination, direction, path, protocol, trigger, original units, retransmitted units and bytes, attempts, acknowledgement, ordering, duplicate handling, window, samples, derivation, exclusions, unit, rounding, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| RTM4 | Subject identity and retransmission in words beside the retransmission-bearing form, never a bare engine label, loss value, or shared label | Frontend #1, QA |
| RTM5 | Unmeasured, measuring, measured, zero, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported retransmission states named | Frontend #2, Backend |
| RTM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RTM7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| RTM8 | Retransmission labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RTM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RTM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next retransmission, goodput, benchmark,
diagnostics, ping, packet-loss, latency, jitter, speed, rate,
throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike,
alert, watchdog, schedule, failover, fallback, retry, escalation,
on-call, backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so variant,
subject, source, destination, direction, path, protocol, trigger,
original units, retransmitted units and bytes, attempts,
acknowledgement, ordering, duplicate handling, window, samples,
derivation, exclusions, unit, rounding, freshness, evidence gap, and
change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
