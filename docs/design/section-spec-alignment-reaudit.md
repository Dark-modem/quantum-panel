# Quantum Panel — Section Spec Alignment Re-audit

Owner: Quantum UI Lead — UI/UX. Evidence: merged `dev` rechecked live at `f662e58`
(2026-12-28; dev moves fast; design docs unchanged since `4c782e9`). Open PRs were checked and treated as
pending with no credit. This audits spec-to-decision alignment only;
it claims no implementation. Real screenshots: **0/108**, no visual
sign-off.

## 1. Matrix — 6 sections × 8 checks = 48: 39 pass / 8 partial / 1 fail

Checks: C1 applicable D1–D12 verdicts recorded correctly; C2 Q1–Q6
(dashboard) / SC9 one-copy-system verdict recorded; C3 #77 `state.*`
keys are the copy source; C4 status vocabulary (#139 §4/§7, #177);
C5 five-state coverage; C6 responsive/accessibility contract;
C7 owners + measurable acceptance; C8 references fresh (no merged
work still cited as pending).

| section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | P | P | P | ~ | P | P | P | F |
| agents | ~ | ~ | P | P | P | P | P | P |
| topologies | P | ~ | P | P | P | P | P | P |
| tunnels | P | ~ | P | P | P | P | P | P |
| cores | P | ~ | P | P | P | P | P | P |
| benchmark | P | ~ | P | P | P | ~ | P | P |

## 2. Evidence

- D1–D12 verdicts all recorded 2026-12-28
  (`open-design-decisions.md:32,61,88,112,132,152,174,194,213,235,256,278`):
  no bulk, Backend pending, stale style not suppression, agents fixed
  order, inline-end detail drawer for agent detail (D5 as amended by
  the DD1 verdict, 2026-12-28; separate detail page removed, dialog
  only for confirmation/limited forms), force-directed graph,
  wizard-only weight, no templates, conditional start/stop, fixed 7d/30d, conditional
  non-ctunnel uninstall, fixed cadence + stale style. No threshold
  invented anywhere.
- Dashboard records D1/D4 scope and Q1–Q6 (`dashboard-spec.md:36,278-309`),
  #77 keys (`:187`), owners (`:311-320`), acceptance denominator 24
  (`:324`). Partial C4: Q3 tunnels wording still awaits Backend
  evidence (`:291-296`). Fail C8: #184/#177 still cited pending
  (`:19-22,228,296`) although both merged; `i18n-copy-pack-dashboard.md:8-15`
  has the same stale pending references.
- Agents: D1/D4/D2 (`agents-design-spec.md:59-62,155,225-237`),
  Pending `info`/Unknown `dim` (`:69`), #77 verbatim (`:145`),
  Frontend #1 implementation, UI/UX acceptance (`:20-21`). Partial
  C1: D5 was amended by the DD1 verdict (2026-12-28) to an
  inline-end detail drawer, but the merged agents spec and
  `open-design-decisions.md` still record dialog-only detail;
  alignment is recorded in pending PRs #309/#310 (not merged, no
  credit). DD1 is a decision, not an implementation claim: drawer
  shell and agent-detail connection are Frontend #1, Frontend #2
  connects drawers only in its own sections, UI/UX owns text and
  acceptance, QA verifies.
- Topologies: D6/D7/D8/D2 (`topologies-design-spec.md:80,122,146,184,269-280`),
  #77 verbatim (`:173`), Frontend #2 (`:21`).
- Tunnels: D1/D2/D3/D9/D10 (`tunnels-design-spec.md:16-18,150,191-196,232`),
  #77 keys (`:217`), Frontend #1 (`:20-21`). Sorting disposition
  (manager verdict, 2026-12-29): no column sorting in any of
  the six sections in the current phase; the tunnels
  Name/Weight/Traffic sorting requirement (`:89-90` on merged
  `dev`) is removed in favour of fixed order, table/toolbar
  standards carry no exception, and `i-sort` is not used.
  Frontend does not implement sorting; a future review needs
  real-need evidence and a fresh verdict.
- Cores + benchmark share one spec: ctunnel always first, no bulk
  (`cores-benchmark-design-spec.md:94-104`), D11/D12 (`:89-90,153-155`),
  benchmark four states, no fake zero/rank
  (`:218-231`), #77 keys (`:180`), Frontend #1 (`:22-23`). Benchmark
  partial C6: spec requires stacked behaviour while merged code still
  ships the 620px table (delta 4); alignment is correct, execution is not.
- SC9 partial everywhere except dashboard Q-log: manager verdict
  2026-12-28 (one copy system; #77 62 keys exact FA/EN sole source;
  no parallel/synonym/hardcoded copy; wire 62 keys, add `tuNoVitals`
  with #200 text, delete 29 dead keys only after proof + test) is
  recorded in pending PR #272, not yet in the six merged specs.
  Specs already point at #77 keys, so no spec contradicts SC9; the
  verdict line itself is owed. Owners: Frontend #1/#2 by section,
  UI/UX owns copy and acceptance.

## 3. Conflicts and fix queue

| ID | Item | Owner |
|---|---|---|
| SA1 | Refresh stale pending references (#177/#184/#188) in dashboard spec + i18n copy pack | UI/UX |
| SA2 | Add SC9 verdict line to all six specs; no new copy system | UI/UX, then Frontend #1/#2 wire keys |
| SA3 | Q3 tunnels wording only after Backend semantics evidence | Backend, then UI/UX |
| SA4 | Benchmark stacked execution vs 620px shipped table | Frontend #1 |
| SA5 | No sorting in any of the six sections in the current phase (manager verdict 2026-12-29); land tunnels-spec fixed-order fix, `i-sort` unused | UI/UX text, Frontend #1/#2, QA verify |
| SA6 | Land DD1 alignment (#309 agents spec, #310 decisions) so merged docs stop recording dialog-only agent detail; no detail page returns | UI/UX text, Frontend #1 drawer, QA verify |

## 4. Acceptance

Re-score after SA1/SA2/SA6 merge and after first Frontend implementation
wave; denominator stays 48. QA verifies D1/D4/SC9 by grep (no bulk,
no agents sort, zero dead/missing copy keys) and the 108-screenshot
matrix. Until then screenshots remain 0/108 and no sign-off is claimed.
