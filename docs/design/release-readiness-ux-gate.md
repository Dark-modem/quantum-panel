# Release readiness UX gate

**Owner:** Quantum UI Lead — UI/UX
**Scope:** dashboard, agents, topologies, tunnels, cores, benchmark
**Evidence base:** re-read on live merged `dev` at `f662e58` for this update.
Open pull requests receive no credit and cannot close a gate item until
merged and remeasured on the release candidate.

This document defines the UX release decision. It is not a release approval,
not a sign-off, and not a compliance claim. On the evidence below the current
UX verdict is **NO-GO**: both P0 defects remain, no screenshot has been taken,
the visual criteria are not met, and the approved state-copy system is not
wired into the panel.

## 1. Decision rule

The senior manager owns the final release verdict and merge order. UI/UX owns
the design standard, copy, and visual acceptance. QA verifies evidence; QA
does not waive a failed gate. Frontend #1 owns the design-system shell and
pilot, Frontend #2 owns adoption in its sections, Backend owns data and error
contracts, and DevOps owns the release environment and rollback mechanism.

A release may be called UX-ready only when every **must** item in section 3 is
closed by merged evidence and the evidence pack in section 5 is complete.
Green CI alone is never UX acceptance. A partial result is not a pass. A
screenshot, keyboard run, assistive-technology run, or device run that was
not executed is recorded as not executed, never inferred from code reading.

No waiver may convert a P0, a missing screenshot set, or an unwired approved
copy system into a pass. If the manager nevertheless authorises an exception
for a non-P0 item, the exception must name the item, user impact, owner,
expiry, rollback trigger, and the exact release it covers. An expired or
unnamed exception has no effect.

## 2. Current evidence

| Evidence | Denominator | Current result | Gate meaning |
| --- | ---: | --- | --- |
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail | Not met |
| Screenshot pack | 109 | 0 taken; 94 shootable / 15 blocked | Not met |
| Frontend pilot acceptance | 49, conditional on #803 merging (48 on merged `dev` until then) | 0 pass | Not met |
| Keyboard and focus audit | 48 | 11 pass / 32 partial / 5 fail | Not met |
| RTL and theme review | 48 | 12 pass / 35 partial / 1 fail | Not met |
| Consolidated fix queue | W01–W26 from 131 source items, recorded in open #274 | Not merged; no evidence credit yet | Not met |
| State copy | 69 `state.*` keys | 0/69 wired in merged code | Not met |
| P0 defects | 2 | 2 open | Blocking |

The denominators measure different things and must not be added together or
converted into a single invented percentage. The single working queue is the
consolidated W01–W26 queue (131 source items deduplicated into 26); until
#274 merges it is not an official `dev` denominator and receives no evidence
credit. Queue 1 (28) and queue 2 (54) are superseded working lists: queue 2
already carries queue 1 items, so neither may be added to the other or to
W01–W26. Gate items below overlap W items as evidence gates over the same
work; they are never summed with the queue. Pending QA-master, seed, and
specification documents are inventory only until merged.

### P0 blockers

1. `entConfirm` focuses the danger action when it opens
   (`internal/panel/app.js:260`), so pressing Enter can immediately execute a
   destructive action. The safe default must be Cancel in every confirmation,
   including terminal, restore, uninstall, token, and delete flows.
2. `setBtnLoading` is defined twice (`internal/panel/app.js:117` and
   `internal/panel/app.js:1542`); the later definition shadows the earlier
   contract and leaves the intended `aria-busy` behaviour dead. There must be
   one loading-button contract with a real busy state, preserved label and
   width, duplicate-submit protection, and honest failure recovery.

Neither P0 may be frozen into a screenshot baseline as expected behaviour.

### SC9 copy verdict

There is one copy system only. The approved registry denominator is **69
`state.*` keys** (the original 62 plus the 7 approved shared keys); merged
`dev` still carries 62 and implementation is **0/69 wired**. The exact FA/EN
text in [state-copy-fa-en.md](./state-copy-fa-en.md) is the single source for
state text. The 15 `badge.*` keys and the 16 `form.*` keys are separate
namespaces in the same single registry, outside the 69 count (form
implementation 0/16); they are not a parallel system. No parallel system,
synonymous key, or new hardcoded state text may be created. Implementation
must wire the same 69 keys into code, add `tuNoVitals` with the approved
dashboard copy-pack text, and remove the 29 dead keys only after proving no
consumption, with tests. Frontend #1 and Frontend #2 execute in their own
sections; UI/UX owns text and acceptance.

### DD1 drawer verdict

