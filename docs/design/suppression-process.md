# Suppression process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (suppression presentation, naming,
variants, identity/trigger-or-rule/subject/scope/authority/reason/
suppressed-action/still-dispatching/window/withheld-count/
release-path/evidence-gap/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs suppression itself: one
published, governed act and resulting state in which a named
action, alert, or notification for a named subject is withheld
under named conditions for a named window — for example repeat
down alerts for one tunnel withheld during a named maintenance
window, a watchdog restart withheld while a named condition
holds, or duplicate degraded notices withheld for one link. It
carries a published identity, the trigger or rule identity,
subject, scope, suppression authority and actor, reason, the
action or notification withheld, what still dispatches,
suppressed-at time, effective window and expiry, conditions,
withheld count and last-withheld time with their evidence,
exclusions, the release path, the re-suppression rule, evidence
gaps, the clock and source, residual risk, and how the
suppression is released, expires, is superseded, or closes. It is
distinct from disarming, readiness withdrawn rather than dispatch
withheld while the rule stays armed; from arming or rearming,
readiness restored rather than an outcome withheld; from a
trigger, the standing rule rather than the withholding of its
outcome; from a firing, one occurrence dispatched rather than
one withheld; from cooldown, debounce, hysteresis, and flapping
guards, timing mechanics rather than a governed withholding with
authority and reason; from dedupe, duplicates collapsed rather
than a named outcome withheld; from snooze, mute, dismiss, and
acknowledgement, a message put aside, quieted, removed, or
confirmed seen rather than future dispatch governed; from
disabling a feature, a capability switched off rather than one
named outcome withheld; from not monitored, observation absent
rather than dispatch withheld; from a schedule, a time arriving
rather than a condition withholding; from permission or consent,
who may act rather than whether an outcome is withheld; from a
threshold field, a value rather than a withholding; from muted
styling, visual de-emphasis rather than governed suppression;
from unknown, a question the suppression state was expected to
answer but presently cannot; from healthy, degraded, down,
offline, disabled, revoked, and not installed, subject states
suppression must never imitate; from loading, failed, empty, and
stale reads; from no data, no samples, and unreported, missing
inputs that may or may not mean anything is suppressed; and from
a dash, zero, blank, or hidden row, renderings that state no
withholding. Suppression presentation governs withholding
itself: identity, trigger or rule, subject, scope, authority,
reason, suppressed action, what still dispatches, window,
withheld count, release path, exclusions, evidence gaps,
residual risk, and closure. A minimum-gap field was not a
governed suppression, a dismissed toast was not proof future
alerts are withheld, muted styling was not suppression, no open
alerts was not necessarily nothing suppressed, an open alert was
not necessarily proof nothing is suppressed, a name beside a
subject was not necessarily a suppression, and silence, delay,
repeated attempts, or an unverified override never prove an
outcome is suppressed, released, expired, or superseded by
themselves; that judgement is published, never assumed, and
suppression is never dressed as healthy alone, unknown alone,
degraded alone, down alone, offline alone, disabled alone,
loading alone, failed alone, empty alone, stale alone, zero
alone, a prediction, recovery, or a cure. It changes no surface,
implements nothing, declares no suppression, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Suppression presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared suppression treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Suppression identity, trigger or rule identity, subject, scope, authority, reason, suppressed action, what still dispatches, window, withheld count, release path, re-suppression rule, exclusions, evidence gaps, residual risk, closure, and suppression eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a suppression on its own say-so, and no owner
treats another owner's silence as proof an outcome is suppressed
or released. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly
expands scope. Backend publishes the identity, trigger or rule,
subject, scope, authority, reason, suppressed action, what still
dispatches, window, withheld count, release, re-suppression,
exclusions, evidence gaps, residual, and closure rules; UI/UX
states how suppressed, released, suppression-failed, expired,
superseded, unknown, loading, failed, empty, and stale are
presented, named, and reached. Neither may invent the other's
half: suppression presentation never states a window, reason,
withheld count, or release rule Backend did not publish, and no
surface presents a minimum-gap field, a dismissed toast, muted
styling, or an empty alert list as a governed suppression in a
way another surface contradicts. A secret beside a
suppression-bearing surface is never suppression text, and no
credential, token, private key, or webhook secret is ever
rendered to prove an outcome is suppressed.

## 2. Suppression on merged `dev` today

