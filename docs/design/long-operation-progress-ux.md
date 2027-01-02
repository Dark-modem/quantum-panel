# Long-operation progress UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit. No code change, no implementation
claim, no visual sign-off. Screenshots **0/108**. Evidence read from live
`dev` `4c782e9`; open/pending PRs received no credit.

Related merged standards: [loading/skeleton](loading-skeleton-standard.md),
[empty/error state](empty-error-state-standard.md),
[feedback/toast](feedback-toast-standard.md),
[accessibility](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[cores/benchmark spec](cores-benchmark-design-spec.md),
[modal/dialog](modal-dialog-standard.md),
[motion](motion-standard.md).

## 1. What ships today (evidence)

Long operations exist and some are genuinely well built, but each family
invented its own progress dialect: a durable percent job, a step list, a
phase line, a raw percent, and a busy flag. There is no shared job model,
no shared cancel contract, and no shared terminal-result contract.

1. **Engine install is the only durable job** — the store keeps
   `state/percent/started_at/finished_at/note` per agent+engine and the
   job survives panel/browser restart (`internal/store/engine_jobs.go:12-20`,
   `:3-5`). Percent is evidence-stepped, never timer-driven: request
   accepted/pushed 20–40%, agent report names the engine 60%, installed
   100% (`internal/panel/enginejobs.go:3-9`, `:76-96`); percent never
   regresses and `done` alone may reach 100
   (`internal/store/engine_jobs.go:99-110`). The card renders a real
   `role="progressbar"` with `aria-valuenow` clamped to 99 while running
   (`meshtabs.js:3170-3203`). But the step name and elapsed time are never
   shown although `started_at` is stored, there is **no cancel**, and the
   failure reason hides in a `title=` tooltip plus a raw `last_error`
   line (`meshtabs.js:3182-3183`, `:3208-3210`) — unreachable by touch,
   keyboard and AT, and raw backend text.
2. **Carrier swap has the best step model** — named steps with
   ok/run/fail/skip states, distinct terminal outcomes
   `ok/reverted/failed/manual`, elapsed `took_ms` on success, and an
   automatic revert path (`app.js:6526-6563`). Reopening the dialog
   re-attaches to a running job (`app.js:6412-6416`) and the carriers
   card shows a busy row (`app.js:6375-6383`). But the card's busy state
   lives only in page memory (`_swJobs`, `app.js:6389`), the dialog's
   only exit while running is **Close, not Cancel**
   (`app.js:6494-6499`), polling re-renders the whole step list every
   second with no live region (`app.js:6565-6583`), and step detail /
   error text renders raw (`app.js:6546-6557`).
3. **Benchmark pair run is resumable and honest about partial results**
   — on load a running run is re-attached (`app.js:9795`), progress is a
   phase line plus a completed count, never a percent
   (`app.js:10196-10230`), a real **Stop** calls `pair-stop` with the run
   id (`app.js:10177-10182`, `:10237`), partial rows stay visible, and
   cleanup is reported as verified or explicitly unverified with
   per-endpoint receipts (`app.js:10216-10233`). But there is no elapsed
   time, no cancelling state after Stop, poll errors and notes render
   raw backend text (`app.js:10203-10205`, `:10232`), and the run view
   re-renders every 2 s with skeleton blocks and no transition
   announcement (`app.js:10172-10176`, `:10231`).
4. **Method board streams rows and survives poll failure** — rows are
   kept under a retry banner instead of blanking
   (`app.js:10410-10421`, `:10464-10479`). But it has **no stop control**
   of its own (Stop exists only for the pair run, `app.js:10237`), the
   banner prints raw backend error text, and `role="status"` is
   re-rendered on every poll, risking repeated announcements
   (`app.js:10475-10479`).
5. **Spoof tester shows a bare percent with no contract** — a spinner
   plus `{progress}%` (`app.js:6844-6847`), a local timer, a Stop button
   (`app.js:6843-6846`), and nothing else: no step name, no elapsed, no
   partial-result state, no progressbar semantics, no resume after
   refresh. Whether the percent is measured or estimated is not stated
   anywhere in the UI.
6. **Artifact staging is honest but amnesic** — "Downloading and
   verifying…" then "Artifact staged; the running version has not been
   confirmed", with no invented percent (`app.js:13997-14008`). But the
   busy/used state is page memory only, there is no cancel, a failure
   leaves the feed marked used so retry is blocked in-page, and the
   error renders raw (`app.js:14002-14008`).
7. **Button-level busy is broken underneath all of it** —
   `setBtnLoading` is defined twice (`app.js:117` with `aria-busy`,
   `app.js:1542` without); the second shadows the first, so `aria-busy`
   is dead (P0). Many long actions hand-roll spinner+disabled instead
   (`app.js:1601`, `:2503`, `:3942`, `:6272`), each with its own label
   and no shared contract. `entConfirm` focusing the danger button
   (`app.js:260`) is the other P0 and gates every cancel confirmation.
8. **Copy is not on the single system** — zero of the 62 approved
   `state.*` keys from [state copy FA/EN](state-copy-fa-en.md) are wired
   into code, and `tuNoVitals` still renders as a raw key
   (`meshtabs.js:1756`). Per the SC9 manager verdict (2026-12-28): one
   copy system only, the 62 keys with exact FA/EN text are the sole
   source for state text, no parallel system, synonymous key or new
   hardcoded text; implementation wires the same 62 keys, adds
   `tuNoVitals` with the approved #200 text, and removes the 29 dead
   keys only after proof of no consumption, with tests.

## 2. One job model

Every operation that can outlive a click declares the same contract;
families differ only in steps and evidence, never in dialect:

| Element | Rule |
|---|---|
| Identity | Durable job id + owner entity; reopening the surface re-attaches to the running job, never starts a second one |
| State | `queued / running / cancelling / done / failed / cancelled / partial` — one vocabulary, mapped from real backend states only |
| Progress | Steps with names; percent only from measured evidence (see §3); elapsed from stored `started_at` |
| Cancel | Offered only where Backend proves cancellation semantics; otherwise the control says Close/Detach and states the job continues |
| Partial failure | Completed items stay visible and labelled; the failed remainder is named, never silently dropped |
| Terminal | Result persists on the surface (not toast-only), with retry that re-runs only what Backend proves is safe to re-run |
| Announcement | `aria-live` on transitions only (started, step changed, terminal), never per-poll |

Rules:

- **Detach is not cancel, and the label must say which.** Closing a
  dialog, leaving a section, or closing the tab never implies the job
  stopped. Where no backend cancel exists, the UI states the job
  continues and where to watch it (card, bell, audit) — the swap
  dialog's Close is the pattern to label honestly, not to copy silently.
- **Cancel is a state, not an instant.** After Stop/Cancel the job shows
  `cancelling` until Backend confirms the terminal state, including
  cleanup receipts where endpoints are involved (benchmark cleanup is
  the model). A second click never double-cancels; the control disables
  with its reason.
- **Resume means re-attach, not restart.** Refresh, navigation and
  session return re-attach to the durable job (engine install and
  benchmark pair already prove this is possible). A surface that cannot
  re-attach says so before starting ("keep this page open" is a
  confession, not a design) and is queued for a durable job.
- **One running job per entity is visible everywhere it matters.** The
  entity row/card, the dialog and any list badge read the same job
  record; page-memory mirrors (`_swJobs`) are a cache, never the source.
- **Terminal results outlive the toast.** Done/failed/partial renders on
  the owning surface with finished time and duration; the bell/audit
  entry links back to it. Toast alone is not a result.
- **Retry scope is explicit.** Retry re-runs the whole job or only the
  failed remainder, whichever Backend proves; the label says which.
  Idempotency is Backend evidence, never a UI assumption.

## 3. Honest progress: no fake percent

- **Percent requires a measured denominator.** Bytes downloaded of a
  known size, items completed of a known total, or evidence steps with
  published weights (engine install's 20/60/100) may render percent.
  Anything else renders steps or indeterminate progress. A timer, an
  easing curve or a cap at 99% is fabrication and forbidden.
- **Evidence-step percent names its step.** "Installing · 60%" must also
  say what 60% means ("agent reported the engine") in visible text, so
  a long stall at one step reads as waiting-for-evidence, not frozen.
  The stall itself is labelled with elapsed time, never animated away.
- **Elapsed is always shown; ETA only from evidence.** Elapsed derives
  from stored `started_at`. Remaining-time estimates appear only where
  Backend/QA evidence supports them per operation; UI/UX invents no
  duration, cadence or timeout number.
- **Unknown is a state.** Progress unknown, cleanup unverified, remote
  state unknown after orphan recovery
  (`internal/store/engine_jobs.go:141-143`) render as unknown with the
  next check named — never as 0%, never as success, never blank.
- **Progressbar semantics match the visual.** Determinate bar:
  `role="progressbar"` with min/max/now and a step label. Indeterminate:
  no `aria-valuenow`. Percent text is `<bdi>`-isolated in RTL; the bar
  fills from the inline-start edge in both directions.

## 4. Partial failure and recovery

- **Partial is a first-class terminal state**, distinct from failed:
  what completed, what did not, and what state the system is in now
  (swap `reverted`/`manual` and benchmark cleanup-unverified are the
  existing vocabulary to generalize, not replace).
- **Rollback claims require proof.** "Went back", "restored" and
  "cleaned up" render only on backend confirmation receipts; otherwise
  the UI says unverified and names the manual step, as the swap manual
  bundle path already does (`app.js:6556-6562`).
- **Failure reason is visible text, not a tooltip.** The mapped,
  localized reason renders on the surface; raw backend text never
  reaches the user (SC9, §1.8) and detail goes to audit/logs with
  redaction. `title=`-only failure (engine install) is forbidden.
- **Poll failure is not job failure.** Losing the progress feed labels
  the last known state stale with its age and keeps polling with
  backoff; it never marks the job failed and never blanks partial
  results (method board banner is the floor, minus raw text).

## 5. Audit matrix (6 families × 8 checks = 48)

Checks: C1 durable identity/resume · C2 honest progress, no fake % ·
C3 step name + elapsed · C4 cancel semantics · C5 partial failure
preserved · C6 terminal result + scoped retry · C7 a11y semantics and
announcements · C8 single copy system, no raw backend text.

| Family | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Engine install | pass | partial | partial | fail | partial | partial | partial | fail |
| Carrier swap | partial | pass | partial | fail | pass | pass | fail | fail |
| Benchmark pair | partial | pass | partial | partial | pass | partial | fail | fail |
| Method board | partial | partial | partial | fail | pass | partial | fail | fail |
| Spoof tester | fail | partial | fail | pass | fail | partial | fail | fail |
| Artifact staging | fail | pass | partial | fail | partial | fail | fail | partial |

**Tally: 9 pass / 20 partial / 19 fail of 48.** Cancel semantics (C4)
fail in four of six families and a11y announcements (C7) in five; no
family passes C8 until the SC9 wiring lands. Both P0s gate this work:
`entConfirm` danger focus (`app.js:260`) before any cancel
confirmation ships, and the `setBtnLoading` shadow (`app.js:117` vs
`app.js:1542`) before button busy can be trusted.

## 6. Fix queue

| ID | Item | Owner |
|---|---|---|
| LO1 | Publish the durable job contract (id, states incl. cancelling/partial, started/finished, step, evidence percent or none, cancel capability, cleanup receipts) for every long operation; no UI percent without it | Backend |
| LO2 | Fix both P0s (`entConfirm` focus, `setBtnLoading` shadow) as gates for cancel confirm and button busy | Frontend #1 |
| LO3 | One job component: step list, honest bar/indeterminate, elapsed, state badge, cancel/close with honest label, terminal result block | Frontend #1 |
| LO4 | Engine install: step name + elapsed visible, failure reason as text (not `title=`), cancel only if LO1 proves it | Frontend #2 |
| LO5 | Swap: busy state from server job record, Close labelled as detach, transition-only announcements | Frontend #1 |
| LO6 | Benchmark: cancelling state after Stop, elapsed, mapped errors, stop control for method board or explicit non-cancellable label | Frontend #2 |
| LO7 | Spoof tester + artifact staging: durable job or explicit keep-open warning, progressbar semantics, retry unblocked after failure | Frontend #1/#2 |
| LO8 | Wire the 62 `state.*` keys (SC9), `tuNoVitals` #200 text, remove 29 dead keys only after proof + tests; map all job errors, no raw text | Frontend #1/#2, UI/UX text/acceptance |
| LO9 | Bell/audit terminal entries link to the owning surface result; toast never the only record | Frontend #1, Backend |
| LO10 | QA evidence: refresh/navigation/session-return re-attach, cancel + cleanup receipts, partial failure, RTL/theme/forced-colors, keyboard/AT transitions; screenshots stay 0/108 until executed | QA |

Acceptance: a user can start any long operation, leave, return, and
read the same job state with its step, elapsed time and honest
progress; cancel exists exactly where Backend proves it and is labelled
detach where it does not; partial failure names what completed and what
did not; no percent renders without a measured denominator; terminal
results persist beyond the toast. No sign-off is claimed by this
document.
