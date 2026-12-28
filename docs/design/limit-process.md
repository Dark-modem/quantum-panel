# Limit process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (limit presentation, naming,
limit variants, bound/scope/consequence presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every limit shown to or set by an operator — one declared
bound on a named subject with a stated consequence when it
is reached: rate limits, volume quotas, per-port bandwidth
caps, connection limits, pool and capacity bounds, and input
bounds. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| Limit presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared limit treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Limit identity, bound, scope, eligibility, threshold, reset, and enforcement semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each limit bounds, over what scope and period, what happens
when it is reached, and when it resets; UI/UX states how that
limit is presented, named, and reached. Neither may invent
the other's half: a limit never states a bound, threshold,
warning point, or consequence Backend did not publish, and no
reached or cut state is derived from a browser ratio, a meter
colour, or a guess about what the limit probably did.

## 2. Limits on merged `dev` today

No limit component ships, and limit meaning is rebuilt per
surface under competing names. Across the eleven panel
script, markup, and style files checked, `limit` appears 120
times and `quota` 33, while `unlimited` appears 8,
`threshold` 8, and `forced-colors` zero times; whether a
bound is merely configured, currently enforced, nearly
reached, already cut, or absent is carried by adjacency,
local meters, and styling.

Per-server speed and volume limits are the most complete
dialect and still local. One rule per foreign server carries
a rate for both directions and/or a volume that cuts the
server's links when used up, reset monthly or by hand
(`app.js:8665-8668`); its row states Unlimited, Cut, 90% of
the volume used, orphan, or Limited in words and shows used
against quota, the reset rule, and counted-since
(`app.js:8688-8718`), and the card hint states the cut
consequence and that other servers keep working
(`index.html:1963-1967`). Yet the 90% volume warning and the
95% speed-meter warning are decided in the browser
(`app.js:8694`, `8700`), the summary badge counts cut or
limited servers with no denominator (`app.js:8723-8727`),
the badge ships as a bare dash before data arrives
(`index.html:1964`), a failed load is a toast while the stale
rows stay dressed as current (`app.js:8732-8733`), and
resetting usage or removing the limit confirms through the
dialog whose initial focus is the confirm button
(`app.js:8800-8805`, `app.js:260`). The editor is honest
locally — Unlimited/Limit pressed groups, kept usage, and
every-tunnel scope (`index.html:3567-3601`, `3598`) — but
that grammar exists nowhere else.

Per-port and connection limits use other encodings for the
same facts. Bandwidth per forwarded port is a bare number
where 0 means no limit, silently clamped to 0–10000 in the
browser before submission (`index.html:2653-2656`,
`app.js:5794`), so a typed value above the cap is submitted
as a different bound with no word said. Max connections is
an empty field with a "no limit" placeholder in two pool
editors, submitted as 0 when empty (`app.js:11250`,
`11900`, `11304`, `12040`), shown as used-over-max only when
a max exists and as a bare dash when usage is unreported
(`app.js:11105`, `11807`), while its consequence — no new
connections until usage drops below 90% of the limit — lives
only in pool help text (`index.html:3995`). Unlimited is
thus a word in one dialect, 0 in a second, and an empty
field in a third.

Capacity and input bounds are a fourth grammar. Manual pool
bounds are browser constants — pool 2–1000, max 10–2000 —
validated inline, with the max silently raised to
1.5 × pool in a note (`app.js:5771`, `6016-6030`); effective
pool usage is a bare fraction or a bare dash
(`app.js:5911`). Kernel capacity rows decide their own
warning points in the browser — connection tracking warns at
70% and errors at 90%, socket buffers warn below a hardcoded
size (`app.js:5822-5835`) — and the engine open-files limit
is a bare dash when unreported (`index.html:3095`,
`app.js:8418`). Audit volume is capped by a hardcoded
`limit=200` whose label counts entries with no word that
older entries exist beyond the cap (`mesh.js:1820-1828`).
`title=` appears 114 times across the checked files, with no
declared rule for which signal a limit uses.

## 3. The limit contract

- **A limit must earn its bound.** A limit is presented only
  when it names a real, Backend-published bound and
  consequence and a manager verdict records why that
  variant, rather than a setting, a state word, or direct
  labelling, carries the meaning. A limit never creates a
  bound, threshold, warning point, reset, or consequence
  Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never
  carried by a limit alone. Inventing a limit dialect per
  section is forbidden.
- **One family, named variants, declared semantics.** A
  limit is exactly one of: rate (a published speed bound
  over a stated scope and direction); volume (a published
  quota over a stated period with a stated reset);
  per-port cap (a published bound shared by a port's
  users); connection (a published maximum with its
  admission consequence); capacity (a published pool,
  kernel, or resource bound with its headroom meaning); or
  input bound (a published accepted range for a field).
  Each variant states its subject, bound, scope, period,
  and consequence in the same declaration and is never a
  second badge, meter, or bare number in limit clothing.
- **Configured, enforced, and reached are three facts.**
  Configured is what the operator saved, enforced is what
  the subject last applied, and reached is whether usage
  has met the bound; each is named in words and never
  collapsed into one row, a meter, or a badge. A saved limit
  is never shown as enforced until the subject reports it,
  a cut or refused state names what stopped and when it
  returns, and a failed apply keeps the previously active
  bound named with the failure.
