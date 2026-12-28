# Inference process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (inference presentation,
naming, inference variants, subject/evidence/rule/
confidence/age/state presentation, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every conclusion shown to an operator that was derived
rather than directly observed: health and fleet verdicts,
doctor scores and diagnoses, topology pair health, carrier
advice, method scores and recommendations, suggested
coefficients, and strength or quality judgements. It is
distinct from the observation process, which governs who
saw a fact and when, and from the measurement process,
which governs what a number may claim; inference governs
what conclusion may be drawn from evidence, by what rule,
with what confidence, and what happens when the evidence
is missing, stale, or contradictory. It changes no surface,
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
| Inference presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared inference treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Inference identity, subject, evidence, rule, thresholds, confidence, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the evidence, the rule and its
thresholds, the confidence, and the evidence time; UI/UX
states how that conclusion is presented, named, and
reached. Neither may invent the other's half: an inference
never states evidence, a rule, a threshold, or a confidence
Backend did not publish, and no healthy, degraded, best, or
recommended state is derived from a browser ratio, a
browser default, or a guess that absence probably means
failure.

## 2. Inference on merged `dev` today

No inference component ships, and conclusion meaning is
rebuilt per surface under competing words. Across the
eleven panel script, markup, and style files checked,
`infer`, `inferred`, and `inference` are all zero, while
`score` appears 58 times, `recommend` 34, `suggest` 41,
`verdict` 24, `likely` 9, `diagnosis` 4, `confidence` 2,
`estimate` once, and `forced-colors` zero; whether a word
is an observed fact, a derived verdict, a recommendation,
or a guess is carried by adjacency, local labels, and
styling, and no surface names subject, evidence, rule,
confidence, and evidence age together beside the
conclusion it colours.

System health is the fullest grammar and still local. The
dashboard honestly names Unknown and Not monitored beside
Healthy, Critical, and Warning, with the reason beside it
(`app.js:12380-12387`) — the honest exception proving an
uninferred state can be stated — yet the verdict is only
the alert engine: offline agents and down tunnels are
explicitly outside it (`app.js:12372-12379`), so "Healthy"
can sit above a cut tunnel, and neither the rule's scope
nor the evidence time is named beside the word. Fleet is a
second browser derivation: all healthy, all down, otherwise
degraded, computed in the browser from the healthy count
(`app.js:9144-9155`), with each node's reasons only in
`title` (`app.js:9165`) and the check interval silently
defaulting to 15, so a stale snapshot and a sick fleet
share one degraded word. Topology pair health is a third
rule: Active while at least one tunnel is up, Down only
when every tunnel is cut, Unknown otherwise
(`topology.js:133-145`), so one healthy tunnel among cut
ones and all healthy are one Active pill and degraded
tunnels vanish from the verdict.

Doctor diagnosis is the fourth grammar, score without a
stated rule. The hero honestly refuses a score on a fresh
install — nothing to diagnose, no score, no issues
(`app.js:8279-8288`) — and findings name severity, title,
and fix (`app.js:8327-8335`), yet the score and rating
arrive with no evidence list, weighting, or threshold
beside the number, and "Everything checks out. The tunnel
is healthy" is inferred from an empty findings list
(`app.js:8292-8296`), so no findings, findings not loaded,
and healthy are separated by code path, not by a word the
operator reads. Reverse-path diagnosis is the honest
exception: verdict, confidence, checked time, evidence
lines, and suggested fix are named together
(`app.js:8489-8500`) — proving confidence can be stated —
while its verdict badge is English-only, confidence falls
back to a bare `?`, and Apply fix sits beside a conclusion
whose rule is never named. Rescue probe collapses the
other way: any unknown verdict is read as host unreachable
(`app.js:9296-9299`), so uninferred and unreachable are one
toast.

