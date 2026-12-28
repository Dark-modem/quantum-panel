# Reconciliation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reconciliation
presentation, naming, reconciliation variants,
desired/actual/diff/plan/outcome presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs comparing a desired state with an
actual state and closing the gap between them: a
dry-run diff turned into an apply plan against an
external panel, a diagnosis turned into a fix plan for
a peer, a three-way count check across catalog,
manifest, and driver, and desired state an agent is
expected to converge to. It is distinct from
synchronization, which governs two copies agreeing;
from inventory, which governs what is held; from
catalog, which governs what is offered; and from
freshness, which governs how old a reading is.
Reconciliation governs the gap itself: which side is
desired, which side is actual, what the diff is, what
plan would close it, what applying the plan changed,
what it left divergent, and how convergence is proven
afterwards. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only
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
| Reconciliation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reconciliation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reconciliation identity, desired, actual, diff, plan, conflict, convergence, rollback, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the desired state, the actual state, the diff,
the plan, the conflict rule, and the convergence and
rollback rules reconciliation is judged by; UI/UX states
how reconciled, divergent, planned, applied, and failed
are presented, named, and reached. Neither may invent
the other's half: reconciliation never states a desired
state, a diff, or a convergence Backend did not publish,
and no surface presents a plan, a push, or a count as
reconciled in a way another surface contradicts.

## 2. Reconciliation on merged `dev` today

No reconciliation component ships, and closing a gap is
rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `reconcil` appears four
times, `desired` nine, `converge` five, `drift` seven,
and `forced-colors` zero, while `diff` appears 35 times,
`plan` 35, `apply` 281, `rollback` 45, `mismatch` 12,
`conflict` 27, `missing` 71, and `stale` 36. Whether a
word means a plan not yet applied, a fix already
applied, counts that disagree, or state an agent has
not yet taken is carried by adjacency and a local label,
and no surface names desired, actual, diff, plan,
outcome, and convergence together beside the subject it
holds.

The PasarGuard reconcile is the fullest grammar and
still local. Its controls honestly name the two halves
separately — "Dry-run diff" and "Apply plan"
(`mesh.js:110`) — both honestly call the same reconcile
endpoint with an explicit apply flag (`mesh.js:1609-1610`,
`1635-1638`), and the result honestly renders each plan
action with its operation, name, and detail plus any
warnings in words (`mesh.js:1641-1646`), so a plan and
its warnings are sayable. Yet an empty plan renders a
bare dash (`mesh.js:1645`), so already-reconciled,
nothing-to-do, and plan-unreadable are one empty box;
no surface names which side was desired and which
actual, whether applying converged the external panel,
which actions were skipped or conflicted, or what a
second dry-run would now show, so planned, applied, and
reconciled are one table apart and applying reads as
convergence.

The reverse-path diagnosis fix is the second dialect,
reconciliation as before-and-after verdicts. Each peer
card honestly names its verdict, confidence, checked
moment, evidence, and suggested fix, and honestly
offers "Show plan" separately from "Apply fix" only
when the verdict is neither healthy nor unknown
(`app.js:8488-8501`). A dry run honestly heads its steps
"Plan (nothing applied)" and an apply honestly heads
them with the before and after verdicts, each step
marked ok or failed in words (`app.js:8508-8512`). Yet
an unreported verdict renders a bare question mark
(`app.js:8510`), no surface names the desired state the
fix converges to, which steps were skipped, or whether
a still-failing after-verdict is divergent, partially
applied, or unproven, so planned, applied, and
converged are one step list apart.

The three-way machine check is the third dialect,
reconciliation reduced to counts. It honestly passes
through the endpoint verbatim — upstream catalog versus
cores manifest versus agent driver, three source counts
plus the match verdict and the named mismatches, with
absent fields never invented (`app.js:14311-14314`) —
honestly names "Three-way match" or "Mismatch" in words
and lists every mismatch behind a counted summary
(`app.js:14326-14334`), and honestly renders a missing
list as a counted zero rather than silence
(`app.js:14305-14309`). Yet an unreported source count,
an unreported match verdict, and an absent mismatch
list all render the same bare dash (`app.js:14322`,
`14331`), no surface names which source is desired and
which actual, what plan would close a mismatch, or
whether the counts were read at the same moment, so
reconciled, divergent, and unreadable are one dash apart
and equal counts read as agreement.

Desired-state convergence is the fourth dialect, a gap
with almost no surface. The agents hint honestly says
online agents take Matrix desired state and relay
commands and revoked agents can never connect again
(`app.js:642`), and turning an engine's desired flag off
honestly makes the agent delete the engine, its files,
and its settings, with the panel only asking
(`meshtabs.js:3197-3198`, `4055-4058`), so the desired
side is sayable. Yet no surface beside an agent names
the actual state against the desired one, the diff
between them, a plan to close it, or whether an
offline, revoked, or never-connected agent is divergent,
pending convergence, or simply unreported, so desired,
actual, and converged are one card grammar apart and
asking reads as reconciliation. `title=` appears 117
times across the checked files.

