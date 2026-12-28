# Opt-out process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (opt-out presentation,
naming, opt-out variants, participant/subject/default/scope/
effect/rejoin/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every opt-out from default or standing participation shown
to or performed by an operator, agent, tunnel, or endpoint
— a named participant leaving a named programme, channel,
pool, check, or exposure they would otherwise be part of,
with the default they leave, what stops, when it stops,
what is kept, and how they rejoin: unchecking external
alerts, excluding a tunnel from a cluster pool it would
join by itself, disabling the metrics endpoint scrapers
read, declining active measurement, and any future
aggregate opt-out claim. Opt-out is leaving participation
that was on by default or by standing enrolment, never by
itself withdrawing a consent once granted (withdrawal),
the other party ending it (revocation), participation
lapsing on its own (expiry), opting in, disabling a
feature for everyone, or proof the leaving took effect
(receipt). Closing a dialog, dismissing a toast, reloading
the page, and leaving a field empty are never opt-out
unless a published rule says so. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts. Bot tokens, webhook secrets,
signatures, and other credentials are never opt-out text
and never appear in logs, toasts, or copied reports
governed here.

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
| Opt-out presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared opt-out treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Opt-out identity, participant, subject, default, scope, effect, timing, partial opt-out, rejoin, eligibility, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who opted out of what participation for what
subject, what the default was, over what scope, what stops
and when, what is kept, whether opt-out can be partial,
and how the participant rejoins; DevOps owns credential
and server-token matters; UI/UX states how that opt-out is
requested, named, and reached. Neither may invent the
other's half: an opt-out surface never states a default,
effect, timing, or rejoin path Backend did not publish,
and no opted-out, still-participating, or failed state is
derived from a browser timer, a dismissed toast, a reload,
or a guess about what the operator probably intended.

## 2. Opt-out on merged `dev` today

No opt-out component ships, and leaving default or
standing participation is rebuilt per surface under
competing grammars. Across the nine panel files checked,
`opt-out`, `opt out`, `optout`, and `unsubscribe` appear
zero times and `opt-in` once, in a code comment, while
`participat` appears once, in a translation string,
`exclude` six times, `consent` six, `disable` 460, and
`enable` 284, and `forced-colors` is zero; whether a word
means unchecking alerts, excluding a tunnel from a pool,
disabling an endpoint, or declining measurement is carried
by adjacency and local labels, and no surface names
participant, subject, default, scope, what stops, when,
what is kept, and the rejoin path beside the participation
being left. Opt-out is distinct from withdrawal,
revocation, and expiry: withdrawal takes back a consent
granted, opt-out leaves participation that was on by
default or standing enrolment, revocation is the other
party ending it, and expiry is it lapsing alone.

Pool exclusion is the fullest grammar and still local:
the pool save honestly keeps tunnels left out that serve
the port from joining by themselves, recording them as
`excluded` beside the checked members (`app.js:11316-11317`,
`11167`), so non-participation is a stored fact, not an
absence. But no surface names, in words beside the tunnel,
that it is opted out of the pool, who excluded it, whether
exclusion survives the next pool edit by rule or by the
previous list being carried forward, or how it rejoins
beyond being checked again; an unchecked tunnel, an
excluded tunnel, and a tunnel that never served the port
are one empty checkbox.

Alert opt-out is the second grammar, leaving as an
unchecked box: the external-alerts card honestly states
its contract — only state changes are sent, a minimum gap
per link, the first reading after restart only a baseline
(`index.html:3328`) — and names both channels, webhook and
Telegram (`index.html:3330-3331`). But leaving is
unchecking Enable alerts and saving (`index.html:3329`,
`app.js:5523`), with no word that unchecking is opt-out,
what happens to queued alerts, whether channel credentials
stay stored for rejoining, or whether opting out of
Telegram alone differs from opting out of alerts entirely;
and a failed settings read is swallowed in an empty catch
(`app.js:5519`), so opted out, never enrolled, and
unreadable are one unchecked box.

Endpoint-exposure opt-out is the third grammar, leaving
as a disable: the metrics card honestly names the state in
words — disabled, or enabled for a scraper with a token
shown once (`index.html:3319`, `app.js:5473`) — so
participation and non-participation are both sayable. But
Disable sits beside Rotate with no confirmation naming
that scrapers stop, its result is an English-only toast
(`app.js:5481`), and no surface names when scraping stops,
whether the token survives for rejoining or a fresh one is
needed, or who opted the endpoint out; opted out, never
enabled, and unreadable after a swallowed read
(`app.js:5473`) are one card.

