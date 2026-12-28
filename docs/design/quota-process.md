# Quota process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (quota presentation, naming,
quota variants, subject/used/allowance/reset presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every quota shown to or set by an operator — a published
allowance that consumption counts against over a period:
per-server volume quotas, rate allowances, per-port
bandwidth caps, and any future allowance whose exhaustion
warns, throttles, or cuts. It changes no surface, implements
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
| Quota presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared quota treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Quota identity, subject, eligibility, allowance, period, counting, reset, and exhaustion semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
is counted, the allowance, the period and reset, and what
exhaustion does; UI/UX states how that quota is presented,
named, and reached. Neither may invent the other's half: a
quota never states an allowance, remaining amount, or
consequence Backend did not publish, and no exhausted or
warning state is derived from a badge colour, a meter fill,
or a browser ratio.

## 2. Quotas on merged `dev` today

No quota component ships, and quota meaning is rebuilt per
surface under competing names. Across the eleven panel
script, markup, and style files checked, `quota` appears
33 times, while `limit` appears 120, `volume` 26, `used`
100, `reset` 104, and `unlimited` 8, and `forced-colors`
appears nowhere; whether an allowance is configured,
approaching exhaustion, or already cut is carried only by
adjacency, local badges, and styling.

The one real quota is per foreign server and is the fullest
dialect, and still local. One rule per server IP carries a
rate for both directions and/or a volume that cuts the
server's links when used up, reset monthly or by hand
(`app.js:8666-8668`); its row honestly says Unlimited, Cut,
90% used, orphan, or Limited in words (`app.js:8693-8697`),
shows used against allowance and the reset date
(`app.js:8704-8708`), and its editor says used volume is
kept and a limit covers every tunnel to that server
(`index.html:3598`). But the 90% warning and the 95% rate
meter are decided in the browser (`app.js:8694`, `8700`),
the summary badge counts cut and limited servers with no
denominator (`app.js:8723-8727`) and ships as a bare dash
(`index.html:1964`), and removing or resetting the quota
confirms through the dialog whose initial focus is the
confirm button (`app.js:8800-8805`, `app.js:260`), so the
most destructive quota edit inherits the P0 focus defect.

Absence and zero carry the meaning elsewhere. No rule, a
rule with `quota_gb` 0, and an unmeasured server collapse
toward the same Unlimited word and infinite meter
(`app.js:8690-8692`, `8702`, `8704-8705`), while the editor
encodes unlimited as a pressed segment plus a hidden field
and sends 0 (`index.html:3582-3586`, `app.js:8760`,
`8774-8775`), so unlimited, unreported, and not-yet-loaded
are separated only by which surface the operator is on. The
per-port bandwidth cap is a second dialect: a bare number
where 0 means no limit, stated only in its hint
(`index.html:2653-2656`, `app.js:5794`, `5919`), with no
used, remaining, period, or exhaustion state at all. Usage
totals are a third: received, sent, and selected-range sums
with an honest unavailable state (`app.js:8640-8650`), but
never stated against any allowance, so consumption and
quota live on different surfaces with no shared subject,
period, or denominator. `title=` appears 114 times across
the checked files, with no declared rule for which signal
a quota uses.

## 3. The quota contract

