# Release readiness UX gate

**Owner:** Quantum UI Lead — UI/UX
**Scope:** dashboard, agents, topologies, tunnels, cores, benchmark
**Evidence base:** merged `dev` at `4c782e9` when this gate was written. Open pull
requests receive no credit and cannot close a gate item until merged and
remeasured.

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
| Screenshot pack | 108 | 0 taken; 94 shootable / 14 blocked | Not met |
| Frontend pilot acceptance | 48 | 0 pass | Not met |
| Keyboard and focus audit | 48 | 11 pass / 32 partial / 5 fail | Not met |
| RTL and theme review | 48 | 12 pass / 35 partial / 1 fail | Not met |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open | Not met |
| State copy | 62 keys | 0 wired in merged code | Not met |
| P0 defects | 2 | 2 open | Blocking |

The denominators measure different things and must not be added together or
converted into a single invented percentage. Queue 2 is superseded as a
working denominator and must not be added to queue 1 or to any consolidated
queue. Pending consolidation, QA-master, seed, and specification documents
are inventory only until merged.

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

There is one copy system only. The approved `state.*` keys and exact FA/EN
text in [state-copy-fa-en.md](./state-copy-fa-en.md) are the single source for
state text. No parallel system, synonymous key, or new hardcoded state text
may be created. Implementation must wire the same 62 keys into code, add
`tuNoVitals` with the approved dashboard copy-pack text, and remove the 29
dead keys only after proving no consumption, with tests. Frontend #1 and
Frontend #2 execute in their own sections; UI/UX owns text and acceptance.

### DD1 drawer verdict

DD1 option B is approved: D5 is formally amended from dialog-only agent detail
to an inline-end detail drawer, with no separate agent-detail page. Dialogs
remain for confirmation and bounded forms. Frontend #1 owns both the drawer
shell and the agent-detail connection; UI/UX owns text and acceptance; QA
verifies; Frontend #2 owns drawer connection only in its own sections. This
is a recorded decision, not evidence that the drawer has been implemented.

## 3. Must-pass gate

| ID | Gate item | Owner | Required evidence |
| --- | --- | --- | --- |
| RG1 | `entConfirm` danger-focus P0 closed | Frontend #1 | Merged fix plus keyboard evidence that Cancel receives initial focus and Enter cannot execute the danger action |
| RG2 | `setBtnLoading` shadow P0 closed | Frontend #1 | One definition, contract tests, and observed `aria-busy` behaviour |
| RG3 | Visual criteria remeasured | UI/UX + QA | All 59 criteria scored on the release candidate; every fail closed or covered by a named non-P0 exception |
| RG4 | Screenshot pack executed | QA + DevOps | 108/108 images from the pinned runner, canonical seed, frozen clock, manifest, and hashes; blocked shots resolved, not omitted |
| RG5 | Visual baseline approved | UI/UX + QA | Baseline promotion record; diffs reviewed; no P0 behaviour frozen as expected |
| RG6 | Pilot acceptance passed | Frontend #1 + QA | 48/48 entry and exit items with the evidence type each item requires |
| RG7 | SC9 copy wired | Frontend #1/#2 | 62/62 approved keys consumed, `tuNoVitals` present, no parallel or synonymous state copy, dead-key removal proved by tests |
| RG8 | DD1 drawer implemented | Frontend #1 | Inline-end agent drawer, no separate detail page, pinned header/footer, focus return to the opening row, Escape behaviour verified |
| RG9 | Keyboard and focus pass | Frontend #1/#2 + QA | Release-candidate keyboard runs for all six sections, including dialog, drawer, table, chart, and graph operation |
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

Current score: **0/20 must-pass items closed.** RG1, RG2, RG4, and RG7 are
known blockers on merged evidence. The remaining items cannot pass on the
current candidate because their required execution or remeasurement has not
been performed.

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
decision and the drawer is not merged evidence yet.

## 5. Evidence pack

The release record must contain, for the exact release-candidate commit:

- the 59-criterion score sheet and the scorer for each criterion;
- the 108-image manifest with seed, frozen clock, viewport, language, theme,
  state, file hash, and baseline-promotion record;
- pilot, keyboard, AT, RTL/theme, forced-colors, zoom, and responsive records
  naming tool, version, profile, operator, date, and result;
- grep and test output proving one `setBtnLoading`, safe confirmation focus,
  62 consumed SC9 keys, `tuNoVitals`, and no parallel state-copy system;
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
| RR2 | Wire SC9 exactly: 62 keys, `tuNoVitals`, proved dead-key removal | Frontend #1/#2 |
| RR3 | Implement the DD1 inline-end agent drawer | Frontend #1 |
| RR4 | Resolve seed and blocked shots, then execute 108/108 screenshots | Backend + DevOps + QA |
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

Screenshots remain **0/108**. No section is accepted, no compliance is
claimed, and no sign-off has been given.
