# Handover process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (handover presentation,
naming, variants, identity/subject/outgoing/incoming/scope/
reason/effective-time/overlap/gap/pending-items/acceptance/
refusal/escalation/consequence/residual/refusal presentation,
keyboard and touch behaviour, and visual acceptance). Scope:
the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
handover itself: the published, governed transfer of watch,
duty, or responsibility for a named subject from a named
outgoing holder to a named incoming holder — with a published
identity, subject, outgoing holder, incoming holder, scope,
reason, effective time, overlap or gap, pending items and
open alerts carried across, state snapshot and its freshness,
acceptance by the incoming holder, what happens if acceptance
is refused or never arrives, escalation and its deadline,
what is excluded and why, evidence gaps, the clock and source,
residual risk, and how the handover closes, is reversed, or
is superseded. It is distinct from a watcher, the actor
assigned to keep watch; from an observer, an actor that merely
observes without a duty to act; from monitored, the subject's
condition of being watched; from not monitored, the published
absence of that watch; from a shift or rota, a schedule that
may name nobody currently on duty; from on-call, an
availability promise that is not yet a transfer; from a
successor or predecessor, a party named before or after the
transfer rather than the transfer itself; from transfer of
traffic, data, or a file, which moves bytes and no duty; from
delegation, granting authority while the grantor remains
accountable; from assignment, naming a holder without an
outgoing holder relinquishing anything; from acknowledgement,
one party confirming receipt of one item; from consent,
permission given by a party to an act; from escalation,
passing a matter upward rather than across; from failover or
fallback, a system switching path or provider; from unknown,
a question the handover was expected to answer but presently
cannot; from healthy, degraded, down, offline, disabled,
revoked, and not installed, subject states a handover must
never imitate; from loading, failed, empty, and stale reads;
from no data, no samples, and unreported, missing inputs that
may or may not mean a holder is listening; from a dash, zero,
blank, or hidden row, renderings that state no holder; and
from threshold crossing, spike, alert, last-seen age, loss,
jitter, and flapping, none of which by itself proves duty
moved from one named holder to another. Handover governs the
transfer itself: identity, subject, outgoing, incoming, scope,
reason, effective time, overlap, gap, pending items,
acceptance, refusal, escalation, consequence, exclusions,
evidence gaps, residual risk, and closure. A new name beside a
subject was not necessarily a governed handover, an Active or
Healthy label was not necessarily acceptance by an incoming
holder, no open alerts was not necessarily a completed
transfer, an open alert was not necessarily proof the outgoing
holder is still accountable, a described rota was not a
handover that took effect, a traffic transfer was not a duty
transfer, a delegated handler was not a delegated duty, an
acknowledged cleanup was not an accepted watch, and silence,
delay, repeated attempts, or an unverified override never
prove a handover happened, completed, or was accepted by
themselves; that judgement is published, never assumed, and a
handover is never dressed as healthy alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no
surface, implements nothing, declares no handover, and claims
no sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Handover presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared handover treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Handover identity, subject, outgoing, incoming, scope, reason, effective time, overlap, gap, pending items, acceptance, refusal, escalation, consequence, exclusions, evidence gaps, residual risk, closure, and handover eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a handover state on its own say-so, and no
owner treats another owner's silence as proof duty moved or
stayed. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, subject,
outgoing, incoming, scope, reason, effective time, overlap,
gap, pending items, acceptance, refusal, escalation,
consequence, exclusions, residual, and closure rules; UI/UX
states how handover, pending acceptance, refused, unknown,
loading, failed, empty, stale, and completed are presented,
named, and reached. Neither may invent the other's half:
handover presentation never states an outgoing holder,
incoming holder, effective time, acceptance, or gap Backend
did not publish, and no surface presents an Active label, a
Healthy label, an empty result, or a stale value as a
completed handover in a way another surface contradicts. A
secret beside a handover-bearing surface is never handover
text, and no credential, token, or private key is ever
rendered to prove who holds duty.

## 2. Handover on merged `dev` today

