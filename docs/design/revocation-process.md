# Revocation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (revocation presentation,
naming, variants, ended-subject fate and result
presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every revocation,
invalidation, and irreversible-ending claim shown to or
acted on by an operator — a named subject whose validity
is ended by a named actor under a named rule, with a
named fate for what it carried: enrolled agents,
enrollment tokens, panel sessions, and stored or issued
credentials. It is distinct from the rotation, renewal,
expiry, session, disable, delete, and remove processes:
those govern what replaces what, extending validity, until
when a subject stays valid, who is bound to whom, a
reversible off state, and destroying or detaching a
record; revocation governs who ends a subject's validity,
whether the ending can be undone, what stops working at
once, what the subject carried, and what path, if any,
issues a successor. A secret beside revocation is never
revocation text. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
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
| Revocation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared revocation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Revocation identity, subject, actor, trigger, irreversibility, carried-subject fate, successor path, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject is revoked, who or what ended it,
whether the ending is permanent, what it carried, and
what successor path exists; UI/UX states how that action
is presented, named, and reached. Neither may invent the
other's half: a revocation surface never states revoked,
permanent, failed, or reissuable Backend did not publish,
and no revocation is derived from a red dot, a dimmed
card, a vanished row, or a guess that silence means the
subject was ended.

## 2. Revocation on merged `dev` today

No revocation component ships, and meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `revoke` appears
29 times, `Revoke` 9, and `revoked` 24, while
`revocation`, `unrevoke`, `reinstate`, and
`forced-colors` are zero, and `invalidate` appears twice;
whether an action ends an agent forever, ends an unused
enrollment token, invalidates other sessions as a side
effect of a password change, disables an endpoint
reversibly, removes a stored token, or merely releases a
browser object URL is carried by adjacency and local
labels, and no surface names subject, actor, trigger,
irreversibility, carried-subject fate, successor path,
and consequence beside the control that commits it.

Agent revocation is the most complete grammar and still
local. The agents hint honestly states that revoked
agents can never connect again (`app.js:642`), the
revoked state honestly reads as a named FA/EN word beside
online and offline (`meshtabs.js:213`), the fleet
subtitle honestly counts revoked agents in words beside
the version mix (`app.js:3126-3130`), and the card
honestly dims with a red revoked dot
(`enterprise.css:1566-1579`) — the honest exception
proving permanence can be stated. Yet no surface names
who revoked the agent, when, or whether it was
compromise, decommission, or mistake, what happens to
tunnels and desired state the agent carried, or what
re-enrollment path replaces it, and the release-channel
surface collapses a revoked agent into the same missing
word as an unreadable one (`meshtabs.js:3453`), so an
agent ended forever, an agent awaiting a successor, and
an agent merely unread are one dimmed card once the
operator leaves the list.

Enrollment-token revocation is a second grammar, a
complete sentence with no visible home. The copy honestly
states the whole contract — a revoked token can never
enroll an agent, even if unused and unexpired, with
distinct revoked and failed words (`i18n-fa.js:3486-3492`)
— and the token itself honestly enrolls exactly one
agent and is shown once (`app.js:611-612`). But no
surface in the checked script names which tokens are
still live, which were revoked, when, or by whom beside
the token, so an unused token quietly expiring, a token
revoked after a leak, and a token never minted are one
absence, and mint-again silently stands in for the
successor path revocation never names.

Session invalidation is a third grammar, revocation as a
side effect. Changing the panel password honestly states
that it invalidates all other sessions (`index.html:3298`,
translated at `i18n-fa.js:749`) — a mass ending named in
words before commit. Yet no surface names how many
sessions end, whether the current session survives by
rule or by accident, when the password was last changed,
or whether the change was routine or a compromise
response, so ending every other session and editing a
preference are one form, and the result lives only in
whoever is next asked to sign in.

Disable and remove are the fourth grammar, reversible
endings wearing revocation's clothes. The metrics
endpoint honestly states its disabled state and that
rotating a token enables it (`index.html:3319`), and the
stored GitHub token honestly offers Remove beside its
saved state (`index.html:3219`). But Disable sits beside
Rotate with no confirmation naming that scrapers stop,
its result is an English-only toast (`app.js:5481`), and
Remove names neither when update checks stop nor whether
removal is reversible, so a reversible off state, a
detached stored credential, and an irreversible ending
are neighbouring buttons with no declared difference.
`title=` appears 113 times across the checked files, with
no declared rule for which fate a revocation surface
uses.