No suppression component ships, and whether an outcome was
withheld by a governed suppression, held back by a timing guard,
collapsed as a duplicate, dismissed by hand, or simply never
occurred is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `suppression` and `suppressed` appear
zero times, `suppress` appears 7 times but only in a
high-contrast shadow comment (`base.css:91`) and the vendored
terminal bundle, `snooze`, `silence`, `silenced`, `cooldown`,
`firing`, `forced-colors`, `aria-keyshortcuts`, `escalat`,
`responder`, and `on-call` appear zero times, while `muted`
appears 99, `dismiss` 12, `acknowledg` 3, `dedupe` 3, `debounce`
19, `hysteresis` 1, `flapping` 2, `alert` 212, `watchdog` 63,
`trigger` 50, and `threshold` 17. The near words that do appear
mean something else: `muted` is a colour class, `dismiss` removes
a message already shown, and a guard value is never a published
withholding with its authority and reason. Whether a quiet
surface means an outcome suppressed, a condition unmet, a guard
still running, an alert delivered and dismissed, or nothing
reported is carried by adjacency and a local label, and no
surface names identity, trigger or rule, subject, scope,
authority, reason, suppressed action, what still dispatches,
window, withheld count, release path, exclusions, evidence
gaps, residual risk, and closure together beside the subject.

The external-alerts minimum gap is the first dialect, withholding
claimed in full for a timer and no suppression stated at all.
Copy honestly says only state changes are sent, never every
refresh, with a minimum gap per link so a flapping tunnel cannot
spam, and the first reading after a restart is only a baseline
(`index.html:3328`), the gap honestly defaults to 120 seconds
between alerts per link (`index.html:3333`), and FA honestly
renders the same account (`i18n-fa.js:769`). Yet no surface
names which alerts were withheld, how many, for which subject
under whose authority, for what reason, until when, what still
dispatches inside the gap, or how the withholding is released
early, so a rate guard reads as the whole suppression vocabulary
and a governed withholding has no word of its own. Those local
renderings are existing presentation, never a suppression record
invented here; authority, window, and release remain Backend
facts.

Toast and onboarding dismissal are the second dialect, a message
removed in full and future dispatch left unstated. A toast
honestly dismisses at once from its × control and on its life
timer (`app.js:52-61`), FA honestly renders Dismiss
(`i18n-fa.js:218`), and an onboarding card honestly stays hidden
once dismissed (`app.js:9370-9372`). Yet no surface names
whether the next alert for the same subject will dispatch, be
withheld, or repeat, under whose authority, or for how long, so
removing what was shown reads as governing what will be sent and
a dismissed warning can hide a still-open condition behind a
quiet surface.

Muted styling is the third dialect, de-emphasis claimed in full
and withholding left implied. Muted labels honestly grey
secondary text across surfaces (`quantum-mesh.css:219`,
`tokens.css:223`), untested values honestly gain an `is-muted`
chip rather than a false reading (`app.js:8357-8397`), and FA/EN
surfaces honestly keep muted hints beside real values. Yet no
surface names a suppressed action, subject scope, authority,
reason, window, or withheld count, so a grey rendering reads as
proof an outcome is governed away and a value merely de-emphasised
is indistinguishable from one deliberately withheld.

Watchdog thresholds and the healthy summary are the fourth
dialect, silence merged with health and what was withheld left
unstated. A hint honestly says GRE ping and the FRP service are
monitored every minute, with Telegram alerts and optional
auto-restart after consecutive failures (`app.js:926`), a counter
honestly shows consecutive fails against its threshold with the
last check (`app.js:7667-7669`, `index.html:2796-2798`), overall
health honestly reads Healthy with No open alerts when none are
open (`app.js:12379-12389`), and a tunnel honestly reads
Everything checks out when no findings stand (`app.js:8293`).
Yet no surface separates an alert withheld by suppression from a
condition never met, names a withheld count or last-withheld
time, or says whether a restart was withheld while its alert
dispatched, so silence reads as health and one summary reads as
every suppression account at once.

## 3. The suppression contract

- **Suppression must earn its authority.** A suppression is
  presented as effective only at a strength that names a real,
  Backend-published identity, trigger or rule identity, subject,
  scope, authority, reason, suppressed action, what still
  dispatches, window, withheld count, release path,
  re-suppression rule, exclusions, evidence gaps, residual risk,
  and closure rules, and a manager verdict records why that
  variant, rather than a minimum-gap field, a dismissed toast,
  muted styling, an empty state, or direct labelling, carries
  the meaning. Suppression presentation never creates a window,
  reason, withheld count, or release rule Backend did not
  publish, never declares withholding from one gap field, toast,
  silence, delay, or repeated attempts, never extends one
  suppression account to a neighbouring connection, session,
  cache entry, engine, or record, never substitutes for a
  heading, caption, or empty state, and operational status is
  never carried by a silent push or refresh alone. Presenting an
  aggregate as a current suppression, no open alerts as its
  withholding account, silence as release acknowledgement, a
  loading account as already suppressed, no record as zero or
  full coverage, and a subject under suppression as healthy are
  forbidden.