- **Bound, scope, and consequence are stated in words,
  never a bare number.** Every limit names its subject, the
  exact scope it covers, the bound with its unit, usage
  against the bound with its denominator, and what happens
  at the bound in FA and EN where the surface does not
  already name them ("volume: 450 of 500 GB this month on
  this server; links cut at 500 GB, reset on day 1"), and
  the meter only reinforces the word. Warning points are
  Backend facts and are never decided by a browser ratio;
  `title` alone is never the limit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable limit, usage, or apply result
  is named in words and never a bare dash, an empty field
  that might mean unlimited, a zero that might mean off, or
  a silently swallowed read; a failed read names the
  failure and the retry and never leaves a stale limit
  dressed as current. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant declares
  one edit pattern — pressed-button group with value field,
  numeric field with stated range, slider, select, or
  explicit apply action — with its keyboard model stated
  once; the same limit is never a pressed group on one
  surface and an empty-means-unlimited field on another
  without a verdict recording why. Changing a limit states
  whether it applies immediately, on save, on restart, or
  at the next period, whether usage is kept, what it will
  cut, refuse, or admit, and what the rollback is, before
  the operator commits; a destructive limit edit confirms
  with focus on Cancel.
- **Defaults and absence keep their meaning.** No limit,
  unlimited, disabled, and not enforced are four different
  facts, each named in words; none is encoded only as 0, an
  empty field, a missing row, or a default the browser
  supplies. A clamped or raised value is never submitted
  silently: the typed value and the bound that will apply
  are both named before saving, and widening or removing a
  limit states the widened scope before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published bound, unit, scope, and
  period; a converted unit is named as converted beside
  the published value and never silently replaces it, usage
  is never shown without its denominator, and a secret
  inside a limit is never limit text.
- **Type and colour come from tokens only.** Limit text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Near, reached, cut, and warning states
  are never carried by accent colour, meter fill, dot, or
  glyph alone; the state reads in words and in its pressed
  or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical limit values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses used and bound,
  current and next period, or configured and enforced.
  Fixed agent order under D4 is never re-sorted by a limit.
- **Limits keep their identity and actions.** Each limit
  names its subject in words, its bound, scope, and
  consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside a limit is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No limit option, threshold, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A limit wraps with its
  surface without clipping subject, bound, usage,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating limit is a named variant with a
  keyboard-reachable path to the full limit, never an
  omitted row alone. In forced-colors, limit identity and
  state survive in system colours and words; under
  reduced-motion, limit changes still without moving
  content or implying an apply that did not happen.

## 4. Proposal gate

Every limit change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a setting,
a state word, or direct labelling cannot carry the meaning
as well; the limit identity, bound, scope, period, eligibility,
threshold, reset, and enforcement semantics as published by Backend,
including what happens on failure, refusal, reaching
the bound, and rollback and when the limit takes effect; the
variant and its control pattern and
configured/enforced/reached rule; the surfaces
and sections affected; the limit and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; limit wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a limit to fake evidence,
hide a pending change, widen a bound silently, or carry state
is forbidden. No data, threshold, or effect is invented here;
an unproven limit stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Limit proof, every change

Proof is per surface, never per limit in isolation, in FA and
EN, light and dark.

- Every limit actually takes effect with its declared variant
  and semantics: the declared subject, bound, scope, and
  consequence are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The limit is announced with its subject and scope; configured,
  enforced, and reached read in words, and empty, loading,
  and failed states are named, never a stale limit, a bare
  dash, an ambiguous empty field or zero, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  used/bound, current/next-period, or configured/enforced pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, bound,
  usage, consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the limit;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; limit controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a limit change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, limit
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never limit acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared limit
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and
   parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Limit state and empty text
  follow the same rule; no limit or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Limits inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No limit change waives either gate; a destructive
  limit action still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no limit labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection limit pattern is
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
one limit score. A limit change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 bound,
scope, and identity in words, C4 limits, transitions, and named
states stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, bound and identity, limits
and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because limits are rebuilt per surface
as per-server rows whose warning points are decided in the
browser, a per-port cap silently clamped before submission,
max connections encoded as an empty field or zero with its
consequence only in help text, and capacity bounds whose
warning points and ranges are browser constants, with unknown,
loading, and failed collapsed into dashes, zeros, empty fields,
and stale rows and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LIM1 | Manager verdict adopting this limit process | Manager, UI/UX |
| LIM2 | One limit family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LIM3 | Bound, scope, period, threshold, and reset declared for every variant, FA and EN | Frontend #1, Backend |
| LIM4 | Subject identity, limit, usage, and consequence in words, never a bare number | Frontend #1, QA |
| LIM5 | Empty, loading, and failed limit states named | Frontend #2, Backend |
| LIM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LIM7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| LIM8 | Limit state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LIM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LIM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next rate, volume, per-port cap,
connection, capacity, or input-bound change so variant, bound,
scope, and consequence apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
