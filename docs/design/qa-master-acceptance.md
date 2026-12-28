# QA master acceptance plan — Quantum UI Lead, UI/UX

Status: plan only. No gate in this document has been executed by its author, and
nothing here is a visual sign-off, a device result, an assistive-technology
result, or a compliance claim. Evidence is counted only from merged code on
`dev`; open pull requests are pending and earn no credit.

Baseline read: live `dev` `64253b3` (2026-12-28). `dev` moves fast; re-read
the head and re-count before any gate run.

Scope: the six sections only — dashboard, agents, topologies, tunnels, cores,
benchmark. Decisions D1–D12 and dashboard Q1–Q6 stand: no bulk actions (D1),
no agents sorting (D4), dialog-only agent detail (D5), and no invented
pending/stale thresholds — Backend owns those semantics and QA supplies the
evidence (D2/D3/D12, Q1/Q3).

## 1. Master denominator

Eight gates, all of which must pass. A gate passes only when every item in its
denominator has the evidence named in §3 attached to the run record. Partial
credit is reported as a tally, never rounded up to a pass.

| Gate | Denominator | Latest known tally (merged evidence) | Execution owner | Verdict owner |
|---|---|---|---|---|
| G1 Visual criteria | 59 criteria | 7 pass / 41 partial / 11 fail | QA + UI/UX | UI/UX |
| G2 Screenshot pack | 108 shots (A48 B36 C12 D12) | 0 taken; 94 shootable / 14 blocked | QA, DevOps host | UI/UX |
| G3 Frontend pilot | 48 items (8 entry + 40 exit) | 0 / 48 | Frontend #1, #2 adoption | UI/UX + QA |
| G4 Keyboard and focus | 48 cells (6 sections × 8 checks) | 11 pass / 32 partial / 5 fail | QA | UI/UX |
| G5 Assistive technology | 48 cells (6 sections × 8 checks) | 0 pass / 43 partial / 5 fail (code audit) | QA | UI/UX |
| G6 Device, zoom, forced-colors | 24 runs (see §2) | 0 run | QA | UI/UX |
| G7 RTL and theme | 48 cells (6 sections × 8 checks) | 12 pass / 35 partial / 1 fail | QA | UI/UX |
| G8 Fix queues | 54 queue-2 items + 28 queue-1 items | queue-2 0 closed; queue-1 2 closed / 14 partial / 12 open | Frontend #1/#2 | QA verifies, UI/UX accepts |

Total named evidence items across G1–G3 and G8: 59 + 108 + 48 + 82 = 297.
G4–G7 are matrix gates counted separately because one run can evidence
several cells; their denominators must still be reported cell by cell.

Two P0s block every gate until fixed and re-measured: `entConfirm` initial
focus lands on the danger button, so Enter immediately confirms a destructive
action (focus must be Cancel); and `setBtnLoading` is shadowed, so the
`aria-busy` path never runs. Owner for both: Frontend #1.

## 2. Gate definitions

### G1 — Visual criteria (59)
Re-score all 59 criteria from the delta series against the exact `dev` head
under test, one row per criterion, with the screenshot or code citation that
decides each row. Source: [visual-review-delta-3.md](visual-review-delta-3.md).
A criterion moves only on merged evidence; a merged standard document alone
does not move it.

### G2 — Screenshot pack (108)
Run the pinned pack exactly as specified: A48 populated, B36 state variants,
C12 extras, D12 theme/RTL. Source:
[screenshot-execution-pack.md](screenshot-execution-pack.md) and
[screenshot-run-preparation.md](screenshot-run-preparation.md).
The 14 currently blocked shots stay blocked — and are reported as blocked,
not skipped silently — until their Frontend #1 blockers merge. Seed data must
cover cores, benchmark history, and the traffic series; a near-empty
"populated" shot is labelled `seed=partial` and does not count as populated.
Clock, timezone, and locale are fixed and recorded in the run report.

### G3 — Frontend pilot (48)
The 8 entry items must pass before pilot implementation starts; the 40 exit
items gate section adoption, starting with agents. Source:
[frontend-pilot-acceptance.md](frontend-pilot-acceptance.md). The pilot
screenshot subset is 18 of the 108 in G2 and is not a substitute for G2.

### G4 — Keyboard and focus (48)
Full keyboard traversal of all six sections: visible focus, logical order,
roving tabindex where specified, modal trap/Escape/focus-return, skip link,
search and toolbar operation, graph node operation, and no keyboard trap
outside a modal. Source: [keyboard-focus-audit.md](keyboard-focus-audit.md).
Danger-confirm initial focus on Cancel is an explicit test case in every
section that can raise it.