Recommendation is the fifth grammar, advice in several
dialects. Carrier advice honestly declares "Advice only —
the panel never switches the carrier by itself" beside
sample counts (`index.html:3306`, `app.js:5465-5468`), yet
a failed advice read is swallowed in an empty catch, so no
advice, advice unavailable, and advice healthy are one
absence. The method board honestly refuses to turn passive
historical measurements into a current deployment
recommendation, forcing `recommended:false` and `best:null`
(`app.js:10359-10367`) — the honest exception proving a
score need not become advice — while the row still prints
a bare score with no rule, sample, or age beside it and
the recommended star, when present, explains itself only
in `title` (`app.js:10444-10445`). Cores hardcode Matrix
as Recommended and Default in the browser
(`app.js:12742-12743`), billing prints a suggested
coefficient to three decimals with no basis beside it
(`meshtabs.js:3843`), and password strength is a browser
score whose top band claims a compliance conclusion from
five character checks (`app.js:4746-4755`). `title=`
appears 113 times across the checked files, with no
declared rule for which signal an inference uses.

## 3. The inference contract

- **An inference must earn its conclusion.** Inference is
  presented only when it names a real, Backend-published
  subject, the evidence actually used, the rule applied,
  and a manager verdict records why that variant, rather
  than the evidence itself, a count, or direct labelling,
  carries the meaning. An inference never creates evidence,
  a rule, a threshold, a confidence, or an eligibility
  Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never
  carried by inference alone. Inventing an inference
  dialect per section, and calling a configured value, a
  cached result, or an empty findings list the same
  conclusion without a published rule, are forbidden.
- **One family, named variants, declared semantics.**
  Inference is exactly one of: verdict inference (a state
  concluded for a named subject from named evidence);
  aggregate inference (a fleet, topology, or section state
  concluded from a named denominator); diagnosis inference
  (a cause concluded with confidence and evidence named);
  score inference (a number concluded by a named rule from
  named inputs); or recommendation inference (an option
  advised for a named subject, basis and expiry named).
  Each variant states its subject, evidence, rule,
  confidence, and evidence age in the same declaration and
  is never a second toast, badge, or bare number in
  inference clothing.
- **Concluded, stale-evidence, and uninferred are three
  facts.** Concluded is a verdict with its evidence and
  rule, stale-evidence is a verdict shown with the age of
  the evidence behind it, and uninferred is a subject with
  no conclusion; each is named in words and never collapsed
  into one dash, badge, or absence. Missing evidence is
  never failure, an empty findings list is never by itself
  healthy, a cached verdict is never a fresh conclusion,
  an unknown verdict is never unreachable, and an inference
  never masks down, check failure, or not-serving — those
  facts are named beside it.
