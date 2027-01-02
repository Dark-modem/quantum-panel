# Invalidation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (invalidation
presentation, naming, variants, voided-subject fate and
result presentation, keyboard and touch behaviour, and
visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every invalidation
claim shown to or acted on by an operator — a named
subject that was trusted or current and is declared no
longer so, by a named trigger, with a named scope and a
named replacement path: panel sessions, release
selections and generations, cached readings, form and
token values, panel files, and received payloads. It is
distinct from the revocation, expiry, freshness,
validation, refresh, rotation, and session processes:
those govern an actor ending validity, until when a
subject stays valid, how old a reading is, whether an
input is well-formed, re-reading a value, what replaces
what, and who is bound to whom; invalidation governs
what event or condition voids prior trust, what exactly
is voided and what survives, whether the voiding is
announced or silent, and what the operator does next. A
secret beside invalidation is never invalidation text.
It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev`
evidence counts.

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
| Invalidation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared invalidation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Invalidation identity, subject, trigger, scope, surviving subjects, replacement path, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject is voided, what voided it, what
survives, and what replaces it; UI/UX states how that
voiding is presented, named, and reached. Neither may
invent the other's half: an invalidation surface never
states invalidated, superseded, still-valid, or
re-checkable Backend did not publish, and no invalidation
is derived from a login screen, a greyed chart, a
vanished row, or a guess that silence means the subject
was voided.

## 2. Invalidation on merged `dev` today

No invalidation component ships, and meaning is rebuilt
per surface under competing words. Across the eleven
panel script, markup, and style files checked,
`invalidate` appears twice, `invalidated` and
`invalidation` are zero, and `invalid` appears 15 times,
while `cache` appears 79 times, `stale` 31, `refresh`
127, `reload` 23, and `forced-colors` is zero; whether
a word voids every other session, a release selection
whose generation moved, a cached traffic reading, a
form value, a stored token, the panel's own files, or a
received inbox payload is carried by adjacency and local
labels, and no surface names subject, trigger, scope,
surviving subjects, replacement path, and consequence
beside the control or reading it voids.

Release-selection invalidation is the most complete
grammar and still local. The channel code honestly
checks freshness against a published expiry and names
the voided selection in words — "This release selection
is no longer current. Check the channel again."
(`app.js:4808-4809`) — honestly refuses to post a
candidate whose channel or generation no longer matches
(`app.js:4832`), and honestly renders the same stale
word beside the update message instead of applying
(`app.js:5256`, `5335`). Yet the generation, the expiry
moment, and what superseded the selection are never
named beside the control, the cache hint honestly states
release information is cached for up to 10 minutes
(`index.html:3181`) while the hint text is later replaced
by a different sentence (`app.js:5049-5050`), so a
selection voided by time, voided by a newer generation,
and merely unchecked are one message once the operator
leaves the card.

Session invalidation is a second grammar, a mass voiding
named once and then silent. Changing the panel password
honestly states that it invalidates all other sessions
(`index.html:3298`, translated at `i18n-fa.js:749`), and
a 401 honestly shows the login screen and throws
"session expired" (`app.js:222`, `14221`). But the error
reporter honestly suppresses every session, expired, or
unauthorized message because the login screen handles it
(`app.js:71`), no surface names how many sessions were
voided, whether the current session survives by rule or
by accident, or whether the voiding was a password
change, an idle timeout, or a server restart, so a
session voided by the operator, voided by policy, and
never established are one login screen.

Cached-reading invalidation is a third grammar, trust
voided and restored without a word. The dashboard
honestly hydrates cached server traffic only when its
scope is still `server`, refusing pre-migration tunnel
counters as server totals (`app.js:2602-2619`), honestly
removes the cached reading when traffic becomes unknown
(`app.js:3295-3299`), and honestly greys stale tunnel
history as stale, not an alarm (`app.js:2858`). Yet the
hydrated reading carries a saved-at moment that is never
shown, no surface names the cached reading's age or that
it is cached at all beside the chart, and the removal
is silent, so a live reading, a cached reading from
before a restart, and a voided reading replaced by
unknown are one chart.

Value and payload invalidation are the fourth grammar,
one word for unlike voidings. The field-error helper
honestly sets `aria-invalid` with a described-by error
and removes both when the value clears (`app.js:122-129`)
— the honest exception proving a voided value can name
its reason — and an invalid stored token honestly reads
"Invalid token" (`app.js:4946`). But an invalid port is
only an English-first toast (`app.js:7871`), a malformed
inbox payload is rejected whole by a thrown "invalid
inbox" no operator ever reads (`app.js:12338`), and
outdated panel files surface as a toast beside a hint
(`app.js:2544`), so a value the operator can correct, a
token that must be replaced, a payload the panel refused
to trust, and files that must be updated are one
"invalid". `title=` appears 114 times across the checked
files, with no declared rule for which fate an
invalidation surface uses.

## 3. The invalidation contract

- **Invalidation must earn its claim.** An invalidation
  surface is presented only when it names a real,
  Backend-published subject, trigger, scope, surviving
  subjects, replacement path, and consequence, and a
  manager verdict records why that variant, rather than
  a state word, a refresh, or direct labelling, carries
  the meaning. Invalidation never creates an
  invalidated, superseded, still-valid, or re-checkable
  claim Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by invalidation alone.
  Inventing an invalidation dialect per section, and
  calling session invalidation, selection invalidation,
  cache invalidation, value invalidation, and payload
  rejection the same voiding without declared semantics,
  are forbidden.
- **One family, named variants, declared semantics.**
  Invalidation is exactly one of: session invalidation
  (which sessions end and which survive, named before
  commit); selection invalidation (the generation or
  expiry that voided the selection, and the re-check
  that replaces it); cache invalidation (the cached
  subject, its age, and what live reading replaces it);
  value invalidation (the voided value, its reason, and
  the correction path); artifact invalidation (the
  outdated files or version and the update path); or
  payload rejection declared as not invalidation (the
  refused payload and what was kept instead). Each
  variant states its subject, trigger, scope, and
  consequence in the same declaration and is never a
  second badge, toast, or bare dash in invalidation
  clothing.
- **Invalidated, superseded, and still-valid are three
  facts.** Invalidated names trust voided, superseded
  names a named successor exists, and still-valid names
  the subject survived the trigger; attempted, expired,
  stale, rejected, unreported, and not applicable are
  further distinct facts. Each is named in words and
  never collapsed into one badge, toast, login screen,
  or success signal. An invalidated subject is never
  merely stale, a stale subject is never invalidated,
  and a rejected payload is never a voided reading.
- **Subject, trigger, and scope are stated in words,
  never a silent swap.** Every surface names its
  subject, what voided it, what else the trigger voided
  and what survived, and the replacement path or next
  action, in FA and EN where the surface does not
  already name them ("this selection was superseded;
  check the channel again", "all other sessions were
  invalidated; this session remains"), and any badge or
  toast only reinforces the word. Trigger, scope, and
  surviving subjects are Backend facts and are never
  decided by a browser timer, a hardcoded threshold, or
  colour alone; `title` alone is never the reason, and
  card, table, and inspector never disagree about the
  voiding or the result. The result of an invalidation
  outlives its toast beside the subject, without ever
  re-showing a secret.
- **Scope is stated before commit.** A trigger that
  voids more than the named subject — every other
  session, every cached reading, every pending
  selection — states that scope, what survives, and
  what cannot be restored before the operator commits,
  confirms with focus on Cancel where the voiding is
  destructive, and never hides scope behind a generic
  confirm; a narrow voiding states its narrowness with
  the same prominence, and no surface lets the operator
  discover scope from a login screen.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable trigger, invalidation time,
  or invalidation result is named in words and never a
  bare dash, a hidden hint, an empty status, or a
  silently swallowed fetch; a failed invalidation names
  the failure, whether the subject still stands, and
  the retry, and never leaves a standing subject dressed
  as voided, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — invalidate sessions,
  re-check selection, discard cache, correct value,
  update artifact, or read-only declaration — with its
  keyboard model stated once; mass and narrow voidings
  are never one unlabelled button, and the same fact is
  never a button in one surface and a silent voiding in
  another without a verdict recording why. Committing an
  invalidation states whether it applies immediately or
  on restart, what it interrupts, what survives, and
  what the rollback is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.**
  Invalidated, superseded, still-valid, expired, stale,
  rejected, unreported, and not applicable are
  different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, a bare dash,
  a greyed chart, a vanished toast, or a default the
  browser supplies. A changed trigger or lifetime is
  never applied silently: the current rule and the rule
  that will apply are both named before saving, and an
  empty or invalid field is rejected in words, never
  parsed into off, never-invalidated, or a default
  lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published subject,
  trigger, scope, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the invalidation moment, an invalidation
  result is never shown without its subject and scope,
  and a secret beside invalidation is never invalidation
  text. Card, table, map, inspector, and event log carry
  the same voiding and result, or name why they differ.
- **Type and colour come from tokens only.** Invalidation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Invalidated,
  superseded, still-valid, expired, stale, and rejected
  states are never carried by accent colour, badge, dot,
  ring, greyed row, or glyph alone; the state reads in
  words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical invalidation
  names and values stay one token isolated in `<bdi>`
  under Q4, subject and scope words stay with them, and
  no mirroring reverses invalidated and still-valid,
  superseded and current, old and successor, Iran and
  foreign, or remaining and elapsed. Fixed agent order
  under D4 is never re-sorted by invalidation.
- **Invalidation keeps its identity and actions.** Each
  surface names its subject in words; trigger, scope,
  and result are stated beside it and never by colour
  or glyph alone, and any action inside or beside
  invalidation is a real control keeping the 32px
  fine-pointer and 44px touch floors. No scope, reason,
  or result is reachable only by hover, `title`, or a
  toast that has already vanished.
- **Size and survival are declared.** Invalidation wraps
  with its surface without clipping subject, scope,
  result, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating history is a named variant
  with a keyboard-reachable path to the full invalidation
  list, never an omitted row alone. In forced-colors,
  invalidation identity and state survive in system
  colours and words; under reduced-motion, voiding
  changes still without moving content or implying an
  invalidation that did not happen.

## 4. Proposal gate

Every invalidation change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a refresh, or direct
labelling cannot carry the meaning as well; the
invalidation identity, subject, trigger, scope,
surviving subjects, replacement path, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the invalidation takes
effect; the variant and its control pattern and
invalidated/superseded/still-valid rule; the surfaces
and sections affected; the invalidation and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; invalidation wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing invalidation to fake a voiding,
hide a failed invalidation, widen scope silently, or
carry state is forbidden. No data, threshold, or effect
is invented here; an unproven invalidation stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Invalidation proof, every change

Proof is per surface, never per invalidation in
isolation, in FA and EN, light and dark.

- Every invalidation actually takes effect with its
  declared variant and semantics: the declared subject,
  trigger, scope, and resulting state are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The invalidation is announced with its subject and
  result; invalidated, superseded, and still-valid read
  in words, and empty, loading, and failed states are
  named, never a standing subject dressed as voided, a
  bare dash, a hidden hint, or a silently swallowed
  read.
- A mass voiding is provably stated before commit with
  focus on Cancel where destructive, and a narrow
  voiding provably names its narrowness beside the
  control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no invalidated/still-valid, superseded/current, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, scope,
  result, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  invalidation; removing colour and badge styling loses
  no information.
- Focus survives update and re-render; invalidation
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and an invalidation change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, voiding transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never invalidation acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   invalidation treatment and the pilot surface in one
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
  are wired today. Invalidation state and empty text
  follow the same rule; no invalidation or scope word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An invalidation
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No invalidation change waives either
  gate; a destructive invalidation action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  invalidation surface labels a subject invalidated,
  superseded, or still-valid from an invented comparison,
  and no bulk-selection invalidation pattern is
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

Unlike denominators are never added, averaged, or turned
into one invalidation score. An invalidation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, trigger, and identity in words, C4
invalidation, scope, result, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6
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
Ownership is the only pass; family and semantics,
trigger identity, scope evidence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because a release selection is voided with no
generation, expiry moment, or successor named beside the
control, session invalidation names no count or
surviving session and its messages are suppressed, a
cached reading is hydrated and removed with no age or
cached word beside the chart, and value, token, payload,
and artifact voidings share one "invalid" with unlike
next actions, with unknown, loading, and failed
collapsed into absences and no forced-colors layer,
while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| INV1 | Manager verdict adopting this invalidation process | Manager, UI/UX |
| INV2 | One invalidation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| INV3 | Subject, trigger, scope, surviving subjects, replacement path, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| INV4 | Subject identity, scope, and result in words beside the subject, never a silent swap or vanished toast | Frontend #1, QA |
| INV5 | Unknown, loading, and failed invalidation states named, subject standing or not | Frontend #2, Backend |
| INV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| INV7 | One control pattern per variant, scope before commit, focus survival | Frontend #1, QA |
| INV8 | Invalidation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| INV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| INV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next session, selection,
cache, value, or artifact invalidation change so variant,
subject, trigger, scope, and result apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last,
after a recount.
