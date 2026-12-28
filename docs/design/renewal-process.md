# Renewal process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (renewal presentation,
naming, variants, subject/deadline/result presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every renewal, reissue, rotation, regeneration, and
validity-extension claim shown to or acted on by an
operator — a named subject whose validity is extended or
replaced by a named actor, under a named rule, with a named
result: certificates, enrollment and metrics tokens, agent
credentials, and sessions. It is distinct from the expiry,
freshness, session, health, probe, watchdog, keepalive,
observation, measurement, and realtime processes: those
govern until when a subject stays valid, how old a displayed
fact is, who is bound to whom, verdicts, sent traffic,
restart action, periodic signals, who saw a fact, the claim
of a number, and live updates; renewal governs who extends
or replaces validity, when it is due, what the operator
commits, what happens to the old subject, and what new
deadline or credential results. A secret beside renewal is
never renewal text. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Renewal presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared renewal treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Renewal identity, subject, actor or owner, due rule, old-subject fate, new deadline, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject is renewed, who may renew it, when
it is due, what happens to the old subject, and what new
validity results; UI/UX states how that action is presented,
named, and reached. Neither may invent the other's half: a
renewal surface never states renewed, not due, rotated, or
failed Backend did not publish, and no renewal is derived
from a browser timer, a toast, a colour, or a guess that a
recent render means a recent renewal.

## 2. Renewal on merged `dev` today

No renewal component ships, and meaning is rebuilt per
surface under competing words. Across the ten panel script,
markup, and style files checked, `renew` appears 13 times,
`Renew` 12, `renewal` 2, `auto-renew` 2, `certbot` 7, and
`rotate` 27, while `reissue`, `refresh token`, and
`forced-colors` are zero; whether an action extends a
certificate, replaces a token, regenerates a server
certificate, or merely spins a glyph is carried by adjacency
and local labels, and no surface names subject, actor or
owner, due rule, old-subject fate, new deadline, and
consequence beside the control that commits it.

Certificate renewal is the most complete grammar and still
local. The card honestly names domain or IP, source, expiry,
and days left beside the HTTPS address (`app.js:8053`),
warns in words when expiring soon with renew-now or certbot
auto-renew as the next actions (`app.js:8069`), hides Renew
for a custom certificate whose owner renews it
(`app.js:8066-8068`), and reports not-due, renewed, and
failed as distinct toasts, the first two with the resulting
expiry (`app.js:8112-8120`) — the honest exception proving
due rule and result can be stated. Yet the shipped card and
its Renew Now button are English-only beside translated
neighbours (`index.html:3396-3404`), the dot turns offline
under a browser-chosen 15 days (`app.js:8046-8047`) while
the toast names a last-30-days renewal rule, no surface
states when auto-renew last ran or will next run, and the
result lives only in a toast, so renewed, not due, and
merely attempted are one button once the toast is gone.

Regeneration is a second grammar, replacement wearing
renewal's clothes. Regenerating the server certificate
honestly confirms first and states that only the server
certificate rotates while the CA stays the same, so browsers
keep trusting it (`app.js:8206`), and reports regenerated
and failed as distinct toasts (`app.js:8210-8212`). But no
surface names the new expiry beside the control, what
happens to sessions or clients holding the old certificate,
or whether regeneration was due, precautionary, or recovery,
so extending validity and replacing identity are one
confirmation apart with no declared difference.

Token rotation is a third grammar of replacement without a
deadline. The metrics token honestly offers Generate /
Rotate Token with a confirmation naming the rotation, and a
revoked enrollment token honestly states it can never enroll
an agent even if unused and unexpired. But rotation names no
old-token fate beside the control — whether the old token
stops at once, after a grace period, or never — no new
expiry, and no list of consumers that must be updated, so a
safe overlap and an instant cutover are one word. Enrollment
tokens are minted with a lifetime in days and revoked, never
renewed: an expiring unused token has no extension path
named beside it, only mint-again and revoke.

