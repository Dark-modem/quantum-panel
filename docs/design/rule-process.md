# Rule process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rule presentation, naming,
rule variants, match/action/order presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every rule shown to or set by an operator — one declared
match and action that the panel applies without a fresh
decision each time: forward rules, firewall and access rules,
alert rules, limit rules, guard rules, and kernel or routing
rules. It changes no surface, implements nothing, waives no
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
| Rule presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rule treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Rule identity, match, action, order, eligibility, conflict, and enforcement semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each rule matches, what it does, where it sits in order, and
what wins on conflict; UI/UX states how that rule is
presented, named, and reached. Neither may invent the other's
half: a rule never states a match, action, precedence, or
consequence Backend did not publish, and no applied state is
derived from row position, a badge colour, or a guess about
what the rule probably did.

## 2. Rules on merged `dev` today

No rule component ships, and rule meaning is rebuilt per
surface under competing names. Across the eleven panel
script, markup, and style files checked, `rule`/`rules`
appears 81 times, while `forward` appears 133, `alert` 185,
`firewall` 18, `priority` 20, and `precedence` and
`forced-colors` appear zero times; whether a rule is merely
listed, enabled, applied, shadowed by another rule, or only
planned is carried by adjacency, local tables, and styling.

Forward rules are wizard rows in one dialect and invisible
dependencies in another. The wizard collects an Iran server,
a port, tcp/udp, and a target, validates only port range and
a non-empty target in the browser, and appends the row with
no stated conflict, precedence, bind scope, or applied state
(`wizard.js:530-562`); its review repeats server, port,
protocol, and target as a bare table (`wizard.js:582-595`).
Elsewhere the same rules are only a dependency that can block
topology deletion, named in a comment and a refusal path
(`topology.js:1699`, `1750-1770`), and a hint says
client-facing ports belong to forward rules while the panel
allocates carrier ports and refuses conflicts (`mesh.js:152`)
— so the conflict rule is stated where ports are explained,
not where the forward rule is created or reviewed.

Alert rules split identity, threshold, and outcome across
three grammars. One surface summarises three thresholds as a
single hint line joined by dots, only for values that are not
null, so an unreported rule and a disabled rule look alike
(`meshtabs.js:3746-3750`); its rows print the raw rule name
in mono, or a bare dash when absent, with the message hidden
in `title` (`meshtabs.js:3730-3736`). A second surface shows
the same raw name as a severity pill and edits thresholds,
Telegram, and webhook fields in one form (`mesh.js:1471-1495`),
while a third reduces a rule to a notification title fallback
(`app.js:12279-12281`). No surface states the match window,
the route, deduplication, or whether the rule is armed, and
recovery is a tick glyph or the word OK depending on surface.

Limit and kernel rules are the most complete dialect and
still local. A per-server rule carries a rate for both
directions and/or a volume that cuts the server's links when
used up (`app.js:8666-8668`); its row states Unlimited, Cut,
90% used, orphan, or Limited in words and shows used against
quota and the reset rule (`app.js:8688-8718`). Yet the 90%
warning and 95% meter thresholds are decided in the browser
(`app.js:8695`, `8700`), and removing the rule confirms
through the dialog whose initial focus is the confirm button
(`app.js:8800-8805`, `app.js:260`). Kernel rules are raw text
fetched into a box, twice, with empty text read as "No rules:
no pool and no forwarding" (`app.js:11432-11433`,
`12060-12061`), while "Rules applied" is a timestamp or a
bare dash (`app.js:11820`) — the operator sees the dump or
nothing, never which rule matched, in what order, or whether
the applied set is the configured set.

Firewall and guard rules state their absence honestly and
their precedence nowhere. The firewall section says the
engine is integrated, the graphical port manager is pending,
and no simulated data is shown, then offers detect, plan/
apply, and teardown of owner rules (`index.html:3247-3262`)
without naming which rules are Quantum-owned, what teardown
would remove, or what wins against UFW or iptables. A delete
guard disables its button and puts the reason only in
`title`, then repeats the rule as a warning toast on the
other path (`topology.js:1184-1196`, `1750-1756`), and the
slug rule silently rewrites typed input live so the operator
sees the cleaned form beside the rule text
(`topology.js:2471-2480`). `title=` appears 114 times across
the checked files, with no declared rule for which signal a
rule uses.

## 3. The rule contract

- **A rule must earn its match.** A rule is presented only
  when it names a real, Backend-published match and action
  and a manager verdict records why that variant, rather
  than a setting, a state word, or direct labelling, carries
  the meaning. A rule never creates a match, action, order,
  or consequence Backend did not publish, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by a rule alone. Inventing a rule
  dialect per section is forbidden.
- **One family, named variants, declared semantics.** A rule
  is exactly one of: forward (a published listen match sent
  to a published target); access (a published allow, deny,
  or teardown boundary); alert (a published threshold,
  window, and route); limit (a published rate or volume
  bound with a stated consequence); guard (a published
  refusal condition with its reason); or kernel/routing (a
  published applied set with its order). Each variant states
  its subject, match, action, and order in the same
  declaration and is never a second badge, mode, or raw dump
  in rule clothing.
- **Listed, enabled, and applied are three facts.** Listed
  is what the operator saved, enabled is whether the rule
  can match, and applied is what the subject last enforced;
  each is named in words and never collapsed into one row, a
  checked box, or an applied timestamp. A saved rule is
  never shown as applied until the subject reports it, a
  disabled rule names what will not happen, and a failed or
  refused apply keeps the previously active set named with
  the failure and the last match.
