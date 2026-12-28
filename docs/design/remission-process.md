# Remission process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (remission presentation,
naming, remission variants, subject/condition/signs/baseline/
partial-or-complete/quiet-window/monitoring/evidence/
remaining-signs/relapse/refusal presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs remission itself: a subject — agent,
tunnel, topology, core, engine, service, credential, or
record — with a named condition whose signs have been
absent, wholly (complete remission) or in part (partial
remission), for a published quiet window under published
monitoring, without any claim that the condition is cured
or gone. It is distinct from recovery, which governs
returning from a failure event to a healthy baseline; from
convalescence, which governs the gradual recovery period
after an acute impairment or fix; from rehabilitation,
which governs a named programme for regaining function;
from chronicity, which governs persistence over time; from
recurrence and relapse, which govern the signs returning;
from remedy, which governs what an affected party
receives; from repair, which governs fixing a named fault;
and from a resolved label, a restore, a rollback, a
reconnect, a retry, or a reinstall, none of which by
itself states a remission. Remission governs the sustained
sign-absence itself: the subject, the condition and its
signs, the baseline before the condition, whether the
remission is partial or complete, the sign-absence
criteria, the quiet window and its duration, the monitoring
plan and checkpoints, the evidence, what signs remain,
relapse watch, refusal, and closure. A quiet subject was
not necessarily in remission, a resolved label was not
necessarily a cure, a subject is not in remission by
silence, and delay, repeated attempts, or an unverified
override never prove sustained sign-absence by themselves;
that judgement is published, never assumed, and remission
is never dressed as cured. It changes no surface,
implements nothing, declares no remission, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Remission presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared remission treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Remission identity, subject, condition, baseline, sign-absence criteria, quiet window, monitoring steps, checkpoints, remission criteria, duration, evidence, remaining signs, relapse, refusal, closure, retention, and remission eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject in remission on its own say-so,
and no owner treats another owner's silence as proof of
sustained sign-absence. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the subject, the
condition, the baseline, and the monitoring plan, steps,
checkpoints, criteria, duration, evidence, remaining
condition, relapse, and closure rules; UI/UX states how
active, quiet-but-undeclared, in remission, refused and
remission-unknown are presented, named, and reached.
Neither may invent the other's half: remission never
states a monitoring plan, a checkpoint, a criterion, or a
remission Backend did not publish, and no surface
presents a reconnect, a restore, a rollback, a repair, or a
capacity limit as a declared remission in a way another
surface contradicts. A secret beside a
remission-bearing surface is never remission text,
and no credential, token, or private key is ever rendered to
prove whose signs are absent.

## 2. Remission on merged `dev` today

No remission component ships, and sustained sign-absence is
rebuilt surface by surface from competing dialects. Across
the twenty-one panel script, markup, and style files checked
on merged `dev`, `remission`, `symptom`, `dormant`, `latent`, `relapse`, `recurr`,
and `chronic` appear zero times, while `resolved` appears 42,
`recover` 21,
`degrad` 63, `health` 318, and `forced-colors` zero. Whether
a word means a declared remission, a mere repair, a
restored setting, a recovered event, or a permanently
active subject is carried by adjacency and a local label,
and no surface names subject, condition, baseline,
sign-absence criteria, quiet window, monitoring steps, checkpoints, remission criteria, duration, evidence,
remaining signs, relapse, refusal, and closure together
beside the subject.

Agent health is the first dialect, condition named and any
monitoring plan for sustained sign-absence left unstated. The agents
surface honestly says revoked agents can never connect again
(`app.js:642`), and the mesh surface honestly labels an
operator override as unverified (`meshtabs.js:67`, rendered
in `<bdi>` at `meshtabs.js:3056`). Yet no surface names
whether a degraded, disabled, or overridden agent can reach sustained sign-absence, what monitoring plan, checkpoints, or evidence
would prove it, or what signs would remain, so
active, repairing, quiet-but-undeclared, in remission, and
remission-unknown are one label apart and an unverified
override reads as sustained sign-absence.

Credential health is the second dialect, kept predecessors
named and remission criterion left local. The certificate surface
honestly names an 825-day issuing authority (`app.js:726`)
and a previous certificate kept as backup (`app.js:727`), a
token surface honestly shows "Contents — Read-only" in
`<bdi>` (`index.html:3215`), and permission failures honestly
collapse to "Permission insufficient" (`app.js:4947`). Yet no
surface names whether a replaced, expired, or narrowed
credential reaches sustained sign-absence, what criteria prove
it, or what signs remain, so kept, replaced, narrowed,
in remission, and remission-unknown are one absence
apart.

Engine and service health is the third dialect, removal named
in full and its remission baseline left unstated. The
Bagher surface honestly confirms that purge stops and removes
all Bagher systemd services, deletes units, removes
generated configs, clears firewall rules, resets the tunnel,
and preserves the SSH keypair (`app.js:10766`), and the
engine surface honestly says uninstall stops the engine and
deletes its files and settings on that agent
(`meshtabs.js:157-159`), because turning the desired flag
off makes the agent delete the engine, its files, and its
settings (`meshtabs.js:3197-3198`). Yet no surface names what
a later reinstall brings into remission, what
was remaining beyond the named keypair, what condition
remains, or what checkpoints prove sustained sign-absence, so
purged, uninstalled, desired-off, reinstalled,
in remission, and remission-unknown are one confirm
apart and a reinstall reads as a declared remission.