Session extension is the fourth grammar, renewal by silence.
The idle card honestly states its rule — sign out after this
many minutes without clicks or key presses, background
refresh is not activity, 0 is off, 5-1440 minutes
(`index.html:3349-3353`) — so activity silently extends the
session, but no surface names the current deadline, the
remaining time, or that the last click renewed anything, and
a 401 shows the login screen while error reporting
suppresses session messages (`app.js:71`, `224`, `14221`).
Extended, about to expire, and already invalidated are one
silent swap. `title=` appears 98 times across the checked
files, with no declared rule for which deadline a renewal
surface uses.

## 3. The renewal contract

- **Renewal must earn its claim.** A renewal surface is
  presented only when it names a real, Backend-published
  subject, actor or owner, due rule, old-subject fate, new
  deadline or credential, and consequence, and a manager
  verdict records why that variant, rather than a timestamp,
  a state word, or direct labelling, carries the meaning.
  Renewal never creates a renewed, not-due, rotated, or
  failed claim Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by renewal alone. Inventing a
  renewal dialect per section, and calling certificate
  extension, token rotation, certificate regeneration, and
  silent session extension the same renewal without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Renewal is exactly one of: certificate renewal (a named
  domain or IP, issuer, due rule, auto-renew actor, and new
  expiry named); regeneration (identity replacement with
  old-subject fate and trust consequence named); token
  rotation (old-token fate, grace or cutover, consumers to
  update, and new expiry named); reissue (a fresh subject
  replacing an expiring one, with the old subject's fate
  named); or session extension (the activity or action that
  extends, the resulting deadline, and the warning named).
  Each variant states its subject, actor or owner, due rule,
  old-subject fate, and consequence in the same declaration
  and is never a second badge, toast, or bare dash in renewal
  clothing.
- **Due, renewed, and not due are three facts.** Due names a
  published renewal point crossed, renewed names a new
  deadline or credential issued, and not due names a check
  that found renewal unnecessary; attempted, failed,
  rotated, regenerated, revoked, unreported, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, or success
  signal. A renewed subject is never the old deadline
  extended by silence, a rotated token is never merely
  renewed, and a regenerated certificate is never an
  extension.
