# QA master acceptance plan — Quantum UI Lead, UI/UX

Status: plan only. No gate in this document has been executed by its author, and
nothing here is a visual sign-off, a device result, an assistive-technology
result, or a compliance claim. Evidence is counted only from merged code on
`dev`; open pull requests are pending and earn no credit.

Baseline read: live `dev` `f662e58` (2026-12-29). `dev` moves fast; re-read
the head and re-count before any gate run.

Scope: the six sections only — dashboard, agents, topologies, tunnels, cores,
benchmark. Decisions D1–D12 as amended by DD1, dashboard Q1–Q6, and SC9 stand:
no bulk actions (D1), no sorting in any of the six sections in the current
phase (fixed order, no `aria-sort`), agent detail is an inline-end agent detail drawer
(DD1 amending D5; dialogs only for confirmation and bounded forms), one copy
registry with 69 `state.*` keys plus `tuNoVitals` (SC9, 0/69 wired), and no
invented pending/stale thresholds — Backend owns those semantics and QA
supplies the evidence (D2/D3/D12, Q1/Q3). Decisions are not implementation
claims.

Naming (manager verdict 2026-12-29): the mobile navigation surface is
always the **nav drawer** and the DD1 agent surface is always the
**agent detail drawer**, in this document and in every design
document; the bare word for either surface is not used where it could
be ambiguous.

## 1. Master denominator

Eight gates, all of which must pass. A gate passes only when every item in its
denominator has the evidence named in §3 attached to the run record. Partial
credit is reported as a tally, never rounded up to a pass.

