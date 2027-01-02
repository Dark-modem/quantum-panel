# Accuracy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (accuracy presentation,
naming, accuracy variants, subject/method/sample/
error-bound/confidence/state presentation, keyboard and
touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs every
known value or verdict whose shown form claims closeness
to the truth: a diagnosis carrying a confidence word, an
uptime percent built from samples, a doctor badge judged
from one ping run, a benchmark rank from one measured
run, and a throughput figure with no error bound beside
it. It is distinct from the precision process, which
governs how fine the shown form pretends to be; from the
measurement process, which governs the claim of an
observed number; from the estimate process, which governs
a value that is itself uncertain; and from the inference
process, which governs a conclusion drawn from evidence.
Accuracy governs how close the shown value or verdict may
be taken to be: what method produced it, over how many
samples and what window, with what error bound or
confidence, and whether a second source agrees. It
changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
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
| Accuracy presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared accuracy treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Accuracy identity, subject, method, sample and window semantics, error bound, confidence scale, thresholds, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the subject, the value, the method, the sample
count and window, the error bound or confidence, and the
threshold a shown form is judged against; UI/UX states
how that closeness is presented, named, and reached.
Neither may invent the other's half: accuracy never
states a bound, a confidence, or a sample basis Backend
did not publish, and no surface presents one run, one
sample, or one source as settled truth in a way another
surface contradicts.

## 2. Accuracy on merged `dev` today

No accuracy component ships, and closeness to the truth
is rebuilt per surface under competing evidence habits.
Across the nine panel script, markup, and style files
checked, `accuracy`, `accurate`, `tolerance`, `variance`,
and `calibrat` appear zero times and `confidence` twice,
both on one diagnosis line, while `sample` appears 35
times, `samples` 15, `measured` 33, `exact` 43, and
`verified` 37, and `forced-colors` is zero; whether a
shown value rests on two samples or two thousand, one
run or a window, a named method or a guess, is carried
by adjacency, local labels, and decimal places, and no
surface names subject, method, sample basis, and error
bound or confidence together beside the value it colours.

The confidence-graded diagnosis is the fullest grammar
and still local. The reverse-path card honestly separates
its verdict badge — healthy, unknown, or a named warning
— from its evidence lines and its suggested fix, and it
prints the diagnosis confidence and the checked time
beside the peer (`app.js:8488-8500`), so a conclusion
arrives with its evidence and its age. Yet the confidence
is an unscaled word with a bare question-mark fallback
when absent, the checked time falls back the same way,
the line is English-only beside translated neighbours,
and the Apply fix action is offered on verdict alone, so
a high-confidence diagnosis, a low-confidence guess, and
a diagnosis with no confidence at all wear one card and
one primary button.

Sample counts are the second dialect, a basis without a
window. The carrier advisor honestly prints each uptime
percent with its sample count (`app.js:5466`), the link
history honestly prints average and maximum latency and
uptime with its sample count and refuses to draw below
two points (`app.js:5502-5509`), and the fleet footer
honestly withholds average, loss, and uptime until
samples exist (`app.js:9170-9172`). Yet no surface names
the window, the sampling interval, or the minimum basis
its percent requires, the advisor and history reads are
swallowed by empty catches so a failed read and no data
are one silence, and two samples and two thousand wear
the same percent grammar, so a fragile basis and a
settled one are one number.

The doctor run is the third dialect, one measurement
dressed as a verdict. It honestly separates not
measured, no reply, and a measured value, names whether
the ping ran inside the tunnel or to the peer public IP,
and prints loss beside its received/sent count
(`app.js:8353-8362`), and its badge honestly judges the
exact loss, jitter, and RTT against named thresholds
(`app.js:8368-8372`). Yet no surface names how many
packets the average RTT rests on beyond the loss count,
when the run happened, or whether a second run agreed,
loss prints whole while jitter beside it claims
hundredths, and a single run's badge reads with the same
finality as a window of evidence, so a lucky run, an
unlucky run, and a stable link are one badge.

