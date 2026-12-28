# UX metrics dashboard specification

**Owner:** Quantum UI Lead — UI/UX
**Scope:** dashboard, agents, topologies, tunnels, cores, benchmark
**Evidence base:** merged `dev` at `4c782e9` when this specification was
written. Open pull requests receive no credit and cannot supply a metric,
baseline, or threshold until merged and remeasured.

This document specifies how UX quality may be measured and displayed. It does
not claim that UX telemetry exists, does not authorise new collection, and does
not invent a target, alert limit, retention period, sample size, or success
threshold. Operational values already shown by the panel — traffic, uptime,
health, benchmark results, audit entries, and notifications — are product or
system data. They must not be relabelled as evidence that a user task was
easy, successful, accessible, or understood.

## 1. Decision and ownership

The senior manager owns whether measurement is introduced, which questions it
must answer, and any later target or alert verdict. UI/UX owns metric
definitions, presentation, copy, and acceptance. Backend owns event/data
contracts, timestamps, aggregation, retention evidence, and privacy-safe
storage. Frontend #1 owns the shared dashboard shell and its own sections;
Frontend #2 owns adoption in its sections. DevOps owns environment and access
controls. QA verifies definitions against reproducible evidence; QA does not
convert missing data into a pass.

No metric may be added merely because it is easy to count. Every proposed
metric needs a named decision it informs, an exact numerator and denominator,
a source, an owner who can act on it, and a stated failure mode. A vanity
total with no denominator, no time window, and no owner is not a UX metric.

## 2. Current evidence, kept separate

| Evidence | Denominator | Current result | Meaning for this dashboard |
| --- | ---: | --- | --- |
| Visual criteria | 59 | 7 pass / 41 partial / 11 fail | Quality evidence, not user behaviour |
| Screenshot pack | 108 | 0 taken; 94 shootable / 14 blocked | No visual baseline yet |
| Frontend pilot acceptance | 48 | 0 pass | No pilot acceptance yet |
| Keyboard and focus audit | 48 | 11 pass / 32 partial / 5 fail | Code-audit evidence only |
| RTL and theme review | 48 | 12 pass / 35 partial / 1 fail | Review evidence only |
| Fix queue 1 | 28 | 2 closed / 14 partial / 12 open | Delivery inventory, not UX outcome |
| State copy | 62 keys | 0 wired in merged code | Copy gate remains open |
| P0 defects | 2 | 2 open | Blocking safety defects |

These denominators measure different things. They must never be added,
averaged, or converted into one invented UX score or percentage. A future
dashboard may place them side by side only with their own labels, dates,
commit, evidence type, and denominator visible.

### P0 blockers

1. `entConfirm` focuses the danger action when it opens
   (`internal/panel/app.js:260`). Until Cancel receives initial focus and
   Enter cannot execute the destructive action, confirmation-safety metrics
   must show the defect as open rather than infer safety from click counts.
2. `setBtnLoading` is defined twice (`internal/panel/app.js:117` and
   `internal/panel/app.js:1542`), leaving the intended `aria-busy` behaviour
   dead. Loading, duplicate-submit, and recovery metrics cannot pass until
   one contract is merged and observed.

### SC9 copy verdict

There is one copy system only. The approved `state.*` keys and exact FA/EN
text in [state-copy-fa-en.md](./state-copy-fa-en.md) are the single source for
state text. No parallel system, synonymous key, or new hardcoded state text
may be created for metric labels, empty states, stale states, or errors.
Implementation must wire the same 62 keys into code, add `tuNoVitals` with the
approved dashboard copy-pack text, and remove the 29 dead keys only after
proving no consumption, with tests. Frontend #1 and Frontend #2 execute in
their own sections; UI/UX owns text and acceptance.

### DD1 drawer verdict

DD1 option B is approved: D5 is formally amended from dialog-only agent detail
to an inline-end detail drawer, with no separate agent-detail page. Dialogs
remain for confirmation and bounded forms. Frontend #1 owns both the drawer
shell and the agent-detail connection; UI/UX owns text and acceptance; QA
verifies; Frontend #2 owns drawer connection only in its own sections. This
is a recorded decision, not evidence that the drawer or its measurement has
been implemented.

## 3. Metric contract

