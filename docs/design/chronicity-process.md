# Chronicity process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (chronicity presentation,
naming, variants, onset and duration identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every chronicity relied on by an
operator — the declared long-standing or persistent
condition of a named subject: the condition or harm, the
onset, the persistence rule and threshold, the duration
and clock, whether it is continuous or episodic, the
baseline it is measured against, the burden it carries,
the review cadence, the owner, the acknowledgement, the
residual harm, and what happens when it worsens, adapts,
resolves, or is refused: continuous chronicity, episodic
chronicity, acute-on-chronic change, and an adapted
baseline under review.
It is distinct from recurrence, escalation,
de-escalation, remedy, accountability, delegation,
authority, permission, consent, agreement, attestation,
certification, neglect, stewardship, freshness, expiry,
notification, and error recovery: recurrence governs
sameness of a returned harm across episodes, neglect a
due act not done, stewardship care over time, freshness
how old a reading is, expiry when a thing stops standing,
and error recovery how a surface returns from a failed
read or act, while chronicity governs persistence itself
— its exact subject, condition, onset, persistence rule
and threshold, duration and clock, continuity,
quantifier (this one, each, both, all, or none),
baseline, burden, review cadence and next review, owner,
acknowledgement, scope and limits, residual harm,
refusal, exit or resolution, and what it does not cover.
A condition can be chronic yet stable, acute yet brief,
old yet never chronic, and chronic for one subject while
another stays clear; a stale reading is never by itself
chronicity, a long-lived certificate is never by itself
a chronic condition, a repeated warning is never by
itself persistence, and absence of a chronicity statement
is never proof that nothing is chronic unless the
subject, condition, and duration denominator is named.
Two chronicity claims derived from one toast, cache, or
push are never independent claims. A private key, token,
or secret beside the chronicity result is never
chronicity text and is never re-shown. It changes no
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
| Chronicity presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared chronicity treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Subject, condition, onset, persistence rule, threshold, duration, clock, continuity, baseline, burden, review cadence, owner, acknowledgement, scope, limits, residual harm, refusal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the subject, condition, onset,
persistence rule, threshold, duration, clock,
continuity, baseline, burden, review cadence, owner,
acknowledgement, scope, limits, residual harm, refusal,
exit, and verification; UI/UX states how that chronicity
is presented, named, and reached. Neither may invent the
other's half: the chronicity surface never states
chronic, acute, adapted, resolved, or selected Backend
did not publish, and no chronicity is derived from an old
badge, a stale timestamp, a missing row, a primary
button, an enabled control, or a guess that offline,
stale, or unverified means the condition has persisted.

## 2. Chronicity on merged `dev` today

No chronicity component ships, and how long a condition
has stood is rebuilt per surface under competing words.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `chronic`,
`long-standing`, `longstanding`, `ongoing`, `overdue`,
`neglect`, and `recurr` each appear zero times, while
`persistent` appears 2, `stale` 36, `expired` 18,
`expiring` 7, `last_seen` 9, `since` 18, `duration` 14,
`flap` 2, `again` 79, `retry` 112, and `forced-colors`
zero; whether the word is a stale history, an expiring
certificate, a peer last seen long ago, or a duration
chosen for a test is carried by adjacency and local
labels, and no surface names the subject, the condition,
the onset, the persistence rule, the threshold, the
duration and clock, the continuity, the baseline, the
burden, the review cadence, and what the chronicity does
not cover beside the control it stands over.

Continuous chronicity is the fullest grammar and still
local. The peer that needs synchronisation honestly
carries a warn badge and the words "mesh unverified"
beside it (`app.js:1501-1502`, `3735-3736`), and tunnel
history is honestly named stale until the tunnel comes
back up (`i18n-fa.js:249`). Yet no surface names when
the unverified or down condition began, what persistence
threshold makes it chronic rather than merely present,
whether it has been continuous or interrupted, or who
owns its review, so chronic, merely current, newly
failed, and unreported share one badge grammar and age
is read from presence.