## 3. The revocation contract

- **Revocation must earn its claim.** A revocation
  surface is presented only when it names a real,
  Backend-published subject, actor, trigger,
  irreversibility, carried-subject fate, successor path,
  and consequence, and a manager verdict records why that
  variant, rather than a state word, a delete, or direct
  labelling, carries the meaning. Revocation never
  creates a revoked, permanent, failed, or reissuable
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by revocation alone. Inventing
  a revocation dialect per section, and calling agent
  revocation, token revocation, session invalidation,
  disable, and remove the same ending without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Revocation is exactly one of: permanent revocation
  (the subject can never connect or enroll again, named
  before commit); token revocation (the unused or live
  token ends, with its unexpired remainder named);
  session invalidation (which sessions end and which
  survive, named before commit); revocation with reissue
  (the ended subject, its successor path, and what the
  ended subject carried named); or reversible ending
  declared as not revocation (disable or remove, with
  its undo or re-enable path named). Each variant states
  its subject, actor, trigger, irreversibility, and
  consequence in the same declaration and is never a
  second badge, toast, or bare dash in revocation
  clothing.
- **Revoked, permanent, and failed are three facts.**
  Revoked names validity ended, permanent names no undo
  exists, and failed names the subject still stands;
  attempted, expired, disabled, removed, unreported, and
  not applicable are further distinct facts. Each is
  named in words and never collapsed into one badge,
  toast, dot, or success signal. A revoked subject is
  never merely offline, a disabled subject is never
  revoked, and an expired subject is never ended early
  by silence.
