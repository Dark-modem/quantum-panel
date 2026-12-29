# Visual regression baseline UX — Quantum UI Lead, UI/UX

Status: design specification and readiness audit on merged `dev`
`4c782e9`. Open/pending pull requests receive no credit. This document
changes no panel code or test code, invents no Backend contract, and
claims no Docker, browser, device, screenshot, diff or sign-off
execution. Real screenshots remain **0/109**; therefore no baseline
exists yet and no visual-regression pass can be claimed.

Related merged standards:
[screenshot execution pack](screenshot-execution-pack.md),
[screenshot run preparation](screenshot-run-preparation.md),
[visual review delta 3](visual-review-delta-3.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Current evidence

The denominator is already defined and must not drift: **109 shots =
A48 + B36 + C12 + D12 + E1**, where E1 is the defined agent detail
drawer shot `agents-agent-detail-drawer-1440-dark-fa.png`
(manager verdict 2026-12-29). The record is **94 shootable,
15 blocked and 0 taken**. Blocked shots remain named evidence, never
silent omissions: dashboard 4, agents 3 (including E1, blocked until
Frontend #1 implements the agent detail drawer),
topologies 3, tunnels 1, cores 2 and benchmark 2.

The merged runner, `tests/ui_screenshots.py`, defines the matrix and
blocked map, uses locale `fa-IR`/`en-US`, `reduced_motion="reduce"`
and `device_scale_factor=1`, captures PNG files, machine-checks only
part of the pack criteria, and writes `screenshots-report.json`.
It does not yet provide a visual-regression baseline system:

- no baseline image set has been captured or approved;
- no immutable baseline manifest, per-image hash or promotion record
  exists;
- no pixel/perceptual comparator, diff image, changed-region report
  or threshold policy is implemented;
- the seed is thinner than the execution pack requires, especially
  cores, benchmark and dashboard traffic history;
- browser and panel clocks are not both frozen, so timestamps and
  uptimes can create non-product diffs;
- dynamic-region masks have no registry, owner or expiry rule;
- images are explicitly not committed, but no durable artifact store,
  retention period or access rule has been selected;
- there is no baseline-update approval workflow separating an
  intentional design change from an accidental regression.

The pinned Playwright container and digest in the preparation
document are the capture-environment starting point. A floating tag,
a developer laptop screenshot or a resized/cropped image is not a
baseline candidate.

## 2. Baseline identity and manifest

A baseline is one immutable, approved set, not a folder that is
overwritten. Every set has a manifest containing at least:

| Field | Requirement |
|---|---|
| Baseline ID | Stable ID plus creation date; never reused |
| Product revision | Exact panel commit SHA and build identifier |
| Capture environment | Pinned container image digest, browser version, OS/architecture |
| Matrix version | 109 shot IDs (A48 + B36 + C12 + D12 + E1 agent detail drawer), tier, section, state, viewport, theme and language |
| Fixture version | Seed/fixture revision and completeness: `full` or explicitly `partial` |
| Determinism | Frozen browser/panel instant, timezone, locale, reduced-motion and scale factor |
| Image integrity | Filename, dimensions, byte size and SHA-256 for every PNG |
| Blocked set | Shot ID, blocker, owner and fixing change for every unshot item |
| Approval | UI/UX visual verdict, QA execution verdict and manager order where sign-off is affected |
| Supersession | Previous baseline ID and reason for replacement |

The 109 denominator stays visible even when only 94 can be shot;
E1 stays in the manifest and blocked set until its real shot exists.
A partial baseline may be used for engineering comparison, but it
must be labelled partial and is never sign-off for a section. The first
approved full baseline requires the seed, clock and blocked-shot
conditions in the execution pack and preparation audit to be closed
or explicitly accepted on record by the manager.

Baseline storage is a DevOps decision: durable artifact storage,
access control, retention and restore must be named before promotion.
PNGs must not be silently committed to the product repository, and a
pull-request attachment with unknown retention is not by itself a
baseline store. Secrets, real hostnames, tokens and production data
are forbidden in images, filenames, manifests and diff reports.

## 3. Capture determinism

Before a diff is meaningful, the same commit captured twice in the
pinned environment must produce the same visible state. The capture
contract is:

1. Fresh disposable panel and data directory; empty shots before
   seeding; no production target and no reused dirty state.
2. Canonical seed with assertions for counts, statuses and variety.
   A missing fixture fails or blocks the shot; it is never replaced
   by DOM edits, hand-added classes or fake payloads.
3. Frozen browser and panel time, explicit timezone and locale,
   explicit theme/language initialization, reduced motion and fixed
   device scale factor.
4. Fonts and assets served locally by the panel; no external network
   dependency decides text metrics or icon rendering.
5. Capture only after the section reaches its named state: populated,
   empty, error, loading or extra. A spinner accidentally captured in
   a populated shot is a failed capture, not a baseline.
6. Viewport, scroll position, focus state, hover state and open
   overlay are part of the shot definition. Unspecified hover/focus
   must be absent; specified focus must be visible and reproducible.
7. Canvas/chart shots record data window and fixture version. A chart
   with live accumulation is not deterministic until its series is
   seeded or its dynamic region is governed by §5.

Repeatability evidence precedes threshold tuning: QA captures the
same revision twice and reports identical, differing and failed shots.
Any same-revision difference is investigated as nondeterminism first,
not normalised away by raising a threshold.

## 4. Diff and threshold policy

Comparison is per shot ID. A missing current image, missing baseline
image or dimension mismatch is a failure, never a zero diff.

Every comparison produces:

- baseline, current and diff images at the same dimensions;
- changed-pixel count and ratio;
- maximum and distribution of per-channel/perceptual delta;
- bounding boxes or clusters of changed regions;
- mask IDs applied and pixels excluded by each mask;
- machine-check results already defined by the pack, including
  horizontal scroll, direction and minimum visible text size;
- a verdict: `identical`, `within-noise`, `review`, `regression`,
  `blocked` or `capture-failed`.

No universal percentage is approved in this document. Thresholds are
calibrated from same-revision repeatability evidence and recorded in
the baseline manifest. Until that evidence exists, the safe gate is:

- pixel-identical outside approved masks: automatic pass;
- any other difference: human review, not automatic pass;
- text, control, focus, status, badge, chart-label or layout-boundary
  changes: review even when the changed area is tiny;
- a whole-section shift, missing region, wrong theme/language/direction
  or wrong state: regression until proven intentional;
- anti-aliasing-only noise may become `within-noise` only after QA and
  UI/UX approve the measured envelope for that capture environment.

Thresholds may differ by region type only when the reason is recorded.
Canvas/chart regions do not receive a blanket exemption: axes, labels,
legends, empty/error states and data shape remain reviewable. A
perceptual score never overrides a visible semantic change.

## 5. Masks and dynamic regions

Freezing time and seeding data are preferred to masking. A mask is a
last resort for a genuinely dynamic value and must be registered with:

- shot IDs and a narrow selector or rectangle;
- reason the value cannot be frozen or seeded;
- owner and expiry/review date;
- maximum masked area and the semantic content still checked outside it;
- approval by QA and UI/UX.

Forbidden masks: a whole section, navigation shell, table body, chart
including labels, modal, toast stack, status/badge area, or any region
whose disappearance would hide a regression. Masked pixels are shown
in the diff report; increasing a mask to make a failing shot pass is a
baseline-policy change requiring the same approval as a baseline update.

## 6. Review, flake and baseline promotion

A visual diff is evidence, not an instruction to update the baseline.
The workflow is:

1. **Classify.** QA marks each diff as capture failure, nondeterminism,
   intentional design change or suspected regression, with the shot ID
   and criterion reference.
2. **Reproduce.** A suspected flake is rerun once in the same pinned
   environment and fixture. Both attempts are retained. Retry-until-pass
   is forbidden; a shot that alternates is quarantined as
   nondeterministic with an owner, while the rest of the matrix remains
   gated.
3. **Fix or accept.** Regressions return to Frontend #1/#2 by section
   ownership. Intentional changes cite the approved design decision or
   specification that requires the new pixels.
4. **Promote separately.** Baseline promotion is a distinct recorded
   action after review. The change that alters UI must not silently
   replace its own expected images without side-by-side evidence,
   UI/UX visual approval and QA execution approval.
5. **Preserve history.** The previous baseline remains retrievable.
   Promotion records old ID, new ID, changed shot IDs, reasons and
   approvers; rollback means repointing to the previous approved set,
   not recapturing over it.

No section sign-off follows from a green diff alone. Sign-off still
requires its A+B+C shots to pass the execution-pack criteria, the
visual criteria and section acceptance to be judged, and the manager's
final verdict/order. Today there is no baseline and no sign-off.

## 7. Copy, accessibility and P0 gates

State text in screenshots follows the SC9 verdict: the approved
69 `state.*` keys (62 + 7 approved shared keys;
implementation still 0/69 wired) and exact FA/EN text from
[state copy FA/EN](state-copy-fa-en.md) are the single source; no
parallel system, synonymous key or new hardcoded state text is
accepted because it appears only in a fixture. `tuNoVitals` uses the
approved dashboard copy-pack text. The 29 dead keys are removed only
after proof of no consumption, with tests.

Both P0s remain acceptance gates: `entConfirm` initial focus on the
danger action (`app.js:260`) and the shadowed `setBtnLoading` with
dead `aria-busy`. A baseline must not freeze either defect as expected
behaviour. Screenshot comparison also does not prove keyboard,
assistive-technology, forced-colors, zoom or real-device behaviour;
those remain separate QA evidence.

## 8. Readiness matrix

Checks: C1 denominator/shot identity; C2 deterministic fixture/clock;
C3 pinned capture environment; C4 durable baseline storage/manifest;
C5 diff/threshold policy implemented; C6 mask governance; C7 review
and promotion workflow; C8 evidence report plus SC9/P0 gates.
`partial` means a specification or runner property exists but the
baseline capability is not executed or approved.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | partial | partial | fail | fail | fail | partial | partial |
| agents | pass | partial | partial | fail | fail | fail | partial | partial |
| topologies | pass | partial | partial | fail | fail | fail | partial | partial |
| tunnels | pass | partial | partial | fail | fail | fail | partial | partial |
| cores | pass | partial | partial | fail | fail | fail | partial | partial |
| benchmark | pass | partial | partial | fail | fail | fail | partial | partial |

**Matrix tally: 6 pass / 24 partial / 18 fail of 48.** The uniform
row pattern is intentional: the missing baseline, comparator, storage
and mask registry are shell-level capabilities, while the 15 blocked
shots and seed gaps remain section-specific in §1. Screenshots are
**0/109** and no baseline or sign-off is claimed.

### 8.1 Agent detail drawer baseline submatrix

Manager verdict 2026-12-29: the agent detail drawer baseline is scored
in this separate submatrix, denominator **8**, tally
**0 pass / 4 partial / 4 fail of 8**. It is **never summed** with the
main 48, with the VR1–VR10 queue, or with the 109-shot denominator,
and no combined total is announced. Overlap is explicit: the submatrix
measures baseline readiness for the same single E1 shot
`agents-agent-detail-drawer-1440-dark-fa.png` already counted once in
the 109 (94 shootable / 15 blocked / 0 taken); it adds no shot and
the E1 shot is never counted twice. The main-matrix agents C1 pass
covers section shot identity only and does not cover E1.

All eight checks truly apply to that one shot's baseline lifecycle;
none is scored merely to fill the matrix:

| Check | Score | Evidence today |
|---|---|---|
| C1 denominator/shot identity | partial | E1 identity defined by verdict; runner/manifest do not yet encode it and the shot is blocked |
| C2 deterministic fixture/clock | fail | no merged agent detail drawer, drawer fixture or frozen open-state capture |
| C3 pinned capture environment | partial | pinned container/digest specified; no execution credited |
| C4 durable baseline storage/manifest | fail | no storage, manifest, hash or promotion record exists |
| C5 diff/threshold policy implemented | fail | no comparator, diff image or calibrated threshold exists |
| C6 mask governance | fail | no mask registry, owner or expiry rule exists |
| C7 review and promotion workflow | partial | workflow specified in §6; not implemented or approved in use |
| C8 evidence report plus SC9/P0 gates | partial | gates specified (SC9 69 keys, 0/69 wired; both P0s open); no run evidence |

Agents may not pass until all eight checks pass with the real E1
agent detail drawer shot captured from merged Frontend #1
implementation and an approved (not partial) baseline judged by
UI/UX + QA. A partial baseline is engineering comparison only and
never sign-off (screenshots 0/109).

## 9. Implementation queue and owners

| ID | Work | Owner |
|---|---|---|
| VR1 | Provision Docker host, disposable panel and pinned Playwright by digest; record exact dev SHA | DevOps/QA |
| VR2 | Confirm safe fixture endpoints/import for cores, benchmark and traffic history; no invented payloads | Backend/QA |
| VR3 | Extend seed assertions and freeze browser/panel clock, timezone and randomness | UI/UX + Backend/QA + DevOps |
| VR4 | Capture same revision twice; publish repeatability/noise evidence for 109 IDs | QA |
| VR5 | Select durable baseline artifact storage, retention, access and restore | DevOps, manager verdict |
| VR6 | Implement manifest, SHA-256 integrity, comparator, diff images and changed-region report | Frontend #1 + QA |
| VR7 | Implement mask registry with narrow scope, owner, expiry and masked-pixel reporting | Frontend #1 + UI/UX + QA |
| VR8 | Add review/promotion workflow with separate approval and previous-baseline rollback | QA + UI/UX, manager verdict |
| VR9 | Close or formally accept the 15 blocked shots (including E1); update runner in the fixing change | Frontend #1/#2 + UI/UX |
| VR10 | Judge first full baseline against pack criteria, visual criteria and section acceptance | QA + UI/UX, manager final verdict |

Dependency: this specification is independent as a document, but a
promotable baseline depends on VR1–VR5 and the blocked/seed work.
It should be placed before Frontend visual-acceptance implementation
so capture identity, diff evidence and promotion governance are in
scope from the first real run. The design-docs index remains last.
