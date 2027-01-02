# Convalescence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (convalescence presentation,
naming, convalescence variants, subject/impairment/baseline/
programme/milestone/criterion/evidence/remaining-impairment/
relapse/refusal presentation, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs convalescence itself: a subject — agent,
tunnel, topology, core, engine, service, credential, or
record — whose capability, health, or function was damaged,
degraded, or lost, recovering gradually after an acute impairment or fix, under reduced load and observation, through a graduated return against published discharge criteria.
It is distinct from rehabilitation, which governs a named programme for regaining function; from reinstatement, which governs formally restoring baseline, standing, or rights; from readmission, which governs being
allowed back into a place; from remedy, which governs what
an affected party receives; from recovery, which governs
returning from a failure event; from repair, which governs
fixing a named fault; and from restore, rollback, reconnect,
retry, or a reinstall, none of which by itself states a
convalescence. Convalescence governs the gradual recovery period itself: the subject, the acute impairment or fix, the baseline before impairment, reduced-load limits, the observation window, graduated-return steps, milestones, discharge criteria, duration, evidence, what impairment remains, relapse watch, refusal, and closure. A repair
was not necessarily a convalescence, a restored setting was
not necessarily a completed recovery period, a subject is not
discharged by silence, and delay, repeated attempts, or an
unverified override never prove readiness for full load by
themselves; that judgement is published, never assumed. It
changes no surface, implements nothing, discharges
nothing, and claims no sign-off. Open pull requests are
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
| Convalescence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared convalescence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Convalescence identity, subject, impairment, baseline, reduced-load limits, observation window, graduated-return steps, milestones, discharge criteria, duration, evidence, remaining impairment, relapse, refusal, closure, retention, and convalescence eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a subject discharged on its own say-so,
and no owner treats another owner's silence as proof of
regained function. QA only verifies and does not own a fix.
UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the subject, the
impairment, the baseline, and the programme, steps,
milestones, criteria, duration, evidence, remaining
impairment, relapse, and closure rules; UI/UX states how
impaired, convalescing, discharged, refused and
convalescence-unknown are presented, named, and reached.
Neither may invent the other's half: convalescence never
states a programme, a milestone, a criterion, or a
convalescence Backend did not publish, and no surface
presents a reconnect, a restore, a rollback, a repair, or a
capacity limit as a declared convalescence in a way another
surface contradicts. A secret beside a
convalescence-bearing surface is never convalescence text,
and no credential, token, or private key is ever rendered to
prove whose function was regained.

## 2. Convalescence on merged `dev` today

No convalescence component ships, and regaining function is
rebuilt surface by surface from competing dialects. Across
the twenty-one panel script, markup, and style files checked
on merged `dev`, `convalesc` and `recovering` and `resting` appear zero times,
while `recovery` appears 15, `recover` 21, `restore` 107, `repair` 29,
`degrad` 63, `health` 318, and `forced-colors` zero. Whether
a word means a declared convalescence, a mere repair, a
restored setting, a recovered event, or a permanently
impaired subject is carried by adjacency and a local label,
and no surface names subject, impairment, baseline,
reduced-load limits, observation window, graduated-return steps, milestones, discharge criteria, duration, evidence,
remaining impairment, relapse, refusal, and closure together
beside the subject.

Agent health is the first dialect, impairment named and any
programme for regaining function left unstated. The agents
surface honestly says revoked agents can never connect again
(`app.js:642`), and the mesh surface honestly labels an
operator override as unverified (`meshtabs.js:67`, rendered
in `<bdi>` at `meshtabs.js:3056`). Yet no surface names
whether a degraded, disabled, or overridden agent can regain
its former function, what programme, milestones, or evidence
would prove it, or what impairment would remain, so
impaired, repairing, convalescing, discharged, and
convalescence-unknown are one label apart and an unverified
override reads as regained function.

Credential health is the second dialect, kept predecessors
named and regained criterion left local. The certificate surface
honestly names an 825-day issuing authority (`app.js:726`)
and a previous certificate kept as backup (`app.js:727`), a
token surface honestly shows "Contents — Read-only" in
`<bdi>` (`index.html:3215`), and permission failures honestly
collapse to "Permission insufficient" (`app.js:4947`). Yet no
surface names whether a replaced, expired, or narrowed
credential regains its former function, what criteria prove
it, or what impairment remains, so kept, replaced, narrowed,
discharged, and convalescence-unknown are one absence
apart.

Engine and service health is the third dialect, removal named
in full and its convalescence baseline left unstated. The
Bagher surface honestly confirms that purge stops and removes
all Bagher systemd services, deletes units, removes
generated configs, clears firewall rules, resets the tunnel,
and preserves the SSH keypair (`app.js:10766`), and the
engine surface honestly says uninstall stops the engine and
deletes its files and settings on that agent
(`meshtabs.js:157-159`), because turning the desired flag
off makes the agent delete the engine, its files, and its
settings (`meshtabs.js:3197-3198`). Yet no surface names what
a later reinstall convalesces to its former function, what
was remaining beyond the named keypair, what impairment
remains, or what milestones prove regained function, so
purged, uninstalled, desired-off, reinstalled,
discharged, and convalescence-unknown are one confirm
apart and a reinstall reads as a declared convalescence.