DD1 option B is approved: D5 is formally amended from dialog-only agent detail
to an inline-end **agent detail drawer**, with no separate agent-detail page.
Dialogs remain for confirmation and bounded forms. Naming is explicit
everywhere: the mobile navigation surface is the **nav drawer** and the DD1
surface is the **agent detail drawer**; bare "drawer" must not be used where
the surface could be ambiguous, and nav drawer behaviour is never evidence
for the agent detail drawer. Frontend #1 owns both the agent detail drawer
shell and the agent-detail connection; UI/UX owns text and acceptance; QA
verifies; Frontend #2 owns agent detail drawer connection only in its own
sections. This is a recorded decision, not evidence that the agent detail
drawer has been implemented.

## 3. Must-pass gate

| ID | Gate item | Owner | Required evidence |
| --- | --- | --- | --- |
| RG1 | `entConfirm` danger-focus P0 closed | Frontend #1 | Merged fix plus keyboard evidence that Cancel receives initial focus and Enter cannot execute the danger action |
| RG2 | `setBtnLoading` shadow P0 closed | Frontend #1 | One definition, contract tests, and observed `aria-busy` behaviour |
| RG3 | Visual criteria remeasured | UI/UX + QA | All 59 criteria scored on the release candidate; every fail closed or covered by a named non-P0 exception |
| RG4 | Screenshot pack executed | QA + DevOps | 109/109 images from the pinned runner, canonical seed, frozen clock, manifest, and hashes; blocked shots resolved, not omitted |
| RG5 | Visual baseline approved | UI/UX + QA | Baseline promotion record; diffs reviewed; no P0 behaviour frozen as expected |
| RG6 | Pilot acceptance passed | Frontend #1 + QA | 49/49 entry and exit items after #803 merges (denominator 49 is conditional on that merge; 48 on merged `dev` until then), including X41, with the evidence type each item requires |
| RG7 | SC9 copy wired | Frontend #1/#2 | 69/69 approved `state.*` keys consumed, `badge.*` (15) and `form.*` (16) wired from the same registry outside the 69 count, `tuNoVitals` present, no parallel or synonymous state copy, dead-key removal proved by tests |
| RG8 | DD1 agent detail drawer implemented | Frontend #1 | Merged inline-end agent detail drawer, no separate detail page, pinned header/footer, focus trap, Escape closing only the top layer, focus return to the opening agent row, the agent detail drawer submatrices passed, and the defined real shot `agents-agent-detail-drawer-1440-dark-fa.png` taken from the merged implementation; that shot is counted once inside the 109 of RG4 and RG8 adds no second shot. Agents cannot pass on nav drawer evidence |
| RG9 | Keyboard and focus pass | Frontend #1/#2 + QA | Release-candidate keyboard runs for all six sections, including dialog, nav drawer, agent detail drawer, table, chart, and graph operation |
| RG10 | Assistive-technology pass | QA | Named AT/browser combinations, scripts, recordings or logs, and defects closed; code inspection alone does not pass |
| RG11 | RTL, theme, forced-colors pass | Frontend #1/#2 + QA | FA/EN, light/dark, forced-colors, zoom/reflow, and reduced-motion evidence on the release candidate |
| RG12 | Responsive pass | Frontend #1/#2 + QA | 1440, 1024, 768, and 375 widths with no page horizontal scroll and no hidden data |
| RG13 | Five-state pass | Frontend #1/#2 + Backend | Loading, empty, filtered-empty, error, and partial states use SC9 copy and exact retry of the failed loader; no dead Retry |
| RG14 | Data honesty pass | Backend + Frontend #1/#2 | Missing data is never shown as zero; stale data is labelled with a Backend timestamp; no threshold is invented |
| RG15 | Error-contract pass | Backend + Frontend #1/#2 | User-visible errors are mapped to approved copy; raw Backend text and secrets never reach toast, dialog, log view, export, or URL |
| RG16 | Destructive-action pass | Frontend #1/#2 + QA | Consequence, scope, reversibility, verb-labelled action, safe focus, and type-to-confirm where the tier requires it |
| RG17 | Performance evidence | Frontend #1 + DevOps + QA | Measured first-load and interaction evidence on a declared profile; no millisecond target is binding before measurement |
| RG18 | Release freeze honoured | Manager + all owners | Release candidate commit named; only gate-closing fixes enter; every entered fix triggers affected remeasurement |
| RG19 | Rollback rehearsed | DevOps + QA | Previous version restored in a rehearsal, data compatibility stated, and user-visible rollback copy approved |
| RG20 | Final verdict recorded | Manager | GO or NO-GO with commit, evidence pack, exceptions, owners, and expiry; UI/UX acceptance and QA verification recorded separately |

Current score: **0/20 must-pass items closed; verdict NO-GO.** The
denominator 20 changes only by an explicit item-by-item recount with a fresh
manager verdict, never silently. No item passes without merged execution and
QA evidence on the release candidate; text, an open pull request, or green CI
closes nothing. RG1, RG2, RG4, and RG7 are known blockers on merged
evidence. The remaining items cannot pass on the current candidate because
their required execution or remeasurement has not been performed.