- **Subject, due rule, and result are stated in words, never
  a bare button.** Every surface names its subject and actor
  or owner, the due rule it is measured against, what happens
  to the old subject, and the resulting deadline or next
  action, in FA and EN where the surface does not already
  name them ("certificate for panel.example.com renews in
  the last 30 days by certbot; last renewed 2026-12-01 UTC,
  expires 2027-03-01 UTC"), and any badge or toast only
  reinforces the word. Due, renewal, rotation, and expiry
  semantics are Backend facts and are never decided by a
  browser timer, a hardcoded threshold, or colour alone;
  `title` alone is never the reason, and card, table, and
  inspector never disagree about the deadline or the result.
  The result of a renewal outlives its toast beside the
  subject.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable due rule, last-renewal time, or
  renewal result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed renewal names the failure, whether the old
  subject still stands, and the retry, and never leaves a
  failed subject dressed as renewed, and a deadline shown
  before a fresh read is labelled with its read time. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — renew now, regenerate, rotate,
  reissue, extend, or read-only declaration — with its
  keyboard model stated once; the same fact is never a button
  in one surface and a silent extension in another without a
  verdict recording why. Committing a renewal states whether
  it applies immediately, on next check, or on restart, what
  it interrupts, what happens to the old subject, and what
  the rollback is, before the operator commits; a destructive
  or identity-replacing action beside renewal confirms with
  focus on Cancel.
- **Defaults and absence keep their meaning.** Due, renewed,
  not due, attempted, failed, rotated, revoked, unreported,
  and not applicable are different facts, each named in
  words; none is encoded only as 0, an empty field, a missing
  row, a bare dash, a dim badge, a vanished toast, or a
  default the browser supplies. A changed due rule or
  lifetime is never applied silently: the current rule and
  the rule that will apply are both named before saving, and
  an empty or invalid field is rejected in words, never
  parsed into off, never-expires, or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, due rule, old-subject
  fate, and resulting deadline; remaining time is named with
  its clock and never silently replaces the deadline, a
  renewal result is never shown without its subject and new
  deadline, and a secret beside renewal is never renewal
  text. Card, table, map, inspector, and event log carry the
  same deadline and result, or name why they differ.
- **Type and colour come from tokens only.** Renewal text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Due, renewed, not-due, failed, rotated,
  and revoked states are never carried by accent colour,
  badge, dot, ring, dimmed row, or glyph alone; the state
  reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical renewal names and values stay
  one token isolated in `<bdi>` under Q4, subject and
  deadline words stay with them, and no mirroring reverses
  due and renewed, old and new, rotated and revoked, Iran
  and foreign, or remaining and elapsed. Fixed agent order
  under D4 is never re-sorted by renewal.
- **Renewal keeps its identity and actions.** Each surface
  names its subject in words; due rule, old-subject fate, and
  result are stated beside it and never by colour or glyph
  alone, and any action inside or beside renewal is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No deadline, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and survival are declared.** Renewal wraps with its
  surface without clipping subject, due rule, result,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating history is a named variant with a
  keyboard-reachable path to the full renewal list, never an
  omitted row alone. In forced-colors, renewal identity and
  state survive in system colours and words; under
  reduced-motion, countdown changes still without moving
  content or implying a renewal that did not happen.

## 4. Proposal gate

Every renewal change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a timestamp,
a state word, or direct labelling cannot carry the meaning
as well; the renewal identity, subject, actor or owner, due
rule, old-subject fate, new deadline, and consequence
semantics as published by Backend, including what happens on
silence, refusal, failure, expiry, revocation, and rollback
and when the renewal takes effect; the variant and its
control pattern and due/renewed/not-due rule; the surfaces
and sections affected; the renewal and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; renewal wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing renewal to fake validity,
hide a failed renewal, widen a lifetime silently, or carry
state is forbidden. No data, threshold, or effect is invented
here; an unproven renewal stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Renewal proof, every change

Proof is per surface, never per renewal in isolation, in FA
and EN, light and dark.

- Every renewal actually takes effect with its declared
  variant and semantics: the declared subject, actor, due
  rule, old-subject fate, and resulting deadline are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The renewal is announced with its subject and result; due,
  renewed, and not due read in words, and empty, loading, and
  failed states are named, never a failed subject dressed as
  renewed, a bare dash, a hidden hint, or a silently
  swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  due/renewed, old/new, or remaining/elapsed pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, due rule,
  result, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  renewal; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; renewal controls are
  reachable by keyboard with effect announced, a destructive
  or identity-replacing edit confirms with focus on Cancel,
  and a renewal change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, countdown
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never renewal acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared renewal
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Renewal state and empty text
  follow the same rule; no renewal or deadline word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A renewal surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No renewal change waives either gate; a
  destructive renewal action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no renewal surface labels a
  subject due, renewed, or not due from an invented
  comparison, and no bulk-selection renewal pattern is
  introduced under D1.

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

Unlike denominators are never added, averaged, or turned into
one renewal score. A renewal change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, actor or owner, and identity in words, C4 renewal,
due rule, result, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, actor or owner identity,
due-rule evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because a
certificate dot warning at a browser-chosen 15 days beside a
last-30-days renewal rule with the result living only in a
toast, regeneration replacing identity without a new expiry
or old-subject fate beside the control, token rotation naming
no grace, cutover, or consumers to update, and session
extension by silent activity collapsing into one silent swap,
with unknown, loading, and failed collapsed into dashes and
no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RNW1 | Manager verdict adopting this renewal process | Manager, UI/UX |
| RNW2 | One renewal family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RNW3 | Subject, actor or owner, due rule, old-subject fate, new deadline, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RNW4 | Subject identity, due rule, and result in words beside the subject, never a bare button or vanished toast | Frontend #1, QA |
| RNW5 | Unknown, loading, and failed renewal states named | Frontend #2, Backend |
| RNW6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RNW7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| RNW8 | Renewal state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RNW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RNW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next certificate, token, regeneration,
reissue, or session renewal change so variant, subject, due
rule, old-subject fate, and result apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