Restore and rollback are the fourth dialect, settings and
versions returned and regained function left unstated. The
update surface honestly says the previous binary is kept for
rollback and restored if the new panel does not start
(`app.js:5298-5299`), the mesh surface honestly arms a
120-second rollback with Confirm keep and Rollback now
(`mesh.js:104-107`), and network settings honestly offer
Restore Previous Settings (`index.html:1936`, `1940`). Yet
no surface names which subject, if any, regains its former
function by that return, what programme, criteria, or
evidence governs it, or what impairment remains after the old
settings or binary come back, so restored, rolled back,
reconnected, discharged, and convalescence-unknown are
one absence apart and a restore label reads as a
convalescence programme. `title=` appears 117 times across
the checked files.

## 3. The convalescence contract

- **Convalescence must earn its authority.** A subject is
  presented as discharged only at a strength that names a
  real, Backend-published subject, impairment, subject,
  baseline, impairment, baseline, and programme,
  criterion, milestone, programme duration, remaining impairment, and
  closure rules, and a manager verdict records
  why that variant, rather than a reconnect, a restore
  label, a rollback label, a capacity limit, or direct
  labelling, carries the meaning. Convalescence never creates
  a programme, a programme duration, a remaining impairment, or an
  convalescence eligibility Backend did not publish, never convalesces by
  silence, delay, or repeated attempts, and never extends
  one convalescence to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a reconnect
  as a convalescence, a restore as a convalescence, a queued
  subject as already discharged, and an unknown
  subject as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Convalescence is exactly one of: agent convalescence (a
  named agent regaining its former function after degradation,
  disablement, or override, against its impairment, baseline,
  programme, milestones, criteria, remaining impairment, and
  refusal consequences, with revoked permanent refusal
  declared apart); credential convalescence (a named
  credential regaining its former function after replacement,
  expiry, or narrowing, against its programme, criteria,
  remaining impairment, and refusal consequences); engine
  convalescence (a named engine or service regaining its
  former function after purge or uninstall, against its
  baseline, programme, remaining impairment, and refusal
  consequences); record convalescence (a named record or
  subject regaining its former function after clearing or
  deletion, against its programme, evidence gap, remaining
  impairment, and refusal consequences); or no convalescence,
  declared as such (convalescence unknown, in words). Each
  variant states its subject, impairment, baseline,
  programme, steps, milestones, criteria, duration, and
  closure in the same declaration and is never a second toast,
  badge, or refresh button in convalescence clothing.
- **Impaired, convalescing, discharged, and
  convalescence-unknown are four facts.** A subject still impaired,
  a programme yet to complete, a subject actually discharged
  back to its baseline, and a subject whose convalescence was
  never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, waiting,
  remaining, relapsed, discharged, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, convalescence is never dressed as safe or as failed
  without the published rule, and convalescence never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one convalescence rule.** The same subject
  keeps one declared subject, impairment, baseline,
  baseline, programme, and criterion rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A capacity limit beside a refused entry
  judged as a convalescence, a purge beside the seeking discharge
  subject it later convalesces never named, an expiry beside
  its subject,
  and a subject named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the convalescence.
- **Convalescence is a Backend fact, and says so.** A
  subject, impairment, baseline, programme, criterion,
  milestone, programme duration, remaining impairment, and closure outcome run on the exact
  Backend-published baseline, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  subject, and the surface names that baseline — and what
  filling, expiring, revoking, purging, clearing,
  confirming, rolling back, restoring, reconnecting,
  starting, cancelling, or deleting the subject does to the
  convalescence — in words where a discharged label could
  appear to contradict the evidence. Returning parties, programmes,
  baselines, baselines, priorities, criterions, milestones, and programme durations
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, impairment, baseline,
  baseline, programme, criterion, milestone, programme duration, or convalescence
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, a subject the browser supplies, or
  a silently swallowed fetch; a failed convalescence read names
  the failure, which part of the baseline still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — capacity surface with subject,
  limit, prior refusal, and refusal consequences reachable,
  session surface with subject and expiry or
  revocation declared apart, engine surface with seeking discharge
  subject, remaining impairment, and relapse declared, or
  record surface with impaired entry, evidence gap, and
  refusal reachable — with its
  keyboard model stated once; the same subject is never
  discharged on one surface, merely expired on another, and
  absent on a third without a verdict recording why.
  Acting on a convalescence states whether it convalesces, refuses,
  queues, preserves, relapses, closes, or deletes, what evidence it re-reads, and what stop and
  rollback do to the baseline, before the operator commits; a
  destructive refusal or closure confirms with focus on
  Cancel and names the subject it keeps out.
