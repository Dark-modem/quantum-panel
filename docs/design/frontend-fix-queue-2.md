# Quantum Panel — Frontend Fix Queue 2 (phase 2)

Owner of this document: Quantum UI Lead — UI/UX. Implementers:
Frontend #1 (shared shells, tokens, foundations) and Frontend #2
(section adoption). QA verifies only. This queue replaces
`frontend-fix-queue.md` (#75) as the working list; it does not
re-audit the panel and it claims no new progress.

## Denominator (explicit)

| Source | Count |
|---|---|
| Carried unresolved from #75, re-measured in visual-review-delta-3 (#196, pending): 14 partial + 12 open | 26 |
| New phase-2 standard gaps enumerated below (Q01–Q28), deduplicated against F01–F28 | 28 |
| **Queue 2 denominator** | **54** |

Closed and excluded: F05 and F17 (2 of 28). Criteria behind the
carried items stand at 7 pass / 41 partial / 11 fail of 59,
unchanged in delta-3 (#196, pending); this document does not
re-score them.

Base: `dev` verified live at `4208e0c` (merge of #155) when this
queue was written, updated with delta-3 evidence from #196
(pending, base `97f84ab`): the original 28-item queue now stands
at 2 closed / 14 partial / 12 open. F17 closed (range-aware chart
axis labels) and F24 moved open to partial (legend targets at the
32/44px floor, range segment still 30px). Only merged panel code
was credited in delta-3; no open PR is counted here. That is
deliberate — no invented progress.

Dedupe rule: a Q-item exists only where a phase-2 standard
requires work that no F-item already names. Where a standard
overlaps an F-item, the Q-item is scoped to the remainder and
says so. Standards used: iconography #97, typography/spacing
#102, accessibility #106, component inventory #107, responsive
#109, motion #113, chart/graph #115, form/validation #118, table
#120, modal/dialog #122, navigation shell #132, feedback/toast
#135, status/badge #139, loading/skeleton #146,
search/filter/toolbar #148, empty/error #154. Section specs
#83/#84/#89/#93 and decisions D1–D12 (#95, aligned #150/#151)
bound the work; no new decision, threshold, or capability is
introduced here.

## Carried items (26): F01–F28 minus closed F05 and F17

State is delta-3's (#196, pending); owner is #75's. Wave is queue 2's.

| ID | Item | State (delta-3) | Owner | Wave |
|---|---|---|---|---|
| F01 | Single modal system + inline validation | open | Frontend #1 | 1 |
| F02 | Tunnels single list surface, legacy removed | open | Frontend #2 | 2 |
| F03 | Topology graph contract (height, tokens, pan/zoom) | open | Frontend #2 | 2 |
| F04 | Benchmark four-state + stacked table | open | Frontend #2 | 2 |
| F06 | KPI/chart per-widget error + Retry | partial | Frontend #1 | 2 |
| F07 | Agents shared table/filter/pager, kill `.mtb-*` | open | Frontend #1 | 1 |
| F08 | Tunnels shared table/actions, badge ≥12px | open | Frontend #1 | 1 |
| F09 | Stacked tables `data-label` ≤640px | open | Frontend #1 | 3 |
| F10 | Button disabled/loading §2.1 (`aria-busy` un-shadow) | partial | Frontend #1 | 1 |
| F11 | Chart colours from tokens, no JS hex | partial | Frontend #1 | 1 |
| F12 | KPI breakpoints + uniform anatomy | partial | Frontend #1 | 3 |
| F13 | State honesty everywhere | partial | Frontend #1 | 3 |
| F14 | Topologies hero/wizard/error shared patterns | partial | Frontend #2 | 4 |
| F15 | Cores shared shell/badge/rows | partial | Frontend #2 | 4 |
| F16 | Benchmark wizard on the one wizard pattern | open | Frontend #2 | 4 |
| F18 | Range filter shared pattern + name chain | partial | Frontend #1 | 4 |
| F19 | Shared table alignment contract | partial | Frontend #1 | 3 |
| F20 | Shell literals + heading structure | partial | Frontend #1 | 3 |
| F21 | RTL/bidi/ellipsis audit, five sections remain | partial | Frontend #2 | 4 |
| F22 | Cores grid breakpoints + install guard | open | Frontend #2 | 4 |
| F23 | Tunnels disabled actions with reason | open | Frontend #2 | 5 |
| F24 | Modal/KPI/touch polish (32px floor) | partial | Frontend #1 | 5 |
| F25 | Badge colour discipline (`--gold`/`--sc`) | open | Frontend #1 | 5 |
| F26 | Keyboard pass: trap/Esc/listbox verified | partial | Frontend #1 | 5 |
| F27 | Reduced motion/transparency/contrast | partial | Frontend #1 | 5 |
| F28 | Screenshot sign-off set, first real run | open | Frontend #1 | 6 |

Carried accounting: 14 partial (F06, F10–F15, F18–F21, F24, F26,
F27) + 12 open (F01–F04, F07–F09, F16, F22, F23, F25, F28) = 26.
Owners across the full queue: Frontend #1 32, Frontend #2 14,
shared Frontend #1 + #2 8; 32 + 14 + 8 = 54.

## New phase-2 gaps (28): Q01–Q28

Each Q-item cites its standard; acceptance is that standard's
acceptance line for the touched surfaces, plus the global gates
below. "Remainder of" marks the dedupe boundary against an
F-item.

| ID | Item (standard) | Owner | Wave |
|---|---|---|---|
| Q01 | Draw 10 missing sprite glyphs in-repo (close, check, chevrons, filter, menu, spinner, download/upload, play/stop, eye-off, sort), retire text glyphs (#97 §8) | Frontend #1 | 1 |
| Q02 | Icon size/stroke normalisation 14/16/18/22px, stroke 1.9, `currentColor`, RTL flip set (#97 §2/§7) | Frontend #1 + #2 | 2 |
| Q03 | Typography/spacing CSS sweep: half-pixel and sub-12px sizes and off-grid spacing to tokens (#102 §7 step 1) | Frontend #1 | 1 |
| Q04 | Inline JS style literals (257) to tokens, FA letter-spacing guard, tabular numerals in numeric cells (#102 §7 steps 2–5) | Frontend #1 + #2 | 2 |
| Q05 | A11y shell: skip link, `forced-colors` block, search-focus replacement (#106 §12 step 1; remainder of F27) | Frontend #1 | 1 |
| Q06 | Accessible names: `label[for]` for unlabelled inputs, retire `title=` as name (#106; remainder of F20/F26) | Frontend #2 | 2 |
| Q07 | Table semantics: `scope` col/row, labelled wrapper/caption, header i18n (#120 §2.1; remainder of F19) | Frontend #1 + #2 | 1 |
| Q08 | Single pager component with `aria-current` (#107 §9, #120; remainder of F07) | Frontend #1 | 1 |
| Q09 | Overflow menu role + keyboard behaviour (#107 §10; feeds F23/D9) | Frontend #1 | 1 |
| Q10 | Breakpoint scale 640/1024 in shared CSS, overflow guardrails, `.hide-sm` removal, nowrap audit (#109 §8 steps 1–2; remainder of F03/F04/F09) | Frontend #1 | 1 |
| Q11 | Motion tokens (`--dur-meter`, `--ease-out`, `--ease-pulse`), literal sweep, delete `transition: all` ×6 and duplicate keyframes (#113 §8 steps 1–2) | Frontend #1 | 1 |
| Q12 | Motion surface unification (modal/toast/skeleton single definitions), one status pulse, JS reduced-motion helper (#113 §8 steps 3–5; remainder of F27) | Frontend #1 + #2 | 3 |
| Q13 | Dead canvas chart pair decided (delete or mount), grid/axis/idle colours tokenised (#115 §9 steps 1–2; remainder of F11) | Frontend #1 | 1 |
| Q14 | Chart/graph text alternatives, keyboard/touch tooltip, live-region announcement (#115 §9 steps 4–5) | Frontend #1 + #2 | 2 |
| Q15 | Form contract beyond inline errors: real `<form>`/submit, required marking, error summary + focus-first-error, server-error mapping with no raw text, `form.*` keys FA/EN (#118 §8; remainder of F01) | Frontend #1 + #2 | 2 |
| Q16 | Modal shell safety: danger-confirm tiers with focus on Cancel (fixes `entConfirm` danger-focus), `alertdialog`, `inert`, dirty-form backdrop guard, named widths 520/640/760 (#122 §7 steps 1–2; remainder of F01/F24) | Frontend #1 | 1 |
| Q17 | Navigation single source (one item list for sidebar + drawer, delete injection/cloning/`goTab` wrapper), tab/panel semantics, breadcrumb `aria-current`, drawer trap (#132 §10 steps 1–2) | Frontend #1 | 1 |
| Q18 | Navigation collapse/drawer separation, 640/1024 breakpoints, 40px shell targets, routing feedback + document-title sync (#132 §10 steps 3–6) | Frontend #1 + #2 | 2 |
| Q19 | Toast shell: kinds, queue, dedup, pause on hover/focus, action slot, two live regions; kill `mtbToast` dialect and legacy `#toast` (#135 §8 steps 1–2) | Frontend #1 | 1 |
| Q20 | Feedback raw-text sweep (`e.message`/HTTP strings to mapped copy), banner adoption, partial-success pattern (#135 §8 steps 3–4) | Frontend #2 | 2 |
| Q21 | Badge component formalised (hollow `dim`, no `ok` glow, stale/clock slot, forced-colours border), §4 vocabulary + copy keys, retire `.pill`/`.topo-state-pill`/bare dots (#139 §12; remainder of F15/F25) | Frontend #1 + #2 | 1 |
| Q22 | Loading primitives: single pending helper, region `aria-busy` + skeleton composition, delete duplicate skeletons/spinners, truthful refresh spin (#146 §10 steps 1–2; remainder of F10/F13) | Frontend #1 | 1 |
| Q23 | Loading section adoption at final geometry, progress contract, error/empty/stale exits (#146 §10 step 3) | Frontend #2 | 2 |
| Q24 | Search/filter single shell in stylesheet (retire JS-injected `.mtb-*` toolbar strings), shared search/clear/count, Escape-to-clear (#148 §7 step 1; remainder of F07/F18) | Frontend #1 | 1 |
| Q25 | Search/filter section adoption: labelled clear, filtered count, `type="search"`, chips `aria-pressed`, clear-all/no-match copy (#148 §7 steps 2–5) | Frontend #2 | 2 |
| Q26 | Empty/error unified `stateBlock` helper, dead Retry wired or removed, retire `.eng-empty`, offline/reconnect wiring (#154 §8 steps 1–3; remainder of F13) | Frontend #1 | 1 |
| Q27 | Empty/error section adoption: #77 `state.*` keys wired, hard-coded copy duplicates removed, pilot agents (#154 §8 step 4) | Frontend #2 | 2 |
| Q28 | Component shell contract enforcement: button heights to contract, one card shell, shared-component source decision recorded (#107 §11; remainder of F10/F15) | Frontend #1 | 1 |

New accounting: Q01–Q28 = 28 items, none duplicating an F-item;
overlaps are scoped as remainders above.

## Waves and order

Waves are dependency order, not calendar promises. Within a
wave, Frontend #1 shell work lands before Frontend #2 adoption
of the same surface. Each item is its own small PR to `dev`
unless the senior manager batches otherwise.

| Wave | Contents | Count |
|---|---|---|
| 1 — foundations/shells | F01, F07, F08, F10, F11; Q01, Q03, Q05, Q07, Q08, Q09, Q10, Q11, Q13, Q16, Q17, Q19, Q21, Q22, Q24, Q26, Q28 | 22 |
| 2 — P0 sections + adoption | F02, F03, F04, F06; Q02, Q04, Q06, Q14, Q15, Q18, Q20, Q23, Q25, Q27 | 14 |
| 3 — tables/KPI/states/shell | F09, F12, F13, F19, F20; Q12 | 6 |
| 4 — section completion | F14, F15, F16, F18, F21, F22 | 6 |
| 5 — polish/keyboard | F23, F24, F25, F26, F27 | 5 |
| 6 — sign-off | F28 | 1 |
| **Total** | | **54** |

Order notes: Q16 (danger-focus) and F10/Q22 (pending helper)
are the cheapest safety fixes and go first inside wave 1.
F28 is not only last: its screenshot subset attaches to every
fixing PR from wave 1 on; wave 6 is the complete 108-shot set
and final visual sign-off. Blocked-on-evidence items stay
blocked, not guessed: stale limits (D3/D12, inside F04/Q21),
loading show-delay numbers (#146 §4, inside Q22/Q23), and
tunnel start/stop (D9, inside Q09/F23) need Backend/QA evidence
before numbers or controls ship.

## Acceptance (global gates, every item)

- The owning standard's acceptance line passes on the touched
  surfaces; grep evidence alone never closes an item.
- Screenshot subset per #71/#74 for touched surfaces at
  1440/1024/768/375, FA RTL and EN, dark and light, attached to
  the fixing PR. Until F28's first real run exists (Docker host,
  pinned Playwright container; 0 screenshots today), items are
  "implemented, awaiting visual acceptance", not signed off.
- No page-level horizontal scroll; no data hidden by width;
  touch floor 32px (40px shell targets per Q18).
- Copy from #77 / `form.*` / `feedback.*` keys in both
  languages; no raw backend text rendered.
- Keyboard and focus behaviour verified by QA for interactive
  items (F26 scope); no WCAG claim until #106 §10 tests run.
- An item closes only in a delta re-measurement (delta-4 onward)
  or by QA + UI/UX acceptance recorded against its ID; merge
  alone does not close it.

## Real-test needs (explicit, not done here)

Real screenshots (0/108), keyboard/AT passes, 375px RTL
rendering, touch-target measurement, and badge-discipline
populated shots remain outstanding exactly as delta-3 recorded.
This queue adds no test evidence; it only orders the work.
