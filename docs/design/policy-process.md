# Policy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (policy presentation, naming,
policy variants, scope/trigger/effect presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every policy shown to or set by an operator — a standing rule
that constrains, triggers, or enforces behaviour without a
fresh operator decision each time: recovery and failover,
rate and volume limits, schedules, access and session rules,
alert rules, and release-channel rules. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Policy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared policy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Policy identity, scope, eligibility, trigger, threshold, and enforcement semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each policy governs, what triggers it, and what enforcement
does; UI/UX states how that policy is presented, named, and
reached. Neither may invent the other's half: a policy never
states a trigger, threshold, scope, or consequence Backend
did not publish, and no enforcement state is derived from a
badge colour, a toggle position, or a guess about what the
rule probably did.

## 2. Policies on merged `dev` today

No policy component ships, and policy meaning is rebuilt per
surface under competing names. Across the eight panel script,
markup, and style files checked, `policy` appears 6 times,
while `failover` appears 42, `limit` 120, `rule` 113,
`quota` 33, and `threshold` 8, `retention` and `deny` appear
zero times, and `forced-colors` appears nowhere; whether a
rule is configured, armed, enforcing, or merely labelled is
carried only by adjacency, local badges, and styling.

Failover is a policy in one dialect, a badge in a second, and
a pool mode in a third. The benchmark surface names a toggle,
a packet-loss trigger threshold, and a "Save Failover Policy"
action, and states it is strictly off by default
(`app.js:957-961`), while the dashboard reduces the same rule
to an Automatic/Manual badge with no threshold, scope, or
last trigger (`app.js:3507`, `3527`), and the cluster pool
reuses the word for a different rule — all traffic on the
first healthy server, with priority, a service-check
interval, and manual failback (`app.js:10978`, `11134`,
`11140`). One word, three commitments, and no surface states
which rule actually fired last, or whether it fired at all.
Carrier choice is likewise titled "Carrier Selection /
Policy" in the copy table (`app.js:1129`) while its save
action is "Save Mode" (`app.js:1130`), so policy, selection,
and mode name the same control in one breath.

Limits are the most complete dialect and still local. A
per-server rule carries a rate for both directions and a
volume that cuts the server's links when used up, reset
monthly or by hand (`app.js:8666-8668`); its row states
Unlimited, Cut, 90% used, orphan, or Limited in words
(`app.js:8693-8697`), shows used against quota and the reset
date (`app.js:8704-8708`), and the editor states that used
volume is kept and that a limit covers every tunnel to the
server (`index.html:3598`). Yet the 90% warning and 95% meter
thresholds are decided in the browser (`app.js:8695`,
`8700`), the summary badge counts cut and limited servers
without naming the denominator (`app.js:8723-8727`), and
removing or resetting a rule confirms through the same
dialog whose initial focus is the confirm button
(`app.js:8800-8805`, `app.js:260`), so the most destructive
policy edit inherits the P0 focus defect.

Schedules, access rules, and alert rules each speak their
own grammar. The watchdog checks every minute, alerts after
a threshold the markup hard-codes as 2 while the script
falls back to the same 2 (`index.html:2798`, `app.js:7667`),
auto-restarts only behind a checkbox that is off by default
to prevent restart storms (`index.html:2784-2787`), and
offers restart and backup schedules as a select, radio
group, and badge whose next run is a human string or "Not
scheduled" (`index.html:2857-2878`, `2893-2918`,
`app.js:7751-7756`); a failed watchdog read is a toast and
the stale card stays (`app.js:7824-7826`). Session idle
timeout encodes off as the number 0 (`index.html:3350-3354`),
the terminal allowlist encodes unrestricted as an empty
list and says so only in a hint after a successful read
(`index.html:3387-3391`, `app.js:5618`), and 2FA, idle,
allowlist, and alert reads swallow failures silently
(`app.js:5572`, `5618`, and the empty catches around
`app.js:5450-5630`), so an unread access policy looks exactly
like a disabled one. The update channel is a bare
Stable/Dev select (`index.html:3233-3234`) whose switch
semantics — newer by channel, not by stability — are
reconstructed in the browser (`app.js:4926`), while agent
updates default the same choice to stable in script
(`meshtabs.js:3391`, `3489`). `title=` appears 114 times
across the checked files, with no declared rule for which
signal a policy uses.

## 3. The policy contract

- **A policy must earn its rule.** A policy is presented
  only when it names a real, Backend-published standing
  rule and a manager verdict records why that variant,
  rather than a state word, a setting, or direct labelling,
  carries the meaning. A policy never creates a trigger,
  threshold, scope, or consequence Backend did not publish,
  never substitutes for a heading, caption, or empty state,
  and operational status is never carried by a policy
  alone. Inventing a policy dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A
  policy is exactly one of: recovery (a published trigger
  restarts, switches, or fails back); limit (a published
  rate or volume bound with a stated consequence); schedule
  (a published cadence for restart, backup, or reset);
  access (a published session, authentication, or allowlist
  rule); alert (a published threshold and route); or
  release (a published channel or update rule). Each variant
  states its subject, scope, trigger, and effect in the
  same declaration and is never a second badge, mode, or
  toggle in policy clothing.
