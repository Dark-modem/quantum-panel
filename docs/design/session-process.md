# Session process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (session presentation,
naming, session variants, parties/lifetime/expiry/state
presentation, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every session shown to an operator — a named relationship
between parties that begins, stays active or idle, and ends:
the panel login session and its idle timeout, tunnel and
cluster control sessions, the terminal shell session, SSH
sessions to foreign servers, concurrent connection sessions,
and any future aggregate or benchmark session claim. A
session is a bounded relationship with an end, never by
itself a health verdict, a heartbeat, or proof data flows.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.
Session secrets, cookies, and tokens are never session text
and never appear in any surface governed here.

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
| Session presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared session treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Session identity, subject, parties, lifetime, idle/expiry rule, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each session binds, between which parties, for how long,
which idle or expiry rule ends it, when a change takes
effect and persists, and what warning point or consequence
applies; DevOps owns credential and server-token matters;
UI/UX states how that session is presented, named, and
reached. Neither may invent the other's half: a session
surface never states parties, lifetime, expiry, eligibility,
effect, or warning point Backend did not publish, and no
active, idle, or ended state is derived from a browser
clock, a hardcoded limit in markup, or a guess about how
long inactivity probably means signed out.

## 2. Session on merged `dev` today

No session component ships, and session meaning is rebuilt
per surface under competing grammars. Across the eleven
panel files checked, `session` appears 75 times, `Session`
23, `sessions` four, `logout` 25, `login` 78, `idle` 67,
and `expiry` 16, while `forced-colors` is zero; whether a
word means the operator's login, a tunnel control channel,
a root shell, an SSH link, or a counted connection is
carried by adjacency and local labels, and no surface names
subject, parties, start, lifetime, idle rule, and end
together beside the state it colours. Session is distinct
from heartbeat: heartbeat proves a subject was heard from;
a session binds parties until it ends, and either can be
true without the other.

The login session is the fullest grammar and still local.
The idle-timeout card honestly names its rule — sign out
after this many minutes without clicks or key presses,
background refresh does not count, 0 is off, 5–1440 minutes
(`index.html:3350-3354`) — and activity is honestly marked
only within 30 seconds of real input (`app.js:203-208`).
Yet the card ships English-only beside translated
neighbours, its refresh failure is swallowed so an
unreadable setting and a saved 0 are one field
(`app.js:5566`), saving parses an empty field to 0 and
announces success in English only (`app.js:5567-5569`), and
no surface names when this session began, when it will end,
or how much idle time remains, so active, about to expire,
and expired-until-the-next-request are one picture. Expiry
itself is a idle swap: a 401 shows the login screen and
throws "session expired" (`app.js:222-224`, `14221`), error
reporting suppresses session messages because "login screen
already handles this" (`app.js:71`), and logout is
best-effort — failure falls through to the same login
screen (`app.js:550`, `4637`) — so signed out, expired,
invalidated by a password change (`index.html:3298`), and
logout-failed are one screen with no word for which end
happened or what work was lost.

Control sessions are a second grammar, a layer word. Tunnel
health honestly names Service, Session, and Data as three
layers (`index.html:1975`, `3005`; `app.js:8441`, `8534`)
and cluster members honestly read Connected, Running not
connected, or Stopped (`app.js:11491`, `11844`) with control
session connected or none and up-since in the inspector
(`app.js:11813`) — parties and state in words. Yet the
session layer is a badge word with no start, lifetime, or
last-activity beside it, a live control session makes an
ICMP-unanswered link "session up" (`app.js:3644-3651`), and
Bagher's session badge collapses linked, running-unlinked,
and stopped into Connected or Not connected
(`app.js:1750`), so a fresh session, an old idle session,
and a session carrying no data are one word and the
operator cannot tell binding from flowing.

The terminal session is a third grammar, limits without a
clock. Enable honestly confirms a root shell in the browser
tab, same login session, single shell, 10-minute idle kill,
audit-logged commands (`app.js:5643`), the meta line repeats
single session, 10m idle kill, 30m cap (`app.js:5707`;
`index.html:3454`), and kill honestly confirms the shell
ends immediately and unsaved state is lost (`app.js:5739`)
— consequence in words, the exception that proves an end
can be stated. Yet no surface counts down idle or cap time,
an ended session is a toast or a disconnect word
(`app.js:5713`), kill with no session warns in English only
(`app.js:5738`), and the same login session ending under
the shell is never named beside it, so about-to-be-killed,
idle-killed, cap-ended, and login-expired are one absence.