## 3. The reconciliation contract

- **Reconciliation must earn its convergence.** Sides
  are presented as reconciled only at a strength that names
  a real, Backend-published desired, actual, diff between them, and plan, and a manager verdict
  records why that variant, rather than a refresh, a
  count, or direct labelling, carries the meaning.
  Reconciliation never creates a desired, a diff, a
  conflict rule, or an eligibility Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting pushed
  as converged, counting as converged, refreshed as current, and
  a partial application as complete are forbidden.
- **One family, named variants, declared semantics.**
  Reconciliation is exactly one of: plan-apply
  reconciliation (a named desired and actual are diffed
  dry-run, then a named plan is applied, with per-action
  outcome named); diagnosis-fix reconciliation (a named
  diagnosis yields a fix plan, applied with before and
  after verdicts named); count-check reconciliation
  (named sources are counted and mismatches listed, with
  the desired side named); desired-state reconciliation
  (a named desired state is converged to by named
  actuals, with divergent named per actual); or no
  reconciliation, declared as such (the gap is accepted
  in words). Each variant states its desired, actual,
  diff, and plan in the same declaration and is
  never a second toast, badge, or refresh button in
  reconciliation clothing.
- **Reconciled, reconciling, and divergent are three facts.** Two
  sides proven at the same diff, a convergence in
  progress, and sides proven apart are each named in
  words and never collapsed into one dash, zero, badge,
  dot, toast, or absence. Conflict, partial application,
  rollback, pending confirmation, and unreported are
  distinct further facts, reconciling is never dressed as
  converged or as failed without the published rule, and
  reconciliation never masks down, cut, expired,
  revoked, or not-serving — those facts are named beside
  it.
- **One subject, one convergence rule.** The same subject
  keeps one declared desired, plan, diff basis,
  and conflict rule on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where
  the values are compared. A desired state pushed beside
  a count judged equal, a confirmed profile beside
  an unconfirmed one, a last-good view beside a fresh
  one, and a desired side named on one surface and reversed on
  another are forbidden without that declaration;
  `title` alone is never the reconciliation.
- **Convergence is a Backend fact, and says so.** A
  diff, a completion moment, a conflict outcome, and
  a rollback result run on the exact Backend-published
  desired, actual, and diff, never on a browser
  timer, a count, a printed elapsed count, or a fallback
  diff, and the surface names that basis — and what
  forcing, confirming, or rolling back does — in words
  where a reconciled label could appear to contradict the
  evidence. Desired states, actual states, diffs, plans,
  conflict rules, and rollback rules are Backend facts
  and are never decided by a browser percent, a meter
  width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable desired, actual, diff,
  plan, conflict, or completion is named in words
  and never a bare dash, a hidden hint, an empty plan, a
  diff the browser supplies, or a silently swallowed
  fetch; a failed reconciliation names the failure, which side
  still holds which diff, and the retry, and never
  leaves a stale convergence dressed as current. State
  text follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — plan-apply surface with dry-run diff and per-action
  outcome reachable, diagnosis-fix surface with before
  and after verdicts reachable, count-check surface with
  mismatches reachable, or desired-state surface with
  per-actual convergence declared — with its keyboard
  model stated once; the same subject is never reconciled
  on one surface, divergent on another, and absent on a
  third without a verdict recording why. Applying a plan
  states whether it creates, updates, deletes, or
  overwrites, what evidence it re-reads, and what stop
  and rollback do, before the operator commits; a
  destructive overwrite or rollback confirms with focus
  on Cancel and names the diff it discards.
- **A diff is a promise kept in words.** A desired,
  plan, or conflict rule is never changed without
  the old and new rules both named in words before the
  change; a partial application names which actuals
  converged and which did not, an empty or invalid diff
  field is refused in words, never parsed as zero, off,
  or a default, and a divergent or rolled-back item is a
  named state, never a silent absence. Declared
  reconciliation is part of the value: card, table,
  chart, meter, and copied report carry one subject
  under one declared convergence rule, and reconciliation
  never turns an unreported side into a verdict or a
  pending confirmation into convergence.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published desired, actual, diff between them, plan, conflict outcome, and state;
  plan-apply names its diff and per-action outcome,
  diagnosis-fix its before and after verdicts,
  count-check its desired side and mismatches, and
  desired-state its per-actual convergence, and a
  secret beside a reconciling surface is never
  reconciliation text. Reconciliation is never
  auto-applied to a decision; forcing convergence is a
  separate, confirmed operator action on the exact
  subject and diff.