- **Subject, evidence, rule, and confidence are stated in
  words, never a bare verdict.** Every inference names its
  subject, evidence, rule, confidence, and evidence age in
  FA and EN beside the conclusion, not only in a toast or
  report after it ("inference: fleet degraded, 3 of 5
  healthy, checked 2 min ago"), and any badge only
  reinforces the word. Subject, evidence, rule, thresholds,
  confidence, denominator, and eligibility are Backend
  facts and are never decided by a browser ratio, a
  browser default interval, a hardcoded category, or a
  character-count score; `title` alone is never the
  inference.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable inference, evidence set, rule,
  or confidence is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed read names the failure and the retry and
  never leaves a stale conclusion dressed as current, and
  a cached verdict shown before fresh evidence is never
  shown as fresh. State text follows the single copy
  system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline conclusion with its
  declaration, table cell with its column declaration, or
  read-only summary — with its keyboard model stated once;
  the same conclusion is never a word on one surface and a
  bare score on another without a verdict recording why.
  Re-inferring states whether it replaces the shown
  conclusion immediately, on completion, or on expiry, what
  evidence it re-reads, and what stop does, before the
  operator commits; applying a suggested fix confirms with
  focus on Cancel and names the conclusion it acts on.
- **Confidence and absence keep their meaning.** Concluded,
  stale-evidence, uninferred, not monitored, offline,
  stopped, serving, down, not applicable, and unreported
  are different facts, each named in words; none is encoded
  only as an empty field, a missing row, a bare dash, or a
  default the browser supplies. Declared confidence is part
  of the inference: card, table, chart, and copied report
  carry one conclusion at one declared confidence basis, a
  score never silently replaces its evidence, and a
  conclusion below display confidence is named as such, not
  printed as certain.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, evidence, rule,
  confidence, evidence time, and state; a recommendation
  names the options it compared and the basis it used, an
  aggregate names its denominator and exclusions, a
  diagnosis names its evidence lines, and a secret beside
  an inference is never inference text. A recommendation is
  never auto-applied; applying it is a separate, confirmed
  operator action.
- **Type and colour come from tokens only.** Inference text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Concluded, stale-evidence,
  uninferred, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical inference values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses concluded
  and uninferred, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted by
  an inference or a score.
- **An inference keeps its identity and actions.** Each
  inference names its subject in words, its evidence, rule,
  and confidence are stated beside it and never by colour
  or glyph alone, and any action inside or beside an
  inference is a real control keeping the 32px fine-pointer
  and 44px touch floors. No inference option, subject, or
  exact value is reachable only by hover or `title`.
- **Size and survival are declared.** An inference wraps
  with its surface without clipping subject, evidence,
  rule, confidence, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating inference is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, inference identity and state survive in
  system colours and words; under reduced-motion, inference
  changes still without moving content or implying a fresh
  conclusion that did not happen.

## 4. Proposal gate

Every inference change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a count, or direct labelling cannot carry the
meaning as well; the inference identity, subject,
evidence, rule, evidence time,
evidence age, and confidence semantics as published by Backend,
including what happens on failure, refusal, full, expiry,
and rollback and when the inference takes effect; the
variant and its presentation pattern and
concluded/stale-evidence/uninferred rule; the surfaces and sections
affected; the inference and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; inference wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing an inference to fake
evidence, hide a pending change, widen rule silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; an unproven inference stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Inference proof, every change

Proof is per surface, never per inference in isolation, in
FA and EN, light and dark.

- Every inference actually takes effect with its declared
  variant and semantics: the declared subject, evidence,
  rule, evidence time, evidence age, and basis are
  present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The inference is announced with its subject and scope;
  concluded, stale-evidence, and uninferred read in words, and empty,
  loading, and failed states are named, never a stale-evidence value,
  a bare dash, a hidden hint, or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  concluded/stale-evidence, sent/received, numerator/denominator, or
  download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, rule,
  value, evidence, evidence age, consequence, or action control is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  inference; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; inference controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  inference change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  inference transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never inference acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared inference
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
6. **Re-infer** — after the merge wave, affected tallies are
   re-concluded on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Inference state and empty text
  follow the same rule; no inference or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An inference inside
  that drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No inference change waives either gate; a
  destructive action beside an inference still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no inference labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection inference pattern is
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
one inference score. An inference change names the single
denominator it moves; moving a tally requires merged evidence
re-concluded on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, evidence, and identity in words, C4 inference,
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
the only pass; family and semantics, evidence and identity,
inference and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries a system-health verdict whose scope excludes
offline agents and down tunnels, fleet and topology verdicts
derived in the browser with reasons only in `title`, a doctor
score with no rule beside the number, a diagnosis whose
confidence can fall back to a bare `?`, an unknown rescue
verdict read as unreachable, and recommendations ranging from
declared advice-only to a hardcoded browser category, with
unknown, loading, and failed collapsed into dashes, absence,
or swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| INF1 | Manager verdict adopting this inference process | Manager, UI/UX |
| INF2 | One inference family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| INF3 | Subject, evidence, rule, confidence, evidence age, and denominator declared for every variant, FA and EN | Frontend #1, Backend |
| INF4 | Subject identity, evidence, rule, and confidence in words beside the conclusion, never a bare verdict | Frontend #1, QA |
| INF5 | Unknown, loading, and failed inference states named | Frontend #2, Backend |
| INF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| INF7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| INF8 | Inference state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| INF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| INF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next verdict, aggregate, diagnosis,
score, or recommendation change so variant, subject,
evidence, rule, and confidence apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