SSH and counted sessions are a fourth grammar, sessions as
plumbing. Copy honestly states this Iran server keeps its
own SSH session to every foreign server, each forwarding
its own ports (`index.html:3911`), and the activity chart
honestly subtitles active concurrent connections and
session stream over time (`app.js:751`) — parties and
population in words. Yet no surface lists those SSH
sessions with start, state, or end, the chart's session
count names no window, parties, or counting basis beside
the number, and "Session 1" and "Session 2" engines
(`index.html:3250`, `3278`) reuse the word for delivery
milestones, so a bound relationship, a counted stream, and
a project phase are one word. `title=` appears 114 times
across the checked files, with no declared rule for which
signal a session uses.

Everywhere else session coverage is absent without a word.
Dashboard, agents, topologies, cores, and benchmark
surfaces show status, health, and counts with no companion
word for which sessions bind them, since when, or what
their ending would do, so a subject held by a live session
and a subject with none are one picture, and no surface
names session coverage as unreported rather than fine.
Absence, binding, and ending are the same signal.

## 3. The session contract

- **Session must earn its binding claim.** A session surface is
  presented only when it names a real, Backend-published
  session fact for a named subject and evidence and a manager
  verdict records why that variant, rather than a state word,
  a health verdict, a heartbeat, or direct labelling, carries the
  meaning. It never creates a parties, lifetime, expiry rule, eligibility,
  effect, or warning point Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by session alone.
  Inventing a session dialect per section, and calling a
  login, a control channel, and a counted stream the
  same session without a published meaning, are forbidden.
- **One family, named variants, declared semantics.** Session
  is exactly one of: login session (the operator bound to
  the panel, idle rule and end named); control session (a
  tunnel or cluster channel between named parties, start
  and state named); terminal session (a shell bound to the
  login session, idle kill and cap named); SSH session (a
  server-to-server link, parties and forwarded scope
  named); or counted session (concurrent connections over
  a named window, counting basis named). Each
  variant states its subject, parties, lifetime, evidence,
  expiry rule, and failure/end consequence in the
  same declaration and is never a second toast, badge, or bare
  count in session clothing.
- **Active, idle, and ended are three facts.**
  Active is a session inside its declared lifetime with
  recent activity, idle is a session inside its lifetime
  without activity, and ended is a session past its expiry
  rule or closed by a named party, each with its
  consequence; each is named in
  words and never collapsed into one toast, badge, glyph, or
  success signal. A idle subject is never shown as down
  without a published threshold, a ended picture is never
  shown as a idle subject, a last-seen age is never shown
  as a health verdict, and a terminal names its population
  and window.
