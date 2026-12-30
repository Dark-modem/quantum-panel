# Visual acceptance evidence pack — Frontend Developer #2 sections

Scope: topologies, tunnels, cores, benchmark. Per
[screenshot-execution-pack.md](screenshot-execution-pack.md) each section
signs off on A+B+C = 16 shots (populated × {1440,375} × {dark,light} ×
{fa-RTL,en}; {empty,error,loading} × {1440-dark-fa,375-light-en}; 2
section extras). Four sections = 64 of the 109 shots. **No screenshots
were taken for this pack and none are claimed**; it closes the code
blockers so the official runner can shoot, and lists exactly how each
state is produced endpoint-only.

## Closed blockers

1. **Endpoint-only intercept/delay** — every state is derived from the
   API response alone (SC9 single registry copy, `state.<section>.*`):
   empty = 200 with no rows, error = intercepted 5xx/network failure
   rendering the error block + Retry, loading = delayed response
   rendering the real skeleton. No DOM editing or hand-added classes.
2. **Bounded loading** — all panel fetches abort: meshtabs
   `fetchBounded` (20s) and app.js `api()` (20s GET / 180s mutation).
   A delayed endpoint therefore ends in the offline/error state with
   Retry instead of an endless skeleton that hangs the runner.
3. **Tunnel row action + persistent pending** — deleting a tunnel marks
   the row pending in a keyed registry that survives list re-renders
   (poll/filter): spinner with the SC9 pending label, edit/delete
   disabled with `aria-busy`, double-click guarded, cleared on settle
   (success or failure). This is the tunnels `row-spinner` extra shot.
4. Earlier in this PR: benchmark results stack at ≤640px (no page
   h-scroll), state text unclipped, topology row actions wrap, mono
   identifiers LTR-isolated in RTL.

## Extras per section (C tier)

| Section | Extra shots | How produced |
|---|---|---|
| topologies | graph-selected, wizard | seeded detail + node click; create wizard open |
| tunnels | disabled-reason (375), row-spinner | disabled tunnel fixture; delete action pending (above) |
| cores | installing, checker-fail | install POST delayed; checker endpoint intercepted |
| benchmark | results, summary | measured/unmeasured/pending/error rows seeded |

## Honest remainder

- Official 109 screenshots: not run here (runner + UI/UX sign-off).
- Runtime/browser test: not run; CI + node tests are the evidence.
- CI green alone is not merge-ready: QA verdict and UI/UX visual
  sign-off are still required.

## Exact coverage list — my share of the 109 (TW-FRONTEND2-11)

Sign-off set A+B+C = 16 shots × 4 sections = **64/109**. Tier D sampled (populated × {1024, 768} × dark × fa) adds 2 × 4 = 8, so 72/109 shots touch my sections; D is shot once per release, not per PR. Filenames follow `<section>-<state>-<width>-<theme>-<lang>.png`. Every state below is produced endpoint-only (seeded data, route interception 5xx/offline, or delayed response); no DOM-edited fixtures. Loading is bounded (meshtabs `fetchBounded` 20s; app.js `api()` 20s GET / 180s mutation; benchmark polls stop after 15 consecutive failures), so a delayed endpoint lands in error + Retry, never an endless skeleton.

### topologies — 16 sign-off shots

A populated (8): `topologies-populated-1440-dark-fa.png`, `topologies-populated-1440-dark-en.png`, `topologies-populated-1440-light-fa.png`, `topologies-populated-1440-light-en.png`, `topologies-populated-375-dark-fa.png`, `topologies-populated-375-dark-en.png`, `topologies-populated-375-light-fa.png`, `topologies-populated-375-light-en.png`.

B states (6): `topologies-empty-1440-dark-fa.png`, `topologies-empty-375-light-en.png`, `topologies-error-1440-dark-fa.png`, `topologies-error-375-light-en.png`, `topologies-loading-1440-dark-fa.png`, `topologies-loading-375-light-en.png`.

C extras (2): `topologies-graph-selected-1440-dark-fa.png`, `topologies-wizard-1440-dark-fa.png`.

D sampled (2, per release): `topologies-populated-1024-dark-fa.png`, `topologies-populated-768-dark-fa.png`.

### tunnels — 16 sign-off shots

A populated (8): `tunnels-populated-1440-dark-fa.png`, `tunnels-populated-1440-dark-en.png`, `tunnels-populated-1440-light-fa.png`, `tunnels-populated-1440-light-en.png`, `tunnels-populated-375-dark-fa.png`, `tunnels-populated-375-dark-en.png`, `tunnels-populated-375-light-fa.png`, `tunnels-populated-375-light-en.png`.

B states (6): `tunnels-empty-1440-dark-fa.png`, `tunnels-empty-375-light-en.png`, `tunnels-error-1440-dark-fa.png`, `tunnels-error-375-light-en.png`, `tunnels-loading-1440-dark-fa.png`, `tunnels-loading-375-light-en.png`.

C extras (2): `tunnels-disabled-reason-375-dark-fa.png`, `tunnels-row-spinner-1440-dark-fa.png`.

D sampled (2, per release): `tunnels-populated-1024-dark-fa.png`, `tunnels-populated-768-dark-fa.png`.

### cores — 16 sign-off shots

A populated (8): `cores-populated-1440-dark-fa.png`, `cores-populated-1440-dark-en.png`, `cores-populated-1440-light-fa.png`, `cores-populated-1440-light-en.png`, `cores-populated-375-dark-fa.png`, `cores-populated-375-dark-en.png`, `cores-populated-375-light-fa.png`, `cores-populated-375-light-en.png`.

B states (6): `cores-empty-1440-dark-fa.png`, `cores-empty-375-light-en.png`, `cores-error-1440-dark-fa.png`, `cores-error-375-light-en.png`, `cores-loading-1440-dark-fa.png`, `cores-loading-375-light-en.png`.

