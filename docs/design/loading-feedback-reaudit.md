# Loading, feedback and empty/error re-audit (phase 2)

**Owner:** Quantum UI Lead — UI/UX
**Evidence base:** merged `dev` `adb2739`, read live 2026-12-28 (Tehran).
Open PRs were checked and treated as pending with no credit; only merged
code is scored. Standards re-measured: feedback/toast (#135,
[feedback-toast-standard.md](feedback-toast-standard.md)), loading/skeleton
(#146, [loading-skeleton-standard.md](loading-skeleton-standard.md)) and
empty/error (#154,
[empty-error-state-standard.md](empty-error-state-standard.md)).
Real screenshots remain **0/109**; no visual sign-off, device, AT or
compliance claim is made.

## 1. Headline

The surface is recognisable but not converged. Two toast systems and a
legacy fallback still ship, raw backend text still reaches toasts and
state blocks, and the `setBtnLoading` shadow means the `aria-busy`
button path never runs. Skeletons and empty/error shells exist in every
section, which is why most cells are partial rather than fail.

- `setBtnLoading` is defined twice in one file: the `aria-busy` version
  at `internal/panel/app.js:117` is shadowed by the spinner/`is-loading`
  version at `internal/panel/app.js:1542`; hoisting makes the second win
  for every caller, so `aria-busy` on buttons is dead code.
- Enterprise toast `toastMsg` (`internal/panel/app.js:26`) coexists with
  mesh toast `mtbToast` (`internal/panel/meshtabs.js:2947`, 41 references
  in that file) and a legacy `#toast` fallback
  (`internal/panel/app.js:28`); `#toasts` CSS remains at
  `internal/panel/quantum-mesh.css:179` and `.tu-downwarn` at
  `internal/panel/meshtabs.js:1685`. The #135 grep gate fails on all
  three names.
- Durations contradict #135: enterprise err 5 s / others 2.8 s
  (`internal/panel/app.js:37`) instead of err persist, ok/info 4 s,
  warn 6 s; mesh toasts all die at 3 s including errors
  (`internal/panel/meshtabs.js:2971`). No hover/focus pause exists in
  either system; the enterprise cap is 4 visible, not 3
  (`internal/panel/app.js:65`), with no FIFO queue or coalescing.
  Background-error dedup/rate-limit does exist (`reportErr`,
  `internal/panel/app.js:73`): same error 30 s, any error toast 4 s.
- Raw backend text: `reportErr` puts the raw first line into the toast
  sub (`internal/panel/app.js:82`), mesh errors pass
  `e.body.error || e.message` straight to `mtbToast`
  (`internal/panel/meshtabs.js:1853`), and `stateError` renders the raw
  message truncated to 200 chars (`internal/panel/app.js:112`). No
  `feedback.*` mapping key exists anywhere in the shipped JS.
- Skeletons: two duplicate `skel()` helpers
  (`internal/panel/app.js:303`, `internal/panel/meshtabs.js:425`), a
  bespoke cores skeleton (`internal/panel/app.js:12905`), inline
  `.ent-skel` repeats in topologies (`internal/panel/topology.js:2651`)
  and static bars in `internal/panel/index.html:1967`; legacy
  `.skeleton` CSS remains at `internal/panel/quantum-mesh.css:213`.
  Region `aria-busy` is essentially absent outside the dead button path.
- Empty/error: shared `stateEmpty`/`stateError`
  (`internal/panel/app.js:103`, `internal/panel/app.js:110`) with a
  `STATE_ACTIONS` retry registry (`internal/panel/app.js:133`), but
  hand-rolled `.ent-empty` templates remain in meshtabs
  (`internal/panel/meshtabs.js:433`) and topologies
  (`internal/panel/topology.js:1486`), and `.eng-empty` still ships in
  cores (`internal/panel/app.js:13022`). State icons use stroke 1.6
  (`internal/panel/app.js:100`), not the contracted 1.9. No
  `.ent-partial` banner exists, so partial/stale has no shell.
- Reduced motion is the bright spot for the enterprise shell: toast,
  life bar, skeleton and spinner animations stop under
  `prefers-reduced-motion` (`internal/panel/enterprise.css:142`,
  `internal/panel/enterprise.css:169`); the mesh toast transition has
  no such guard (`internal/panel/enterprise.css:2886`).

## 2. Matrix — 6 sections × 8 checks = 48

Checks: L1 first-load skeleton at final geometry; L2 refresh keeps
content + region `aria-busy`; L3 pending button (single helper,
`aria-busy`, width stable); F1 one toast/banner shell; F2 duration,
persistence, cap/queue/coalesce, pause; F3 no raw backend text
(`feedback.*` mapping); E1 empty/no-result shell + primary CTA / Clear
filters; E2 error/offline/partial shell + working Retry.

| Section | L1 | L2 | L3 | F1 | F2 | F3 | E1 | E2 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | partial | partial | partial | fail | fail | partial | partial |
| agents | partial | partial | fail | fail | fail | fail | partial | partial |
| topologies | partial | partial | partial | partial | fail | fail | partial | partial |
| tunnels | partial | partial | fail | fail | fail | fail | partial | partial |
| cores | partial | partial | partial | partial | fail | fail | fail | partial |
| benchmark | fail | partial | partial | partial | fail | fail | partial | partial |

**Tally: 1 pass / 29 partial / 18 fail of 48.**

Notes: dashboard L1 passes on the shared `skel()` composition; benchmark
L1 fails because the running state still leans on filler skeleton
(`internal/panel/app.js:10464`) instead of phase text + count. Agents
and tunnels fail L3/F1 because they live in the mesh dialect
(`mtbToast`, no `aria-busy` pending). F2 and F3 fail in every section:
durations/persistence are wrong in both toast systems and raw text is
unmapped everywhere. Cores E1 fails on `.eng-empty`
(`internal/panel/app.js:13022`) with no CTA. E2 is partial everywhere:
Retry wiring exists via `STATE_ACTIONS` but offline/partial shells do
not, and error copy is raw.

### 2.1 Agent detail drawer loading/feedback submatrix — denominator 8

Manager verdict 2026-12-29: loading and feedback inside the agent
detail drawer are scored in this separate submatrix. Denominator
**8**, tally **0 pass / 4 partial / 4 fail of 8**. It is **never
summed with the main denominator 48 or the acceptance denominator
20**, and no combined total is announced. All eight main checks are
truly applicable to this surface, so none is excluded and none is
scored merely to fill the matrix:

| Check | Result | Merged-evidence basis |
|---|---|---|
| L1 first-load skeleton at final geometry | partial | Skeleton compositions exist, but no merged agent detail drawer first-load skeleton is measured. |
| L2 refresh keeps content + region `aria-busy` | partial | `keepBody` preserves content/scroll; region `aria-busy` is essentially absent. |
| L3 pending button | fail | P0 `setBtnLoading` shadowing leaves the button `aria-busy` path dead. |
| F1 one toast/banner shell over the drawer | fail | Agents still use the mesh toast dialect beside the enterprise shell. |
| F2 duration, persistence, cap/queue/coalesce, pause | fail | Durations/persistence are wrong in both toast systems; no pause. |
| F3 no raw Backend text | fail | Raw error text is unmapped; no `feedback.*` mapping is wired. |
| E1 empty/no-result shell | partial | Shared shells exist; drawer empty state is not measured on merged code. |
| E2 error/offline/partial/stale shell + Retry | partial | Retry wiring exists; offline/partial shells and stale labelling are incomplete. |

Skeleton, stale and error behaviour follow the existing loading,
empty/error and feedback standards. State text comes only from the
SC9 single copy registry (69 approved `state.*` keys, 0/69 wired);
any `feedback.*` mapping keys, if needed, are a separate namespace
in that same registry, never counted inside the 69, with no parallel
or synonym text. The stale word is only «کهنه». No display timing,
stale limit or Backend behaviour is invented: thresholds remain
Backend/QA evidence. The Agents row may not pass until all eight
checks pass with merged Frontend #1 implementation, QA verification
and the real defined agent detail drawer screenshot (0/109, no
sign-off). The `setBtnLoading` P0 closes only with the merged fix
plus QA evidence; open implementation PRs earn no credit. Fixes ride
LF1–LF10; no new queue denominator is created.

## 3. Acceptance re-score — denominator 20

| Standard | Items | Closed | Partial | Open |
|---|---|---|---|---|
| #135 feedback §9 | 7 | 0 | 4 | 3 |
| #146 loading §10 migration | 5 | 0 | 3 | 2 |
| #154 empty/error §9 | 8 | 0 | 5 | 3 |
| **Total** | **20** | **0** | **12** | **8** |

No acceptance item of the three standards is closed on merged code.
Partials are real but incomplete: dedup/rate-limit, reduced-motion on
the enterprise shell, retry registry, skeleton presence. Opens include
the one-shell grep gate, raw-text mapping, `setBtnLoading` un-shadowing,
§4 timing thresholds (Backend/QA evidence, correctly still unset) and
the partial-failure banner.

## 4. Fix queue

| ID | Fix | Owner |
|---|---|---|
| LF1 | Un-shadow `setBtnLoading` into the single §5 helper with `aria-busy`; delete `is-loading` dialect | Frontend #1 |
| LF2 | Delete `mtbToast`, legacy `#toast` fallback, `#toasts`, `.tu-downwarn`; route agents/tunnels through the one toast/banner shell | Frontend #1 |
| LF3 | Durations per #135 (err/action persist, ok/info 4 s, warn 6 s), hover/focus pause, max 3 + FIFO + coalescing | Frontend #1 |
| LF4 | `feedback.*` cause mapping; zero raw `e.message`/body text in toast, banner and state blocks | Frontend #1 + Backend codes |
| LF5 | One skeleton composition primitive; delete duplicate `skel()`, `.skeleton`, bespoke cores skeleton; region `aria-busy` | Frontend #1 |
| LF6 | Section adoption: tunnels/topologies table skeletons at final geometry, first-load only; static bars get error exits | Frontend #2 |
| LF7 | Benchmark running state without filler skeleton; phase text + real count only | Frontend #1 |
| LF8 | One empty/error helper everywhere; delete hand-rolled `.ent-empty` templates and `.eng-empty`; icon stroke 1.9 | Frontend #2 |
| LF9 | Partial/stale banner shell; offline state with working Retry in all six sections | Frontend #2 |
| LF10 | Source-contract tests pinning live paths (toast shell, retry wiring, no raw text grep) | QA |

## 5. QA plan (real tests, none claimed here)

Screen-reader announcement for the two live regions (NVDA/JAWS +
VoiceOver, FA and EN); keyboard-only dismiss/action reach and focus
return after timeout; burst of 10 background errors producing at most
one toast per 4 s; error-exit drill killing the data endpoint mid-load
per section; layout-shift measurement skeleton→content; throttled
first load and refresh once §4 thresholds exist; screenshot pack
loading/feedback/state shots at 1440/375, FA RTL and EN, both themes —
currently 0/109, so no visual sign-off.
