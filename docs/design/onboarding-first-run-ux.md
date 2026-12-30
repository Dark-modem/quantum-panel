# Onboarding and first-run UX — six sections

Quantum UI Lead — UI/UX. Specification and audit of the first-run /
genuinely-empty experience for the six sections in UI/UX scope:
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, `benchmark`.
Evidence is merged `dev` code only (`4c782e9` at writing); open PRs get
no credit. This document changes no code and claims no implementation,
no screenshot and no sign-off: screenshots remain **0/109 (94 shootable / 15 blocked, 0 taken)**.

Related merged standards: [empty/error state](empty-error-state-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[dashboard spec](dashboard-spec.md),
[agents spec](agents-design-spec.md),
[topologies spec](topologies-design-spec.md),
[tunnels spec](tunnels-design-spec.md),
[cores + benchmark spec](cores-benchmark-design-spec.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md).

## 1. Principles

1. **First-run is a real state, not a guess.** It is shown only from a
   successful read that proves nothing is configured yet. Unknown,
   loading, error, offline, stale and search/filter-miss are different
   states and must never render as first-run (empty/error standard §2).
2. **No fake data, ever.** No sample agents, tunnels, topologies,
   cores, benchmark rows, traffic, latency, rank or zero presented as
   a measurement. A genuine count of zero may be shown as a count;
   a metric that was never measured shows the no-data state, not `0`.
3. **One primary next step.** Each first-run surface offers exactly
   one primary CTA — the real next action for that section — plus at
   most one quiet secondary (dismiss / learn). Competing setup paths
   (Setup tab, mesh wizard, add-agent dialog) must converge, not fork.
4. **Setup is resumable.** Leaving and returning lands on the same
   step with prior input intact; progress reflects live server state,
   never a localStorage guess. Dismissal is remembered, reversible,
   and never hides a section's own empty state.
5. **One copy system (SC9 verdict, 2026-12-28).** State text comes
   only from the approved `state.*` keys and exact FA/EN text of the
   state-copy document (#77). No parallel system, synonymous key or
   new hardcoded state text. `tuNoVitals` is added with its approved
   text; the 29 dead keys are removed only after proof of no
   consumption, with tests. UI/UX owns text and acceptance;
   Frontend #1 / #2 own execution in their sections.
6. **Accessible and bilingual by construction.** Heading order,
   focus-visible, keyboard path to the CTA, `role="status"` (not
   `alert`) for empty, FA/EN parity, RTL mirroring, both themes,
   375/768/1024/1440 without page horizontal scroll, reduced motion.

## 2. What ships today (evidence)

Three onboarding surfaces coexist, none wired to the `state.*` keys
(zero `state.` references in `app.js` / `meshtabs.js`):

- **Dashboard card.** `onb_title`…`onb_dismiss` copy lives in
  `app.js:1087-1091` (a parallel key family); visibility is computed
  in `uiObserve` (`app.js:9365-9372`): empty only when no peers, no
  GRE, no FRP, no Bagher config and matrix disabled, with dismissal
  persisted as `quantum_onb_done` (`app.js:9376`). The CTA opens the
  Setup tab (`app.js:9375`); the neutral no-tunnel block reuses
  `stateEmpty` with hardcoded text (`app.js:1782`, `app.js:3182`).
- **Mesh first-run checklist.** Eight steps with live probes in
  `mesh.js:710-756` — the strongest model: status from the server,
  no localStorage guesswork. But it lives on the mesh surface, uses
  its own `checklist_*` copy (`mesh.js:36`), and step 8 has no live
  signal (`ok: null`, `mesh.js:750`).
- **Setup wizard.** A separate 7-step FA/EN flow
  (`wizard.js:1-13`, datacenters → servers → tunnel slots → weights →
  forwards → review) with its own dictionary (`wizard.js:18-76`) and
  no shared empty-state component. Agents empty in mesh links here
  (`mesh.js:773-776`) while the main panel sends users to Setup —
  two first-run doors for the same job.

Per-section empty copy is likewise fragmented: `agNone`/`agNoMatch`
(`meshtabs.js:134-135`), `toposEmpty`/`tunnelsEmpty`/`agentsEmptyT`
(`meshtabs.js:329-331`), `empty_bench_title`/`empty_bench_msg`
(`app.js:1198-1199`), cores strings (`app.js:13992`, `app.js:14105`),
and many inline `tr('', '…')` literals (e.g. `app.js:10017`,
`app.js:11232`, `app.js:13064`). The shared `.ent-empty` shell exists
(`app.js:99-110`, `enterprise.css:145-155`) but is not used by every
surface (`meshtabs.js:433` and `topology.js:1486` hand-roll variants,
some without `role="status"`).

## 3. Audit matrix — 6 sections × 8 checks = 48

Checks: **C1** first-run detection from a proven-empty read
(unknown ≠ empty); **C2** copy from the single `state.*` system (SC9);
**C3** exactly one correct primary CTA; **C4** no fake data / fake
zero; **C5** setup continuity and resume; **C6** dismiss and return;
**C7** keyboard, focus and live-region behaviour; **C8** FA/EN, RTL,
theme and responsive behaviour.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | pass | partial | partial | pass | partial | partial |
| agents | partial | partial | partial | pass | partial | fail | partial | partial |
| topologies | partial | partial | partial | pass | partial | fail | partial | partial |
| tunnels | partial | partial | partial | partial | partial | fail | partial | partial |
| cores | partial | partial | partial | pass | partial | fail | partial | partial |
| benchmark | partial | partial | pass | pass | partial | fail | partial | partial |

**Tally: 7 pass / 36 partial / 5 fail of 48.**

Reading of the tally:

- **C2 is partial everywhere, pass nowhere.** Real empty copy exists
  in FA and EN, but none of it is the approved `state.*` text; three
  key families plus inline literals ship in parallel — exactly what
  the SC9 verdict forbids creating more of.
- **C6 fails outside dashboard.** Only the dashboard card can be
  dismissed and remembered (`app.js:9370-9376`); the other five
  sections have no dismiss/return contract, so a returning operator
  who deliberately runs empty (e.g. benchmark never run) is nagged
  identically forever, with no way to say "not now" per section.
- **C4 passes where it matters most** (agents, topologies, cores,
  benchmark show no invented rows or zeros) and is partial on
  dashboard/tunnels, where zero-valued tiles and counts sit beside
  the empty state and can read as measurements.
- **C1 is partial everywhere:** dashboard detection is genuinely
  signal-based (`app.js:9369`) and the mesh checklist probes live
  state (`mesh.js:713-736`), but section empties generally render
  from list length alone, so a failed or partial read can still
  flash or settle into a first-run message.

## 4. Specification

### 4.1 One first-run model

- A single shell-level first-run state, computed from live server
  signals (the mesh checklist model, `mesh.js:710-756`, is the
  reference), shown on dashboard only while truly nothing is
  configured. It lists the real setup steps with live done/todo
  status; a step with no live signal is labelled as such, never
  guessed done.
- Each section keeps its own empty state for "configured elsewhere,
  empty here". Section empty ≠ global first-run; the copy and CTA
  differ accordingly (`state.<section>.empty.*`).
- The Setup tab, mesh wizard and add-agent flow are one journey:
  every first-run CTA enters the same flow at the correct step.
  No surface invents a second door.

### 4.2 Per-section first-run

| Section | Proven-empty signal | Primary CTA | Never shown |
|---|---|---|---|
| dashboard | no agents, tunnels or topology configured (live read) | Start setup (single entry) | zero traffic/latency as measurement |
| agents | agent list read ok, length 0 | Add agent | sample/placeholder agent |
| topologies | topology list read ok, length 0 | Add agent (prerequisite first) | demo map or nodes |
| tunnels | tunnel list read ok, length 0 | Create tunnel (or its prerequisite) | placeholder tunnel rows |
| cores | catalog read ok, nothing installed | Install core (`ctunnel` first, pinned) | fake version/health |
| benchmark | history read ok, no runs | Run benchmark | zero score, rank or stacked result |

- Prerequisites are honest: if tunnels cannot be created before an
  agent exists, the CTA is the prerequisite step and the copy says
  why — never a dead button.
- Benchmark empty keeps the four-state contract of the cores +
  benchmark spec: no fake zero, no rank, stacked layout ≤640px.
- Cores empty keeps `ctunnel` always first and pinned; incremental
  install only.

### 4.3 Copy (SC9)

- All first-run/empty text renders from the 69 approved `state.*` (62 + 7 manager-approved shared keys; `badge.*` 15 and `form.*` 16 are separate namespaces in the same registry, outside the 69)
  keys with exact FA/EN text; `onb_*`, `checklist_*`, wizard-local
  and inline-literal state strings are migrated onto those keys or,
  where a genuinely new string is unavoidable, proposed to UI/UX as
  a `state.*` addition — never shipped as a parallel key.
- Raw backend text never reaches the user; errors map through the
  approved feedback/state copy.
- Numbers, units and identifiers inside FA text use `<bdi>` for
  Latin technical values (dashboard Q4 verdict).

### 4.4 Dismiss, resume, return

- Dismissal is per surface, persisted server-side where an account
  exists (localStorage only as fallback), and reversible from the
  section empty state ("Show setup guide" secondary action).
- Dismissing onboarding never dismisses section empty states, error
  states or the checklist's live status.
- Resume: re-entering setup restores step and inputs; completed
  steps are re-derived from live state, so work done outside the
  wizard (CLI, API, another operator) is recognised, not repeated.
- Completion is celebrated once, quietly (feedback standard: ok
  toast, auto-dismiss), then the surface disappears permanently.

### 4.5 Accessibility, RTL, responsive

- Empty/first-run blocks use the shared `.ent-empty` shell with
  `role="status"`, a real heading, and the CTA reachable in DOM
  order; focus is never stolen on load, and dismiss returns focus
  to the section heading.
- Checklist steps are a list with text status (done/todo), not
  colour-only pills; progress is announced via `aria-describedby`
  summary, not live-region spam on every probe.
- FA/EN parity for every string; RTL mirrors layout and step
  direction; both themes pass text contrast ≥4.5:1; 375px stacks
  steps vertically with no page horizontal scroll and no hidden
  step; reduced motion removes entrance animation.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| OB1 | Wire the 69 `state.*` keys (0/69 wired; form 0/16) into all first-run/empty surfaces; retire `onb_*`/`checklist_*`/inline state literals per SC9 | Frontend #1 (shell/dashboard), Frontend #2 (sections), UI/UX text |
| OB2 | One setup entry: dashboard card, mesh checklist, wizard and section CTAs converge on a single resumable flow | Frontend #1 |
| OB3 | Section empties render only from proven-empty reads; loading/error/unknown/search-miss stay distinct in all six sections | Frontend #1/#2, QA verify |
| OB4 | Dashboard/tunnels: no zero-valued metric beside empty state; no-data rendering per §4.2 | Frontend #1 |
| OB5 | Per-section dismiss + "show setup guide" return for agents, topologies, tunnels, cores, benchmark | Frontend #2 |
| OB6 | Checklist step 8 gets a live signal or an explicit "not measured" label | Backend signal, Frontend #1 render |
| OB7 | Shared `.ent-empty` shell everywhere (incl. `meshtabs.js:433`, `topology.js:1486`) with `role="status"` | Frontend #1/#2 |
| OB8 | Resume restores step/inputs and re-derives completion from live state | Frontend #1, Backend state |
| OB9 | FA/EN parity, RTL, theme, 375/768/1024/1440 and keyboard pass for every first-run surface | Frontend #1/#2, QA verify |
| OB10 | Screenshot evidence for first-run/empty states inside the 109-shot pack; no sign-off before it | QA execute, UI/UX accept |

## 6. Acceptance

- Matrix re-audit: 48/48 pass, with C2 pass only when zero parallel
  state-copy keys remain in code (grep evidence) and C6 pass only
  with dismiss/return working in all six sections.
- A fresh install walkthrough (FA and EN, keyboard only, 375px and
  1440px, both themes) reaches a live tunnel without fake data,
  dead CTA or raw backend text at any step.
- Screenshots: the first-run/empty shots inside the 109 pack are
  taken and accepted by UI/UX. Until then screenshots stay
  **0/109 (94 shootable / 15 blocked, 0 taken)** and there is **no visual sign-off**.
- No new threshold, timing or completion rule is invented here;
  any Backend-owned signal (OB6, OB8) needs Backend/QA evidence
  before UI copy promises it.


## Approved disposition (manager verdict, recorded for QA)

- Global onboarding inside the **agent detail drawer** is explicitly **N/A**:
  the drawer opens only for an existing agent, so a global first run cannot
  occur inside it. Empty sub-entities inside the drawer are measured by the
  existing error/partial submatrix in #278 and loading/feedback submatrix in
  #262, with explicit overlap and no recount. No separate onboarding drawer
  submatrix is added; denominator 48 and queue OB1-OB10 are not summed.
- The mobile navigation surface is the **nav drawer**; the DD1 surface is the
  **agent detail drawer**. Bare "drawer" is not used where ambiguous.
- Both P0s gate this journey: `entConfirm` initial focus on the danger button
  and shadowed `setBtnLoading` with dead `aria-busy`. Neither closes by text
  or green CI; merged Frontend #1 execution plus QA evidence is required.
- Screenshots remain **0/109** (94 shootable / 15 blocked, item 109 is the
  defined agent-detail-drawer shot, blocked until Frontend #1 implements
  DD1). No visual sign-off. Prepared for QA verdict by UI/UX Lead, UI/UX.