- **A quota must earn its allowance.** A quota is presented
  only when it names a real, Backend-published allowance
  and a manager verdict records why that variant, rather
  than a state word, a value, or direct labelling, carries
  the meaning. A quota never creates an allowance, period,
  remaining amount, or consequence Backend did not
  publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  a quota alone. Inventing a quota dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A
  quota is exactly one of: volume (a published byte
  allowance over a period, such as the per-server quota);
  rate (a published throughput allowance); per-port cap
  (a published allowance shared by a port's users); or
  count (a published number of events or items). Each
  variant states its subject, what is counted and in
  which directions, the allowance, the period, the reset,
  and the exhaustion effect in the same declaration and
  is never a second badge, meter, or colour in quota
  clothing.
- **Configured, approaching, and exhausted are three
  facts.** Configured is the allowance the operator saved,
  approaching is a Backend-published warning point, and
  exhausted is what the system did when the allowance ran
  out; each is named in words and never collapsed into
  one warning badge, meter fill, or colour. An exhausted
  quota is never shown as cut or throttled until the
  subject reports it, an unexhausted quota names the
  remaining amount where Backend publishes it, and a
  failed cut keeps the exhausted state named with the
  failure and the period it belongs to.
- **Subject, used, and allowance are stated in words,
  never a bare number.** Every quota names whose allowance
  it is, what is counted, the used amount with its unit,
  the allowance with its unit, the period and next reset,
  and what exhaustion does in FA and EN where the surface
  does not already name them ("volume: 450 of 500 GB,
  download and upload together; resets on 1 Mehr; links
  cut at 100%"), and the badge or meter only reinforces
  the word. A warning point is a Backend fact and is
  never decided by a browser ratio or implied by colour;
  `title` alone is never the quota.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable quota, used amount, or reset
  is named in words and never a bare dash, an infinite
  meter, a zero dressed as unlimited, or a silently
  swallowed read; a failed read names the failure and the
  retry and never leaves a stale allowance dressed as
  current. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one edit pattern — number input with unit,
  pressed-button group, radio group, select, or explicit
  save action — with its keyboard model stated once; the
  same quota is never a GB field on one surface and a
  bare 0-means-none number on another without a verdict
  recording why. Changing a quota states whether used
  consumption is kept, when the new allowance applies,
  what it will warn, throttle, or cut, and what the
  rollback is, before the operator commits; a destructive
  quota edit confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Unlimited,
  no quota, not counted, and not evaluated are four
  different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, or a hidden
  input. A defaulted quota is never dressed as an
  operator choice, and lowering an allowance below
  current use or removing a reset states the immediate
  effect before it is saved.
- **Type and colour come from tokens only.** Quota text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. Approaching, exhausted,
  cut, and unlimited states are never carried by accent
  colour, shadow, dot, or glyph alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical quota values stay one
  token isolated in `<bdi>` under Q4, subject and unit
  words stay with them, and no mirroring reverses used
  and allowance, download and upload, or before and after
  reset. Fixed agent order under D4 is never re-sorted by
  a quota.
- **Quotas keep their identity and actions.** Each quota
  names its subject in words, its used amount, allowance,
  period, and effect are stated beside it and never by
  colour or glyph alone, and any action inside or beside
  a quota is a real control keeping the 32px fine-pointer
  and 44px touch floors. No quota option, allowance, or
  exact value is reachable only by hover.
- **Size and survival are declared.** A quota wraps with
  its surface without clipping subject, used amount,
  allowance, reset, effect, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating quota is a
  named variant with a keyboard-reachable path to the
  full allowance, never an omitted badge alone. In
  forced-colors, quota identity and state survive in
  system colours and words; under reduced-motion, quota
  changes still without moving content or implying an
  exhaustion that did not happen.

## 4. Proposal gate

Every quota change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a value, or direct labelling cannot carry the meaning
as well; the quota identity, subject, eligibility, counting,
allowance, period, reset, and exhaustion semantics as
published by Backend, including what happens on failure,
refusal, and rollback and when the allowance takes effect;
the variant and its control pattern and
configured/approaching/exhausted rule; the surfaces and
sections affected; the quota and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; quota wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a quota to fake evidence,
hide a pending change, widen effect silently, or carry
state is forbidden. No data, allowance, or effect is
invented here; an unproven quota stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Quota proof, every change

Proof is per surface, never per quota in isolation, in FA
and EN, light and dark.

- Every quota actually takes effect with its declared
  variant and semantics: the declared subject, counting,
  allowance, period, and effect are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The quota is announced with its subject and unit;
  configured, approaching, and exhausted read in words,
  and empty, loading, and failed states are named, never
  a stale allowance, a bare dash, an infinite meter, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no used/allowance or before/after pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, used
  amount, allowance, reset, effect, or action is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  quota; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; quota controls are
  reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  quota change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, quota transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never quota acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared quota
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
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
   are re-taken, never carried over from the old
   behaviour.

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
  are wired today. Quota state and empty text follow the
  same rule; no quota or allowance word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Quotas inside that
  drawer follow this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No quota change waives either gate; a
  destructive quota action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no quota
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection quota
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
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one quota score. A quota change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, allowance, and identity in words, C4
quotas, transitions, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard,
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, subject and
identity, quotas and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because quotas
are rebuilt per surface as a per-server volume rule with
browser-decided warnings, a per-port cap where 0 means
none, and usage totals never stated against an allowance,
with unknown, loading, and failed collapsed into unlimited
words, infinite meters, and a bare-dash badge and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| QTA1 | Manager verdict adopting this quota process | Manager, UI/UX |
| QTA2 | One quota family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| QTA3 | Subject, counting, allowance, period, reset, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| QTA4 | Subject identity, quota, and effect in words, never a bare number | Frontend #1, QA |
| QTA5 | Empty, loading, and failed quota states named | Frontend #2, Backend |
| QTA6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| QTA7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| QTA8 | Quota state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| QTA9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| QTA10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next volume, rate, per-port
cap, or count quota change so variant, subject, allowance,
and state apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