## 4. Section readiness matrix

Checks: C1 criteria evidence; C2 screenshots; C3 P0-safe confirmation and
loading; C4 SC9 copy; C5 decision alignment including DD1; C6 keyboard/AT;
C7 RTL/theme/responsive; C8 owner, evidence, and rollback readiness.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | partial | fail | fail | fail | partial | partial | partial | partial |
| Agents | partial | fail | fail | fail | partial | partial | partial | partial |
| Topologies | partial | fail | fail | fail | partial | partial | partial | partial |
| Tunnels | partial | fail | fail | fail | partial | partial | partial | partial |
| Cores | partial | fail | fail | fail | partial | partial | partial | partial |
| Benchmark | partial | fail | fail | fail | partial | partial | partial | partial |

**Matrix tally: 0 pass / 30 partial / 18 fail of 48.** Screenshots, P0 safety,
and SC9 fail in every section. Agents remain partial on C5 because DD1 is a
decision and the agent detail drawer is not merged evidence yet; the agents
row cannot pass until the agent detail drawer submatrices pass with the real
defined shot.

## 5. Evidence pack

The release record must contain, for the exact release-candidate commit:

- the 59-criterion score sheet and the scorer for each criterion;
- the 109-image manifest with seed, frozen clock, viewport, language, theme,
  state, file hash, and baseline-promotion record;
- pilot, keyboard, AT, RTL/theme, forced-colors, zoom, and responsive records
  naming tool, version, profile, operator, date, and result;
- grep and test output proving one `setBtnLoading`, safe confirmation focus,
  69 consumed SC9 `state.*` keys plus `badge.*`/`form.*` from the same
  registry, `tuNoVitals`, and no parallel state-copy system;
- Backend evidence for timestamps, stale limits, error codes, idempotency,
  retention, and any rollback or undo semantics shown in the UI;
- the exception register, including expired exceptions marked expired;
- rollback rehearsal evidence and the previous-version identifier;
- separate UI/UX acceptance, QA verification, and manager verdict entries.

Evidence from a different commit, an open pull request, a local-only build, or
a screenshot taken before a gate-closing fix does not close an item.

## 6. Freeze, stop, and rollback

Once a release candidate is named, new features and copy changes stop. A
gate-closing fix creates a new candidate and reopens every evidence item it
could affect. Work stops and the verdict returns to NO-GO if a P0 reappears,
a secret or raw Backend error reaches a user surface, data is shown as zero
when missing, a destructive action can execute from initial focus, or the
screenshot set cannot be reproduced from its manifest.

Rollback is a release feature, not an improvisation. The operator must know
the previous version, whether data written by the candidate remains readable,
which user-visible state changes after rollback, and who may order it. The
manager orders rollback; DevOps executes; QA verifies; UI/UX owns the
user-visible wording. No rollback, undo, retention, or recovery capability may
be promised in the UI without Backend evidence.

## 7. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RR1 | Close both P0 defects and prove them with keyboard and contract evidence | Frontend #1 |
| RR2 | Wire SC9 exactly: 69 `state.*` keys plus `badge.*`/`form.*` namespaces, `tuNoVitals`, proved dead-key removal | Frontend #1/#2 |
| RR3 | Implement the DD1 inline-end agent detail drawer and take its defined real shot | Frontend #1 |
| RR4 | Resolve seed and blocked shots, then execute 109/109 screenshots | Backend + DevOps + QA |
| RR5 | Remeasure the 59 criteria and close or except every fail | UI/UX + QA |
| RR6 | Execute pilot, keyboard, AT, RTL/theme, forced-colors, zoom, and responsive records | QA |
| RR7 | Publish Backend timestamp, error, idempotency, retention, and rollback contracts used by the UI | Backend |
| RR8 | Rehearse rollback and record data compatibility | DevOps + QA |
| RR9 | Freeze the candidate and assemble the section 5 evidence pack | Manager + all owners |
| RR10 | Record separate UI/UX acceptance, QA verification, and manager GO/NO-GO | UI/UX + QA + Manager |

## 8. References

- [visual-review-delta-3.md](./visual-review-delta-3.md)
- [screenshot-run-preparation.md](./screenshot-run-preparation.md)
- [frontend-pilot-acceptance.md](./frontend-pilot-acceptance.md)
- [keyboard-focus-audit.md](./keyboard-focus-audit.md)
- [six-section-rtl-theme-review.md](./six-section-rtl-theme-review.md)
- [state-copy-fa-en.md](./state-copy-fa-en.md)
- [agents-design-spec.md](./agents-design-spec.md)
- [open-design-decisions.md](./open-design-decisions.md)

Screenshots remain **0/109**. No section is accepted, no compliance is
claimed, and no sign-off has been given.