Episodic chronicity is a second grammar, repetition
named only in prose. Tunnel notifications honestly send
only state changes with a minimum gap per link so a
flapping tunnel cannot spam the operator
(`index.html:3328`), and the mesh profile honestly arms
the agent's automatic 120 s rollback and asks for
confirmation in the banner to keep it (`mesh.js:104-107`).
Yet no surface names the episode count, the window, the
quiet interval between episodes, whether suppressed
changes still count toward persistence, or who owns the
subject while episodes accumulate, so episodically
chronic, merely noisy, recovered, and unreported share
one notification rule and silence is read as resolution.

Acute-on-chronic change is a third grammar, a repair
with no baseline. Quick Repair honestly names what it
does before commit (`app.js:8838`), the reverse-path
diagnosis honestly separates Show plan from Apply fix
(`app.js:8492`), backup restore honestly states before
commit that it overwrites existing configs and restarts
services (`app.js:8030`), and the update review honestly
states the previous binary is kept for rollback
(`app.js:5298`). Yet no surface names the long-standing
baseline the acute change departs from, how much worse
than baseline counts as acute, what residual burden
survived the repair, or who receives the worsening, so
acute-on-chronic, merely broken, newly broken, and
unreported share one primary button and improvement is
read as cure.

Adapted baseline and long-lived things are a fourth
grammar, endurance read as acceptance. Credential
surfaces honestly name an 825-day issuing authority
(`app.js:726`), a previous certificate kept as backup
(`app.js:727`), an expiring-certificate toast
(`app.js:8069`), and a read-only contents scope in
`<bdi>` (`index.html:3215`), while an operator override
is honestly labelled unverified (`meshtabs.js:67`,
`3056`), turning desired off honestly deletes the agent
engine and its files (`meshtabs.js:3197-3198`), and
permission failures collapse 403, 404, and rate-limit
into one "Permission insufficient" (`app.js:4947`). Yet
no surface names who accepted a long-standing condition
as the baseline, when that acceptance is next reviewed,
what burden it still carries, or when adaptation ends,
so adapted, merely old, excused, and never examined
share one secondary label and endurance is read as
consent. `title=` appears 117 times across the checked
files, with no declared rule for which chronicity
explanation a surface uses.

## 3. The chronicity contract

- **Chronicity must earn its place.** The chronicity
  surface is presented only when it names a real,
  Backend-published subject, condition, onset,
  persistence rule, threshold, duration, clock,
  continuity, baseline, burden, review cadence, owner,
  acknowledgement, scope, limits, residual harm, refusal,
  exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a
  state word, a duration, or direct labelling, carries
  the meaning. Chronicity never creates a chronic, acute,
  adapted, or admitted condition Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by the
  chronicity alone. Inventing the chronicity dialect per
  section, and calling continuous, episodic,
  acute-on-chronic, and adapted chronicity the same
  chronicity without declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Chronicity is exactly one of: continuous chronicity
  (named subject, condition, onset, persistence rule,
  unbroken duration); episodic chronicity (named episode
  count, window, quiet intervals, accumulation rule);
  acute-on-chronic change (named chronic baseline, acute
  departure, receiving owner); adapted baseline under
  review (named accepting party, burden, next review,
  exit rule); resolved or exited declared as not chronic
  (the persistence rule no longer stands); or internal
  handling declared as not chronicity (a stale reading, a
  long-lived credential, or a repeated notification with
  no persistence identity). Each variant states its
  subject, condition, onset, persistence rule, threshold,
  duration, clock, continuity, baseline, burden, review
  cadence, owner, acknowledgement, scope, limits,
  residual harm, refusal, exit, and verification in the
  same declaration and is never a second badge, toast, or
  bare dash in chronicity clothing.
- **Chronicity never shrinks silently.** Repeating a
  warning, retrying, suppressing notifications, or
  letting a timer expire never by itself discharges the
  persistence question: every chronicity names what has
  persisted, what has cleared, and who still owes the
  remainder, a partial chronicity is named partial in
  words, and a downstream acknowledgement never
  discharges an upstream residual harm early. A chronicity
  wider than the persistence rule, an unacknowledged
  burden, or a subject outside the named scope is
  exceeded or still open, named in words, and never
  silently clamped to the matched part.