- **Convalescence is a promise kept in words.** A subject,
  programme, baseline, programme, or criterion is never
  changed without the old and new rules both named in words
  before the change; a partial convalescence names which
  subjects were discharged and which were not, an empty or
  invalid convalescence field is refused in words, never parsed
  as no subject, unlimited programme, off, or a default,
  and a refused, discharged, or closed convalescence is a named
  state, never a silent absence. Declared convalescence is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared convalescence rule, and
  convalescence never turns a convalescence-unknown baseline into a
  verdict or a pending confirmation into a declared baseline.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, impairment, subject,
  baseline, programme, criterion, and state; agent
  convalescence names its subject and impairment,
  credential convalescence its subject and former criterion apart,
  engine convalescence its subject and remaining impairment,
  record convalescence its impaired entry and evidence gap, and a secret beside a
  convalescence-bearing surface is never convalescence text.
  Convalescence is never auto-corrected by a decision; forcing a
  convalescence, refusal, or closure is a
  separate, confirmed operator action on the exact subject
  and baseline.
- **Type and colour come from tokens only.** Convalescence text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Impaired, convalescing, discharged,
  convalescence-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical convalescence values stay one
  token isolated in `<bdi>` under Q4, subject and baseline
  words stay with them, and no mirroring reverses subject
  and programme, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a convalescence state.
- **Convalescence keeps its identity and actions.** Each
  convalescence-bearing subject or verdict names its subject in
  words, its subject, impairment, baseline, baseline, and
  programme are stated beside it and never by colour or glyph
  alone, and any action inside or beside a convalescence-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No convalescence option, subject, baseline,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A convalescence-bearing
  subject wraps with its surface without clipping subject,
  subject, impairment, baseline, programme, criterion,
  milestone, programme duration, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating convalescence surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  convalescence identity and state survive in system colours and
  words; under reduced-motion, a convalescence-bearing word still
  updates in words without moving content or implying a baseline
  that has not been accepted.

## 4. Proposal gate

Every convalescence change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
capacity limit, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the convalescence identity, subject, impairment, subject,
baseline, programme, criterion, milestone, programme duration, remaining impairment,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
convalescence, refusal, programme-duration expiry,
rollback, and re-measurement and when the convalescence takes
effect; the variant and its presentation pattern and
impaired/convalescing/discharged/convalescence-unknown rule; the
surfaces and sections affected; the convalescence and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; convalescence wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
convalescence to fake a declared baseline, hide a remaining impairment, overwrite a
baseline silently, spend a programme duration or confirmation window silently,
discharge a value without its impairment, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven convalescence stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Convalescence proof, every change

Proof is per surface, never per convalescence in isolation, in FA
and EN, light and dark.

- Every convalescence actually takes effect with its declared
  variant and semantics: the declared subject, impairment,
  subject, baseline, baseline, and programme are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The convalescence is announced with its subject and criterion;
  subject, impairment, discharged, and convalescence-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at programme-duration expiry, at convalescence,
  and across convalescence render the declared state, verdict,
  and label, a discharged claim follows exactly the declared
  rule, a partial convalescence names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the baseline still stands, and one subject keeps
  one convalescence rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  impaired/convalescing, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  programme, baseline, programme, criterion, milestone, programme duration,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  convalescence; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; convalescence controls are
  reachable by keyboard with effect announced, a destructive
  convalescence or closure confirms with focus on Cancel, and a
  convalescence change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  convalescence-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never convalescence acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared convalescence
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
  of 62 keys are wired today. Convalescence state and empty text
  follow the same rule; no convalescence or criterion word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A discharged subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No convalescence change waives either gate; a
  destructive action beside a convalescence-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no convalescence
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection convalescence pattern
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
one convalescence score. A convalescence change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, impairment, baseline, programme,
criterion, milestone, programme duration, closure, and identity in words, C4
convalescence, remaining impairment, consequence, and named states stated, C5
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
identity, convalescence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries agent-status, credential,
engine-purge, and restore-and-rollback dialects with no
declared subject, impairment, baseline, prior
removal, baseline, programme, criterion, milestone, waiting
period, or closure, an unverified override with no
programme beside it, a kept previous
certificate with no restored-criterion rule beside a narrowed
credential, a purge with no remaining or remaining-remaining impairment
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no seeking discharge
subject, with unknown, loading, and failed collapsed into
dashes, absence, fallback parties, or swallowed reads
and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CVL1 | Manager verdict adopting this convalescence process | Manager, UI/UX |
| CVL2 | One convalescence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CVL3 | Subject, impairment, baseline, reduced-load limits, observation window, graduated-return steps, milestones, discharge criteria, duration, evidence, remaining impairment, relapse, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| CVL4 | Subject identity, subject, and baseline in words beside the convalescence-bearing form, never a bare number or toast | Frontend #1, QA |
| CVL5 | Unknown, loading, and failed convalescence states named | Frontend #2, Backend |
| CVL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CVL7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| CVL8 | Convalescence state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CVL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CVL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent-status, credential,
engine-purge, restore, or rollback change so
variant, subject, impairment, baseline, prior
removal, baseline, programme, criterion, milestone, and
programme duration apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