The benchmark rank is the fourth dialect, ordering
without a spread. The wizard honestly promises that
unmeasured methods are not ranked (`app.js:1023`), the
results table honestly gates every number and the rank
itself on a non-legacy completed run and names each
row's source (`app.js:10219-10222`), and cleanup is
honestly unverified until both endpoints confirm. Yet no
row names its sample count, run duration, or variance,
the rank orders methods by one run each with no word on
how close the runs were, and a legacy row, an unmeasured
method, and a failed run collapse into the same bare
dash, so a decisive win, a coin flip, and no evidence
are one table. `title=` appears 99 times across the
checked files.

## 3. The accuracy contract

- **Accuracy must earn its closeness.** A value or verdict
  is presented as close to the truth only at a strength
  that names a real, Backend-published subject, method,
  sample basis, and error bound or confidence, and a
  manager verdict records why that variant, rather than
  the raw value or direct labelling, carries the meaning.
  Accuracy never creates a bound, a confidence scale, a
  threshold, or an eligibility Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a
  confidence word or a sample count alone. Presenting one
  run, one sample, or one source as settled, and ranking
  on evidence too thin to order, are forbidden.
- **One family, named variants, declared semantics.**
  Accuracy is exactly one of: error-bound accuracy (a
  value with its published plus-or-minus bound and
  method named); sample-based accuracy (a value with its
  sample count, window, and minimum basis named);
  confidence-graded accuracy (a verdict with its
  published confidence scale and evidence named);
  method-qualified accuracy (a value whose method and
  target are named where methods differ in what they
  prove); or source-agreement accuracy (two named sources
  and whether they agree). Each variant states its
  subject, method, basis, and bound or confidence in the
  same declaration and is never a second toast, badge, or
  bare percent in accuracy clothing.
- **Settled, thin, and unreported are three facts.** A
  value on a declared sufficient basis claims closeness,
  a value on a thin basis claims only its samples, and
  unreported is a subject with no value; each is named in
  words and never collapsed into one dash, zero, badge,
  question mark, or absence. A thin basis is never
  dressed as settled, an unscaled confidence word is
  never proof, a rank is never proof the gap was real,
  and accuracy never masks down, cut, expired, or
  not-serving — those facts are named beside it.
- **One quantity, one basis.** The same subject keeps one
  declared accuracy basis on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its method, window, and sample
  basis named in words where the values are compared. An
  uptime percent with samples in one section and without
  in another, a badge from one run beside a windowed
  average, and a rank beside an unranked twin are
  forbidden without that declaration; `title` alone is
  never the accuracy.
- **Thresholds are judged on the basis, and say so.** A
  verdict, warning, rank, or eligibility test runs on the
  exact Backend value at its published basis, never on
  the printed form, and the surface names that order —
  and the basis strength — in words where a thin basis
  could appear to contradict the state. A threshold, its
  denominator, its minimum sample basis, and its
  comparison direction are Backend facts and are never
  decided by a browser percent, a meter width, or a
  decimal habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable value, basis, bound, or
  confidence is named in words and never a bare dash, a
  bare question mark, a hidden hint, an empty status, a
  zero the browser supplies, or a silently swallowed
  fetch; a failed read names the failure and the retry
  and never leaves a stale settled value dressed as
  current, and a cached value shown before a fresh read
  is never shown as fresh. State text follows the single
  copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — inline value with its basis
  reachable, table cell with its column declaration, or
  verdict card with its evidence and confidence — with
  its keyboard model stated once; the same value is never
  settled on one surface, thin on another, and absent on
  a third without a verdict recording why. Re-measuring
  states whether it replaces the shown value immediately,
  on completion, or on expiry, what evidence it re-reads,
  and what stop does, before the operator commits; acting
  on a diagnosis or a thin-basis value confirms with
  focus on Cancel and names the basis it acts on.
- **A basis is a promise kept in words.** A sample count,
  window, bound, or confidence is never widened, narrowed,
  or re-based without the old and new bases both named in
  words before the change; a minimum basis is declared
  with the value it gates, an empty or invalid basis
  field is refused in words, never parsed as zero, off,
  or a default, and an unscaled confidence is a named
  variant, never a silent absence of scale. Declared
  accuracy is part of the value: card, table, chart, and
  copied report carry one value at one declared basis,
  and accuracy never turns an unreported value into a
  verdict or a thin basis into a rank.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, value, method,
  sample basis, bound or confidence, and state; an
  error-bound value names its bound, a sample-based value
  names its count and window, a confidence verdict names
  its scale, a method-qualified value names its target,
  and a secret beside an accurate value is never accuracy
  text. Accuracy is never auto-applied to a decision;
  acting on it is a separate, confirmed operator action
  on the exact value and basis.
