# Expiry process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (expiry presentation,
naming, variants, subject/deadline/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every expiry, validity, deadline, renewal, and
time-to-live claim shown to or acted on by an operator —
a named subject whose validity was issued, renewed,
issued, renewed, or ended at a named time under a named
rule: certificates, enrollment tokens, release
selections, login and idle sessions, and terminal caps.
It is distinct from the expiry, session, health,
probe, watchdog, keepalive, observation, measurement,
and realtime processes: those govern how old a displayed
fact is, who is bound to whom, verdicts, sent traffic,
restart action, periodic signals, who saw a fact, the
claim of a number, and live updates; expiry governs
until when a named subject stays valid, which clock
decides, when warning starts, how renewal works, and
what consequence follows at the deadline. A secret
beside expiry is never expiry text. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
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
| Expiry presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared expiry treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Expiry identity, subject, issuer or owner, start, deadline, clock, warning point, renewal path, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject stays valid, who issued it, when it
starts and ends, which clock decides, when warning
starts, how renewal works, and what happens at the
deadline; UI/UX states how that deadline is presented, named, and reached. Neither may
invent the other's half: a expiry surface never states
valid, expiring, expired, renewed, or revoked Backend
did not publish, and no expiry is derived from a browser
timer, a days-left bucket, a colour, or a guess that a
recent render means a recent renewal.

## 2. Expiry on merged `dev` today

No expiry component ships, and meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `expiry` appears
28 times, `expired` 18, `expires` 18, `expires_at` 3,
`ttl` 53, `renew` 25, and `grace` 5, while
`forced-colors` is zero; whether a value is a certificate
deadline, an enrollment-token lifetime, a release-selection
validity instant, a login or idle-session end, or a
terminal cap is carried by adjacency and local labels, and
no surface names subject, issuer or owner, start, deadline,
clock, warning point, renewal path, and consequence beside
the state it colours.

Certificate expiry is the most complete grammar and still
local. The card honestly names domain or IP, source,
expiry, and days left beside the HTTPS address
(`app.js:8053`), warns in words when expiring soon with
renew-now or certbot auto-renew as the next actions
(`app.js:8069`), hides Renew for a custom certificate
whose owner renews it (`app.js:8066-8068`), and reports
not-due, renewed, and failed as distinct toasts with the
new expiry (`app.js:8112-8120`) — the honest exception
proving deadline and consequence can be stated. Yet the
shipped card is English-only beside translated neighbours
(`index.html:3396-3404`), the dot turns offline under a
browser-chosen 15 days (`app.js:8046-8047`) while the
alert rule names its own cert-expiry warning days
(`meshtabs.js:318`, `3748`), a missing expiry renders as
an empty word after "expires", and a failed refresh
leaves placeholder text standing, so unreported, expired,
and unread are one card.

Enrollment-token lifetime is a second grammar of days
without a deadline. The wizard honestly names token
validity in days in FA and EN, defaults to 365, and says
the token expires after that many days and is single-use
(`meshtabs.js:183-192`, `2475`), live-clamps above 365 so
the field never shows a value the mint would silently
rewrite, and sends `expires_days` with role, label, and
datacenter (`meshtabs.js:2679`). But the other add-agent
flow ships the same fact as "Expiry (days)" defaulting to
7 (`index.html:3651-3652`), minting silently clamps the
typed value into 1-365 and parses empty as 365
(`meshtabs.js:2678`), and no surface states the resulting
calendar deadline, clock, or what an expired unused token
does next, so 7-day, 365-day, typed, and applied lifetimes
are one number field.

Release-selection expiry is a third grammar, enforced but
invisible. Expiry is a real validity instant the
browser checks: a selection counts only while its
`expires_at` is in the future, a malformed instant is
rejected, and an expired selection is named in words as
no longer current with check-again as the next action
(`app.js:4808-4822`). Yet the deadline and remaining time
are never shown beside the selection, so the operator
learns of expiry only by refusal, and the same word
"expired" also names a login session and an invalid token
(`app.js:224`, `4946`) with different consequences.

