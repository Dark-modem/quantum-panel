# Convergence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (convergence
presentation, naming, convergence variants,
target/starting-state/path/proof/deadline presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs arrival itself: an agent taking the
desired state pushed to it, a plan applied and then
re-read, two panels agreeing on one revision, and a
subject coming up before its deadline or timing out.
It is distinct from reconciliation, which governs
closing a gap; from synchronization, which governs two
copies agreeing; from drift, which governs divergence;
and from freshness, which governs how old a reading
is. Convergence governs arrival: which target, from
which starting state, by which path, proven how, by
which deadline, with what remaining gap, and what a
timeout or rollback leaves behind. It changes no
surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Convergence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared convergence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Convergence identity, target, starting state, path, proof, deadline, pace, consequence, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the target, the path, the deadline, and the
proof arrival is judged by; UI/UX states how converged,
converging, and diverged are presented, named, and
reached. Neither may invent the other's half:
convergence never states a target, a proof, or a
deadline Backend did not publish, and no surface
presents an apply, a push, a ping, or a count as
arrived in a way another surface contradicts.

## 2. Convergence on merged `dev` today

No convergence component ships, and arrival is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `converg` appears five times,
`reconcil` four, `synchron` four, `desired` nine,
`actual` twelve, and `drift` seven, while `diff`
appears 35 times, `plan` 35, `apply` 281, `rollback`
45, `mismatch` 12, `conflict` 27, `stale` 36,
`version` 338, `revision` five, `generation` seven,
`pending` 68, `confirm` 164, and `forced-colors` zero.
Whether a word means a state taken, a plan applied, a
peer agreed, or a subject that came up in time is
carried by adjacency and a local label, and no surface
names target, starting state, path, proof, and deadline
together beside the subject it holds.

Desired-state convergence is the fullest promise and
still local. The agents hint honestly says online
agents take Matrix desired state and relay commands and
revoked agents can never connect again (`app.js:642`),
the topology text honestly says the desired state
pushes to every selected agent right after creation
(`i18n-fa.js:3282`), and the mesh profile honestly arms
a 120 s automatic rollback on apply and asks for
confirmation in a banner to keep it (`mesh.js:104-107`).
Yet no surface beside an agent names which desired
revision it has taken, which revision the panel wants,
when it last arrived, or whether an offline, revoked,
or never-connected agent is converging, diverged, or
simply unreported; a push toast names a revision only
when one comes back (`mesh.js:1554`), so pushed, taken,
and converged are one card grammar apart and asking
reads as arrival.

Plan-apply convergence is the second dialect, arrival
asserted by the apply. The PasarGuard controls honestly
name the two halves apart — "Dry-run diff" and "Apply
plan" (`mesh.js:110`) — honestly call the same endpoint
with an explicit apply flag (`mesh.js:1609-1610`,
`1635-1638`), and honestly render every plan action
with its operation, name, and detail plus warnings in
words (`mesh.js:1641-1646`). The reverse-path fix
honestly offers "Show plan" apart from "Apply fix" only
when the verdict is neither healthy nor unknown, and
honestly heads a dry run "Plan (nothing applied)" and
an apply with before and after verdicts and every step
ok or failed in words (`app.js:8488-8512`). Yet an empty
plan is a bare dash (`mesh.js:1645`), so already
converged, nothing to do, and plan unreadable are one
empty box; an unreported verdict is a bare question
mark (`app.js:8510`); and no surface re-reads after
apply to prove the foreign panel actually arrived, so
planned, applied, and converged are one table apart
and applying reads as arrival.

Peer convergence is the third dialect, agreement named
in a subtitle and judged by ping. The dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands and renders warn and "mesh
unverified" instead (`app.js:1501-1502`, `3735-3736`),
and saving hub settings honestly says the updated
bundle must be applied on the foreign server to finish
the switch when sync is required (`matrix_edit.js:88`).
Yet no surface names which panel is the target for
which state, which revision each panel holds, what
`peer_sync_required` requires, since when, or what
clears it; a pinging diverged peer, a converging peer,
and an agreed peer are one warn badge apart and
connection reads as agreement. The three-way machine
check honestly names "Three-way match" or "Mismatch"
in words with mismatches listed (`app.js:14326-14334`),
but an unreported count or verdict is the same bare
dash (`app.js:14322`, `14331`), so converged, diverged,
and unreadable are one dash apart and equal counts
read as agreement.