Every tile, chart, table row, and export must carry the same contract:

| Field | Required rule |
| --- | --- |
| Question | The decision this metric informs, in plain language |
| Definition | Exact event or observation, numerator, denominator, exclusions |
| Source | Merged code, Backend contract, QA record, or named manual review |
| Window | Explicit start/end and timezone; no silent rolling window |
| Freshness | Last successful source timestamp; stale is labelled, never hidden |
| Segment | Section and only approved dimensions; no person-level drill-down by default |
| Missing data | Shown as missing, never as zero; partial data is labelled partial |
| Owner | One accountable owner and the action a change would trigger |
| Evidence | Commit, query/definition version, artifact, and reproducible check |
| Threshold | Empty until manager verdict after a real baseline exists |

A percentage without its numerator and denominator is forbidden. A trend
without a definition-version marker is forbidden when the definition changed.
A comparison between sections is forbidden when their denominators, windows,
or collection coverage differ in a way the display does not disclose.

## 4. Candidate metric families

These are definitions to approve before any collection, not claims that data
exists today:

1. **Task completion:** completed attempts divided by started attempts for a
   named task, with abandonment and Backend failure separated. A click is not
   completion; completion requires the confirmed result state.
2. **Error recovery:** recovered failures divided by recoverable failures,
   separated by mapped error category. Raw Backend text, secrets, identifiers,
   and free-form input must never become metric dimensions.
3. **Confirmation safety:** destructive confirmations cancelled, confirmed,
   and executed, with initial-focus evidence from QA. Counts alone cannot
   prove the P0 is closed.
4. **Loading honesty:** operations reaching a durable terminal result divided
   by started operations, with duplicate-submit and detached/unknown results
   separated. A toast disappearing is not a terminal result.
5. **State coverage:** loading, empty, filtered-empty, error, and partial
   states observed in QA evidence divided by the states required for each
   section. This is an evidence-coverage metric, not user telemetry.
6. **Accessibility evidence:** keyboard, assistive-technology, forced-colors,
   zoom/reflow, touch, RTL, and theme runs passed divided by runs required,
   with tool, version, language, and operator recorded.
7. **Visual evidence:** approved screenshots and reviewed diffs divided by
   the 108-shot denominator, with blocked shots named rather than omitted.
8. **Copy conformance:** consumed approved keys divided by 62, plus counts of
   parallel or hardcoded state strings found by a named check. The target
   state follows SC9; the dashboard must not create a second copy system.
9. **Findability:** successful destination or entity finds divided by started
   finds in a defined QA task or approved aggregate source. Search text itself
   must not be stored as a metric dimension.
10. **Performance experience:** measured first-load and interaction evidence
    on a declared profile. No millisecond target is binding before Backend,
    DevOps, and QA measurement and a manager verdict.

Satisfaction, sentiment, or ease scores may be shown only if a real,
approved instrument collected them. They must not be inferred from clicks,
session length, traffic volume, notification counts, or benchmark rank.

## 5. Privacy and data minimisation

Measurement must collect the least data that can answer the approved
question. By default it excludes names, email addresses, IP addresses,
tokens, passwords, bundles, hostnames that identify a customer, free-form
search text, terminal input/output, audit payloads, and exact entity
identifiers. Aggregation happens as early as Backend evidence permits.

Retention, access, export, deletion, and any person-level or entity-level
drill-down require Backend and DevOps evidence plus a manager verdict; this
specification invents none of them. Small groups must not be displayed in a
way that identifies an operator. A metric that cannot be made privacy-safe is
not collected, however useful it appears.

## 6. Dashboard presentation

The dashboard is a working evidence surface, not a decorative scoreboard:

- Each section has its own panel for dashboard, agents, topologies, tunnels,
  cores, and benchmark; unlike denominators are never blended.
- Every value shows definition, numerator/denominator where applicable,
  window, timezone, freshness, source commit or record, and owner.
- Missing, stale, partial, blocked, and not-collected are distinct states and
  use SC9 copy. Missing is never rendered as `0`, and a real zero is labelled
  as measured zero.
- Charts have an accessible name, a text summary, and an equivalent data
  table with the same buckets. Colour is never the only encoding; status also
  carries text and shape.
