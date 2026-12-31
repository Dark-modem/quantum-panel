# Network lab document index update

- Author: Network & Lab Engineer, network/lab testing (originally Quantum Network Lab).
- Status: **documentation only. No server was requested, no installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- This update extends the network-lab document index with the newest documents; the original index reading order 1–21 stays valid.

## New documents in reading order

| # | Document | Pull request | Depends on | Status |
|---|---|---|---|---|
| 22 | `docs/simulation-execution-permission-package.md` | #195 | Index documents 8, 9, 19, 20 | Merged to `dev` |
| 23 | `docs/server-window-readiness-package.md` | #248 | 22 | Merged to `dev` |
| 24 | `docs/server-window-minute-plan.md` | #252 | 23 | Merged to `dev` |
| 25 | `docs/preflight-automation-design.md` | #257 | 23, 24 | Merged to `dev` |
| 26 | `docs/post-window-report-decision-matrix.md` | #258 | 24, 25 | Merged to `dev` |
| 27 | This index update | #261 | 22–26 | Merged to `dev` |

## Status corrections since the original index

- Execution runbook (#173) and next-phase scenario design (#175) merged to `dev`; their branches were cleaned up under rules 9–10 with absence verified.
- Coverage gap map (#178), automated test specifications (#180), benchmark score explanation (#181), failure-cause taxonomy map (#182), staleness thresholds map (#185), resource-usage design (#186), session-survival design (#187), clock-sync design (#189), evidence-scrubbing design (#191), emergency-stop design (#192), document index (#194), and permission package (#195) are merged to `dev` (status corrected in TW-NETWORK-70, verified live 2026-12-30 against fresh `dev` `318b0e179045`).

## How to use the full set

- Foundation and approved values: original index documents 1–8.
- Execution preparation: documents 9–21 plus permission package 22.
- Server window, only after the readiness gate and manager decision: documents 23–26 in order.
- Proposals inside any document stay proposals until the manager approves them; measured facts exist only after a real run.

## Dependency

Depends on the original document index and documents 22–26 above. No code, server request, installation, or execution is part of this update.