Session and terminal ends are the fourth grammar, where
expiry is a silent swap. The idle card honestly states
its rule — sign out after this many minutes without
clicks or key presses, background refresh is not
activity, 0 is off, 5-1440 minutes (`index.html:3349-3353`)
— and the terminal honestly names its 10-minute idle
kill and 30-minute cap (`index.html:3386`, `3454`). But
the idle refresh swallows failure, so unread and 0-saved
are one field, and saving parses empty as 0 = off with an
English-only toast (`app.js:5566-5568`); a 401 shows the
login screen and throws "session expired" while error
reporting suppresses session messages because the login
screen handles it (`app.js:71`, `224`, `14221`), and
changing the password invalidates all other sessions
(`index.html:3298`) — so idle expiry, manual logout,
invalidation, and failed logout are one page with no word
for which end happened or what work was lost. `title=`
appears 114 times across the checked files, with no
declared rule for which deadline an expiry surface uses.

## 3. The expiry contract

- **Expiry must earn its claim.** A expiry surface
  is presented only when it names a real, Backend-published
  subject, issuer or owner, start, deadline and clock,
  warning point, renewal path, and consequence,
  and a manager verdict records why that variant, rather
  than a timestamp, a state word, or direct labelling,
  carries the meaning. Expiry never creates a valid,
  expiring, expired, renewed, or revoked claim Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  expiry alone. Inventing a expiry dialect per
  section, and calling a certificate deadline, a token
  lifetime, a release validity instant, an idle-session
  end, and a terminal cap the same expiry without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Expiry is exactly one of: certificate (a named domain or
  IP, issuer, expiry instant, warning point, and renewal
  owner named); enrollment token (a single-use lifetime
  with resulting deadline and unused-expired consequence
  named); release selection (a validity instant with
  remaining time and check-again consequence named);
  login or idle session (an inactivity or absolute end
  with warning and lost-work consequence named); or
  terminal cap (idle kill and absolute cap with remaining
  time named). Each variant states its subject, issuer or
  owner, start, deadline, clock, warning point, renewal
  path, and consequence in the same declaration and is
  never a second badge, days-left number, or bare dash in
  expiry clothing.
- **Valid, expiring, and expired are three facts.**
  Valid names a deadline still ahead, expiring names a
  published warning point crossed, and expired names a
  deadline passed; renewed, revoked, invalidated,
  not-yet-valid, unreported, and not applicable are
  further distinct facts. Each is named in words and never
  collapsed into one badge, toast, days-left number, or
  success signal. A renewed subject is never the old
  deadline extended by silence, an expired token is never
  merely unused, and an invalidated session is never an
  idle expiry.