Measurement non-participation is the fourth grammar, the
opt-out with no surface at all: the benchmark wizard
honestly requires consent from both endpoints with cleanup
acknowledged separately by each (`index.html:3109`), so
declining before a run is a real state. But no surface
lets either endpoint opt out of future measurement, names
what opting out stops, whether partial samples survive, or
which endpoint declined; a missing peer collapses to a
bare dash in the cleanup receipts (`app.js:10217`), so
opted out, refused once, unreported, and unsupported are
one hint. The one `opt-in` in the panel is a code comment
on an exact-version update form (`meshtabs.js:3495`), so
joining has a named grammar in code while leaving has
none in words. `title=` appears 99 times.

## 3. The opt-out contract

- **Opt-out must earn its opt-out claim.** A
  opt-out surface is presented only when it names a
  real, Backend-published opt-out fact for a named
  participant, subject, and participation and a manager
  verdict
  records why that variant, rather than a state word, a
  toast alone, or direct labelling, carries the meaning.
  It never creates a subject, effect, timing, or rejoin
  path Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by opt-out alone. Inventing
  an opt-out dialect per section, and calling an
  unchecked box,
  a pool exclusion, and an endpoint disable the same
  opt-out without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Opt-out is exactly one of: channel opt-out (named
  participant, channel, what stops being sent, what
  credentials stay stored, and the rejoin path); pool or
  programme exclusion (named participant, pool, the
  default it would join by, and how it rejoins);
  endpoint-exposure opt-out (named endpoint, who reads it,
  when reading stops, and whether rejoin needs a fresh
  credential); measurement non-participation (named
  subject and both endpoints, what stops, and the fate of
  partial results); or declared non-opt-out (withdrawal,
  revocation, expiry, opt-in, and feature disable named
  as what they are, never dressed as leaving default
  participation). Each variant states its
  participant, subject, scope, effect, timing, and rejoin
  path in the same declaration and is never a second
  toast, badge, toggle, or bare button in opt-out
  clothing.
- **Participating, opt-out requested, and opted out are
  three facts.** Participating is the published participation
  still standing, opt-out requested is the named
  participant's leaving not yet in effect, and opted out is
  the published leaving with what stopped and when; failed
  opt-out — the participant still participating — is a
  further distinct fact, each named in words and never
  collapsed into one toast, badge, glyph, or absence. A
  dismissed dialog is never shown as opted out, a reload
  is never shown as a deliberate opt-out, one
  endpoint's opt-out is never shown as both, a partial
  opt-out is never shown as total, revocation is never
  shown as opt-out, expiry is never shown as
  opt-out, and a stale opt-out record is never
  shown as fresh.