- **Configured, armed, and enforcing are three facts.**
  Configured is what the operator saved, armed is whether
  the rule can fire, and enforcing is what it last did;
  each is named in words and never collapsed into one
  Automatic badge, a checked box, or an enabled toggle. A
  saved rule is never shown as enforcing until the subject
  reports it, an off rule names what will not happen, and a
  failed or refused enforcement keeps the previously active
  state named with the failure and the last trigger.
- **Scope, trigger, and effect are stated in words, never
  a bare label.** Every policy names what it governs, the
  exact scope it covers, what triggers it, and what
  enforcement does in FA and EN where the surface does not
  already name them ("volume limit: every tunnel to this
  server; links cut at 500 GB; resets on day 1"), and the
  badge only reinforces the word. A threshold is a Backend
  fact and is never hard-coded in markup, decided by a
  browser ratio, or implied by colour; `title` alone is
  never the policy.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable policy, trigger, or enforcement
  result is named in words and never a bare dash, an empty
  list that might mean unrestricted, a zero that might mean
  off, or a silently swallowed read; a failed read names
  the failure and the retry and never leaves a stale rule
  dressed as current. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one edit pattern — toggle, pressed-button group,
  radio group, select, or explicit save action — with its
  keyboard model stated once; the same policy is never a
  checkbox on one surface and a badge on another without a
  verdict recording why. Changing a policy states whether
  it applies immediately, on save, on restart, or at the
  next trigger, what it will cut, restart, switch, or
  expose, and what the rollback is, before the operator
  commits; a destructive policy edit confirms with focus
  on Cancel.
- **Defaults and absence keep their meaning.** Off,
  unlimited, unrestricted, and not scheduled are four
  different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, or a default
  the browser supplies. A defaulted policy is never dressed
  as an operator choice, and widening access, raising a
  limit, or arming automatic recovery states the widened
  scope before it is saved.
- **Type and colour come from tokens only.** Policy text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Armed, enforcing, cut, and warning
  states are never carried by accent colour, shadow, dot,
  or glyph alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical policy values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses configured and
  enforcing, Iran and foreign, or current and next. Fixed
  agent order under D4 is never re-sorted by a policy.
- **Policies keep their identity and actions.** Each policy
  names its subject in words, its scope, trigger, and
  effect are stated beside it and never by colour or glyph
  alone, and any action inside or beside a policy is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No policy option, threshold, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A policy wraps with
  its surface without clipping subject, scope, trigger,
  effect, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating policy is a named variant with a
  keyboard-reachable path to the full rule, never an
  omitted badge alone. In forced-colors, policy identity
  and state survive in system colours and words; under
  reduced-motion, policy changes still without moving
  content or implying an enforcement that did not happen.

## 4. Proposal gate

Every policy change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a state
word, a setting, or direct labelling cannot carry the
meaning as well; the policy identity, scope, eligibility,
trigger, threshold, and enforcement semantics as published
by Backend, including what happens on failure, refusal, and
rollback and when the rule takes effect; the variant and its
control pattern and configured/armed/enforcing rule; the
surfaces and sections affected; the policy and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; policy wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued.
Repurposing a policy to fake evidence, hide a pending
change, widen access silently, or carry state is forbidden.
No data, threshold, or effect is invented here; an unproven
policy stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Policy proof, every change

Proof is per surface, never per policy in isolation, in FA
and EN, light and dark.

- Every policy actually takes effect with its declared
  variant and semantics: the declared subject, scope,
  trigger, and effect are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The policy is announced with its subject and scope;
  configured, armed, and enforcing read in words, and
  empty, loading, and failed states are named, never a
  stale rule, a bare dash, an ambiguous zero or empty list,
  or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  configured/enforcing or current/next pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, scope,
  trigger, effect, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44
  floors.
- Subject identity and state read from words beside the
  policy; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; policy controls are
  reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  policy change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  policy transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never policy acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared policy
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
  of 62 keys are wired today. Policy state and empty text
  follow the same rule; no policy or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Policies inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No policy change waives either gate; a
  destructive policy action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no policy labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection policy pattern is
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
one policy score. A policy change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 scope,
trigger, and identity in words, C4 policies,
transitions, and named states stated, C5 direction and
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
the only pass; family and semantics, scope and identity,
policies and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
policies are rebuilt per surface as a failover toggle with a
threshold, an Automatic/Manual badge, and a pool mode under
one word, limits whose warning thresholds are decided in the
browser, schedules with a hard-coded alert threshold and a
stale card after a failed read, access rules whose off and
unrestricted states are a zero and an empty list with
silently swallowed reads, and a release channel whose switch
semantics are reconstructed in script, with unknown, loading,
and failed collapsed into badges, dashes, and empty catches
and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| POL1 | Manager verdict adopting this policy process | Manager, UI/UX |
| POL2 | One policy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| POL3 | Scope, trigger, threshold, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| POL4 | Subject identity, policy, and effect in words, never a bare label | Frontend #1, QA |
| POL5 | Empty, loading, and failed policy states named | Frontend #2, Backend |
| POL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| POL7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| POL8 | Policy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| POL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| POL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next recovery, limit, schedule, access,
alert, or release policy change so variant, scope, trigger,
and state apply from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
