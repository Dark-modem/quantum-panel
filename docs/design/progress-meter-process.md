# Progress and meter process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (progress and meter semantics,
presentation, announcement, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
progress bar, meter, gauge, quota bar, install bar, step count, or
percentage enters, changes, or leaves the panel. It changes no
surface, implements nothing, waives no gate, and claims no
sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md),
[chart and graph](chart-graph-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Progress/meter semantics, presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Numerator, denominator, unit, threshold, job state | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend owns the measured fact: what is
counted, over what denominator, in what unit, at what time, and
what any threshold means. UI/UX owns whether that fact is progress,
a meter, a gauge, or plain text, and how it is named, announced,
and accepted. Neither may invent the other's half: a percentage
without a Backend-published denominator is not a measurement, and
a measured value is never hidden inside colour or width alone.

## 2. Progress and meter behaviour on merged `dev` today

Several real dialects ship beside one another, and only one is a
true progressbar. The agent core-install job is the strongest
pattern: `meshtabs.js:3201-3203` renders `role="progressbar"` with
`aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`, a
visible installing label, and the same percentage as text, capped
at 99 while running (`meshtabs.js:3175`) so a running job never
claims completion. It is the only `role="progressbar"` and the only
`aria-valuenow` in the ten panel files; `role="meter"`, `<meter>`,
`<progress>`, and `aria-valuetext` appear nowhere.

The other dialects carry measured values without that contract.
Dashboard host gauges are SVG rings (`index.html:338-344`) driven
by CPU, memory, and disk percentages (`app.js:3463-3476`), with a
second ring implementation (`app.js:12125-12135`); the value is
visible text and missing data renders `—`, but the ring itself has
no meter semantics, no accessible name tying it to its label, and
warn/error levels are colour thresholds at 75 and 90 percent
chosen in presentation code. Tunnel limit meters
(`app.js:8700-8706`, `enterprise.css:1169-1173`) are honestly
`aria-hidden` decoration beside visible speed and volume text,
with an unlimited state shown as a striped full-width bar and
warn/error colour at 90, 95, and 100 percent. Fleet resource
meters (`mesh.js:647-667`, `quantum-mesh.css:408-411`) are bare
divs with no semantics at all, a minimum 2 percent fill even at
zero, missing agent values coerced to 0 (`mesh.js:843-847`), and
their own 70/90 colour thresholds. The cores install-coverage bar
(`app.js:12982`, `enterprise.css:2020-2021`) is `role="img"` with
an "Installed on {n} of {m} agents" label — a real denominator —
but it appears only once something is installed, so zero coverage
has no bar and no equivalent statement in the same place.
Benchmark progress is text only: phase lines and a completed count
with no denominator (`app.js:10193-10207`, `10226-10228`), plus a
skeleton while running. The password strength meter
(`index.html:3299`, `app.js:4760-4765`) is coloured text with no
live region, and the Xray transport rating (`app.js:7274-7281`,
`enterprise.css:1098-1101`) is five segment blocks whose value out
of five exists only as filled segments.

The gaps are denominator honesty, semantics, and announcement.
The same quantity gets different warn/error thresholds in
different dialects, none of them published by Backend as the
meaning of the state. Percentages are rounded, clamped, floored
at 2 percent, or capped at 99 by local code without a declared
rounding rule, so the bar, the number, and the accessible value
can disagree. No surface announces progress changes through a
live region; a polling re-render can replace the bar silently,
and completion or failure is left to a toast or a state pill.
`forced-colors` appears nowhere in the panel files, so every
fill-versus-track distinction is colour and width only there, and
reduced-motion handling exists for one meter dialect
(`enterprise.css:1184`) but not the gauges or install bars, whose
width and dash transitions run regardless.

## 3. The progress and meter contract

- **Progress is a job; a meter is a level; never confuse them.**
  Progress shows work moving toward completion and ends in a
  terminal state. A meter or gauge shows a current level against
  a capacity or range and has no completion. Quota, load, and
  coverage are meters; install, benchmark runs, and transfers are
  progress. A surface names which one it is before it draws
  anything.
- **No percentage without a denominator.** Every percentage
  states its numerator, denominator, unit, and source in the
  record, and the visible text shows the counts or amounts the
  percentage came from ("installed on 3 of 12 agents", used of
  quota) wherever the operator acts on it. A count without a
  denominator is labelled a count, never dressed as progress.
  Backend publishes the denominator; UI/UX never derives one
  from a convenient list length.
- **One component, named variants.** Determinate progress,
  indeterminate progress, meter, gauge, and segmented rating are
  variants of one component with one geometry, one track/fill
  token pair, and one label layout. Local bar dialects, bare
  width divs, and ring redraws are migration debt, not patterns.
- **Semantics match the variant.** Determinate progress is
  `role="progressbar"` with min, max, now, and an accessible name
  naming the job; indeterminate progress omits `aria-valuenow`
  and says so in text. A meter is `role="meter"` (or native
  `<meter>`) with min, max, now, and `aria-valuetext` in the
  operator's unit. A purely decorative bar beside complete
  visible text is `aria-hidden`, and that choice is declared,
  never accidental.
- **Value, bar, and text agree.** One rounding rule per surface,
  declared in the record: the fill width, the visible number,
  and the accessible value are the same number. Clamping,
  minimum visible fill, and the running cap below 100 are
  declared behaviour, not local literals; missing data is `—`
  with no fill, never 0 percent, and zero is shown as zero.
- **Thresholds are meaning, and meaning is Backend's.** Warn and
  error levels, quota cut points, and load bands are published
  by Backend with their state names, or the surface shows the
  level without a verdict colour. The same quantity carries the
  same thresholds in every section, status is text and shape as
  well as colour, and no threshold is invented in presentation
  code.
- **Announcement is deliberate.** Progress start, completion,
  failure, and cancellation are announced once through a live
  region; intermediate percentages are available to assistive
  technology on demand, never streamed on every poll. A
  re-render preserves the operator's place and focus, and a
  terminal result persists as visible state, not only a toast.
- **Appearance survives.** Track and fill come from tokens in
  both themes and every accent preset, the fill boundary meets
  at least 3:1 against its track and surface, labels meet 4.5:1,
  and in forced-colors fill, track, and state survive in system
  colours (`Highlight`, `CanvasText`, `GrayText`). Reduced motion
  removes width and dash animation without removing the value.
  RTL mirrors the fill direction with logical properties while
  numbers stay isolated with `<bdi>`; the bar never truncates
  its label at 1440/1024/768/375 or 200% zoom.

## 4. Proposal gate

Every progress or meter change is one record naming: the change
class (add, remove, re-variant, re-threshold, re-announce,
restyle); the section and the Backend-published fact, numerator,
denominator, unit, and freshness it shows; the variant and why
the fact is progress, level, or plain text; the rounding,
clamping, and missing-data rule; every threshold and the Backend
state it names; the accessible name, value text, and announcement
points; the surfaces and sections affected; the call-site
denominator counted on merged `dev` before the change, bare bar
divs included; copy keys in FA and EN; the executing and
accepting owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Inventing a
denominator, threshold, or completion estimate is forbidden; an
unproven meter stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Value and announcement proof, every change

Proof is per surface, never per bar in isolation, in FA and EN,
light and dark.

- With seeded values at 0, a mid value, the warn and error
  thresholds, 100, over-range, and missing, the fill, visible
  number, counts, and accessible value agree under the declared
  rounding rule, and missing never renders as zero.
- A screen reader hears the job or level name, its value in the
  operator's unit, and its state; progress start and terminal
  states are announced once, and polling never streams
  percentages or steals focus.
- The denominator is visible or one step away wherever the
  operator acts on the percentage, and a count-only surface
  never implies a total.
- In forced-colors the fill, track, thresholds, and state remain
  distinguishable without colour; with reduced motion the value
  changes without animation and identical text.
- At 1440/1024/768/375 and 200% zoom the label, value, and counts
  wrap without truncation, the bar keeps its declared height,
  and RTL fill direction and number isolation are correct.

A meter that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never progress acceptance, and code reading alone never passes
an announcement item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, bare bar divs included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, denominator, and threshold effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared component and
   the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Semantics, text, and announcement change together, never the
   fill now and the accessible value later.
4. **Verify** — QA re-checks every named surface at the seeded
   boundary values, by keyboard, in forced-colors, and with
   reduced motion; the denominator never silently shrinks, and a
   removed dialect needs scripted proof on the merged tree,
   including dynamically built bars, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Progress and meter labels are copy and follow the same rule; a
  bar never introduces a synonymous state word.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Progress inside the drawer keeps its name,
  value, and announcement when the drawer closes and reopens.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No progress change
  waives either gate; a busy action still announces busy, and a
  destructive action still confirms with focus on Cancel —
  neither is replaced by a bar.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no meter states an age, freshness, or
  stale limit Backend has not published, and no bar ranks or
  reorders what D4 fixes.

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

Unlike denominators are never added, averaged, or turned into one
progress score. A progress change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one component and named variants only, C3 denominator and
unit published and visible, C4 semantics match the variant,
C5 value, bar, and text agree with deliberate announcement,
C6 thresholds Backend-published with forced-colors and
reduced-motion survival, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-component, denominator, semantics, agreement, and
threshold survival are partial because one real progressbar and
honest limit meters ship beside bare fleet meters, colour-only
gauge thresholds, a coverage bar absent at zero, and count-only
benchmark progress, with no `role="meter"`, no live-region
announcement, and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PMT1 | Manager verdict adopting this progress/meter process | Manager, UI/UX |
| PMT2 | One component; converge gauge, meter, and bar dialects | Frontend #1, UI/UX |
| PMT3 | Publish numerator, denominator, unit per surface | Backend, UI/UX |
| PMT4 | Meter semantics and value text; declared decorative bars | Frontend #1, QA |
| PMT5 | One rounding/clamping/missing rule; bar, text, value agree | Frontend #2, QA |
| PMT6 | Backend-published thresholds, same in every section | Backend, Frontend #2 |
| PMT7 | Deliberate announcement; terminal state persists visibly | Frontend #1, QA |
| PMT8 | Forced-colors and reduced-motion layer for all variants | Frontend #1, QA |
| PMT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PMT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next progress bar, meter, gauge, or percentage
change so denominator, semantics, and announcement apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