- **Chronic, acute or resolved, and never chronic are
  three facts.** Chronic names the same subject and
  condition standing past a named persistence rule and
  threshold inside its scope and limits, acute or
  resolved names a departure from, or an exit from, that
  standing condition, including every downstream subject
  the residual harm reaches, and never chronic names a
  condition no persistence rule has established; newly
  present, unverified, interrupted, conditionally
  persistent, undetermined, unreported, flapping, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or success signal. A chronic subject
  is never merely present, running, enrolled, relaying,
  enabled, or old, a resolution is never promised from
  absence alone, and a notified party is never the owner
  by adjacency.
- **Onset and duration are stated in words, never a
  silent chronicity.** Every surface names its subject,
  the condition, the onset, the persistence rule and
  threshold, the duration and clock, the continuity, the
  baseline, the burden, the review cadence and next
  review, the owner, the acknowledgement, the scope and
  limits, the residual harm, the verifier, the chronicity
  time, the exit, the verification, and who owns the
  subject while acknowledgement is pending, in FA and EN
  where the surface does not already name them ("this
  condition has stood for this subject since this onset
  past this threshold; baseline and next review named
  beside it", "chronicity for these findings; residual
  harm and exit named beside it"), and any badge or toast
  only reinforces the word. Subject, condition, onset,
  persistence rule, threshold, duration, continuity,
  baseline, burden, owner, and acknowledgement are
  Backend facts and are never decided by a browser timer,
  a warning comparison, a cached fetch, or colour alone;
  `title` alone is never the criteria, and card, table,
  and inspector never disagree about the onset, duration,
  or result. Acting on behalf is disclosed beside the
  act, never dressed as the owner's own act, and the
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  chronicity where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  long-standing agent retired, a subject handed to an
  owner who cannot act, a peer left holding residual harm
  — states that fate, what survives downstream, when the
  prior owner stops, what further chronicity or
  escalation exists, and what cannot be exited before the
  operator commits, confirms with focus on Cancel where
  the act is destructive, and never hides fate behind a
  generic confirm; a subject that merely remains clear
  states its standing with the same prominence, and no
  surface lets the operator discover loss of standing
  from a disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, condition, onset,
  persistence evidence, or chronicity result is named in
  words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  chronicity read names the failure, whether the standing
  condition and its downstream subjects still stand and
  what residual harm remains, and the retry or escalation,
  and never leaves a standing subject dressed as chronic,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review chronicity, accept
  or end an adapted baseline, acknowledge chronicity, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the chronicity states
  whether it applies immediately or on restart, what it
  interrupts, what survives, and what the next review
  path is or that none exists, before the operator
  commits.
- **Defaults and absence keep their meaning.** Chronic,
  acute, resolved, never chronic, conditionally
  persistent, undetermined, exceeded, exited, unreported,
  flapping, and not applicable are different facts, each
  named in words; none is encoded only as 0, an empty
  field, a missing row, a bare dash, a greyed card, a
  vanished toast, or a default the browser supplies. A
  changed persistence rule, threshold, baseline, or
  verification is never changed silently: the current
  rule and scope and the rule and scope that will apply
  are both named before saving, and an empty or invalid
  field is rejected in words, never parsed into no
  subject, never-chronic, or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, condition, onset,
  persistence rule, threshold, duration, and resulting
  state; elapsed duration is named with its clock and
  never silently replaces the threshold, the chronicity
  result is never shown without its subject, condition,
  onset, and duration, and a secret beside the chronicity
  result is never chronicity text. Card, table, map,
  inspector, and event log carry the same subject,
  condition, onset, duration, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Chronicity
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Chronic, acute,
  resolved, undetermined, exceeded, flapping, and exited
  states are never carried by accent colour, badge, dot,
  ring, greyed row, or glyph alone; the state reads in
  words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical condition names
  and values stay one token isolated in `<bdi>` under Q4,
  condition words stay with them, chronicity order reads
  onset to now in both directions, and no mirroring
  reverses chronic and acute, onset and exit, upstream
  and downstream, Iran and foreign, or threshold and
  elapsed. Fixed agent order under D4 is never re-sorted
  by chronicity.
- **Chronicity keeps its identity and actions.** Each
  surface names its onset and duration in words;
  chronicity, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside the chronicity result is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and survival are declared.** The chronicity
  result wraps with its surface without clipping subject,
  condition, onset, duration, evidence, baseline,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating history is a named variant with a
  keyboard-reachable path to the full chronicity list,
  never an omitted row alone. In forced-colors, onset and
  duration identity and state survive in system colours
  and words; under reduced-motion, state changes still
  without moving content or implying a pass that did not
  happen.

## 4. Proposal gate

Every chronicity change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a duration, or direct labelling cannot carry
the meaning as well; the subject, condition, onset,
persistence rule, threshold, duration, clock, continuity,
baseline, burden, review cadence, owner, acknowledgement,
scope, limits, residual harm, refusal, exit, verification
anchor, and consequence semantics as published by
Backend, including what happens on silence, refusal,
failure, compromise, worsening, adaptation, resolution,
and escalation and when the chronicity takes effect; the
variant and its control pattern and
chronic/acute-or-resolved/never-chronic standard; the
surfaces and sections affected; the subject, condition,
onset, duration, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; chronicity wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the
single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
the chronicity to fake a pass, hide a still-open subject,
widen the chronicity silently, shrink the residual harm
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Chronicity verification, every change

Chronicity is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every chronicity answer actually takes effect with its
  declared variant and semantics: the declared subject,
  condition, onset, persistence rule, threshold, duration,
  clock, continuity, baseline, burden, review cadence,
  owner, acknowledgement, scope, limits, residual harm,
  and verification are present at that call site, verified
  in the rendered layout, not assumed from the control
  name.
- The result is announced with its subject, condition,
  onset, and duration; chronic, acute or resolved, and
  never chronic read in words, and empty, loading, and
  failed states are named, never a standing subject
  dressed as chronic, a bare dash, a hidden hint, or a
  silently swallowed read.
- A destructive act on the chronicity is provably stated
  before commit with focus on Cancel, including the
  downstream residual harm, and a still-clear subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  chronicity order stays onset to now, and no
  chronic/acute, onset/exit, or threshold/elapsed pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  condition, onset, duration, evidence, baseline,
  consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject, condition, onset, and duration read from words
  beside the chronicity; removing colour and badge
  styling loses no information.
- Focus survives update and re-render; chronicity
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the chronicity change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, chronicity transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never chronicity acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   chronicity treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Chronicity state and empty text follow the same
  standard; no chronicity word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The chronicity surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No chronicity change waives either gate; a
  destructive chronicity action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no chronicity surface
  labels a subject chronic or not chronic from an invented
  comparison, and no bulk-chronicity pattern is introduced
  under D1.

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

Unlike denominators are never added, averaged, or turned
into one chronicity score. The chronicity change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 onset and duration identity in words, C4
subject, condition, persistence rule, threshold,
continuity, baseline, burden, review cadence,
acknowledgement, residual harm, and named states stated,
C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, onset
and duration identity, subject, condition, persistence
rule, threshold, continuity, baseline, burden, review
cadence, acknowledgement and named states, direction,
and keyboard/touch/RTL/forced-colors are partial because
warn badges, stale histories, notification gaps, rollback
timers, repair plans, restore overwrite warnings,
long-lived certificates, and unverified overrides read in
words while subject, condition, onset, persistence rule,
threshold, duration, continuity, baseline, burden, review
cadence, acknowledgement, and residual harm never appear,
with unknown, loading, and failed collapsed into absences
and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CHR1 | Manager verdict adopting this chronicity process | Manager, UI/UX |
| CHR2 | One chronicity family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CHR3 | Subject, condition, onset, persistence rule, threshold, duration, clock, continuity, baseline, burden, review cadence, owner, acknowledgement, scope, limits, residual harm, refusal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CHR4 | Subject, condition, onset, and duration in words beside the subject, never a silent chronicity or vanished toast | Frontend #1, QA |
| CHR5 | Unknown, loading, and failed chronicity states named, subject and downstream standing or not | Frontend #2, Backend |
| CHR6 | Direction parity visual/DOM/tab/assistive, onset-to-now order both directions | Frontend #2, UI/UX |
| CHR7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| CHR8 | Chronicity state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CHR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CHR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next continuous, episodic,
acute-on-chronic, or adapted-baseline change so variant,
subject, condition, onset, persistence rule, threshold,
duration, continuity, baseline, burden, review cadence,
acknowledgement, and residual harm apply from the start.
It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a
recount.