- **Subject, parties, lifetime, and end are stated in words,
  never a bare number.** Every session surface names its
  subject, evidence, parties and lifetime with evidence basis, direction, active/idle/
  ended state, last-activity age or persistence, and what happens on
  ending, refusal, or failure in FA and EN where the surface
  does not already name them ("agent session: active 20
  seconds ago; sessions every 30 seconds; idle after 2
  minutes"), and any badge or meter only reinforces
  the word. Ending-threshold eligibility, parties meaning, effect,
  and warning points are Backend facts and are never decided
  by a browser default, markup constant, or hardcoded
  preference; `title` alone is never the session.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable parties, lifetime, subject, or effect
  result is named in words and never a bare dash, a bare
  `?`, a hidden hint, an empty status, or a idlely
  swallowed fetch; a failed read names the failure and the
  retry and never leaves an ended session dressed as current,
  and a ended reading shown before fresh data is never shown
  as fresh. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant declares
  one action pattern — explicit apply action, read-only
  declaration, or lifetime/expiry-rule field — with its keyboard
  model stated once; the same session is never an unnamed
  glyph on one surface and a named pair on another without a
  verdict recording why. Changing session states whether it
  applies immediately, on reconnect, or on expiry, what it will
  replace or retain, and what the rollback is, before the
  operator commits; a destructive action beside session
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Heard,
  idle, ended, never-active, unavailable,
  down, not applicable, and unreported are different facts,
  each named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed lifetime or threshold is never applied idlely:
  the typed value and the value that will apply, in the same
  evidence, are both named before saving, a lifetime is never idlely
  defaulted, clamped, or converted, and an emptied lifetime
  or expiry field is rejected in words rather than read
  back as a browser default or as 0 = off.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published parties, lifetime, subject, evidence,
  state, and persistence; a converted or truncated value is
  named as transformed beside the published spelling and
  never idlely replaces it, a value is never shown without
  its subject, direction, and state, a terminal names the
  population it counts over, and a secret beside session is
  never session text. Card, table, and copied report carry the
  same value at the same declared evidence and precision, or name
  why they differ.
- **Type and colour come from tokens only.** Session text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Heard, idle, ended,
  never-active, and warning states are never carried by accent
  colour, badge, dot, meter, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical session values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses active and
  idle, idle and ended, lifetime and remaining time, Iran and
  foreign, inside and outside the tunnel, or login and
  terminal session. Fixed agent order under D4 is never re-sorted by
  session.
- **Session keeps its identity and actions.** Each session
  surface names its subject in words, its subject, parties or
  lifetime, state, and consequence are stated beside it and never
  by colour or glyph alone, and any action inside or beside
  it is a real control keeping the 32px fine-pointer and 44px
  touch floors. No session option, member, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Session wraps with its
  surface without clipping subject, parties, lifetime, state,
  consequence, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating session surface is a named variant with a
  keyboard-reachable path to the full declaration, never an
  omitted row alone. In forced-colors, session identity and
  state survive in system colours and words; under
  reduced-motion, session changes still without moving content
  or implying a fresh reading that did not happen.

## 4. Proposal gate

Every session change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a latency/loss pair, or direct labelling cannot
carry the meaning as well; the session identity, subject,
evidence, parties, lifetime, expiry rule, eligibility, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and rollback
and when the session takes effect; the variant and its
control pattern and active/idle/ended rule; the
surfaces and sections affected; the session and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; session wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
session to fake evidence, hide a pending change, widen a
threshold idlely, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven session
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Session proof, every change

Proof is per surface, never per session in isolation, in
FA and EN, light and dark.

- Every session surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, parties, lifetime, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Session is announced with its subject and scope;
  active, idle, and ended read in words, and
  empty, loading, and failed states are named, never a ended
  session, a bare dash, a bare `?`, a hidden hint, or a
  idlely swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  active/idle, lifetime/expiry-rule, Iran/foreign, or
  inside/outside pair is idlely reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, parties,
  lifetime, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  session; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; session controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  session change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  session transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never session acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared session
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never idlely shrinks, and a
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
  and exact FA/EN text of #77 are the single parties for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Session state and empty text
  follow the same rule; no session or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Session inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No session change waives either gate; a
  destructive session action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No ended threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no session labels a
  surface active, idle, or ended from an invented
  comparison, and no bulk-selection session pattern is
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
one session score. A session change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, lifetime, and identity in words, C4 session,
transitions, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, parties and identity,
session and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries an
agent last-seen age computed in the browser beside a bare
dash for never-active, a control session promised in copy
but never shown sessioning beside a raw hub last-seen string, a
fleet terminal honestly naming checked time and age under a
browser-defaulted interval, and terminal and counted sessions
with real lifetimes named nowhere beside the state they keep
fresh, with unknown, loading, and
failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SES1 | Manager verdict adopting this session process | Manager, UI/UX |
| SES2 | One session family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SES3 | Subject, evidence, parties, lifetime, expiry rule, eligibility, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| SES4 | Subject identity, parties, lifetime, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| SES5 | Unknown, loading, and failed session states named | Frontend #2, Backend |
| SES6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| SES7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| SES8 | Session state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SES9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SES10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next check, action, schedule, alert,
or counted session change so
variant, subject, parties, lifetime, and end apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