No handover component ships, and who holds duty is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked on
merged `dev`, `handover`, `hand-over`, `hand over`,
`takeover`, `take over`, `on-call`, `oncall`, `duty`,
`successor`, `predecessor`, `relinquish`, `assume`,
`responsib`, and `forced-colors` appear zero times, while
`watchdog` appears 63 times, `observer` 10, `monitor` 25,
`owner` 38, `assign` 32, `accept` 27, `pending` 68,
`unknown` 153, `healthy` 102, `degraded` 63, `offline` 82,
`disabled` 448, `stale` 36, `loading` 108, and `failed` 301.
The near words that do appear mean something else: `transfer`
twice, both traffic totals (`i18n-fa.js:325`, `2156`);
`delegate` three times, all DOM event plumbing
(`topology.js:504`, `3093`, `index.html:4041`); `acknowledg`
three times, all benchmark cleanup acknowledgement
(`app.js:1022`, `index.html:3109`, FA at `i18n-fa.js:3811`);
`shift` is the keyboard modifier and array operation, never a
duty period; and `rota` occurs only inside `rotate`. Whether
a quiet surface means duty was handed over and accepted, the
outgoing holder simply stopped, a read failed, or nothing was
reported is carried by adjacency and a local label, and no
surface names identity, subject, outgoing, incoming, scope,
reason, effective time, overlap, gap, pending items,
acceptance, refusal, escalation, consequence, exclusions,
evidence gaps, residual risk, and closure together beside the
subject.

The watchdog is the first dialect, a watching system
described and switched in full and its holder, successor, and
transfer left unstated. FA copy honestly renders it as نگهبان
(`i18n-fa.js:203`, `551`, `1516-1517`) and one benchmark hint
honestly says «زیر نظرش داشته باشید» — keep an eye on it
(`i18n-fa.js:2009`) — without naming who keeps that eye, for
how long, or who takes over. A hint honestly says GRE ping
and the FRP service are monitored every minute, with Telegram
alerts and optional auto-restart after consecutive failures
(`app.js:926`, FA at `i18n-fa.js:553`); the status card
honestly reads Active or Disabled with an Enable or Disable
toggle (`app.js:7646-7652`), Online or Offline beside it
(`app.js:7658-7661`), consecutive fails against a threshold
(`app.js:7667`), a last check or Never (`app.js:7669`), an
auto-restart switch (`app.js:7671-7676`), an event log
(`app.js:7807-7822`), and a toggle that honestly toasts
enabled or disabled (`app.js:7830-7835`). Yet no surface names
an outgoing or incoming holder, an effective time, an overlap
or gap while the switch changes hands, the pending failures
carried across, or acceptance by whoever now holds the watch,
so an enabled watchdog reads as duty safely held and a
capability reads as a completed handover. Those local
renderings are existing presentation, never a handover rule
invented here; holder, effective time, and acceptance remain
Backend facts.

Monitor labels and the alert summary are the second dialect,
coverage named in aggregate and its transfer left implied. FA
copy honestly names a Node Health Monitor (`i18n-fa.js:746`),
a Config Monitor (`i18n-fa.js:901`), and a
monitoring-and-traffic section (`i18n-fa.js:3509`), and server
copy honestly says foreign servers are added to monitor
latency and auto-failover (`i18n-fa.js:1824`). Alerts that
cannot load honestly read Unknown rather than Healthy
(`app.js:12370`, `app.js:12386`), monitoring off with no open
alerts honestly reads Not monitored with "Alert monitoring is
off" beside it (`app.js:12379`, `app.js:12386-12387`),
monitoring on with no open alerts honestly reads Healthy with
"No open alerts" (`app.js:12380`, `app.js:12387`), and FA copy
honestly renders the pair in one dictionary
(`i18n-fa.js:4-5`). Yet no surface names who handed the watch
to whom, when it took effect, which open alerts and pending
items crossed with it, whether the incoming holder accepted,
or what covers the gap if nobody did, and the off state is
shown only when no alert is open, so an open Warning or
Critical can mask that the holder has since changed or gone;
a named monitor reads as a completed transfer and an
unaccepted subject is invisible inside a watched section.

Owner naming is the third dialect, a holder named for a
resource and the transfer of that holding never stated. A
port conflict honestly names its owner and suggests a free
port (`app.js:6967`, FA at `i18n-fa.js:2841`), conflict rows
honestly render port and owner together (`app.js:7458`,
`7491`, `7495`), a certificate honestly renews by its owner
(`app.js:8066`), ownership errors honestly render as alerts
beside receipts (`app.js:10234`), and observed ports honestly
carry an owner key (`mesh.js:1940`). Yet no surface names a
previous owner, a next owner, an effective time, acceptance
by the new owner, or the pending conflicts carried across, so
a named owner reads as a settled holding and a changed owner
is indistinguishable from the original one.