C extras (2): `cores-installing-1440-dark-fa.png`, `cores-checker-fail-1440-dark-fa.png`.

D sampled (2, per release): `cores-populated-1024-dark-fa.png`, `cores-populated-768-dark-fa.png`.

### benchmark — 16 sign-off shots

A populated (8): `benchmark-populated-1440-dark-fa.png`, `benchmark-populated-1440-dark-en.png`, `benchmark-populated-1440-light-fa.png`, `benchmark-populated-1440-light-en.png`, `benchmark-populated-375-dark-fa.png`, `benchmark-populated-375-dark-en.png`, `benchmark-populated-375-light-fa.png`, `benchmark-populated-375-light-en.png`.

B states (6): `benchmark-empty-1440-dark-fa.png`, `benchmark-empty-375-light-en.png`, `benchmark-error-1440-dark-fa.png`, `benchmark-error-375-light-en.png`, `benchmark-loading-1440-dark-fa.png`, `benchmark-loading-375-light-en.png`.

C extras (2): `benchmark-results-1440-dark-fa.png`, `benchmark-summary-1440-dark-fa.png`.

D sampled (2, per release): `benchmark-populated-1024-dark-fa.png`, `benchmark-populated-768-dark-fa.png`.

State production, per section:

- topologies: empty = 200 with zero topologies (hero + add-agent copy); error = list/detail/graph endpoint 5xx (banner + Retry); loading = delayed list endpoint (skeleton rows, bounded abort into error).
- tunnels: empty = 200 with zero tunnels (filtered-empty variant via search, clear-filters action); error = list endpoint 5xx/offline (error block + Retry); loading = delayed list/detail endpoint (skeleton); row-spinner = delayed start/stop/delete response, pending keyed by tunnel and persistent across re-renders, edit/delete disabled with `aria-busy`; disabled-reason = stopped tunnel detail shows the SC9 disabled reason.
- cores: empty = 200 with no artifacts (SC9 empty + install action); error = feed/load 5xx (error + Retry from the registry); loading = delayed cores endpoint (card skeletons with SC9 loading label); installing = delayed install POST (pending copy, card actions disabled); checker-fail = checker endpoint error state.
- benchmark: empty = no history (SC9 empty + run action); error = run/poll endpoint 5xx (error kept with partial results, bounded poll failures end in error); loading/pending = delayed pair endpoint (pending copy + skeleton, poll every 2s, stops after 15 failures); results = measured/unmeasured/pending/error rows seeded; summary = fa+en pair.


## Final package — TW-FRONTEND2-12 (Frontend Developer #2)

### Exact SC9 count (denominator 69 `state.*` keys)

Recounted from `docs/design/state-copy-fa-en.md` on fresh `dev`
(`16b5fcd`): 69 unique keys = shared 10 + topologies 10 + tunnels 10 +
cores 11 + benchmark 11 + dashboard 8 + agents 9.

- My own share, wired in this PR: **42/69** (topologies 10 + tunnels
  10 + cores 11 + benchmark 11), plus `tuNoVitals` (approved #200
  text, outside the 69).
- The 10 shared keys are also registered/wired here because my
  surfaces reference them (52 keys registered in this PR), but they are
  counted once with Frontend Developer #1's design-system share, never
  double-counted: 42 + 27 (shared 10 + dashboard 8 + agents 9) = 69.
  The earlier "52/69" wording was withdrawn in TW-FRONTEND2-10.
- Not mine, not claimed: dashboard 8 + agents 9 = 17 keys (Frontend
  Developer #1); `form.*` (16 keys, separate namespace in the same
  single registry) is not counted inside the 69.

### Visual sign-off package (my four sections)

64/109 sign-off shots (A+B+C = 16 x 4 sections: topologies, tunnels,
cores, benchmark), plus 8 tier-D sampled shots (72/109 touch my
sections). Exact filenames and endpoint-only production for every shot
are listed above; corrected in this task: the tunnels
`disabled-reason` extra is a 375 shot per
screenshot-execution-pack.md section 2, so it is
`tunnels-disabled-reason-375-dark-fa.png`, not 1440.

### Rejected / partial items — owner and required fix

| Item | Status | Owner | Required fix |
|---|---|---|---|
| Official screenshots | 0/109 taken; none claimed here | QA / screenshot runner + UI/UX sign-off | Run the official runner (Iran test server) against this package; UI/UX visual verdict per shot |
| Parallel SC9 registry | PR #851 (meshtabs TXT, this PR) and PR #852 (Frontend Developer #1 `STATE_COPY` in app.js) both define a registry; both cannot merge | Manager / QA declare the canonical registry; the other owner rewires | Canonical decision, then rewire the losing PR to the single registry before merge |
| Dashboard/agents SC9 keys (17/69) | Not in this PR | Frontend Developer #1 | Wire in their PRs; counted in their 27/69 share |
| Benchmark summary extra | Spec says "summary fa+en pair counts as the 2" C extras, while this pack lists results + summary (fa) as the 2; an en summary shot is not listed | UI/UX / manager | Clarify whether an en summary shot is required beyond C=2; if yes, add its filename to the exact list above (it is not in the current 64+8 set) |
| Runtime/browser test | Not run here; CI + node tests are the evidence in this PR | QA | Browser/runtime verification with the official screenshots |
| Merge readiness | CI green alone is not merge-ready | QA verdict + UI/UX review; merge by the CEO's Muse | QA verdict and UI/UX visual sign-off on this head before any merge |

Ready for QA verdict and UI/UX review on fresh `dev`, mergeable
clean, full CI green on the head. PRs only to `dev`, never `main`.
