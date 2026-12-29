# QA evidence record template — Quantum UI Lead, UI/UX

Status: template and acceptance contract only. **No QA run is claimed by this
document.** At publication on merged `dev`, screenshots are **0/109**, the
frontend pilot is **0/48**, and there is no visual, accessibility, device, or
phase sign-off. Open pull requests receive no credit; a denominator below is
either already merged or explicitly marked as the template's proposed run
denominator with zero executions credited.

Related merged standards:
[frontend pilot acceptance](frontend-pilot-acceptance.md),
[screenshot run preparation](screenshot-run-preparation.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[six-section RTL/theme review](six-section-rtl-theme-review.md),
[accessibility standard](accessibility-standard.md),
[visual review delta 3](visual-review-delta-3.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Rules that cannot be waived by a record

1. A result exists only for the exact recorded `dev` SHA, build, seed, locale,
   theme, viewport/device, browser, and assistive technology. Evidence from
   another SHA is historical, never transferred as a pass.
2. `not-run`, `blocked`, and `fail` are never rewritten as `partial pass`.
   A run may be partial; an individual acceptance item is pass, fail, blocked,
   or not-run.
3. Green CI alone is not acceptance. Code reading alone does not pass a
   keyboard, AT, device, screenshot, or visual item.
4. Blocked items stay in the denominator with blocker, owner, and next action.
   Removing a blocked item requires a manager verdict and a denominator change
   recorded before the next run.
5. Secrets, passwords, tokens, private keys, session values, and unredacted
   production data never enter a record, screenshot, log excerpt, or artifact
   name. Use throwaway accounts and seeded data only.
6. Both P0 gates block sign-off until closed with merged evidence:
   `entConfirm` initially focuses the danger action, and `setBtnLoading` is
   shadowed so the intended `aria-busy` behaviour is dead.
7. SC9 is binding: the 69 approved `state.*` keys (62 + 7 approved shared keys; implementation still 0/69 wired) and exact FA/EN text in
   [state copy FA/EN](state-copy-fa-en.md) are the single source for state
   text. No parallel system, synonymous key, or new hardcoded state text is
   accepted. Add `tuNoVitals` with its approved text. Remove the 29 dead keys
   only after proof of no consumption, with tests.
8. DD1 is binding: D5 is formally amended from dialog-only agent detail to an
   inline-end detail drawer, with no separate detail page; dialogs remain for
   confirmation and bounded forms. Frontend #1 owns both the drawer shell and
   agent-detail connection, UI/UX owns text and acceptance, QA verifies, and
   Frontend #2 owns drawer connection only in its own sections. Recording the
   decision is not implementation evidence.

## 2. Denominators and current credited state

| Gate | Denominator | Current credited state | Owner of execution | Acceptance owner |
|---|---:|---|---|---|
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail | QA + UI/UX re-measurement | UI/UX |
| Screenshot matrix | 109 = A48 + B36 + C12 + D12 + E1 agent-detail drawer | 94 shootable / 15 blocked / **0 taken** | QA, DevOps host | UI/UX + QA |
| Frontend pilot | 48 = 8 entry + 40 exit | **0/48 passed** | Frontend #1/#2 + QA | UI/UX |
| Keyboard/focus code audit | 48 = 6 sections × 8 checks | 11 pass / 32 partial / 5 fail; execution still required | QA | UI/UX |
| RTL/theme code review | 48 = 6 sections × 8 checks | 12 pass / 35 partial / 1 fail; visual execution still required | QA | UI/UX |
| AT acceptance scripts | 48 proposed = 6 sections × 8 scripts, FA + EN each | **0 executed credited** | QA | UI/UX |
| Device/zoom/forced-colors | 24 proposed = 4 viewports × 3 states × 2 languages | **0 executed credited** | QA | UI/UX |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open | Frontend #1/#2 | UI/UX + QA |

The AT and device denominators are the record template's proposed execution
denominators. They do not claim that a pending plan has merged or that any run
has happened. If the manager changes either denominator, the change, reason,
and effective SHA are recorded before execution; old runs keep their original
denominator.

Screenshot readiness is not a pass prediction. The 15 blocked shots remain in
the 109 denominator. A section screenshot subset never replaces the full
109-shot phase denominator.

## 3. Run header — required before execution

Copy this block for every run. Empty required fields make the record invalid.

```yaml
run_id: QA-YYYYMMDD-<section-or-gate>-<sequence>
record_version: 1
gate: criteria|screenshots|pilot|keyboard|rtl-theme|at|device|regression
denominator: <integer>
dev_sha: <full 40-character SHA>
build_id: <immutable build or image digest>
started_at_tehran: <ISO-8601 with offset>
finished_at_tehran: <ISO-8601 with offset>
executor: <name and role>
acceptance_owner: Quantum UI Lead — UI/UX
qa_verifier: <name and role>
environment: <host/container/device identifier without secrets>
browser: <name and exact version>
operating_system: <name and exact version>
assistive_technology: <name/version or not-applicable with reason>
seed_id: <canonical dataset identifier and version>
seed_sha256: <hash of seed manifest>
clock: <frozen timestamp or live-clock declaration>
locales: [fa-RTL, en]
themes: [dark, light]
viewports: [<exact CSS pixel sizes and device scale factors>]
network_profile: <profile or not-applicable>
data_classification: seeded-throwaway-only
artifact_manifest: <path or immutable reference>
artifact_manifest_sha256: <hash>
```

The executor records the SHA actually served by the running panel, not merely
the branch name. If the served build cannot be tied to the SHA, every item is
`blocked`, not pass.

## 4. Per-item evidence record

One record per denominator item. Do not combine sections, languages, themes,
or viewports into one verdict unless the denominator item itself defines that
combination and every required combination passed.

```yaml
item_id: <stable denominator ID>
section: dashboard|agents|topologies|tunnels|cores|benchmark|shell
requirement: <short acceptance statement>
source_doc: <merged design document and section>
preconditions: [<seed/state/setup steps>]
steps: [<exact actions in order>]
expected: <observable result>
actual: <observable result, without secrets>
verdict: pass|fail|blocked|not-run
locale: fa-RTL|en
theme: dark|light|forced-colors|not-applicable
viewport_or_device: <exact value>
input_method: keyboard|pointer|touch|at|automated|visual
evidence:
  - type: screenshot|video|at-transcript|log|test-output|grep|manifest
    reference: <immutable artifact reference>
    sha256: <hash>
defect_id: <required for fail/blocked, otherwise null>
owner: Frontend #1|Frontend #2|Backend|DevOps|QA|UI/UX
next_action: <required for fail/blocked/not-run>
retest_of: <prior run/item or null>
notes: <deviations, flakes, or limitations>
```

Evidence quality rules:

- A screenshot record includes the image hash, exact shot ID, seed, frozen
  clock, locale, theme, viewport, and whether any mask was applied. A mask
  needs owner, reason, and expiry; masking a defect is forbidden.
- A keyboard record lists the starting focus, every relevant key, focus after
  each step, Escape behaviour, and focus return. “Tab looked fine” is invalid.
- An AT record names the AT and browser versions and preserves the announced
  name, role, state, and live-region text in both FA and EN where required.
- A device record names the physical device or emulator honestly. Emulator
  evidence never becomes physical-device evidence.
- A grep or automated test may prove a code invariant, but cannot by itself
  pass visual, keyboard, AT, touch, or device acceptance.
- A flaky item is `fail` or `blocked` with the flake recorded. Retry-until-pass
  is forbidden; every attempt remains in the manifest.

## 5. Gate-specific completion rules

### 5.1 Screenshots — 109

Completion requires 109 accounted items: taken and judged, failed, or blocked
with owner. Sign-off requires all required shots taken and passed; 94
shootable is readiness only. The record separates A48, B36, C12, and D12 and
reports the 15 blocked items by ID and blocker. Baseline promotion is a
separate UI/UX + QA decision and never happens merely because files exist.
The agent detail drawer baseline is scored in the separate submatrix
in #308 §8.1, denominator **8**, tally **0 pass / 4 partial / 4 fail
of 8**, never summed with the visual-regression main 48 or with this
109-shot denominator. Overlap is explicit: it measures baseline
readiness for the same single E1 shot
`agents-agent-detail-drawer-1440-dark-fa.png` already counted once in
the 109; it adds no shot and E1 is never counted twice. A partial
baseline is engineering comparison only and never sign-off; agents
may not pass until the real E1 shot exists and its baseline is
approved by UI/UX + QA (screenshots 0/109).

### 5.2 AT — 48 proposed scripts

Each of the six sections has eight scripts covering keyboard entry, dialog or
drawer focus, screen-reader names/roles, live regions and SC9 copy,
forced-colors, zoom/reflow, motion/contrast/targets, and touch. FA and EN are
both required for an item pass. Zero executed scripts are credited today.

### 5.3 Device, zoom, and forced-colors — 24 proposed runs

The denominator is four viewports × three states × two languages. States are
normal, 200% zoom/reflow, and forced-colors. A run records orientation, input
method, safe-area behaviour, horizontal scrolling, clipped actions, and focus
visibility. Zero executed runs are credited today.

### 5.4 Pilot, criteria, keyboard, and RTL/theme

The pilot remains 48 items with 0 passed until entry and exit evidence is
recorded item by item. Visual criteria remain 7/41/11 of 59 until re-measured
on a recorded SHA. Keyboard 11/32/5 and RTL/theme 12/35/1 are code-review
tallies, not execution sign-off.

## 6. Defects, retest, stop, and rollback

Every fail or blocked item creates or links one defect record containing:
severity, section, item ID, first failing SHA, owner, reproduction steps,
expected/actual, evidence hash, workaround if any, fix PR, merged fix SHA, and
retest run ID. A defect closes only after retest on the merged fix SHA and a
regression check of the neighbouring items named in the record.

Stop the run and mark remaining items `blocked` when the seed is wrong, the
served SHA is unknown, secrets appear in evidence, the environment changes
mid-run, or a P0 makes the tested path unsafe. Do not silently restart under
the same run ID.

Rollback of a baseline or acceptance decision restores the previous immutable
manifest and records who approved the rollback, why, and which verdicts are
invalidated. Deleting failed evidence is forbidden.

## 7. Current evidence-readiness matrix

Checks: C1 run identity/SHA, C2 screenshot evidence, C3 keyboard execution,
C4 AT execution, C5 device/zoom/forced-colors execution, C6 RTL/theme visual
execution, C7 SC9 copy evidence, C8 defect/retest record.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | fail | partial | fail | fail | partial | fail | partial |
| agents | partial | fail | partial | fail | fail | partial | fail | partial |
| topologies | partial | fail | partial | fail | fail | partial | fail | partial |
| tunnels | partial | fail | partial | fail | fail | partial | fail | partial |
| cores | partial | fail | partial | fail | fail | partial | fail | partial |
| benchmark | partial | fail | partial | fail | fail | partial | fail | partial |

Tally: **0 pass / 24 partial / 24 fail of 48**. This is an evidence-readiness
tally, not an execution score. Screenshot, AT, device, and SC9 evidence fail
in every section today; no section is sign-off ready.

## 8. Queue and owners

| ID | Work | Owner | Evidence required |
|---|---|---|---|
| QE1 | Close both P0 gates | Frontend #1 | Merged fix SHA + keyboard/AT retest |
| QE2 | Wire the 69 SC9 keys, add `tuNoVitals`, prove dead-key removal | Frontend #1/#2 by section | FA/EN AT + screenshot records |
| QE3 | Provide canonical seed, frozen clock, and blocked-state data | Backend | Seed manifest + hash |
| QE4 | Provide pinned screenshot/AT/device execution environment | DevOps + QA | Immutable environment record |
| QE5 | Execute and judge the 109-shot matrix | QA | 109 item records + manifest |
| QE6 | Execute the 48 AT scripts in FA and EN | QA | AT transcripts + verdicts |
| QE7 | Execute the 24 device/zoom/forced-colors runs | QA | Device records + screenshots |
| QE8 | Re-measure criteria, keyboard, RTL/theme, and pilot on one SHA | QA + UI/UX | Item-level denominator reports |
| QE9 | Implement DD1 drawer shell and agent connection | Frontend #1 | Keyboard, AT, RTL, screenshot evidence |
| QE10 | Final verdict and sign-off decision | Manager, UI/UX acceptance, QA verification | Complete manifests; no blocked denominator item hidden |

## 9. Sign-off statement template

```text
Gate: <name>
Denominator: <n>
Dev SHA: <full SHA>
Result: <pass>/<fail>/<blocked>/<not-run> of <n>
Evidence manifest: <reference and SHA-256>
Open P0s: <none or list>
Open blocked items: <none or list with owners>
QA verifier: <name and role>
UI/UX acceptance: Quantum UI Lead — UI/UX, accept|reject
Manager verdict: <verdict and date/time Tehran>
Limitations: <exact limitations; write none only if true>
```

A sign-off statement with any hidden blocked item, unknown SHA, missing
manifest hash, or unexecuted required language is invalid.