- **Subject, effect, timing, and rejoin are stated in
  words, never a bare toggle.** Every opt-out surface
  names its participant, subject, default, scope, what
  stops, when it stops, what stays stored or running,
  and how the participant rejoins, in FA and EN where
  the surface does not
  already name them ("external alerts: opted out by the
  operator, queued alerts dropped, channel settings
  kept"), and any badge or dot only reinforces the word.
  Effect, timing, partial-opt-out, and warning points
  are Backend facts and are never decided by a browser
  timer, markup constant, or hardcoded preference;
  `title` alone is never the opt-out.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable subject, effect, timing, or
  opt-out state is named in words and never a bare
  dash, a bare `?`, a hidden hint, an empty status, or a
  silently swallowed fetch; a failed opt-out names the
  failure, what was attempted, that the participant is
  still participating, and the retry, and a stale record shown
  before fresh data is never shown as fresh. State text
  follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — channel toggle with named
  effect, pool exclusion with named default, endpoint disable with
  named rejoin, or measurement opt-out with named fate
  of partial results — with its keyboard model stated once;
  the same opt-out is never an unnamed glyph on one
  surface and a named pair on another without a verdict
  recording why. Opting out states what stops, when,
  what stays, and how the participant rejoins, before the
  participant commits; a destructive or irreversible
  opt-out confirms with focus on Cancel, never on the
  danger button.
- **Defaults and absence keep their meaning.** Participating,
  opt-out requested, opted out, failed, refused,
  expired, revoked, never-enrolled, unavailable, not
  applicable, and unreported are different facts, each
  named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed scope or timing is never applied
  silently: the typed value and the value that will
  apply, in the same unit, are both named before saving,
  a limit is never silently defaulted, clamped, or
  converted, and emptying a field is rejected in words or
  named as the opt-out it performs, never read back as
  a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published participant, subject, scope,
  effect, and opt-out state; a converted or truncated
  value is named as transformed beside the published
  spelling and never silently replaces it, opt-out is
  never shown without its participant, subject, and scope, a
  count names the population and period it counts over,
  and a credential is never opt-out text. Card, table,
  list, and copied report carry the same state at the
  same declared meaning, or name why they differ.
- **Type and colour come from tokens only.** Opt-out
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Participating,
  requested, opted out, failed, and warning states are
  never carried by accent colour, badge, dot, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical opt-out values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  participating and opted out, opted out and revoked, participant
  and subject, Iran and foreign endpoint, or opt out and
  rejoin. Fixed agent order under D4 is never re-sorted
  by opt-out.
- **Opt-out keeps its identity and actions.** Each
  opt-out surface names its participant in words; its
  subject, default, scope, effect, timing, state, and rejoin
  path are stated beside it and never by colour or glyph
  alone, and any action inside or beside it is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No opt-out option, scope, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Opt-out wraps
  with its surface without clipping participant, subject,
  scope, effect, timing, state, rejoin, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating opt-out
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, opt-out identity and state
  survive in system colours and words; under
  reduced-motion, opt-out changes still without moving
  content or implying an ending that did not happen.

## 4. Proposal gate

Every opt-out change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the opt-out identity,
participant, subject, default, scope, effect, timing,
partial
opt-out, rejoin, eligibility, and persistence
semantics as published by Backend, including what happens
on failure, opt-out mid-action, expiry racing
opt-out, and rollback and when the opt-out takes
effect; the variant and its control pattern and
participating/requested/opted-out rule; the surfaces and
sections affected; the opt-out and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; opt-out wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
measured. Repurposing opt-out to fake an ending, hide
a participant still participating, widen a scope silently, or
carry state is forbidden. No data, threshold, or effect
is invented here; an unproven opt-out stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Opt-out proof, every change

Proof is per surface, never per opt-out in isolation,
in FA and EN, light and dark.

- Every opt-out surface actually takes effect with its
  declared variant and semantics: the declared participant,
  subject, default, scope, effect, timing, state, and rejoin
  path are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- Opt-out is announced with its participant and scope;
  participating, requested, and opted out read in words, a failed
  opt-out states the participant is still participating, and
  empty, loading, and failed states are named, never a
  stale record, a bare dash, a bare `?`, a hidden hint,
  or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no participating/opted-out, opted-out/revoked,
  participant/subject, or Iran/foreign endpoint pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no participant, subject,
  scope, effect, timing, state, rejoin, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  opt-out; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; opt-out
  controls are reachable by keyboard with effect
  announced, a destructive opt-out confirms with focus
  on Cancel, and an opt-out change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, opt-out transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never opt-out acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   opt-out treatment and the pilot surface in one pull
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
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after
  proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns
  text and acceptance; QA verifies. Zero of 62 keys are
  wired today. Opt-out state and empty text follow
  the same rule; no opt-out or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a totaled form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Opt-out inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No opt-out change waives either gate; a
  destructive opt-out still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no opt-out
  labels a surface participating, requested, or opted out
  from an invented comparison, and no bulk-selection
  opt-out pattern is introduced under D1.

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
into one opt-out score. An opt-out change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 participant, subject, and identity in words, C4
opt-out effect, timing, rejoin, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, participant and
identity, opt-out effect/timing/rejoin and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries pool exclusion
recorded without words beside the tunnel, alert opt-out
as a silent unchecked box, endpoint-exposure opt-out
behind an English-only toast, and measurement
non-participation with no surface at all, with unknown,
loading, and failed collapsed into unchecked boxes and
swallowed reads and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| OPT1 | Manager verdict adopting this opt-out process | Manager, UI/UX |
| OPT2 | One opt-out family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| OPT3 | Participant, subject, default, scope, effect, timing, partial opt-out, rejoin, eligibility, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| OPT4 | Participant identity, subject, default, scope, effect, timing, state, and rejoin in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| OPT5 | Unknown, loading, and failed opt-out states named, still-participating stated | Frontend #2, Backend |
| OPT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| OPT7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| OPT8 | Opt-out state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| OPT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| OPT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next channel opt-out,
pool exclusion, endpoint-exposure opt-out, measurement
non-participation, or declared non-opt-out change so
variant, participant, subject, default, scope, effect,
timing, and rejoin apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