Acknowledgement and consent are the fourth dialect, receipt
confirmed for one act and duty acceptance never stated.
Active benchmark measurement honestly requires consent from
both endpoints and cleanup honestly must be acknowledged
separately by each (`app.js:1022`, `index.html:3109`, FA at
`i18n-fa.js:3811`). Yet no surface separates acknowledging
one cleanup from accepting an ongoing watch, names what
pending items the acknowledgement covered, or states what
happens when one side never acknowledges, so a confirmed
receipt reads as an accepted handover and silence reads as
either refusal or completion depending on the surface.

## 3. The handover contract

- **Handover must earn its authority.** A handover is
  presented as effective only at a strength that names a
  real, Backend-published identity, subject, outgoing holder,
  incoming holder, scope, reason, effective time, overlap or
  gap, pending items, acceptance, refusal path, escalation,
  consequence, exclusions, evidence gaps, residual risk, and
  closure rules, and a manager verdict records why that
  variant, rather than an Active label, a Healthy label, an
  empty state, or direct labelling, carries the meaning.
  Handover presentation never creates a holder, effective
  time, acceptance, overlap, gap, consequence, exclusion, or
  eligibility Backend did not publish, never declares duty
  transferred from one label, silence, delay, or repeated
  attempts, never extends one account to a neighbouring
  connection, session, cache entry, engine, or record, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a silent push or
  refresh alone. Presenting an aggregate as a completed
  handover, no open alerts as its acceptance account, silence
  as acceptance, a loading account as already handed over, no
  record as zero or full coverage, and a handed-over subject
  as healthy are forbidden.
- **One family, named variants, declared semantics.**
  Handover is exactly one of: agent handover (published
  transfer of watch over a named agent, with outgoing,
  incoming, pending items, and refusal consequences, revoked
  permanent refusal declared apart); tunnel handover
  (published transfer over a named tunnel or topology link,
  with forwarding, degraded, down, and disabled declared
  apart); credential handover (published transfer over a
  named credential path, with effective time, acceptance, and
  refusal consequences, the secret itself never rendered);
  engine handover (published transfer over a named engine,
  core, or service, with unread-page and not-installed
  declared apart); panel handover (published transfer over
  the panel's own function, expected restart pause declared
  apart from an unaccepted gap); record handover (published
  transfer over a named record or subject, with evidence
  gaps and refusal consequences); or no handover, declared as
  such (duty stays with the named holder, or nobody holds it,
  in words). Each variant states its subject, outgoing,
  incoming, scope, effective time, overlap or gap, pending
  items, acceptance, consequence, and closure in the same
  declaration and is never a second badge, count, or refresh
  button in handover clothing.
- **Handover, pending acceptance, refused, unknown, loading,
  failed, empty, and stale are eight facts.** Duty
  transferred and accepted, duty offered and not yet
  accepted, acceptance refused, a question presently
  unanswerable, a read still in flight, a read that ended in
  error, a successful read that found nothing, and an old
  answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or
  absence. Planned, unplanned, excluded, partial, total,
  open-ended, queued, waiting, remaining, recurred,
  superseded, expired, closed, shared, unreported, and
  unread are distinct further facts, handover is never
  dressed as safe or as healthy without the published rule,
  and handover never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open when duty moved.
- **One subject, one handover rule.** The same subject keeps
  one declared outgoing, incoming, scope, effective time,
  overlap or gap, pending-items, acceptance, consequence, and
  exclusion rule on card, table, chart, list, tooltip, and
  copied report, or the difference is a declared variant with
  its rule named in words where the values are compared. A
  handover aggregate beside a subject judged not handed over,
  an acceptance path beside the subject it later bounds never
  named, an Active label beside its subject, and a subject
  named on one surface and reversed on another are forbidden
  without that declaration; `title` alone is never the
  handover account.
- **Handover is a Backend fact, and says so.** A subject,
  outgoing, incoming, scope, effective time, overlap, gap,
  and acceptance run on the exact Backend-published clock,
  samples, and criteria, never on a browser timer, a string
  comparison of loaded reports, a source enum the browser
  maps to a friendlier word, or an unaccepted offer, and the
  surface names that basis — and what backing up, restoring,
  rolling back, reconnecting, starting, cancelling, purging,
  or deleting the subject does to later duty — in words where
  a handover label could appear to contradict the evidence.
  Holders, effective times, scopes, overlaps, gaps,
  consequences, acceptance deadlines, and exclusions are
  Backend facts and are never decided by a browser percent, a
  list length, a chart rescale, or a refresh habit.