- **Subject, actor, and fate are stated in words, never
  a bare button.** Every surface names its subject, who
  or what ended it, the trigger it answers, whether the
  ending is permanent, what the subject carried and what
  happens to it, and the successor path or next action,
  in FA and EN where the surface does not already name
  them ("agent revoked 2026-12-01 UTC; it can never
  connect again; its tunnels are unassigned; enroll a
  successor"), and any badge or toast only reinforces
  the word. Trigger, irreversibility, and carried fate
  are Backend facts and are never decided by a browser
  timer, a hardcoded threshold, or colour alone; `title`
  alone is never the reason, and card, table, and
  inspector never disagree about the ending or the
  result. The result of a revocation outlives its toast
  beside the subject, without ever re-showing a secret.
- **Irreversibility is stated before commit.** A
  permanent ending states that fact, what stops at once,
  and what cannot be restored before the operator
  commits, confirms with focus on Cancel, and never
  hides permanence behind a generic confirm; a
  reversible ending states its undo path with the same
  prominence, and no surface lets the operator discover
  permanence from the absence of an undo button.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable actor, revocation time, or
  revocation result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed revocation names the
  failure, whether the subject still stands, and the
  retry, and never leaves a standing subject dressed as
  revoked, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — revoke, revoke token,
  invalidate sessions, revoke and reissue, disable,
  remove, or read-only declaration — with its keyboard
  model stated once; permanent and reversible endings
  are never one unlabelled button, and the same fact is
  never a button in one surface and a silent ending in
  another without a verdict recording why. Committing a
  revocation states whether it applies immediately or on
  restart, what it interrupts, what happens to what the
  subject carried, and what the rollback is or that none
  exists, before the operator commits.
- **Defaults and absence keep their meaning.** Revoked,
  permanent, failed, expired, disabled, removed,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a dim badge,
  a vanished toast, or a default the browser supplies. A
  changed trigger or lifetime is never applied silently:
  the current rule and the rule that will apply are both
  named before saving, and an empty or invalid field is
  rejected in words, never parsed into off,
  never-revoked, or a default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject, actor,
  irreversibility, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the revocation moment, a revocation result is
  never shown without its subject and fate, and a secret
  beside revocation is never revocation text. Card,
  table, map, inspector, and event log carry the same
  ending and result, or name why they differ.
- **Type and colour come from tokens only.** Revocation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Revoked,
  permanent, failed, expired, disabled, and removed
  states are never carried by accent colour, badge, dot,
  ring, dimmed row, or glyph alone; the state reads in
  words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical revocation names
  and values stay one token isolated in `<bdi>` under
  Q4, subject and fate words stay with them, and no
  mirroring reverses revoked and standing, permanent and
  reversible, old and successor, Iran and foreign, or
  remaining and elapsed. Fixed agent order under D4 is
  never re-sorted by revocation.
- **Revocation keeps its identity and actions.** Each
  surface names its subject in words; actor,
  irreversibility, and result are stated beside it and
  never by colour or glyph alone, and any action inside
  or beside revocation is a real control keeping the
  32px fine-pointer and 44px touch floors. No fate,
  reason, or result is reachable only by hover, `title`,
  or a toast that has already vanished.
- **Size and survival are declared.** Revocation wraps
  with its surface without clipping subject, fate,
  result, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating history is a named variant
  with a keyboard-reachable path to the full revocation
  list, never an omitted row alone. In forced-colors,
  revocation identity and state survive in system
  colours and words; under reduced-motion, ending
  changes still without moving content or implying a
  revocation that did not happen.

## 4. Proposal gate

Every revocation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a delete, or direct labelling cannot carry
the meaning as well; the revocation identity, subject,
actor, trigger, irreversibility, carried-subject fate,
successor path, and consequence semantics as published
by Backend, including what happens on silence, refusal,
failure, compromise, expiry, and rollback and when the
revocation takes effect; the variant and its control
pattern and revoked/permanent/failed rule; the surfaces
and sections affected; the revocation and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; revocation wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing revocation to fake an ending, hide
a failed revocation, widen permanence silently, or carry
state is forbidden. No data, threshold, or effect is
invented here; an unproven revocation stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Revocation proof, every change

Proof is per surface, never per revocation in isolation,
in FA and EN, light and dark.

- Every revocation actually takes effect with its
  declared variant and semantics: the declared subject,
  actor, trigger, irreversibility, and resulting state
  are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The revocation is announced with its subject and
  result; revoked, permanent, and failed read in words,
  and empty, loading, and failed states are named, never
  a standing subject dressed as revoked, a bare dash, a
  hidden hint, or a silently swallowed read.
- A permanent ending is provably stated before commit
  with focus on Cancel, and a reversible ending provably
  names its undo path beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no revoked/standing, permanent/reversible, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, fate,
  result, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  revocation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; revocation
  controls are reachable by keyboard with effect
  announced, a permanent edit confirms with focus on
  Cancel, and a revocation change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, ending transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never revocation acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   revocation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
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
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Revocation state and empty text
  follow the same rule; no revocation or fate word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A revocation
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No revocation change waives either
  gate; a permanent revocation action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  revocation surface labels a subject revoked,
  permanent, or failed from an invented comparison, and
  no bulk-selection revocation pattern is introduced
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
into one revocation score. A revocation change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, actor, and identity in words, C4
revocation, irreversibility, result, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7
P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, actor
identity, irreversibility evidence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because an agent ended forever with no actor,
time, reason, carried fate, or successor path named and
its unreadable state collapsing into the same missing
word, token revocation copy with no live/revoked token
surface beside it, session invalidation naming no count
or surviving session, and disable/remove sitting beside
permanent endings with no declared difference, with
unknown, loading, and failed collapsed into absences and
no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RVK1 | Manager verdict adopting this revocation process | Manager, UI/UX |
| RVK2 | One revocation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RVK3 | Subject, actor, trigger, irreversibility, carried fate, successor path, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RVK4 | Subject identity, fate, and result in words beside the subject, never a bare button or vanished toast | Frontend #1, QA |
| RVK5 | Unknown, loading, and failed revocation states named, subject standing or not | Frontend #2, Backend |
| RVK6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RVK7 | One control pattern per variant, permanence before commit, focus survival | Frontend #1, QA |
| RVK8 | Revocation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RVK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RVK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent, token, session,
or credential revocation change so variant, subject,
actor, irreversibility, and result apply from the start.
It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a
recount.