- **One family, named variants, declared semantics.** A
  suppression is exactly one of: agent suppression (published
  withholding over a named agent, with trigger or rule, scope,
  suppressed action, and unreachable consequences, revoked
  permanent refusal declared apart); tunnel suppression
  (published withholding over a named tunnel or topology link,
  with forwarding, degraded, down, and disabled declared apart);
  credential suppression (published withholding over a named
  credential path, with scope, suppressed action, and
  unreachable consequences, the secret itself never rendered);
  engine suppression (published withholding over a named engine,
  core, or service, with unread-page and not-installed declared
  apart); panel suppression (published withholding over the
  panel's own function, expected restart pause declared apart
  from a suppression gap); record suppression (published
  withholding over a named record or subject, with evidence gaps
  and unreachable consequences); not suppressed, declared as such
  (rule present, dispatch not withheld, reason named); or no
  suppression, declared as such (no withholding for the subject,
  in words). Each variant states its trigger or rule, subject,
  scope, reason, suppressed action, what still dispatches,
  window, and closure in the same declaration and is never a
  second badge, count, or refresh button in suppression clothing.
- **Suppressed, released, suppression-failed, expired,
  superseded, unknown, loading, failed, empty, and stale are ten
  facts.** An outcome withheld, a withholding lifted, a
  suppression attempt that failed, a window that ended by its
  clock, a withholding replaced by a newer one, a question
  presently unanswerable, a read still in flight, a read that
  ended in error, a successful read that found nothing, and an
  old answer of known age are each named in words and never
  collapsed into one dash, zero, pill, dot, toast, or absence.
  Planned, unplanned, excluded, partial, total, open-ended,
  queued, waiting, remaining, recurred, shared, unreported, and
  unread are distinct further facts, a suppression is never
  dressed as safe or as healthy without the published record,
  and a suppression never masks degraded, down, cut, expired,
  revoked, or not-serving — those facts are named beside it,
  including an alert that was already open when suppression
  began and every outcome withheld inside the window.
- **One withholding, one suppression record.** The same
  withholding keeps one declared trigger or rule, subject, scope,
  authority, reason, suppressed action, what still dispatches,
  window, withheld count, and release path on card, table,
  chart, list, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the values
  are compared. A suppression aggregate beside a subject judged
  not covered, an outcome beside the suppression that withheld it
  never named, a minimum-gap field beside its subject, and a
  subject named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is never the
  suppression account. Repeated suppression states whether it is
  one withholding continued, several suppressions, or a
  re-suppression after a release, never a count whose rule is
  unstated.
- **Suppression is a Backend fact, and says so.** A trigger or
  rule, subject, scope, authority, reason, suppressed action,
  what still dispatches, window, and withheld count run on the
  exact Backend-published clock, samples, and criteria, never on
  a browser timer, a toast arrival time, a string comparison of
  loaded reports, a source enum the browser maps to a friendlier
  word, or an unaccepted offer, and the surface names that basis
  — and what backing up, restoring, rolling back, reconnecting,
  starting, cancelling, purging, or deleting the subject does to
  the suppression record — in words where a suppression label
  could appear to contradict the evidence. Windows, reasons,
  withheld counts, release paths, and re-suppression rules are
  Backend facts and are never decided by a browser percent, a
  list length, a chart rescale, or a refresh habit.
- **Suppression, loading, and failed are three states.** An
  unreported trigger or rule, subject, scope, authority, reason,
  suppressed action, window, withheld count, release path,
  exclusion, or evidence gap is named in words and never a bare
  dash, a hidden hint, an empty plan, a time the browser
  supplies, or a silently swallowed fetch; a failed suppression
  read names the failure, which part of the account still
  stands, and the retry, and never leaves a stale withholding
  dressed as current. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — agent surface with trigger or rule,
  subject, scope, and suppressed action reachable, tunnel surface
  with subject, forwarding, degraded, down, and disabled declared
  apart, engine surface with subject, unread-versus-not-installed
  declared, panel surface with expected and measured declared
  apart, or record surface with subject, evidence gap, and
  unreachable reachable — with its keyboard model stated once;
  the same withholding never has a current record on one surface,
  merely stale on another, and absent on a third without a
  verdict recording why. Acting on a suppression state states
  whether it suppresses, releases, re-suppresses, bounds, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the account, before the operator commits; a
  destructive release or closure confirms with focus on Cancel
  and names the withholding it lifts. A manual suppress-now or
  release-now control, where one exists, is named as manual and
  its withholding is never dressed as a condition already met.