- **Type and colour come from tokens only.**
  Reconciliation text is set from the declared token at
  or above the 12px floor, selected geometry comes from
  spacing tokens, and literal sizes are retired.
  Reconciled, reconciling, divergent, warning, and critical
  states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical reconciliation values
  stay one token isolated in `<bdi>` under Q4, desired
  and actual words stay with them, and no mirroring
  reverses desired and actual, plan and apply, before and after, numerator and denominator,
  Iran and foreign, inside and outside the tunnel, or
  download and upload. Fixed agent order under D4 is
  never re-sorted by a reconciliation state.
- **Reconciliation keeps its identity and actions.**
  Each reconciling subject or verdict names its subject in
  words, its desired, actual, and diff are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a reconciling surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No reconciliation option, subject, diff,
  or rollback path is reachable only by hover or
  `title`.
- **Size and survival are declared.** A reconciling subject
  wraps with its surface without clipping subject,
  desired, actual, diff, plan, conflict,
  completion, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating
  reconciliation surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors,
  reconciliation identity and state survive in system
  colours and words; under reduced-motion, a reconciling
  word still updates in words without moving content or
  implying convergence that has not arrived.

## 4. Proposal gate

Every reconciliation change is one record naming: the
change class (add, re-variant, re-word, restyle, remove);
why a refresh, a count, or direct labelling cannot carry
the meaning as well; the reconciliation identity,
desired, actual, diff, plan,
conflict rule, and coverage semantics as published by
Backend, including what happens on failure, pending,
partial application, conflict, confirmation expiry,
rollback, and re-reconciliation and when the
reconciliation takes effect; the variant and its
presentation pattern and reconciled/reconciling/divergent rule;
the surfaces and sections affected; the reconciliation
and call-site denominator counted on merged `dev` before
the change, script-injected markup included;
reconciliation wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any
field is returned, not accepted. Repurposing
reconciliation to fake convergence, hide a divergence,
overwrite a side silently, spend a confirmation window
silently, hold a value, or carry state is forbidden. No
data, state, rule, or effect is invented here; an
unproven reconciliation stays unbuilt. A proposal
without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Reconciliation proof, every change

Proof is per surface, never per reconciliation in
isolation, in FA and EN, light and dark.

- Every reconciliation actually takes effect with its
  declared variant and semantics: the declared desired,
  actual, and diff are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The reconciliation is announced with its subject and
  scope; reconciled, reconciling, and divergent read in words,
  and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: sides just
  before, at, and just after each convergence moment
  render the declared state, verdict, and label, a
  conflict follows exactly the declared rule, a partial
  application names every actual's outcome, confirmation
  expiry rolls back in words, a failed reconciliation names which
  side holds which diff, and one subject keeps one
  convergence rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and
  no desired/actual, plan/apply,
  sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, desired,
  actual, diff, plan, conflict, completion,
  consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  reconciliation; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; reconciliation
  controls are reachable by keyboard with effect
  announced, a destructive overwrite or rollback
  confirms with focus on Cancel, and a reconciliation
  change never strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, reconciling updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never reconciliation acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   reconciliation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-converged, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Reconciliation state and empty text follow the same
  rule; no reconciliation or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A held
  subject inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No reconciliation change waives either gate; a
  destructive action beside a reconciling surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  reconciliation labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection reconciliation pattern is introduced
  under D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 converged; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one reconciliation score. A reconciliation change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, desired, actual, diff, plan,
and identity in words, C4 reconciliation, convergence
state, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, desired and
diff and identity, reconciliation and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries plan-apply,
diagnosis-fix, count-check, and desired-state dialects
with no declared desired, actual, diff, plan, or
conflict rule, an empty PasarGuard plan rendered as a
bare dash, an unreported fix verdict rendered as a bare
question mark, unreported counts rendered as the same
dash as a mismatch, and desired state with no actual
beside the agent,
with unknown, loading, and failed collapsed into dashes,
absence, fallback diffs, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| REC1 | Manager verdict adopting this reconciliation process | Manager, UI/UX |
| REC2 | One reconciliation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| REC3 | Subject, desired, actual, diff, plan, and conflict rule declared for every variant, FA and EN | Frontend #1, Backend |
| REC4 | Subject identity, desired, and completion in words beside the reconciling form, never a bare silence or badge | Frontend #1, QA |
| REC5 | Unknown, loading, and failed reconciliation states named | Frontend #2, Backend |
| REC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| REC7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| REC8 | Reconciliation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| REC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| REC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next plan-apply,
diagnosis-fix, count-check, or desired-state change so variant,
subject, desired, actual, diff, and plan apply
from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains
last, after a recount.