Reachability convergence is the fourth dialect, arrival
named only when it fails. The benchmark honestly maps
`converge-timeout` to "Did not come up" in words beside
Completed, Failed, Stopped, and Pending
(`app.js:10188`), and the method board honestly keeps
the raw reachability word — `converge-timeout`,
`stopped`, or `unprobed` — on a dim badge rather than
inventing a verdict (`app.js:10372`, `10439`). Yet the
explanation of that word lives only in `title`, no
surface names the deadline the subject missed, how
long it has been converging, or what retry would
prove arrival, and the wizard comment honestly admits
a re-run "converges like the endpoint does"
(`topology.js:2792`) without any surface saying so, so
converged, converging, and timed out are one badge
apart. `title=` appears 117 times across the checked
files.

## 3. The convergence contract

- **Convergence must earn its arrival.** A subject is
  presented as converged only at a strength that names a
  real, Backend-published target, starting state,
  path and proof of arrival, and deadline,
  and a manager verdict records why that variant,
  rather than an apply, a push, a count, or direct
  labelling, carries the meaning. Convergence never creates
  a target, a path, a deadline, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting applied as converged,
  pushed as taken, pinging as agreed, planned as
  arrived, and equal counts as agreement are forbidden.
- **One family, named variants, declared semantics.**
  Convergence is exactly one of: desired-state
  convergence (a named desired state taken by a named
  subject, with arrival proven per subject); plan-apply
  convergence (a named plan applied and then re-read,
  with every action outcome named); peer convergence
  (named panels agreeing on a named revision, with the
  remaining side named); reachability convergence (a
  named subject coming up within a named deadline, with
  timeout named as diverged, never as pending forever);
  or no convergence, declared as such (the gap is
  accepted in words). Each variant states its target,
  starting state, path, proof, and deadline in the same declaration and is never a
  second toast, badge, or refresh button in convergence
  clothing.
- **Converged, converging, and diverged are three
  facts.** A subject proven arrived, a subject still
  on the path inside its deadline, and a subject
  diverged or timed out are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Pending, partially applied, rolled back, revoked,
  and unreported are distinct further facts, convergence is
  never dressed as converged or as failed without the
  published rule, and convergence never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one convergence rule.** The same subject
  keeps one declared target, deadline, proof
  basis, and path rule on card, table, chart,
  meter, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words
  where the values are compared. A desired state
  pushed beside an actual never read, a plan applied
  beside a re-read never taken, a peer pinging beside
  a revision never agreed, and a target named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the convergence.
- **Convergence is a Backend fact, and says so.** A target,
  a path, a deadline moment, a pace, and a proof of
  arrival run on the exact Backend-published target
  and starting-state values, never on a browser timer,
  a ping, a printed elapsed count, or a fallback
  target, and
  the surface names that basis — and what pushing,
  applying, or accepting the gap does — in words where
  a converged label could appear to contradict the
  evidence. Targets, paths, deadlines, paces, and
  consequences are Backend facts and are never decided
  by a browser percent, a meter width, a ping, or a
  refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable target, starting state,
  path, proof, or deadline is named in words
  and never a bare dash, a hidden hint, an empty plan,
  a target the browser supplies, or a silently
  swallowed fetch; a failed convergence names the failure,
  which side still holds which value, and the retry,
  and never leaves a stale verdict dressed as arrived. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — desired-state surface with
  per-subject arrival declared, plan-apply surface
  with per-action outcome and re-read reachable, peer
  surface with both revisions declared, or
  reachability surface with deadline and timeout
  declared — with its keyboard model stated
  once; the same subject is never converged on one
  surface, converging on another, and absent on a third
  without a verdict recording why. Acting on convergence
  states whether it pushes, applies, deletes, or
  overwrites, what evidence it re-reads to prove
  arrival, and what stop and rollback do, before the
  operator commits; a destructive overwrite or
  rollback confirms with focus on Cancel and names the
  gap it discards.