- **Match, action, and order are stated in words, never a
  bare row.** Every rule names what it matches, the exact
  scope it covers, what it does, and where it sits in
  precedence in FA and EN where the surface does not already
  name them ("forward: tcp 443 on this Iran server to
  127.0.0.1:443; first match wins"), and the badge only
  reinforces the word. Precedence and conflict are Backend
  facts and are never implied by row position, decided by a
  browser sort, or hidden in a raw dump; `title` alone is
  never the rule.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable rule, match, or apply result is
  named in words and never a bare dash, an empty dump that
  might mean no rules, a missing threshold that might mean
  disabled, or a silently swallowed read; a failed read
  names the failure and the retry and never leaves a stale
  rule dressed as current. State text follows the single
  copy system in section 7.
- **One control pattern per variant.** Each variant declares
  one edit pattern — row editor, toggle, pressed-button
  group, radio group, select, or explicit apply action —
  with its keyboard model stated once; the same rule is
  never a wizard row on one surface and an invisible
  dependency on another without a verdict recording why.
  Changing a rule states whether it applies immediately, on
  save, on restart, or at the next match, what it will
  forward, cut, expose, or refuse, what it shadows, and what
  the rollback is, before the operator commits; a destructive
  rule edit confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** No rule,
  disabled, unrestricted, and not applied are four different
  facts, each named in words; none is encoded only as an
  empty table, a missing row, a null threshold, or a default
  the browser supplies. A defaulted rule is never dressed as
  an operator choice, and widening access, opening a forward,
  or tearing down owner rules states the widened scope
  before it is saved.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published match and action; a cleaned or
  normalised form is named as cleaned beside the typed form
  and never silently replaces it, a raw kernel dump is never
  the only statement of an applied set, and a secret inside
  a rule is never rule text.
- **Type and colour come from tokens only.** Rule text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Enabled, applied, cut, and warning
  states are never carried by accent colour, shadow, dot,
  or glyph alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical rule values stay one token
  isolated in `<bdi>` under Q4, subject and scope words stay
  with them, and no mirroring reverses match and action,
  Iran and foreign, or configured and applied. Fixed agent
  order under D4 is never re-sorted by a rule, and rule
  precedence order is never reversed by mirroring.
- **Rules keep their identity and actions.** Each rule names
  its subject in words, its match, action, and order are
  stated beside it and never by colour or glyph alone, and
  any action inside or beside a rule is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  rule option, threshold, or exact value is reachable only
  by hover.
- **Size and survival are declared.** A rule wraps with its
  surface without clipping subject, match, action, order, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating rule is
  a named variant with a keyboard-reachable path to the full
  rule, never an omitted row alone. In forced-colors, rule
  identity and state survive in system colours and words;
  under reduced-motion, rule changes still without moving
  content or implying an apply that did not happen.

## 4. Proposal gate

Every rule change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a setting,
a state word, or direct labelling cannot carry the meaning
as well; the rule identity, match, action, order, eligibility,
conflict, and enforcement semantics as published by Backend,
including what happens on failure, refusal, shadowing, and
rollback and when the rule takes effect; the variant and its
control pattern and listed/enabled/applied rule; the surfaces
and sections affected; the rule and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; rule wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a rule to fake evidence,
hide a pending change, widen access silently, or carry state
is forbidden. No data, threshold, or effect is invented here;
an unproven rule stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Rule proof, every change

Proof is per surface, never per rule in isolation, in FA and
EN, light and dark.

- Every rule actually takes effect with its declared variant
  and semantics: the declared subject, match, action, and
  order are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The rule is announced with its subject and scope; listed,
  enabled, and applied read in words, and empty, loading,
  and failed states are named, never a stale rule, a bare
  dash, an ambiguous empty dump or null threshold, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  match/action, configured/applied, or precedence pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, match,
  action, order, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the rule;
  removing colour and badge styling loses no information.
- Focus survives update and re-render; rule controls are
  reachable by keyboard with effect announced, a destructive
  edit confirms with focus on Cancel, and a rule change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, rule
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never rule acceptance, and code reading alone never
passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared rule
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
  of 62 keys are wired today. Rule state and empty text
  follow the same rule; no rule or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Rules inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rule change waives either gate; a destructive
  rule action still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no rule labels a surface
  fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection rule pattern is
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
one rule score. A rule change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 match,
action, and identity in words, C4 rules, transitions, and named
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
the only pass; family and semantics, match and identity, rules
and named states, direction, and keyboard/touch/RTL/
forced-colors are partial because rules are rebuilt per surface
as wizard forward rows with browser-only validation and no
conflict or precedence statement, alert thresholds summarised
as a dotted hint with raw names and messages in `title`, limit
rules whose warning thresholds are decided in the browser,
kernel rules shown as a raw dump or an empty-means-none text
with an applied timestamp or bare dash, and firewall and guard
rules whose ownership, teardown scope, and refusal reason live
in hints and `title`, with unknown, loading, and failed
collapsed into dashes, nulls, and empty text and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RUL1 | Manager verdict adopting this rule process | Manager, UI/UX |
| RUL2 | One rule family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RUL3 | Match, action, order, and conflict declared for every variant, FA and EN | Frontend #1, Backend |
| RUL4 | Subject identity, rule, and effect in words, never a bare row | Frontend #1, QA |
| RUL5 | Empty, loading, and failed rule states named | Frontend #2, Backend |
| RUL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RUL7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| RUL8 | Rule state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RUL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RUL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next forward, access, alert, limit,
guard, or kernel/routing rule change so variant, match,
action, and order apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