- **Subject, deadline, and consequence are stated in
  words, never a bare days-left number.** Every surface
  names its subject and issuer or owner, the start and
  deadline with their clock, the remaining time, the
  warning point it is measured against, the renewal path,
  and what happens next, in FA and EN where the surface
  does not already name them ("certificate for
  panel.example.com expires 2027-01-01 UTC, 20 days left,
  auto-renew in the last 30 days"), and any badge or
  number only reinforces the word. Deadline, warning,
  renewal, and expiry semantics are Backend facts and are
  never decided by a browser timer, a days-left bucket, a
  hardcoded threshold, or colour alone; `title` alone is
  never the reason, and card, table, and inspector never
  disagree about the deadline.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable deadline, start, warning
  point, or renewal result is named in words and never a
  bare dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed read names the failure and the
  retry and never leaves an expired subject dressed as valid,
  and a deadline shown before a fresh read is labelled
  with its read time. State text follows the single copy system
  in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — renew now, reissue,
  check again, extend validity, or read-only declaration —
  with its keyboard model stated once; the same fact is
  never a days-left number in one surface and a badge in another
  without a verdict recording why. Changing a lifetime, warning
  point, renewal rule, or deadline states whether it
  applies immediately, on next check, or on restart, what
  it interrupts, and what the rollback is, before the
  operator commits; a destructive action beside expiry
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Valid, expiring, expired, renewed, revoked,
  invalidated, unreported, not applicable, and
  not-yet-valid are different
  facts, each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a dim badge, an
  empty expiry word, or a default the browser supplies. A changed
  threshold or expiry is never applied silently: the
  current rule and the rule that will apply are both named
  before saving, and an empty or invalid field is rejected
  in words, never parsed into off, never-expires, or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, start, deadline,
  warning point, and consequence; remaining time is named
  with its clock and never silently replaces the deadline,
  a days-left number is never shown without its subject
  and deadline, and a secret beside expiry is never
  expiry text. Card, table, map, inspector, and event
  log carry the same deadline and warning point, or name why they
  differ.
- **Type and colour come from tokens only.** Expiry
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Valid, expiring, expired, renewed,
  revoked, and failed states are never carried by accent
  colour, badge, dot, ring, dimmed row, or glyph alone;
  the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical expiry names and values
  stay one token isolated in `<bdi>` under Q4, subject and
  deadline words stay with them, and no mirroring reverses
  valid and expired, start and deadline, renewed and
  revoked, Iran and foreign, or remaining and elapsed. Fixed agent order
  under D4 is never re-sorted by expiry.
- **Expiry keeps its identity and actions.** Each
  surface names its subject in words; deadline, warning point, and
  consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside expiry is
  a real control keeping the 32px fine-pointer and 44px
  touch floors. No deadline, reason, or renewal path is reachable only
  by hover or `title`.
- **Size and survival are declared.** Expiry wraps with
  its surface without clipping subject, deadline, warning point,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating history is a named variant with a
  keyboard-reachable path to the full deadline list, never an
  omitted row alone. In forced-colors, expiry identity
  and state survive in system colours and words; under
  reduced-motion, countdown changes still without moving
  content or implying a renewal that did not happen.

## 4. Proposal gate

Every expiry change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
timestamp, a state word, or direct labelling cannot carry
the meaning as well; the expiry identity, subject,
issuer or owner, start, deadline and clock, warning
point, renewal path, and consequence semantics as
published by Backend, including what happens on silence,
refusal, failure, expiry, revocation, and rollback and
when the expiry takes effect; the variant and its control
pattern and valid/expiring/expired rule; the surfaces and sections
affected; the expiry and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; expiry wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing expiry to fake
validity, hide a failed renewal, widen a lifetime
silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven expiry stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Expiry proof, every change

Proof is per surface, never per expiry in isolation, in
FA and EN, light and dark.

- Every expiry actually takes effect with its declared
  variant and semantics: the declared subject, source,
  clock, warning state, renewal path, and consequence are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The expiry is announced with its subject and deadline;
  valid, expiring, and expired read in words, and empty,
  loading, and failed states are named, never an expired
  subject dressed as valid,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  valid/expired, start/deadline, or remaining/elapsed pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, deadline,
  warning point, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  expiry; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; expiry controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  expiry change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  countdown transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never expiry acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared expiry
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Expiry state and empty text follow the same rule; no
  expiry or deadline word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  expiry surface inside that drawer follows this
  process, and closing the drawer returns focus to the
  invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No expiry change waives either gate; a
  destructive expiry action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no expiry surface
  labels a subject valid, expiring, expired, or renewed
  from an invented comparison, and no bulk-selection
  expiry pattern is introduced under D1.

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
into one expiry score. A expiry change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, issuer or owner, and identity in words, C4
expiry, deadline, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, issuer or owner identity,
deadline evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because a
a certificate dot warning at a browser-chosen 15 days
beside a separate alert rule, token lifetimes defaulting
to 7 in one flow and 365 in another with silent clamping
and no calendar deadline, a release validity instant
learned only by refusal, and idle, logout, invalidation,
and terminal caps collapsing into one silent swap, with unknown, loading, and failed
collapsed into dashes and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EXP1 | Manager verdict adopting this expiry process | Manager, UI/UX |
| EXP2 | One expiry family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EXP3 | Subject, issuer or owner, start, deadline, clock, warning point, renewal path, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| EXP4 | Subject identity, deadline, warning point, and consequence in words, never a bare days-left number or badge | Frontend #1, QA |
| EXP5 | Unknown, loading, and failed expiry states named | Frontend #2, Backend |
| EXP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EXP7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| EXP8 | Expiry state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EXP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EXP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next certificate, token,
release-selection, session, or terminal expiry change
so variant, subject, deadline, warning point, and
consequence apply from
the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