- **Handover, loading, and failed are three states.** An
  unreported subject, outgoing, incoming, scope, effective
  time, pending item, acceptance, consequence, exclusion, or
  evidence is named in words and never a bare dash, a hidden
  hint, an empty plan, a holder the browser supplies, or a
  silently swallowed fetch; a failed handover read names the
  failure, which part of the account still stands, and the
  retry, and never leaves a stale verdict dressed as current.
  State text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with subject, holders,
  and refusal consequences reachable, tunnel surface with
  subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-
  installed declared, panel surface with expected and
  measured declared apart, or record surface with subject,
  evidence gap, and refusal reachable — with its keyboard
  model stated once; the same subject never has a completed
  handover on one surface, merely stale on another, and
  absent on a third without a verdict recording why. Acting
  on a handover state states whether it offers, accepts,
  refuses, queues, bounds, closes, or deletes, what evidence
  it re-reads, and what stop and rollback do to the account,
  before the operator commits; a destructive refusal or
  closure confirms with focus on Cancel and names the
  subject it keeps out.
- **Handover is a promise kept in words.** A subject,
  outgoing, incoming, scope, effective time, overlap, gap,
  pending-items, acceptance, consequence, or exclusion rule
  is never changed without the old and new rules both named
  in words before the change; a partial handover names which
  subjects moved and which did not, an empty or invalid
  handover field is refused in words, never parsed as no
  subject, full coverage, accepted, or a default, and a
  refused, failed, or closed handover account is a named
  state, never a silent absence. A declared handover state
  is part of the value: card, table, chart, list, and copied
  report carry one subject under one declared handover rule,
  and handover presentation never turns a pending-acceptance
  account into a verdict or a pending confirmation into a
  declared account.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, outgoing, incoming,
  scope, effective time, overlap or gap, pending items,
  acceptance, consequence, and state; agent handover names
  its subject and holders, tunnel handover its subject and
  forwarding-versus-degraded-versus-down-versus-disabled
  apart, credential handover its subject and former scope
  apart, engine handover its subject and
  unread-versus-not-installed apart, panel handover its
  expected and measured apart, record handover its subject
  and evidence gap, and a secret beside a handover-bearing
  surface is never handover text. Handover is never
  auto-corrected by a decision; forcing a handover
  declaration, refusal, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Handover text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes and literal state colours are closed. Handover,
  pending acceptance, refused, unknown, loading, failed,
  empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical handover values stay one token
  isolated in `<bdi>` under Q4, subject and holder words stay
  with them, and no mirroring reverses subject and scope,
  giver and receiver, outgoing and incoming, before and
  after, start and end, Iran and foreign, inside and outside
  the tunnel, or download and upload. Fixed agent order under
  D4 is never re-sorted by a handover state.
- **Handover keeps its identity and actions.** Each
  handover-bearing subject or verdict names its subject in
  words, its outgoing, incoming, scope, effective time,
  overlap or gap, pending items, acceptance, and consequence
  are stated beside it and never by colour or glyph alone,
  and any action inside or beside a handover-bearing surface
  is a real control keeping the 32px fine-pointer and 44px
  touch floors. No handover option, subject, scope, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A handover-bearing
  subject wraps with its surface without clipping subject,
  outgoing, incoming, scope, effective time, overlap, gap,
  pending items, acceptance, consequence, closure, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating handover surface
  is a named variant with a keyboard-reachable path to the
  full declaration, never an omitted row alone. In
  forced-colors, handover identity and state survive in
  system colours and words; under reduced-motion, a
  handover-bearing word still updates in words without moving
  content or implying an account that has not been accepted.

## 4. Proposal gate