- **Type and colour come from tokens only.** Accuracy
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Settled, thin,
  unreported, warning, and critical states are never
  carried by accent colour, badge, dot, ring, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical accuracy values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  settled and thin, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download and
  upload. Fixed agent order under D4 is never re-sorted
  by a thin-basis value or an unproven rank.
- **Accuracy keeps its identity and actions.** Each shown
  value or verdict names its subject in words, its
  method, basis, and bound or confidence are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside an accurate value is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No accuracy option, subject, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** An accurate value
  wraps with its surface without clipping subject, method,
  basis, bound or confidence, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating accuracy
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, accuracy identity and state
  survive in system colours and words; under
  reduced-motion, accuracy changes still without moving
  content or implying a fresh value that did not happen.

## 4. Proposal gate

Every accuracy change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why the
raw value or direct labelling cannot carry the meaning as
well; the accuracy identity, subject, method, sample
basis and window, error bound or confidence scale, and
coverage semantics as published by Backend, including
what happens on failure, refusal, full, expiry, and
rollback and when the accuracy takes effect; the variant
and its presentation pattern and settled/thin/unreported
rule; the surfaces and sections affected; the accuracy
and call-site denominator counted on merged `dev` before
the change, script-injected markup included; accuracy
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing accuracy to fake closeness,
hide a thin basis, widen a bound silently, cross a
threshold, or carry state is forbidden. No data, method,
basis, bound, or effect is invented here; an unproven
accuracy stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Accuracy proof, every change

Proof is per surface, never per accuracy in isolation, in
FA and EN, light and dark.

- Every accuracy actually takes effect with its declared
  variant and semantics: the declared subject, method,
  sample basis, and bound or confidence are present at
  that call site, verified in the rendered layout, not
  assumed from the control name.
- The accuracy is announced with its subject and scope;
  settled, thin, and unreported read in words, and empty,
  loading, and failed states are named, never an exact
  value, a bare dash, a bare question mark, a supplied
  zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: bases just
  below, at, and just above the minimum sample basis and
  each threshold render the declared state, verdict, and
  label, and one quantity keeps one basis wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no settled/thin, sent/received, numerator/denominator,
  or download/upload pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, method,
  basis, bound or confidence, consequence, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  accuracy; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; accuracy controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and an
  accuracy change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  accuracy transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never accuracy acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared accuracy
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Accuracy state and empty text follow the same rule; no
  accuracy or scope word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. An
  accurate value inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No accuracy change waives either gate; a
  destructive action beside an accurate value still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no accuracy
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection accuracy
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
into one accuracy score. An accuracy change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, method, basis, and identity in words,
C4 accuracy, transitions, and named states stated, C5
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, method and basis
and identity, accuracy and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries confidence-graded, sample-count,
single-run, and ranked dialects with no declared bound
or scale, an unscaled confidence with a question-mark
fallback beside an Apply action, percents whose window
and minimum basis are unnamed, a doctor badge from one
run with no agreement word, and a rank ordering one run
each with no spread, with unknown, loading, and failed
collapsed into dashes, question marks, absence, or
swallowed reads and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ACC1 | Manager verdict adopting this accuracy process | Manager, UI/UX |
| ACC2 | One accuracy family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ACC3 | Subject, method, sample basis and window, bound or confidence scale declared for every variant, FA and EN | Frontend #1, Backend |
| ACC4 | Subject identity, basis, and bound or confidence in words beside the shown form, never a bare percent or rank | Frontend #1, QA |
| ACC5 | Unknown, loading, and failed accuracy states named | Frontend #2, Backend |
| ACC6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ACC7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| ACC8 | Accuracy state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ACC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next error-bound,
sample-based, confidence-graded, method-qualified, or
source-agreement accuracy change so variant, subject,
method, sample basis, and bound or confidence apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