- **Suppression is a promise kept in words.** A trigger or rule,
  subject, scope, authority, reason, window, release, or closure
  rule is never changed without the old and new rules both named
  in words before the change, and past suppressions keep the rule
  they were suppressed under; a partial rule names which subjects
  moved and which did not, an empty or invalid suppression field
  is uncovered in words, never parsed as no subject, full
  coverage, accepted, or a default, and a released, failed,
  expired, or closed suppression account is a named state, never
  a silent absence. A declared suppression state is part of the
  value: card, table, chart, list, and copied report carry one
  withholding under one declared suppression record, and
  suppression presentation never turns a withholding account
  into a verdict or a pending confirmation into a declared
  account.
- **Exactness end to end.** Display, copy, and submission carry
  exactly the published trigger or rule, subject, scope,
  authority, reason, suppressed action, what still dispatches,
  window, withheld count, and state; agent suppression names its
  subject, trigger or rule, and suppressed action, tunnel
  suppression its subject and forwarding-versus-degraded-versus-
  down-versus-disabled apart, credential suppression its subject
  and former scope apart, engine suppression its subject and
  unread-versus-not-installed apart, panel suppression its
  expected and measured apart, record suppression its subject
  and evidence gap, and a secret beside a suppression-bearing
  surface is never suppression text. A suppression is never
  auto-corrected by a decision; forcing a suppression
  declaration, release, or closure is a separate, confirmed
  operator action on the exact subject and account.
- **Type and colour come from tokens only.** Suppression text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal sizes
  and literal state colours are closed. Suppressed, released,
  suppression-failed, expired, superseded, unknown, loading,
  failed, empty, stale, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or disabled
  styling alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM order,
  tab order, and assistive-technology order agree in FA/RTL and
  EN/LTR; technical suppression values stay one token isolated
  in `<bdi>` under Q4, subject and trigger-or-rule words stay
  with them, and no mirroring reverses subject and scope,
  suppressed and released, before and after, rule and action,
  Iran and foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never re-sorted by a
  suppression state.
- **Suppression keeps its identity and actions.** Each
  suppression-bearing subject or verdict names its subject in
  words, its trigger or rule, scope, reason, suppressed action,
  what still dispatches, window, withheld count, and consequence
  are stated beside it and never by colour or glyph alone, and
  any action inside or beside a suppression-bearing surface is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No suppression option, subject, scope, or rollback path
  is reachable only by hover or `title`.
- **Size and survival are declared.** A suppression-bearing
  subject wraps with its surface without clipping trigger or
  rule, subject, scope, authority, reason, suppressed action,
  what still dispatches, window, withheld count, release path,
  consequence, closure, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating suppression surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, suppression identity and
  state survive in system colours and words; under
  reduced-motion, a suppression-bearing word still updates in
  words without moving content or implying an account that has
  not been accepted.

## 4. Proposal gate

Every suppression change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a minimum-gap
field, a dismissed toast, muted styling, a suppression account,
an empty state, or direct labelling cannot carry the meaning as
well; the suppression identity, trigger or rule identity,
subject, scope, authority, reason, suppressed action, what still
dispatches, window, withheld count, release path,
re-suppression rule, exclusions, evidence gaps, residual risk,
closure, and suppression semantics as published by Backend,
including what happens on loss, pending, partial rule, refusal,
open-ended exposure, rollback, and re-verification and when the
suppression state takes effect; the variant and its presentation
pattern and suppressed/released/suppression-failed/expired/
superseded/unknown/loading/failed/empty/stale/closed rule; the
surfaces and sections affected; the suppression and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; suppression wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing a suppression to fake a
declared account, hide an outcome, overwrite an account
silently, spend a confirmation window silently, declare a value
without its action path, or carry state is forbidden. No data,
state, rule, or effect is invented here; an unreturned
suppression account stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Suppression proof, every change

Proof is per surface, never per suppression state in isolation,
in FA and EN, light and dark.