Every handover change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an Active
label, a Healthy label, a handover account, an empty state, or
direct labelling cannot carry the meaning as well; the
handover identity, subject, outgoing, incoming, scope, reason,
effective time, overlap, gap, pending items, acceptance,
refusal, escalation, consequence, exclusions, evidence gaps,
residual risk, closure, and coverage semantics as published by
Backend, including what happens on loss, pending, partial
handover, refusal, open-ended exposure, rollback, and
re-verification and when the handover state takes effect; the
variant and its presentation pattern and
handover/pending-acceptance/refused/unknown/loading/failed/
empty/stale/closed rule; the surfaces and sections affected;
the handover and call-site denominator counted on merged `dev`
before the change, script-injected markup included; handover
wording in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accepted.
Repurposing handover to fake a declared account, hide an
outcome, overwrite an account silently, spend a confirmation
window silently, declare a value without its acceptance path,
or carry state is forbidden. No data, state, rule, or effect
is invented here; an unreturned handover account stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Handover proof, every change

Proof is per surface, never per handover state in isolation,
in FA and EN, light and dark.

- Every handover state actually takes effect with its
  declared variant and semantics: the declared subject,
  outgoing, incoming, scope, effective time, overlap or gap,
  pending items, acceptance, and consequence are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The handover state is announced with its subject and state;
  subject, outgoing, incoming, pending acceptance, refused,
  unknown, loading, failed, empty, stale, and completed read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects handed
  over, at the scope edge, at the effective-time edge, at the
  overlap edge, at the gap edge, planned, unplanned,
  excluded, unread, no samples, acceptance refused,
  acceptance never arriving, an alert already open when duty
  moves, and across a recurrence render the declared state,
  verdict, and label, a handover claim follows exactly the
  declared rule, a partial handover names every subject's
  outcome, confirmation expiry rolls back in words, a failed
  read names which part of the account still stands, and one
  subject keeps one handover rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  outgoing/incoming, start/end, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, outgoing,
  incoming, scope, effective time, overlap, gap, pending
  item, acceptance, consequence, closure, or action control
  is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  handover state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; handover controls are
  reachable by keyboard with effect announced, a destructive
  handover action or closure confirms with focus on Cancel,
  and a handover change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  handover-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned
with its owner and next step, never rounded up to a pass.
Green CI alone is never handover acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared handover
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and
   parity change together, never the surface now and parity
   later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans;
   the denominator never silently shrinks, and a removed
   dialect needs scripted proof of no consumption on the
   merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Handover state and empty text follow the same rule; no
  handover or state word is baked into markup in one language
  only, and the existing FA rendering of the not-monitored
  label is reconciled through that one system, never by a new
  synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A handover for a
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No handover change waives either gate; a
  destructive action beside a handover-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no handover label
  calls a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection handover pattern
  is introduced under D1.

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

Unlike denominators are never added, averaged, or turned into
one handover score. A handover change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, subject, outgoing, incoming, scope, reason,
effective time, overlap, gap, pending items, acceptance,
refusal, escalation, consequence, exclusions, evidence gaps,
residual risk, closure, and identity in words, C4 handover
state, outcome, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, subject and scope and
identity, handover state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries watchdog, monitor-label, owner-naming, and
acknowledgement dialects with no declared identity, subject,
outgoing, incoming, scope, reason, effective time, overlap,
gap, pending items, acceptance, refusal, escalation,
consequence, exclusions, evidence gaps, or residual risk, a
handover word that never appears while Healthy implies duty
safely held, an off state masked by an already-open alert, a
named owner with no previous or next holder, and an
acknowledged cleanup that reads as an accepted watch, with
handover, loading, and failed collapsed into dashes, absence,
unknown parties, or swallowed reads and no forced-colors
layer, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| HND1 | Manager verdict adopting this handover process | Manager, UI/UX |
| HND2 | One handover family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HND3 | Identity, subject, outgoing, incoming, scope, reason, effective time, overlap, gap, pending items, acceptance, refusal, escalation, consequence, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| HND4 | Subject identity, scope, and holders in words beside the handover-bearing form, never a bare number or badge | Frontend #1, QA |
| HND5 | Handover, pending-acceptance, refused, loading, and failed handover states named | Frontend #2, Backend |
| HND6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HND7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| HND8 | Handover labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HND9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HND10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next alert-summary, watchdog,
monitor-label, watcher, observer, owner-naming, acknowledgement,
agent-state, tunnel-state, certificate, alerting, fallback,
failover, repair, restore, rollback, backup, update,
credential, engine-purge, resilience, reliability,
availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, subject, outgoing, incoming,
scope, effective time, overlap, gap, pending items,
acceptance, consequence, and exclusions apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
