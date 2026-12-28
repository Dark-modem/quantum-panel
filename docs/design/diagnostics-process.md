# Diagnostics process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (diagnostics presentation, naming,
variants, identity/subject/scope/checks-run/checks-
skipped/findings/severity/evidence/recommendation/repair-boundary/score-
rule/started-at/finished-
at/duration/freshness/exclusions/residual/refusal presentation, keyboard
and touch behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`.

This document governs diagnostics itself: one published, governed run
that examines a named subject over a named scope, states which checks
ran and which were skipped, and publishes findings with severity,
evidence, recommendation, repair boundary, score rule, start and finish,
duration, freshness, exclusions, residual risk, and change. A score,
rating, badge, finding count, copied report, or Run button may cite
diagnostics, but none is the run itself.

Diagnostics is distinct from ping, latency, jitter, packet loss, rate,
speed, and throughput, measurements a run may consume; from traffic,
usage, billable, wire, payload, and overhead, counted quantities; from
health, healthy, unknown, stale, empty, loading, and failed, states
diagnostics must never imitate; from evaluation, acceptance, and sign-
off; from a recommendation, which is advice; from Quick Repair or any
fix, which changes the system; from a watchdog, rescue, failover, alert,
or escalation inference; from a log, audit record, or support report;
and from a dash, zero, blank, badge, dot, score circle, or absent value,
renderings that state no governed run.

A completed run was not proof every relevant check ran, no findings was
not proof of health beyond the named scope, a high score was not
acceptance, a copied report was not a redacted or complete record, Quick
Repair was not diagnostics, a nav badge count was not the finding count,
and silence, delay, repeated attempts, or an unverified override never
prove diagnostics is not-run, running, complete, partial, failed, unset,
unknown, empty, no-findings, stale, blocked, or absent by themselves;
that judgement is published, never assumed. It changes no surface,
implements nothing, declares no diagnostics run, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Diagnostics presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared diagnostics treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Diagnostics identity, subject, scope, checks, findings, severity, evidence, recommendation, repair boundary, score rule, timing, freshness, exclusions, residual risk, change, and diagnostics semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a diagnostics run on its own say-so, and no owner
treats another owner's silence as proof diagnostics is complete,
partial, failed, unset, unknown, empty, stale, or blocked. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes the
identity, subject, scope, checks run, checks skipped, findings,
severity, evidence, recommendation, repair boundary, score rule, timing,
freshness, exclusions, residual, and change rules; UI/UX states how not-
run, running, complete, partial, failed, unset, unknown, loading, empty,
no-findings, stale, and blocked diagnostics are presented, named, and
reached. Neither may invent the other's half: diagnostics presentation
never states a check, finding, severity, evidence item, score rule, or
repair effect Backend did not publish, and no surface presents a score,
badge, or report as a governed diagnostics run in a way another surface
contradicts. A secret beside a diagnostics-bearing surface is never
diagnostics text, and no credential, token, private key, or webhook
secret is ever rendered or copied to prove diagnostics.

## 2. Diagnostics on merged `dev` today

No governed diagnostics component ships, and whether diagnostics means
the Doctor score and findings, measurement cards, per-tunnel verdicts,
reverse-path evidence, a nav badge, a command-palette run, Quick Repair,
or a copied support report is rebuilt surface by surface from competing
dialects. Across the twenty-one panel script, markup, and style files
checked on merged `dev`, `diagnostic` appears 54 times, `diagnostics`
46, `diag` 78, `doctor` 68, `finding` 33, `score` 58, `rating` 15,
`severity` 8, `recommendation` 9, `quick repair` 26, `copy report` 2,
`health` 318, `confidence` 2, and `evidence` 1, with عیب‌یابی 23 times,
while `forced-colors`, `aria-keyshortcuts`, and `retransmission` appear
zero times. No surface names identity, subject, scope, checks run,
checks skipped, findings, severity, evidence, recommendation, repair
boundary, score rule, started-at, finished-at, duration, freshness,
exclusions, residual risk, and change together beside the subject.

The Doctor hero is the first dialect, a score beside findings. It
honestly names Tunnel Diagnostics & Health, Run Diagnostics, Quick
Repair, and Copy Report (`index.html:2961-2987`), honestly renders score
out of 100, rating, summary, engine, role, checked age, and duration
(`app.js:8286-8312`), honestly distinguishes unset, no findings,
critical findings, and improvement findings in words
(`app.js:8292-8295`), and honestly keeps the summary in a polite live
region (`index.html:2964`), but no surface states the run identity, the
checks run or skipped, the score denominator or deduction rule, whether
the report is cached or freshly run on entry, or which subjects were
excluded; no findings becomes “The tunnel is healthy” without naming the
scope that was actually examined.

The measurement cards are the second dialect, verdict badges over
separate probes. Latency and jitter, Path MTU, Throughput, and Kernel
cards honestly separate Not measured, No reply, Not tested, Unknown,
Missing, and Not needed in several places (`index.html:3019-3096`;
`app.js:8346-8423`), honestly name inside-tunnel versus peer-public-IP
ping targets (`app.js:8355-8364`), and honestly keep iPerf3 server state
beside throughput (`app.js:8392-8407`), but badge thresholds for loss,
jitter, latency, MTU, and speed live only in code, missing numeric
fields are read through `|| 0`, kernel “Tuned” follows only from no
kernel-area findings, and no card states whether its probe belonged to
the same run, was skipped, failed, or was carried from an earlier
report.

The tunnel and reverse-path cards are the third dialect, layered
verdicts and evidence. Per-tunnel rows honestly separate Service,
Session, and Data layers with Working, Failing, or Unreachable verdicts
and a reason for non-pass rows (`app.js:8427-8454`), and reverse-path
cards honestly show evidence lines, suggested fix, confidence, checked
time, and a dry-run plan before apply (`app.js:8490-8515`), but layer
values other than ok or fail collapse into an unlabelled state,
confidence has no published rule beside it, several reverse-path labels
remain English-only, and neither card names the parent run identity,
excluded peers, or whether evidence was collected in this run or
retained from an earlier one.

The entry points are the fourth dialect, one name over different
actions. Navigation honestly labels the tab Diagnostics in FA and EN
(`index.html:1525`; `app.js:703`; `i18n-fa.js:204`), onboarding honestly
says run diagnostics then optimize (`app.js:1090`), the command palette
honestly names Run diagnostics (`app.js:9449`), and agent surfaces
honestly label a diagnostics ping (`app.js:663-664`), but opening the
tab loads a report while the palette forces a run, the nav badge counts
only non-minor findings while the hero counts every finding
(`app.js:9374`), and the same diagnostics name covers a cached report, a
forced run, a ping, and an issue count with no variant declaration
beside the subject.

Repair and report are the fifth dialect, consequence beside account.
Quick Repair honestly confirms before applying BBR, MSS clamp,
forwarding, socket limits, service restart, and GRE recovery, and
honestly says tunnel settings are not changed (`app.js:8836-8860`); the
copied report honestly keeps tunnel and public-IP ping apart and lists
findings, notes, and last error (`app.js:8456-8473`), and copying
honestly says to paste it in a support chat (`app.js:8902`), but the
report is always English, includes targets and error detail with no
redaction declaration beside Copy Report, omits checks skipped and score
derivation, and a repair that reruns diagnostics can replace the account
that justified it without preserving the before-run identity beside the
after-run result.

## 3. The diagnostics contract

- **Diagnostics must earn its authority.** Diagnostics is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, scope, checks run, checks skipped, findings,
  severity, evidence, recommendation, repair boundary, score rule,
  started-at, finished-at, duration, freshness, exclusions, residual
  risk, and change rules, and a manager verdict records why that
  variant, rather than a score alone, a badge alone, a qualitative
  claim, an empty state, or direct labelling, carries the meaning.
  Diagnostics presentation never creates a check, finding, severity,
  evidence item, score rule, or repair effect, and never derives health,
  completeness, or unreachability from one score, heading, label, badge,
  or copied report.

- **No silent upgrade or downgrade.** A cached report is never dressed
  as a fresh run, a partial run is never dressed as complete, no
  findings inside a narrow scope is never dressed as health everywhere,
  a repair is never dressed as diagnostics, a nav count is never dressed
  as every finding, and a copied report is never dressed as redacted,
  complete, or current by adjacency. Presenting a score as acceptance, a
  rating as a verdict, a recommendation as an applied fix, a skipped
  check as a passed check, a failed read as no findings, silence as
  acknowledgement, a loading read as complete, a neighbour's run as this
  subject's run, and a stale report as current are forbidden.

- **One family, named variants.** Every diagnostics variant is declared
  as one of: full run (identity, subject, scope, checks run and skipped,
  findings, timing, and score rule named); cached report (run identity,
  checked-at, age, and refresh rule named, never live state by
  adjacency); measurement card (probe, target, path, sampled-at, and
  parent run or independence named); tunnel verdict (subject, layers,
  evidence, checked-at, and exclusions named); reverse-path diagnosis
  (peer, directions, evidence, confidence rule, checked-at, and fix
  boundary named); entry count (which severities are counted and which
  are excluded named); repair consequence (before-run identity, changes
  applied, after-run identity, and rollback named, never the diagnostics
  account itself); or copied report (language, redaction rule, run
  identity, and completeness named). A recommendation is advice, never
  an applied change. Each variant states its subject, scope, checks,
  findings, evidence, timing, freshness, and change beside the subject.

- **Not-run, running, complete, partial, failed, unset, unknown,
  loading, empty, no-findings, stale, and blocked are distinct facts.**
  No run yet, a run in progress, every declared check finished, some
  checks skipped or failed, the run itself failed, nothing configured to
  examine, a question presently unanswerable, a read still in flight, no
  report loaded, a completed run with no findings in scope, an old
  report, and a run prevented by a named blocker never share one dash,
  badge, score, or sentence. A state that cannot be returned is named
  unreturned with its owner and next step, never rounded up to complete
  or healthy.

- **Identity survives comparison.** One diagnostics run keeps one
  declared identity, subject, scope, checks, findings, evidence, score
  rule, timing, freshness, exclusions, and change rule wherever it is
  compared. A cached report beside a fresh run, a hero count beside a
  nav count, a measurement beside its parent run, a before-repair report
  beside an after-repair report, and a copied report beside the rendered
  report name whether they are one account continued, several accounts,
  or a rerun after new evidence, never a score whose denominator or
  scope silently changed.

- **Findings carry evidence and boundary.** Every finding names its
  subject, severity, evidence, recommendation, whether Quick Repair can
  apply it, what repair would change, what it would never change, and
  how the finding is re-verified. Severity thresholds, score deductions,
  confidence rules, and badge rules are published beside the finding or
  run, never only in code. A finding without evidence is a claim, a
  recommendation without a boundary is not an instruction, and an auto-
  fix mark never implies consent, safety, or completion.

- **Absence is stated, never implied.** An unreported subject, scope,
  check, finding, evidence item, score rule, timing, freshness,
  exclusion, or change is named in words and never a bare dash, a hidden
  denominator, an absent row, a swallowed read, or a score that quietly
  absorbed the gap. Checks skipped, subjects excluded, probes not
  tested, and evidence expected but none taken are part of the account,
  and the retry or rerun path is named without leaving a stale report
  dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, scope, state, findings, evidence,
  timing, and actions reachable, and topology, tunnel, agent, core,
  benchmark, and dashboard surfaces do not each invent a diagnostics
  dialect. A diagnostics surface with subject, scope, checks, and timing
  in words is never replaced by a score circle alone on one surface, a
  badge alone on a second, and absence on a third without a verdict
  recording why.

- **Change is a new account.** A rerun, repair, scope change, check-set
  change, score-rule change, redaction change, reset, or removal is a
  separate, named change with before and after identities, what evidence
  it preserves, what it withdraws, and how rollback or re-verification
  works. A manual Run control, where one exists, is named as manual,
  names its subject and scope before it runs, and never silently spends
  a confirmation window, starts a repair, or replaces the previous
  report without naming the replacement.

- **Copy follows one system.** Diagnostics state, finding, severity,
  recommendation, repair, empty, loading, failed, stale, and blocked
  text follows SC9 and the approved FA/EN copy system; no parallel
  synonym, English-only label, or new hardcoded sentence carries
  diagnostics meaning in one language only. Technical values, targets,
  engine names, and timestamps inside FA sentences are isolated with
  `<bdi>` so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  diagnostics-bearing subject names its subject, scope, state, checks,
  findings, evidence, timing, and freshness in words and never by
  colour, glyph, score circle, or bold weight alone, and any action
  inside or beside a diagnostics-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No diagnostics
  option, finding, evidence item, repair path, or rollback path is
  reachable only by hover or `title`.

- **Size and survival are declared.** A diagnostics-bearing subject
  wraps with its surface without clipping subject, scope, checks,
  findings, severity, evidence, recommendation, repair boundary, score
  rule, timing, freshness, change, or actions at 1440/1024/768/375 and
  200% zoom, never pushes the page into horizontal scroll, and a
  truncating diagnostics surface is a named variant with a keyboard-
  reachable path to the full declaration, never an omitted row alone. In
  forced-colors, diagnostics identity and state survive in system
  colours and words; under reduced-motion, a diagnostics-bearing word
  still updates in words without moving content or implying a run that
  has not finished, and a pulsing Run button never implies progress that
  is not published.

## 4. Proposal gate

Every diagnostics change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a score alone, a badge alone,
a qualitative claim, an empty state, or direct labelling cannot carry
the meaning as well; the diagnostics identity, subject, scope, checks
run, checks skipped, findings, severity, evidence, recommendation,
repair boundary, score rule, started-at, finished-at, duration,
freshness, exclusions, residual risk, change, and diagnostics semantics
as published by Backend, including what happens on partial run, failed
check, refusal, open-ended exposure, repair, rollback, and re-
verification and when the diagnostics state takes effect; the variant
and its presentation pattern and not-
run/running/complete/partial/failed/unset/unknown/loading/empty/no-
findings/stale/blocked rule; the surfaces and sections affected; the
diagnostics and call-site count counted on merged `dev` before the
change, script-injected markup included; diagnostics wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not accepted.
Repurposing diagnostics to fake a declared run, hide an unchecked
subject, overwrite a report silently, spend a confirmation window
silently, declare a score without its evidence path, or carry state is
forbidden. No data, state, rule, or effect is invented here; an
unreturned diagnostics account stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Diagnostics proof, every change

Proof is per surface, never per diagnostics state in isolation, in FA
and EN, light and dark.

- Every diagnostics state actually takes effect with its declared
  variant and semantics: the declared subject, scope, checks run, checks
  skipped, findings, severity, evidence, recommendation, repair
  boundary, score rule, started-at, finished-at, and duration are
  present at that call site, verified in the rendered layout, not
  assumed from the control name.

- The diagnostics state is announced with its subject and state;
  subject, scope, not-run, running, complete, partial, failed, unset,
  unknown, loading, empty, no-findings, stale, blocked, and current read
  in words, and empty, loading, and failed states are named, never an
  exact score, a bare dash, a bare question mark, a supplied zero, a
  hidden denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no run beside a cached
  report, a cached report beside a fresh run, every check passed,
  exactly one check skipped, exactly one critical finding, only minor
  findings beside a nav badge, no findings in a narrow scope beside an
  excluded subject, a failed check beside a completed run, a failed run
  beside the previous report, a score at its declared bound, one point
  below the bound, a repair beside the report that justified it, a
  copied report beside the rendered report, evidence expected but none
  taken, a subject added while diagnostics runs, monitoring off beside a
  checked subject, a manual run beside automatic measurement, a browser
  fallback beside a server value, an alert already open for a checked
  subject, and across a rerun render the declared state, verdict, and
  label, a diagnostics claim follows exactly the declared rule, a
  partial run names every skipped check, confirmation expiry rolls back
  in words, a failed read names which part of the account still stands,
  and one diagnostics run keeps one diagnostics record wherever it is
  compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, start/end, or giver/receiver pair is
  silently reversed.

- At 1440/1024/768/375 and 200% zoom, no subject, scope, checks,
  findings, severity, evidence, recommendation, repair boundary, score
  rule, timing, freshness, change, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the 32/44
  floors.

- Subject identity and state read from words beside the diagnostics
  state; removing colour, badge, score circle, and bold styling loses no
  information.

- Focus preserves update and re-render; diagnostics controls are
  reachable by keyboard with effect announced, a destructive removal
  confirms with focus on Cancel, and a diagnostics change never strands
  focus or removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, diagnostics-bearing updates
  still read in words without moving content.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
diagnostics acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the diagnostics call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared diagnostics treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-
   colors, across collapse widths and both plans; diagnostics never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-
   measured on the same diagnostics accounts; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Diagnostics state and empty
  text follow the same rule; no diagnostics or state word is baked into
  markup in one language only, and the existing FA rendering of
  diagnostics, doctor, health, finding, repair, and report wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the agent-
  detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections.
  Diagnostics for a subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No diagnostics change waives either gate;
  a destructive action beside a diagnostics-bearing surface still
  confirms with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale-evidence threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no diagnostics label calls a report fresh, stale, online,
  or offline from an invented comparison, and no bulk-selection
  diagnostics pattern is introduced under D1. `aria-keyshortcuts` is not
  invented for a manual diagnostics control; any shortcut follows its
  own governed process.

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
diagnostics score. A diagnostics change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
scope, checks run, checks skipped, findings, severity, evidence,
recommendation, repair boundary, score rule, started-at, finished-at,
duration, freshness, exclusions, residual risk, change, and identity in
words, C4 diagnostics state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and scope and identity, diagnostics
state and named states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries Doctor-score, measurement-card,
tunnel-verdict, reverse-path, entry-count, repair, and copied-report
dialects with no declared identity, subject, scope, checks run, checks
skipped, findings, severity, evidence, recommendation, repair boundary,
score rule, started-at, finished-at, duration, freshness, exclusions, or
residual risk, badge and score thresholds living in code, a missing
numeric field read as exactly zero, a nav count excluding minor findings
beside a hero count including them, and a copied report omitting skipped
checks and redaction, with not-run, running, complete, partial, failed,
unset, unknown, loading, empty, no-findings, stale, and blocked
collapsed into scores, badges, dashes, absence, or swallowed reads and
no forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DGN1 | Manager verdict adopting this diagnostics process | Manager, UI/UX |
| DGN2 | One diagnostics family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DGN3 | Identity, subject, scope, checks run, checks skipped, findings, severity, evidence, recommendation, repair boundary, score rule, started-at, finished-at, duration, freshness, exclusions, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| DGN4 | Subject identity and diagnostics in words beside the diagnostics-bearing form, never a bare score, badge, or shared label | Frontend #1, QA |
| DGN5 | Not-run, running, complete, partial, failed, unset, unknown, loading, empty, no-findings, stale, and blocked diagnostics states named | Frontend #2, Backend |
| DGN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DGN7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| DGN8 | Diagnostics labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DGN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DGN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next diagnostics, ping, packet-loss, latency, jitter, speed,
rate, throughput, traffic, usage, billable, wire, payload, overhead,
coefficient, ratio, numerator, denominator, coverage, gap, sampling,
evaluation, trigger, arming, disarming, firing, threshold, spike, alert,
watchdog, schedule, failover, fallback, retry, escalation, on-call,
backup-responder, agent-state, tunnel-state, certificate, alerting,
repair, restore, rollback, backup, update, credential, engine-purge,
resilience, reliability, availability, stability, uptime, downtime,
agent-status, or tunnel-alerting change so variant, subject, scope,
checks run, checks skipped, findings, severity, evidence,
recommendation, repair boundary, score rule, started-at, finished-at,
duration, freshness, exclusions, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