### G5 — Assistive technology (48)
Screen-reader runs in both languages: NVDA and JAWS on Windows, VoiceOver on
macOS/iOS, FA and EN. Checks: names/roles/structure, table headers, form
labels and error announcement, live regions for toast/pending/stale, chart
and graph text alternatives, status not conveyed by colour alone. Source:
[accessibility-standard.md](accessibility-standard.md). A code audit tally is
not an AT result; only recorded AT runs count.

### G6 — Device, zoom, forced-colors (24 runs)
Denominator: 4 viewports (1440, 1024, 768, 375) × 3 conditions (default,
200% zoom, forced-colors) × 2 languages (FA-RTL, EN-LTR) = 24 runs, each run
covering all six sections. Pass means: no page-level horizontal scroll, no
data hidden by width, targets reachable, focus visible in forced-colors, and
layout intact at 200% zoom. Source:
[responsive-layout-standard.md](responsive-layout-standard.md). Emulator runs
are labelled as such and do not replace at least one real-device pass at
375px per language.

### G7 — RTL and theme (48)
FA-RTL and EN-LTR crossed with light and dark, per section: logical
properties, bidi isolation of Latin technical values, Jalali date in FA and
Gregorian in EN with explicit locale, numerals and units, no raw i18n keys
(the missing `tuNoVitals` key is an explicit test case), and text contrast
at or above 4.5:1 in both themes. Source:
[six-section-rtl-theme-review.md](six-section-rtl-theme-review.md) and
[i18n-copy-pack-dashboard.md](i18n-copy-pack-dashboard.md).

### G8 — Fix queues (82)
Queue-1 denominator 28 and queue-2 denominator 54, each item closed only by
merged code plus the evidence type named for that item (screenshot, grep
gate, keyboard run, or QA run). Source:
[frontend-fix-queue.md](frontend-fix-queue.md) and
[frontend-fix-queue-2.md](frontend-fix-queue-2.md). Frontend #1 owns the
design-system implementation and pilot, Frontend #2 owns section adoption,
Backend owns pending/stale semantics and thresholds, DevOps owns the Docker
screenshot host and token handling, QA verifies only and does not implement.

## 3. Evidence required per run

Every gate run record must state, before any verdict:

1. Exact `dev` head SHA and the date/time in Asia/Tehran.
2. Denominator and tally as pass / partial / fail / blocked, with blocked
   items named and their blocker owner given.
3. Environment: browser and version, OS, device or emulator, viewport,
   zoom, theme, language, AT name and version where applicable.
4. Artefacts: screenshot set identifier for G2/G3, run log or recording
   reference for G4–G6, and the criterion/cell table for G1/G4/G5/G7.
5. Defects raised, each linked to the queue item or criterion it blocks.
6. What was not run, stated explicitly. An unrun test is never reported as
   successful; missing infrastructure is reported as missing.

## 4. Order of execution

1. P0 fixes (danger focus, `setBtnLoading` shadow) merge first; G4/G5 cannot
   pass before them.
2. G3 entry items, then pilot implementation, then G3 exit items.
3. G2 screenshot run once the seed covers cores/benchmark/traffic and the
   Docker host is available; blocked shots unblock only with their fixes.
4. G1 re-score on the same head as the G2 run, so criteria and screenshots
   describe the same build.
5. G4–G7 runs on that same head; any code change after a run invalidates
   the affected cells and they are re-run, not carried over.
6. G8 closure is continuous; the master verdict needs all eight gates green
   on one head, or a written manager waiver naming the exact items waived.

## 5. Stop and rollback criteria

- Stop the run and report to the manager after three unsuccessful attempts
  at the same gate setup (team rule 7).
- Any P0 regression — danger focus, dead `aria-busy`, raw backend error text
  reaching the user, hidden data at small widths — fails the gate outright,
  regardless of tally.
- No gate result is announced as complete until its evidence in §3 exists
  and is attached (team rule 6).
- Rollback of a pilot section follows the pilot acceptance document; QA
  re-runs G3 exit items for that section after any rollback.

## 6. Current honest state

At baseline `64253b3`: G1 7/41/11 of 59, G2 0/108 taken, G3 0/48, G4
11/32/5 of 48, G5 code-audit 0/43/5 of 48 with zero AT runs, G6 0/24 runs,
G7 12/35/1 of 48, G8 queue-2 0/54 closed. No visual sign-off exists. The
next evidence that can move any tally is a merged Frontend fix or a real
screenshot/AT/device run — not another document.