- Every suppression state actually takes effect with its declared
  variant and semantics: the declared trigger or rule, subject,
  scope, authority, reason, suppressed action, what still
  dispatches, window, withheld count, and release path are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The suppression state is announced with its subject and state;
  subject, trigger or rule, scope, suppressed, released,
  suppression-failed, expired, superseded, unknown, loading,
  failed, empty, stale, and current read in words, and empty,
  loading, and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a hidden
  hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects inside the
  rule, at the scope edge, at the threshold edge, at the window
  edge, at the debounce, cooldown, and release edges, planned,
  unplanned, excluded, unread, no samples, a signal unreachable,
  a condition met during suppression, a repeat crossing inside
  and outside the window, a manual suppress beside a governed
  suppression, a dismissed toast beside a real suppression, an
  alert already open when suppression begins, and across a
  recurrence render the declared state, verdict, and label, a
  suppression claim follows exactly the declared rule, a partial
  rule names every subject's outcome, confirmation expiry rolls
  back in words, a failed read names which part of the account
  still stands, and one withholding keeps one suppression record
  wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans; the
  value and its words stay together, and no rule/action,
  suppressed/released, giver/receiver, sent/received,
  preserved/deleted, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no trigger or rule,
  subject, scope, authority, reason, suppressed action, what
  still dispatches, window, withheld count, release path,
  consequence, closure, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  suppression state; removing colour and badge styling loses no
  information.
- Focus preserves update and re-render; suppression controls are
  reachable by keyboard with effect announced, a destructive
  release or closure confirms with focus on Cancel, and a
  suppression change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  suppression-bearing updates still read in words without moving
  content.

A surface that cannot be returned is recorded as unreturned with
its owner and next step, never rounded up to a pass. Green CI
alone is never suppression acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals and injected markup
   included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared suppression
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single baseline for state text.
  No parallel system, synonymous key, or new hardcoded text may
  be created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29
  dead keys only after proof of no consumption, with tests.
  Frontend #1 and Frontend #2 execute in their own sections;
  UI/UX owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Suppression state and empty text follow the
  same rule; no suppression or state word is baked into markup in
  one language only, and the existing FA rendering of external
  alerts and dismissal is reconciled through that one system,
  never by a new synonym.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the
  drawer shell and the agent-detail connection; UI/UX owns text
  and acceptance; QA verifies; Frontend #2 owns drawer connection
  only in its own sections. A suppression for a subject inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No suppression
  change waives either gate; a destructive action beside a
  suppression-bearing surface still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no suppression label calls a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection suppression pattern is
  introduced under D1. `aria-keyshortcuts` is not invented for a
  manual suppress-now control; any shortcut follows its own
  governed process.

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
one suppression score. A suppression change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2
one family with named variants and semantics only, C3 identity,
trigger or rule identity, subject, scope, authority, reason,
suppressed action, what still dispatches, window, withheld
count, release path, re-suppression rule, exclusions, evidence
gaps, residual risk, closure, and identity in words, C4
suppression state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; family and semantics, subject and scope and identity,
suppression state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries external-alerts-minimum-gap, toast-and-onboarding-
dismissal, muted-styling, and watchdog-threshold-and-healthy-
summary dialects with no declared identity, trigger or rule,
subject, scope, authority, reason, suppressed action, what still
dispatches, window, withheld count, release path, exclusions,
evidence gaps, or residual risk, a suppression word that appears
only for shadows and vendored code, a gap field with no governed
withholding, a dismissed toast merged with future dispatch, muted
styling with no suppressed action, and a healthy summary that
reads as proof nothing was withheld, with suppressed, released,
suppression-failed, expired, superseded, loading, and failed
collapsed into dashes, absence, unknown conditions, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SPN1 | Manager verdict adopting this suppression process | Manager, UI/UX |
| SPN2 | One suppression family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SPN3 | Identity, trigger or rule identity, subject, scope, authority, reason, suppressed action, what still dispatches, window, withheld count, release path, re-suppression rule, exclusions, evidence gaps, residual risk, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| SPN4 | Subject identity, scope, trigger or rule, and authority in words beside the suppression-bearing form, never a bare number or badge | Frontend #1, QA |
| SPN5 | Suppressed, released, suppression-failed, expired, superseded, loading, and failed suppression states named | Frontend #2, Backend |
| SPN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SPN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| SPN8 | Suppression labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SPN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SPN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next suppression, trigger, firing, arming,
disarming, rearming, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate,
alerting, repair, restore, rollback, backup, update, credential,
engine-purge, resilience, reliability, availability, stability,
uptime, downtime, agent-status, or tunnel-alerting change so
variant, trigger or rule, subject, scope, authority, reason,
suppressed action, what still dispatches, window, withheld
count, release path, and exclusions apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