| Gate | Denominator | Latest known tally (merged evidence) | Execution owner | Verdict owner |
|---|---|---|---|---|
| G1 Visual criteria | 59 criteria | 7 pass / 41 partial / 11 fail | QA + UI/UX | UI/UX |
| G2 Screenshot pack | 109 shots (A48 B36 C12 D12 + E1 agent detail drawer) | 0 taken; 94 shootable / 15 blocked | QA, DevOps host | UI/UX |
| G3 Frontend pilot | 49 items (8 entry + 41 exit) once #803 merges; 48 on merged `dev` until then | 0 / 49 conditional (0 / 48 on `dev`) | Frontend #1, #2 adoption | UI/UX + QA |
| G4 Keyboard and focus | 48 cells (6 sections × 8 checks) | 11 pass / 32 partial / 5 fail | QA | UI/UX |
| G5 Assistive technology | 48 cells (6 sections × 8 checks) | 0 pass / 43 partial / 5 fail (code audit) | QA | UI/UX |
| G6 Device, zoom, forced-colors | 24 runs (see §2) | 0 run | QA | UI/UX |
| G7 RTL and theme | 48 cells (6 sections × 8 checks) | 12 pass / 35 partial / 1 fail | QA | UI/UX |
| G8 Fix queue | 26 items W01–W26 (single working queue, #274) | 0 / 26 closed on merged evidence | Frontend #1/#2 | QA verifies, UI/UX accepts |

**The former total of 297 is retired** (manager verdict, 2026-12-29). It is
not a count of unique items and not an official denominator: its queue term
added queue-1 (28) and queue-2 (54) although queue-2 already carries 26
queue-1 items, and the gates themselves overlap (criteria, pilot, screenshots
and queue items measure the same surfaces). Each gate denominator is reported
separately; **the sum of gate denominators is never called unique items, and
no new grand total is declared until the manager confirms the recount table
in §1.1.**

### 1.1 Recount table for manager confirmation

| Gate | Denominator | Source | Overlaps with |
|---|---|---|---|
| G1 Visual criteria | 59 (7/41/11) | delta series; delta-4 in open #269 | G2 shots evidence criteria; G3 pilot exit items restate criteria; G8 items close criteria |
| G2 Screenshot pack | 109 (94 shootable / 15 blocked / 0 taken) | pack + preparation; agent detail drawer shot E1 in open #822/#823 | G1 evidence; G3 subset 19 of 109; G7 theme/RTL shots D12 |
| G3 Frontend pilot | 49 conditional on #803 merge (48 on `dev`) | pilot acceptance; X41 agent detail drawer in #803 | G1 criteria; G2 subset; G4/G5 entry gates E3/E4 are the two P0s |
| G4 Keyboard/focus | 48 cells (11/32/5) | keyboard audit | G3 E3/X2; G5 same traversal surfaces; G8 queue items |
| G5 Assistive technology | 48 cells (0/43/5 code audit, 0 AT runs) | accessibility standard, scripts #307 | G4 surfaces; G7 language runs; G3 E4/X8 `aria-busy`; table main 48 and agent detail drawer submatrix 7 in #255, accessibility main 48 / A11Y-13 / agent detail drawer submatrix 7 in #270, all reported separately, never summed |
| G6 Device/zoom/forced-colors | 24 runs (0 run) | responsive standard | G2 viewports; G7 languages/themes; responsive main 48 and agent detail drawer submatrix 8 in #250, reported separately, never summed |
| G7 RTL/theme | 48 cells (12/35/1, sole fail `tuNoVitals`) | RTL/theme review | G2 D12; SC9 copy wiring; Q4 calendar/bidi |
| G8 Fix queue | 26 items W01–W26 from 131 source items | queue-3 in open #274; queue-1/queue-2 superseded, never added | Every gate: W items are the fixes that move G1–G7 tallies |

Reading rule: report each row's tally on its own denominator, name the
overlaps when presenting evidence, and do not add the denominators into a
unique-item total.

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

### G2 — Screenshot pack (109)
Run the pinned pack exactly as specified: A48 populated, B36 state variants,
C12 extras, D12 theme/RTL, plus E1, the defined agent detail drawer shot
(`agents-agent-detail-drawer-1440-dark-fa.png`), blocked until Frontend #1
implements the agent detail drawer. Source:
[screenshot-execution-pack.md](screenshot-execution-pack.md) and
[screenshot-run-preparation.md](screenshot-run-preparation.md).
The 15 currently blocked shots stay blocked — and are reported as blocked,
not skipped silently — until their Frontend #1 blockers merge. Seed data must
cover cores, benchmark history, and the traffic series; a near-empty
"populated" shot is labelled `seed=partial` and does not count as populated.
Clock, timezone, and locale are fixed and recorded in the run report.

Visual-regression denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (6/24/18 in open #308),
VR1–VR10 queue, and agent detail drawer baseline submatrix **8**
(**0 pass / 4 partial / 4 fail of 8**, #308 §8.1) are reported
separately and **never summed with each other or with the 109-shot
G2 denominator**; no combined total is announced. Overlap is
explicit: the submatrix measures baseline readiness for the same
single E1 shot `agents-agent-detail-drawer-1440-dark-fa.png`
already counted once in the 109 (94 shootable / 15 blocked /
0 taken); it adds no shot and E1 is never counted twice. #308 and
#313 record 109 shots, 15 blocked and SC9 69 keys (0/69 wired).
A partial baseline is engineering comparison only and never
sign-off. Agents may not pass until all eight checks pass with
the real E1 shot from merged Frontend #1 implementation and an
approved baseline judged by UI/UX + QA (0/109, no sign-off).

### G3 — Frontend pilot (49 conditional)
The 8 entry items must pass before pilot implementation starts; the exit
items gate section adoption, starting with agents. Denominator is 49
(8 entry + X1–X41) once #803 merges; until then merged `dev` still reads 48
and 49 is not yet the official `dev` denominator. X41 passes only with the
real agent detail drawer shot, Frontend #1 implementation, and QA verification. Source:
[frontend-pilot-acceptance.md](frontend-pilot-acceptance.md). The pilot
screenshot subset is 19 of the 109 in G2 and is not a substitute for G2.

### G4 — Keyboard and focus (48)
Full keyboard traversal of all six sections: visible focus, logical order,
roving tabindex where specified, modal and agent detail drawer trap/Escape/focus-return to the agent row, skip link,
search and toolbar operation, graph node operation, and no keyboard trap
outside a modal. Source: [keyboard-focus-audit.md](keyboard-focus-audit.md).
Danger-confirm initial focus on Cancel is an explicit test case in every
section that can raise it.

Navigation denominators stay separate (manager verdict 2026-12-29):
main six-section matrix **48** (20/22/6 in open #259) and
NAV-1…NAV-13 denominator **13** (0 closed / 1 partial / 12 open),
plus the agent detail drawer navigation submatrix **7** with only
the truly applicable criteria ND1–ND7 (**0 pass / 5 partial / 2 fail
of 7**, #259 §3.1); **7 is never summed with 48 or 13**, excluded
checks carry reasons there, and the Agents row may not pass until
all seven checks pass on merged Frontend #1 implementation, QA
verification and the real defined agent detail drawer screenshot
evidence (0/109, no sign-off).

ND5 governing history rule (manager verdict 2026-12-29): opening the
agent detail drawer from the agents list uses `pushState`; browser Back
closes it and Forward reopens it. Closing from the UI uses
`history.back()` when the app created that history entry; when the user
arrived by direct deep-link, UI close uses `replaceState` to return to
the agents list so Back does not take them out of the panel. Internal
agent detail drawer changes (tab, section, filter) use `replaceState`
and never create duplicate history entries. Frontend #1 implements; QA
verifies with Back, Forward and direct deep-link evidence. This is a
decision, not an implementation claim: ND5 stays partial, no pass,
until merged implementation and QA evidence (screenshots 0/109, no
sign-off).

Modal denominators stay separate (manager verdict
2026-12-29): main dialog-family matrix **40** (7/25/8 in
open #260), #122 acceptance denominator **5** (0 closed /
1 partial / 4 open), plus the confirmation/bounded-form
dialog over the agent detail drawer submatrix **8** with
only the truly applicable criteria (**0 pass / 6 partial /
2 fail of 8**, #260 §5.1); **8 is never summed with 40 or
5**, and the related dialog families may not pass until all
eight checks pass on merged Frontend #1 implementation and
QA evidence that Escape closes only the top dialog, focus
returns to the trigger inside the agent detail drawer, and
the agent detail drawer plus agents-list context stay intact
(screenshots 0/109, no sign-off). The `entConfirm` P0 closes
only with the merged fix plus QA evidence.

Search/filter denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (9/30/9 in open #266),
#148 §7 migration denominator **6** (0 closed / 4 partial / 2 open),
plus the agent detail drawer filter submatrix **7** (**0 pass /
5 partial / 2 fail of 7**, #266 §3.1), recorded only because the
drawer truly contains filterable engine/tunnel sets; **7 is never
summed with 48 or 6** and no combined total is announced. The drawer
has no text-searchable set, so the search-input check is excluded
there with reason and no search capability is invented. Text comes
only from the SC9 single copy registry (implementation 0/69 wired),
no parallel or synonym text, and sorting is not added in this phase.
Agents may not pass until all seven checks pass with merged Frontend
#1 implementation, QA verification and the real defined agent detail
drawer screenshot (0/109, no sign-off).

### G5 — Assistive technology (48)
Screen-reader runs in both languages: NVDA and JAWS on Windows, VoiceOver on
macOS/iOS, FA and EN. Checks: names/roles/structure, table headers, form
labels and error announcement, live regions for toast/pending/stale, chart
and graph text alternatives, status not conveyed by colour alone. Source:
[accessibility-standard.md](accessibility-standard.md). A code audit tally is
not an AT result; only recorded AT runs count. Table audit denominators
stay separate (manager verdict 2026-12-29): main six-section
matrix **48** (10/30/8 in open #255) and agent detail drawer
table submatrix **7** with only the truly applicable criteria
C1–C5, C7, C8 (**0 pass / 6 partial / 1 fail of 7**, #255
§2.1); **48 and 7 are never summed**, C6 pager is excluded
with reason (single-entity relations list, no pagination
contract) and is not scored to fill the matrix, and the
Agents table row may not pass until all seven agent detail drawer checks
pass on merged implementation plus real agent detail drawer screenshot
evidence (0/109). Evidence counts are recounted on one base
before any item closes (on `dev` `f662e58`: 130 `<th>`,
7 `aria-busy`).

Loading/feedback denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (1/29/18 in open #262),
acceptance denominator **20** (0 closed / 12 partial / 8 open), and
agent detail drawer loading/feedback submatrix **8** with all truly
applicable checks L1–L3, F1–F3 and E1–E2 (**0 pass / 4 partial /
4 fail of 8**, #262 §2.1); **8 is never summed with 48 or 20** and
no combined total is announced. Skeleton, stale («کهنه» only) and
error behaviour follow the existing standards; text comes only from
the SC9 single copy registry, any `feedback.*` keys are a separate
namespace in that registry and never counted inside the 69
`state.*` keys, and no parallel or synonym text, display timing,
stale limit or Backend behaviour is invented. Agents may not pass
until all eight checks pass with merged Frontend #1 implementation,
QA verification and the real defined agent detail drawer screenshot
(0/109, no sign-off). The `setBtnLoading` P0 closes only with the
merged fix plus QA evidence.

Error-recovery denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (2/23/23 in open #278),
queue ER1–ER10 as an overlapping denominator, and the agent detail
drawer error/partial submatrix **7** with only the truly applicable
checks (**0 pass / 4 partial / 3 fail of 7**, #278 §3.1); **7 is
never summed with 48 or ER10** and no combined total is announced.
Undo/rollback is excluded there with reason (no undo surface defined
inside the agent detail drawer; the same Backend semantics are
already scored in the main matrix and ER9). Text comes only from
the SC9 single copy registry (69 `state.*` keys, 0/69 wired;
`badge.*` and `form.*` are separate namespaces in that registry,
outside the 69 count), no parallel or synonym text, and no Backend
behaviour is invented. Agents may not pass until all seven checks
pass with merged Frontend #1 implementation, QA verification and
the real defined agent detail drawer screenshot (0/109, no
sign-off). Both P0s close only with merged execution plus QA
evidence.

Icon/type/spacing denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (0/45/3 in open #263),
#102 §7 acceptance denominator **5** (0 closed / 2 partial / 3 open),
and agent detail drawer icon/type/spacing submatrix **8** with all
truly applicable checks C1–C8 (**0 pass / 6 partial / 2 fail of 8**,
#263 §4.1); **8 is never summed with 48 or 5** and no combined total
is announced. Only existing icons and standard tokens are used; no
arbitrary new size or spacing value is created, and `i-sort` is not
used in this phase and is not drawn. Agents may not pass until all
eight checks pass with merged Frontend #1 implementation, QA
verification and the real defined agent detail drawer screenshot
(0/109, no sign-off).

Accessibility denominators stay separate (manager verdict
2026-12-29): A11Y-1…13 recounted item by item on the single base
merged `dev` `f662e58` under one evidence criterion (#270 §4),
derived tally **1 closed / 3 partial / 9 open of 13**, neither
earlier tally governing by claim; main six-section matrix **48**
(0/43/5 in open #270); and agent detail drawer accessibility
submatrix **7** with only truly applicable checks X1, X2, X3,
X4, X5, X6, X8 (**0 pass / 4 partial / 3 fail of 7**, #270
§4.1), X7 excluded with reason (the drawer chart/sparkline text
equivalent is scored once in #279 §1.1; #256 §2.7 scores
presentation); **7 is never summed with 48 or 13**
and no combined total is announced. Agents may not pass until
all seven checks pass with merged Frontend #1 implementation,
QA verification with real AT evidence (NVDA/JAWS and VoiceOver,
FA and EN), and the real defined agent detail drawer screenshot
(0/109, no sign-off). Both P0s stay open until merged execution
plus QA evidence; open #207/#821 earn no credit.

Data-visualization denominators stay separate (manager verdict
2026-12-29): main six-surface matrix **48** (6/26/16 in open
#279), queue DV1–DV10 as an overlapping denominator, and the
agent detail drawer chart/sparkline text-equivalent submatrix
**6** with only the truly applicable checks V1, V2, V3, V6, V7
and V8 (**0 pass / 3 partial / 3 fail of 6**, #279 §1.1); **6 is
never summed with 48 or DV10** and no combined total is
announced. V4/V5 inspection are excluded there with reason (a
sparkline beside its textual value is decorative; an inspection
tooltip would duplicate a value already in text). Overlap is
explicit and nothing is recounted: #256 §2.7 (denominator 7)
scores drawer chart presentation, #270 §4.1 excluded X7, and
the text equivalent is scored once in #279 §1.1. Text comes
only from the SC9 single copy registry (69 `state.*` keys, 0/69
wired; `badge.*` and `form.*` are separate namespaces in that
registry, outside the 69 count), and no data, series, range or
Backend behaviour is invented. Agents may not pass until all
six checks pass with merged Frontend #1 implementation, QA
verification with real AT evidence, and the real defined agent
detail drawer screenshot (0/109, no sign-off).

Permission/role denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (0/21/27 in open
#280), queue PR1–PR10 as an overlapping denominator, and the agent
detail drawer permission/role submatrix **7** with only the truly
applicable checks (**0 pass / 3 partial / 4 fail of 7**, #280
§2.1); **7 is never summed with 48 or PR10** and no combined total
is announced. Check 4 danger-confirmation focus is excluded there
with reason: the dialog-over-drawer submatrix (#260 §5.1,
denominator 8) already scores initial focus on that stacked
surface, overlap is explicit, and the same `entConfirm` P0
evidence is never recounted. No role, grant or denial reason is
invented; everything stays conditional on the real Backend model,
and explicit single-operator confirmation closes the disposition
on that evidence. Text comes only from the SC9 single copy
registry (69 `state.*` keys, 0/69 wired; `badge.*` and `form.*`
are separate namespaces in that registry, outside the 69 count).
Agents may not pass until all seven checks pass with merged
Frontend #1 implementation, QA verification and the real defined
agent detail drawer screenshot (0/109, no sign-off). Both P0s
close only with merged execution plus QA evidence.

### G6 — Device, zoom, forced-colors (24 runs)
Denominator: 4 viewports (1440, 1024, 768, 375) × 3 conditions (default,
200% zoom, forced-colors) × 2 languages (FA-RTL, EN-LTR) = 24 runs, each run
covering all six sections. Pass means: no page-level horizontal scroll, no
data hidden by width, targets reachable, focus visible in forced-colors, and
layout intact at 200% zoom. Source:
[responsive-layout-standard.md](responsive-layout-standard.md). Emulator runs
are labelled as such and do not replace at least one real-device pass at
375px per language. Responsive audit denominators stay separate
(manager verdict 2026-12-29): main six-section matrix **48**
(10/34/4 in open #250) and agent detail drawer submatrix **8**
with the same C1–C8 checks (**0 pass / 6 partial / 2 fail of 8**,
#250 §2.1); **48 and 8 are never summed**, neither is added to
the 24 G6 runs, and the Agents row may not pass until all eight
agent detail drawer checks pass on merged implementation plus real agent detail drawer
screenshot evidence (0/109).

Motion denominators stay separate (manager verdict
2026-12-29): main six-section matrix **48** (0/45/3 in open
#267), migration denominator **6** (0 closed / 2 partial /
4 open), and agent detail drawer motion submatrix **7**
(**0 pass / 5 partial / 2 fail of 7**, #267 §4.1) are reported
separately and **never summed with each other or with the 24
G6 runs**; no combined total is announced. M4 is excluded
with reason in #267 (the shell has no infinite animation).
Only the six contractual motion tokens may be used,
reduced-motion enter/exit is instant, and no arbitrary new
duration or curve is created. Agents may not pass until all
seven checks pass with merged Frontend #1 implementation, QA
verification with real animated/reduced and FA/EN evidence,
and the real defined agent detail drawer screenshot
(0/109, no sign-off).

### G7 — RTL and theme (48)
FA-RTL and EN-LTR crossed with light and dark, per section: logical
properties, bidi isolation of Latin technical values, Jalali date in FA and
Gregorian in EN with explicit locale, numerals and units, no raw i18n keys
(the missing `tuNoVitals` key is an explicit test case), and text contrast
at or above 4.5:1 in both themes. Source:
[six-section-rtl-theme-review.md](six-section-rtl-theme-review.md) and
[i18n-copy-pack-dashboard.md](i18n-copy-pack-dashboard.md).

Status-badge denominators (manager verdict 2026-12-29): main
six-section matrix **48** (2/39/7 in open #264), migration
denominator **5** (0 closed / 1 partial / 4 open), and the agent
detail drawer header badge submatrix **7** (0 pass / 6 partial /
1 fail of 7, #264 §3.1) are reported separately and **never summed
with each other**; no combined total is announced. Header badge text
comes only from the SC9 single registry under `badge.*`, stale word
only «کهنه», no parallel or synonym text; B5 category ≠ state is
excluded in #264 with reason. Agents may not pass until all seven
checks pass with merged Frontend #1 implementation, QA verification
and the real defined agent detail drawer screenshot (0/109, no
sign-off).

### G8 — Fix queue (26)
One working queue only: W01–W26 in queue-3 (open #274), consolidating 131
source items. Queue-1 (28) and queue-2 (54) are superseded history and are
never added to W01–W26 or to each other — queue-2 already carries 26 queue-1
items, which is exactly the double count that retired the 297 total. Each W
item closes only by merged code plus the evidence type named for that item
(screenshot, grep gate, keyboard run, or QA run). Source:
[frontend-fix-queue-3.md](frontend-fix-queue-3.md) once merged; until then
queue-2 remains the merged working list and W01–W26 earns no evidence credit. Frontend #1 owns the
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

At baseline `f662e58`: G1 7/41/11 of 59, G2 0/109 taken (94 shootable /
15 blocked), G3 0/48 on `dev` (0/49 conditional on #803), G4 11/32/5 of 48,
G5 code-audit 0/43/5 of 48 with zero AT runs, G6 0/24 runs, G7 12/35/1 of
48, G8 W01–W26 0/26 closed (queue-3 still open in #274). No visual sign-off
exists and no grand total is declared. The
next evidence that can move any tally is a merged Frontend fix or a real
screenshot/AT/device run — not another document.
