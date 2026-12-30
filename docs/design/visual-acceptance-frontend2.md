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