Restore and rollback are the fourth dialect, settings and
versions returned and sustained sign-absence left unstated. The
update surface honestly says the previous binary is kept for
rollback and restored if the new panel does not start
(`app.js:5298-5299`), the mesh surface honestly arms a
120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`), and network settings honestly offer
Restore Previous Settings (`index.html:1936`, `1940`). Yet
no surface names which subject, if any, reaches sustained sign-absence by that return, what monitoring plan, criteria, or
evidence governs it, or what signs remain after the old
settings or binary come back, so restored, rolled back,
reconnected, in remission, and remission-unknown are
one absence apart and a restore label reads as a
remission monitoring plan. `title=` appears 117 times across
the checked files.

## 3. The remission contract

- **Remission must earn its authority.** A subject is
  presented as in remission only at a strength that names a
  real, Backend-published subject, condition, subject,
  baseline, condition, baseline, and monitoring plan,
  criterion, checkpoint, quiet-window duration, remaining signs, and
  closure rules, and a manager verdict records
  why that variant, rather than a reconnect, a restore
  label, a rollback label, a capacity limit, or direct
  labelling, carries the meaning. Remission never creates
  a monitoring plan, a quiet-window duration, remaining signs, or an
  remission eligibility Backend did not publish, never enters remission by
  silence, delay, or repeated attempts, and never extends
  one remission to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting remission as a cure, a partial remission as
  complete, a reconnect
  as a remission, a restore as a remission, a queued
  subject as already in remission, and an unknown
  subject as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Remission is exactly one of: agent remission (a
  named agent reaching its former function after degradation,
  disablement, or override, against its condition, baseline,
  monitoring plan, checkpoints, criteria, remaining signs, and
  refusal consequences, with revoked permanent refusal
  declared apart); credential remission (a named
  credential reaching its former function after replacement,
  expiry, or narrowing, against its monitoring plan, criteria,
  remaining signs, and refusal consequences); engine
  remission (a named engine or service reaching its
  former function after purge or uninstall, against its
  baseline, monitoring plan, remaining signs, and refusal
  consequences); record remission (a named record or
  subject reaching its former function after clearing or
  deletion, against its monitoring plan, evidence gap, remaining
  condition, and refusal consequences); or no remission,
  declared as such (remission unknown, in words). Each
  variant states its subject, condition, baseline,
  monitoring plan, steps, checkpoints, criteria, duration, and
  closure in the same declaration and is never a second toast,
  badge, or refresh button in remission clothing.
- **Active, quiet-but-undeclared, in remission, and
  remission-unknown are four facts.** A subject still active,
  a monitoring plan yet to complete, a subject actually in remission
  back to its baseline, and a subject whose remission was
  never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, waiting,
  remaining, relapsed, in remission, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, remission is never dressed as safe or as failed
  without the published rule, and remission never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one remission rule.** The same subject
  keeps one declared subject, condition, baseline,
  baseline, monitoring plan, and criterion rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A capacity limit beside a refused entry
  judged as a remission, a purge beside the seeking remission declaration
  subject it later enters remission never named, an expiry beside
  its subject,
  and a subject named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the remission.
- **Remission is a Backend fact, and says so.** A
  subject, condition, baseline, monitoring plan, criterion,
  checkpoint, quiet-window duration, remaining signs, and closure outcome run on the exact
  Backend-published baseline, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  subject, and the surface names that baseline — and what
  filling, expiring, revoking, purging, clearing,
  confirming, rolling back, restoring, reconnecting,
  starting, cancelling, or deleting the subject does to the
  remission — in words where a in remission label could
  appear to contradict the evidence. Returning parties, monitoring plans,
  baselines, baselines, priorities, criterions, checkpoints, and quiet-window durations
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, condition, baseline,
  baseline, monitoring plan, criterion, checkpoint, quiet-window duration, or remission
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, a subject the browser supplies, or
  a silently swallowed fetch; a failed remission read names
  the failure, which part of the baseline still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — capacity surface with subject,
  limit, prior refusal, and refusal consequences reachable,
  session surface with subject and expiry or
  revocation declared apart, engine surface with seeking remission declaration
  subject, remaining signs, and relapse declared, or
  record surface with active entry, evidence gap, and
  refusal reachable — with its
  keyboard model stated once; the same subject is never
  in remission on one surface, merely expired on another, and
  absent on a third without a verdict recording why.
  Acting on a remission states whether it enters remission, refuses,
  queues, preserves, relapses, closes, or deletes, what evidence it re-reads, and what stop and
  rollback do to the baseline, before the operator commits; a
  destructive refusal or closure confirms with focus on
  Cancel and names the subject it keeps out.
- **Remission is a promise kept in words.** A subject,
  monitoring plan, baseline, monitoring plan, or criterion is never
  changed without the old and new rules both named in words
  before the change; a partial remission names which
  subjects were in remission and which were not, an empty or
  invalid remission field is refused in words, never parsed
  as no subject, unlimited monitoring plan, off, or a default,
  and a refused, in remission, or closed remission is a named
  state, never a silent absence. Declared remission is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared remission rule, and
  remission never turns a remission-unknown baseline into a
  verdict or a pending confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, condition, subject,
  baseline, monitoring plan, criterion, and state; agent
  remission names its subject and condition,
  credential remission its subject and former criterion apart,
  engine remission its subject and remaining signs,
  record remission its active entry and evidence gap, and a secret beside a
  remission-bearing surface is never remission text.
  Remission is never auto-corrected by a decision; forcing a
  remission, refusal, or closure is a
  separate, confirmed operator action on the exact subject
  and baseline.
- **Type and colour come from tokens only.** Remission text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Active, quiet-but-undeclared, in remission,
  remission-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical remission values stay one
  token isolated in `<bdi>` under Q4, subject and baseline
  words stay with them, and no mirroring reverses subject
  and monitoring plan, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a remission state.
- **Remission keeps its identity and actions.** Each
  remission-bearing subject or verdict names its subject in
  words, its subject, condition, baseline, baseline, and
  monitoring plan are stated beside it and never by colour or glyph
  alone, and any action inside or beside a remission-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No remission option, subject, baseline,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A remission-bearing
  subject wraps with its surface without clipping subject,
  subject, condition, baseline, monitoring plan, criterion,
  checkpoint, quiet-window duration, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating remission surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  remission identity and state survive in system colours and
  words; under reduced-motion, a remission-bearing word still
  updates in words without moving content or implying a baseline
  that has not been accepted.

## 4. Proposal gate

Every remission change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
capacity limit, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the remission identity, subject, condition, subject,
baseline, monitoring plan, criterion, checkpoint, quiet-window duration, remaining signs,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
remission, refusal, monitoring plan-duration expiry,
rollback, and re-measurement and when the remission takes
effect; the variant and its presentation pattern and
active/quiet-but-undeclared/in remission/remission-unknown rule; the
surfaces and sections affected; the remission and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; remission wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
remission to fake a declared baseline, hide remaining signs, overwrite a
baseline silently, spend a quiet-window duration or confirmation window silently,
remission declaration a value without its condition, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven remission stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Remission proof, every change

Proof is per surface, never per remission in isolation, in FA
and EN, light and dark.

- Every remission actually takes effect with its declared
  variant and semantics: the declared subject, condition,
  subject, baseline, baseline, and monitoring plan are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The remission is announced with its subject and criterion;
  subject, condition, in remission, and remission-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at monitoring plan-duration expiry, at remission,
  and across remission render the declared state, verdict,
  and label, a in remission claim follows exactly the declared
  rule, a partial remission names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the baseline still stands, and one subject keeps
  one remission rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  active/quiet-but-undeclared, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  monitoring plan, baseline, monitoring plan, criterion, checkpoint, quiet-window duration,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  remission; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; remission controls are
  reachable by keyboard with effect announced, a destructive
  remission or closure confirms with focus on Cancel, and a
  remission change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  remission-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never remission acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared remission
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single baseline for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Remission state and empty text
  follow the same rule; no remission or criterion word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A subject in remission
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No remission change waives either gate; a
  destructive action beside a remission-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no remission
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection remission pattern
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
one remission score. A remission change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, condition, baseline, monitoring plan,
criterion, checkpoint, quiet-window duration, closure, and identity in words, C4
remission, remaining signs, consequence, and named states stated, C5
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
the only pass; family and semantics, subject and baseline and
identity, remission and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries agent-status, credential,
engine-purge, and restore-and-rollback dialects with no
declared subject, condition, baseline, prior
removal, baseline, monitoring plan, criterion, checkpoint, waiting
period, or closure, an unverified override with no
monitoring plan beside it, a kept previous
certificate with no remission-criterion rule beside a narrowed
credential, a purge with no remaining or remaining-signs
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no subject seeking a remission declaration, with unknown, loading, and failed collapsed into
dashes, absence, fallback parties, or swallowed reads
and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RMN1 | Manager verdict adopting this remission process | Manager, UI/UX |
| RMN2 | One remission family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RMN3 | Subject, condition, baseline, sign-absence criteria, quiet window, monitoring steps, checkpoints, remission criteria, duration, evidence, remaining signs, relapse, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| RMN4 | Subject identity, subject, and baseline in words beside the remission-bearing form, never a bare number or toast | Frontend #1, QA |
| RMN5 | Unknown, loading, and failed remission states named | Frontend #2, Backend |
| RMN6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RMN7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| RMN8 | Remission state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RMN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RMN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent-status, credential,
engine-purge, restore, or rollback change so
variant, subject, condition, baseline, prior
removal, baseline, monitoring plan, criterion, checkpoint, and
quiet-window duration apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