- Keyboard and touch inspection reach every value that hover reveals. Focus
  is visible, inspection does not trap focus, and live updates do not move
  focus or repeatedly announce unchanged values.
- FA is RTL with Jalali dates and EN is LTR with Gregorian dates under the
  approved locale rule; technical values are isolated with `<bdi>`. Light,
  dark, forced-colors, reduced-motion, zoom/reflow, and 375px layouts keep
  every denominator and freshness label available without hiding data.
- Export, if later approved, carries the same definitions, window, timezone,
  freshness, denominator, and redaction statement as the screen. No export
  may contain a secret or raw Backend error.

## 7. Section readiness matrix

Checks: C1 named source or evidence; C2 exact definition and denominator;
C3 freshness and stale handling; C4 privacy-safe segmentation; C5 approved
threshold; C6 accessible presentation; C7 accountable action owner; C8
reproducible QA evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | partial | partial | fail | fail | fail | partial | partial | fail |
| Agents | partial | partial | fail | fail | fail | partial | partial | fail |
| Topologies | partial | partial | fail | fail | fail | partial | partial | fail |
| Tunnels | partial | partial | fail | fail | fail | partial | partial | fail |
| Cores | partial | partial | fail | fail | fail | partial | partial | fail |
| Benchmark | partial | partial | fail | fail | fail | partial | partial | fail |

**Matrix tally: 0 pass / 24 partial / 24 fail of 48.** Existing operational
data and design evidence make sources, definitions, presentation patterns,
and owners partially available. No section passes freshness, privacy-safe UX
segmentation, approved threshold, or reproducible UX-metric evidence, because
no UX telemetry contract or baseline is merged evidence today. C5 is fail by
design until a baseline exists and the manager sets a threshold; inventing
one to make the matrix green is forbidden.

## 8. Baseline and threshold rule

The first valid output is a baseline, not a verdict. A baseline record names
the commit, definition version, window, timezone, coverage, exclusions,
missing-data rate, privacy review, and known defects, including both P0s.
Only after that record is reviewed may the manager set a target, alert limit,
or release gate. The threshold record must name its owner, review date,
rollback or stop trigger, and the exact denominator it governs.

If collection coverage changes, a definition changes, or a P0 fix changes the
behaviour being counted, the trend is broken visibly and a new baseline is
required. Backfilling, deleting failed runs, retrying until a favourable
sample appears, or silently excluding a section is forbidden.

## 9. Queue

| ID | Item | Owner |
| --- | --- | --- |
| UM1 | Decide which UX questions, if any, justify collection; reject vanity metrics | Manager + UI/UX |
| UM2 | Publish privacy-safe event/data contracts, timestamps, aggregation, and retention evidence | Backend + DevOps |
| UM3 | Close both P0 defects before safety or loading metrics can pass | Frontend #1 |
| UM4 | Wire SC9 exactly: 62 keys, `tuNoVitals`, proved dead-key removal | Frontend #1/#2 |
| UM5 | Implement DD1 drawer measurement only after the drawer itself is merged | Frontend #1 |
| UM6 | Build one accessible metrics shell with definition, denominator, freshness, and table equivalents | Frontend #1 |
| UM7 | Adopt the shell in owned sections without parallel definitions or copy | Frontend #2 |
| UM8 | Produce the first baseline record with coverage, exclusions, and missing-data rate | QA + UI/UX |
| UM9 | Set targets or alerts only after baseline review; record owner and expiry | Manager |
| UM10 | Re-measure criteria, screenshots, keyboard/AT, RTL/theme, and state coverage on the same commit | QA + UI/UX |

## 10. References

- [dashboard-spec.md](./dashboard-spec.md)
- [visual-review-delta-3.md](./visual-review-delta-3.md)
- [keyboard-focus-audit.md](./keyboard-focus-audit.md)
- [six-section-rtl-theme-review.md](./six-section-rtl-theme-review.md)
- [state-copy-fa-en.md](./state-copy-fa-en.md)
- [agents-design-spec.md](./agents-design-spec.md)
- [open-design-decisions.md](./open-design-decisions.md)

Screenshots remain **0/108**. No UX telemetry, baseline, threshold, section
acceptance, compliance, or sign-off is claimed.