- **A remaining gap is a promise kept in words.** A
  target, deadline, or path rule is never changed
  without the old and new rules both named in words
  before the change; a partial arrival names which
  subjects converged and which did not, an empty or
  invalid remaining-gap field is refused in words,
  never parsed as zero, off, or a default, and a
  diverged or rolled-back item is a named state, never
  a silent absence. Declared convergence is part of
  the value: card, table, chart, meter, and copied
  report carry one subject under one declared
  convergence rule, and convergence never turns a
  diverged side into a verdict or a pending
  confirmation into arrival.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published target, starting state,
  path and proof between them, deadline, and
  state; desired-state convergence names its per-subject
  arrival, plan-apply convergence its per-action
  outcome and re-read, peer convergence both
  revisions, and reachability convergence its
  deadline and timeout, and a secret
  beside a converging surface is never convergence text. Convergence
  is never auto-corrected by a decision; forcing
  arrival is a separate, confirmed operator action
  on the exact subject and gap.
- **Type and colour come from tokens only.** Convergence text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. Converged, converging,
  diverged, warning, and critical states
  are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Path and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical convergence values stay one
  token isolated in `<bdi>` under Q4, target and
  starting-state words stay with them, and no mirroring
  reverses target and starting state, desired and actual,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a convergence state.
- **Convergence keeps its identity and actions.** Each converging
  subject or verdict names its subject in words, its
  target, starting state, and proof are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a converging surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No convergence option, subject, remaining gap, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A converging subject
  wraps with its surface without clipping subject,
  target, starting state, path, proof, deadline,
  consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating convergence surface
  is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, convergence identity and state survive in
  system colours and words; under reduced-motion, a
  converging word still updates in words without moving
  content or implying arrival that has not happened.

## 4. Proposal gate

Every convergence change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
an apply, a push, a count, or direct labelling cannot
carry the meaning as well; the convergence identity,
target, starting state, path, proof, deadline,
pace, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
arrival, conflict, confirmation expiry, rollback,
timeout, and re-read and when arrival takes effect;
the variant and its presentation pattern and
converged/converging/diverged rule; the surfaces
and sections affected; the convergence and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; convergence wording in FA
and EN; truncation, wrap, and scroll behaviour;
path behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing convergence to fake arrival, hide a
remaining gap, overwrite a side silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven convergence stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Convergence proof, every change

Proof is per surface, never per convergence in isolation, in
FA and EN, light and dark.

- Every convergence actually takes effect with its declared
  variant and semantics: the declared target,
  starting state, and proof of arrival are present at that
  call site, verified in the rendered layout, not
  assumed from the control name.
- The convergence is announced with its subject and scope;
  converged, converging, and diverged read in
  words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  arriving before, at, and after each deadline render
  the declared state, verdict, and label, a timeout
  follows exactly the declared rule,
  a partial arrival names every subject's outcome,
  confirmation expiry rolls back in words, a failed
  arrival names which side holds which value, and one
  subject keeps one convergence rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  target/starting-state, desired/actual, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  target, starting state, path, proof, deadline,
  consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  convergence; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; convergence controls
  are reachable by keyboard with effect announced, a
  destructive overwrite or rollback confirms with focus
  on Cancel, and a convergence change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, converging updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never convergence acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared convergence
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-measured, never carried over from the old
   behaviour.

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
  Convergence state and empty text follow the same rule; no
  convergence or scope word is baked into markup in one
  language only.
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
  evidence. No convergence change waives either gate; a
  destructive action beside a converging surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no convergence
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection convergence
  pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one convergence score. A convergence change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, target, starting state, path,
proof, and identity in words, C4 convergence, deadline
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
is the only pass; family and semantics, target and
proof and identity, convergence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries desired-state,
plan-apply, peer, and reachability dialects with no
declared target, starting state, path, proof, or
deadline, a desired state pushed with no actual beside
the agent, an empty plan rendered as the same dash as
already converged, a peer pinging beside a revision
never agreed, and a converge-timeout explained only in
`title`, with unknown, loading, and failed collapsed
into dashes, absence, fallback targets, or swallowed
reads and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CNV1 | Manager verdict adopting this convergence process | Manager, UI/UX |
| CNV2 | One convergence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CNV3 | Subject, target, starting state, path, proof, and deadline declared for every variant, FA and EN | Frontend #1, Backend |
| CNV4 | Subject identity, target, and deadline in words beside the converging form, never a bare silence or badge | Frontend #1, QA |
| CNV5 | Unknown, loading, and failed convergence states named | Frontend #2, Backend |
| CNV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CNV7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| CNV8 | Convergence state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CNV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CNV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next
desired-state, plan-apply, peer, or reachability change so variant,
subject, target, starting state, path, and proof
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
