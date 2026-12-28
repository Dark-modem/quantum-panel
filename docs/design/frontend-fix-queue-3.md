# Quantum Panel — Frontend Fix Queue 3 (consolidated)

Owner of this document: Quantum UI Lead — UI/UX. Implementers:
Frontend #1 (shared shells, tokens, foundations), Frontend #2
(section adoption), Backend (contracts and evidence), QA (verify
only). Manager holds final verdict and merge order.

## Why this queue exists

Queue 2 ([frontend-fix-queue-2.md](frontend-fix-queue-2.md),
merged, denominator **54** = 26 carried + Q01–Q28, 0 closed at
delta 4) named the work from the standards. The 2026-12-28
re-audits then re-measured live merged code section by section and
each published its own fix queue. Those queues overlap heavily:
the same P0 appears in four of them. Queue 3 deduplicates them
into one working list so no fix is scheduled, reviewed, or counted
twice. It claims no new progress and invents no threshold,
capability, or decision; D1–D12 and dashboard Q1–Q6 still bound
the work.

Evidence base: merged `dev` only. The re-audit PRs below were
**open and pending** when this queue was written; they are cited
as evidence sources, not credited as merged work, and their
tallies must be re-read if a PR changes before merge.

| Re-audit | PR | Queue | Items |
|---|---|---|---:|
| Responsive | #250 | RQ1–RQ10 | 10 |
| Form/validation | #251 | FQ1–FQ12 | 12 |
| Table | #255 | TQ1–TQ8 | 8 |
| Chart/graph | #256 | CG1–CG8 | 8 |
| Navigation | #259 | NQ1–NQ8 | 8 |
| Modal/dialog | #260 | MD1–MD9 (source prefix MQ) | 9 |
| Loading/feedback/empty-error | #262 | LF1–LF10 | 10 |
| Iconography/typography/spacing | #263 | ITQ1–ITQ10 | 10 |
| Status/badge | #264 | SB1–SB9 | 9 |
| Search/filter/toolbar | #266 | SQ1–SQ10 | 10 |
| Motion | #267 | MO1–MO8 (source prefix MQ) | 8 |
| Component contract | #268 | CC1–CC10 | 10 |
| Accessibility | #270 | AQ1–AQ10 | 10 |
| State copy/i18n | #272 | SC1–SC9 | 9 |
| **Source items mapped** | | | **131** |

Note the source prefix collision: modal (#260) and motion (#267)
both used MQ. Here they are MD and MO so every ID is unique.

## Denominator (explicit, no double count)

| Measure | Count |
|---|---:|
| Source re-audit items | 131 |
| Consolidated queue-3 items W01–W26 | **26** |
| Queue-2 items (54) | superseded, not added |
| Closed at publication | 0 of 26 |
| Screenshots taken | 0 of 108 |

Every source ID appears in exactly one W-item's mapping column
(script-verified). Queue 2's 54 items are **not** added on top:
its carried F-items and Q-items describe the same surfaces the
re-audits re-measured, so queue 3 replaces queue 2 as the working
list while queue 2 stays the historical denominator. Criteria
stand at 7 pass / 41 partial / 11 fail of 59 (delta 4, #269
pending); this queue does not re-score them.

## Waves

Waves are dependency order, not calendar promises. Within a wave,
Frontend #1 shell work lands before Frontend #2 adoption. Each
fix PR attaches its grep/DOM evidence and the screenshot subset
for touched surfaces; the full 108-shot set and visual sign-off
close wave 3. No item closes on an open PR, a partial dialect
removal, or an unrun test.

| Wave | Items | Count |
|---|---|---:|
| 0 — P0 safety | W01, W02 | 2 |
| 1 — shells and foundations | W03, W05, W06, W07, W09, W11, W13, W15, W17, W20, W21, W22, W23, W25 | 14 |
| 2 — section adoption | W04, W08, W10, W12, W14, W16, W18, W19 | 8 |
| 3 — accessibility sweep and proof | W24, W26 | 2 |
| **Total** | | **26** |

## Wave 0 — P0 safety (Frontend #1, first)

| ID | Item | Owner | Source IDs |
|---|---|---|---|
| W01 | **P0:** `entConfirm` initial focus danger → Cancel; Enter must never confirm a destructive action by default; verify trap/Escape/return per dialog family | Frontend #1 | MD1, CC1, AQ1 |
| W02 | **P0:** delete shadowed `setBtnLoading`; one definition keeps spinner + `aria-busy` + disable; retire `is-loading` dialect | Frontend #1 | FQ1, LF1, CC2, AQ2 |

## Wave 1 — shells and foundations

| ID | Item | Owner | Source IDs |
|---|---|---|---|
| W03 | One modal shell: one open/close pair owning trap/Escape/backdrop/initial-focus/return/`inert`, widths 520/640/760 only, `alertdialog` + describedby danger API, every dialog named, delete dead `.modal` CSS and z-index token | Frontend #1 | MD2, MD3, MD4, MD5, MD8, CC6 |
| W05 | One toast/banner shell: delete `mtbToast`, legacy fallbacks, `#toasts`, `.tu-downwarn`; durations err/action persist, ok/info 4 s, warn 6 s, pause on hover/focus, max 3 + FIFO + coalescing; `feedback.*` mapping, zero raw backend text | Frontend #1 + Backend codes | LF2, LF3, LF4, SC6 |
| W06 | One skeleton/state system: single composition primitive, region `aria-busy`, first-load geometry, benchmark running state without filler, one empty/error helper, partial/stale banner and offline Retry in all six sections | Frontend #1, #2 adoption | LF5, LF6, LF7, LF8, LF9 |
| W07 | Form primitives: `setFieldError` preserving hint describedby, `form.*` FA/EN keys, error summary + banner with focus rules, real `<form>` per flow with `aria-invalid` and required in text | Frontend #1 | FQ2, FQ3, FQ4, CC7, AQ8 |
| W09 | Table shell and pager: retire wrapper dialects, label scrollable wrappers, `scope="col"`/`scope="row"` on all headers, one pager 10/25/50 with `aria-current="page"` and 32px targets, delete dead sortable CSS (diagnostics sort sole exception, D4) | Frontend #1, #2 adoption | TQ1, TQ2, TQ4, TQ6, TQ8, CC4, AQ6, CC10 |
| W11 | Breakpoint convergence: clusters 700/760/799/800/900/1020/1200 → 640/1024 in CSS, container queries, nav and filter mobile form; grep gate {480, 640, 1024} | Frontend #1, #2 | RQ1, RQ10, NQ5, SQ10 |
| W13 | Navigation shell: one declared nav list renders sidebar + drawer, delete injection/cloning, panel `aria-labelledby`, drawer dialog/trap/`inert`, breadcrumb element with `aria-current`, drawer ignores collapse state, 40px shell targets | Frontend #1 | NQ1, NQ2, NQ3, NQ4 |
| W15 | Filter-bar shell: create the single shell, labelled clear ≥32px with focus return, filtered-of-total `aria-live` count component, Escape-clears-query contract | Frontend #1, #2 adoption | SQ1, SQ3, SQ5, SQ8, CC8 |
| W17 | Badge shell: hollow `dim` dot, remove `ok` glow, one 6px dot, retire `.pill`/`.topo-state-pill`/`.status-indicator`/`u-pill-*`, category chips neutral, one pulse, forced-colors border | Frontend #1, #2 | SB1, SB3, SB4, SB5, SB8, CC9 |
| W20 | Icon system: sprite as single glyph source, retire `ICO_*`/`ST_ICO_*` and text glyphs, four sizes and stroke 1.9 only, decorative svg `aria-hidden` + `focusable="false"` | Frontend #1, #2 | ITQ1, ITQ2, ITQ3, ITQ4 |
| W21 | Type and spacing tokens: CSS and inline literals → tokens, half-pixel/sub-12 first, weights 650/800 retired, off-grid spacing → `--sp-*`, FA letter-spacing guard and tabular numerals, `--fs-display` decision recorded | Frontend #1, #2, UI/UX | ITQ5, ITQ6, ITQ7, ITQ8, ITQ9, ITQ10 |
| W22 | Motion tokens and guards: add missing duration/easing tokens, literal sweep, delete `transition: all` and duplicate keyframes, unify modal/toast/skeleton entry, one status pulse, reduced-motion helper gating rAF and smooth scroll, RTL counterparts | Frontend #1, #2, QA verify | MO1, MO2, MO3, MO4, MO5, MO6, MO7, MO8 |
| W23 | Button and card shells: delete `.btn` family and 28/30px utilities (36/32px only), one card shell with named variants | Frontend #1, #2 adoption | CC3, CC5 |
| W25 | Copy system: add missing `tuNoVitals` pair + missing-key test, wire #77 `state.*` keys, remove 29 dead keys with CI grep gate, apply dashboard Q2/Q5/Q6 labels, FA phrase completion, prune unreferenced keys, numeral/date/unit helper with `<bdi>` audit, manager verdict on one copy system | Frontend #1, #2, manager verdict | SC1, SC2, SC3, SC4, SC5, SC7, SC8, SC9 |

## Wave 2 — section adoption

| ID | Item | Owner | Source IDs |
|---|---|---|---|
| W04 | Modal adoption: agent wizard/edit/update/delete and D5 detail onto the one shell, delete `.mtb-modal` injection, retire `tuModal` as shell, dirty-input discard guard, logical footer/close and close-button names | Frontend #2 | MD6, MD7, MD9 |
| W08 | Form adoption: agents pilot first, then tunnels/topologies/cores wizards, benchmark/dashboard pending states, validation toast sweep to inline/summary/banner, server field-error mapping, label completion, hint pass | Frontend #1 + #2, Backend | FQ5, FQ6, FQ7, FQ8, FQ9, FQ10, FQ11, FQ12 |
| W10 | Table adoption: localise dashboard/cores/benchmark headers, `ent-stack` ≤640px everywhere, tunnels off `data-l`, delete column-hiding and both 620px rules, empty/error/loading table states | Frontend #2, #1 stack | TQ3, TQ5, TQ7 |
| W12 | Responsive sections: no hidden data at any width, tunnels and benchmark stacked cards, agents stack adoption, graph minimum removed with fixed heights, scroll affordances, dashboard KPI wrap rule, cores breakpoint and card identity | Frontend #1, #2 | RQ2, RQ3, RQ4, RQ5, RQ6, RQ7, RQ8, RQ9 |
| W14 | Navigation adoption: 18px/1.9 icons, group headers, translated Refresh, unknown-route and stale-detail info, document title sync, six-section check with screenshot pack | Frontend #1, #2 | NQ6, NQ7, NQ8 |
| W16 | Filter adoption: dropdowns to native select or full listbox contract, clear-all in topologies/cores and ctunnel reset, no-result distinct from empty/error, search input contract, chips `aria-pressed`, dashboard range 32px | Frontend #2 | SQ2, SQ4, SQ6, SQ7, SQ9 |
| W18 | Status semantics: `state.*` keys with no raw fallback, checking `info` badge, pending per D2 with Backend transition, age everywhere and stale only after D3/D12 Backend/QA limits, vocabulary grep proof | Frontend #1, #2, Backend/QA, manager verdict | SB2, SB6, SB7, SB9 |
| W19 | Chart and graph: canvas pair delete-or-revive decision, keyboard/touch inspection with live region, text equivalents and summary, pending/stale/single-point states, tokenised canvas, decorative SVG hygiene, graph label-spacing and stacked contract, logical tooltip positioning | Frontend #1, #2 | CG1, CG2, CG3, CG4, CG5, CG6, CG7, CG8, AQ9 |

AQ9 also names nav/pager `aria-current` and dialog describedby;
those parts close inside W13/W09/W03 respectively and are not
counted again here.

## Wave 3 — accessibility sweep and proof

| ID | Item | Owner | Source IDs |
|---|---|---|---|
| W24 | Accessibility sweep: skip link and heading outline, focus-visible stronger than colour-only, 32px target floor incl. checkbox/radio hit area, label association for remaining inputs, `forced-colors` block and contrast-exception recompute | Frontend #1, #2, UI/UX acceptance | AQ3, AQ4, AQ5, AQ7, AQ10 |
| W26 | Proof: source-contract tests pinning live paths (toast shell, retry wiring, no-raw-text grep, missing-key gate), full 108-shot screenshot run on the seeded fixture, re-measurement of the 59 criteria, UI/UX visual sign-off | QA verify, Frontend #1/#2, UI/UX sign-off | LF10 |

W26 also carries queue 2's F28 (screenshot sign-off set); it is
the same work, counted once. Screenshots stand at **0 of 108**
(94 shootable, 14 blocked) and there is no visual sign-off until
W26 evidence exists.

## Ownership summary

| Owner | Items |
|---|---|
| Frontend #1 lead | W01, W02, W03, W05, W06, W07, W09, W11, W13, W15, W17, W20, W21, W22, W23, W25 (16) |
| Frontend #2 lead | W04, W10, W12, W14, W16 (5) |
| Shared Frontend #1 + #2 | W08, W18, W19, W24 (4) |
| QA verify / UI/UX sign-off | W26 (1) |
| **Total** | **26** |

Backend owns the evidence inside W05 (error codes), W08 (field
mapping), and W18 (D2/D3/D12 transitions and limits); no UI
threshold is invented for pending or stale. Manager verdicts
still open inside this queue: SC9 one copy system (W25) and the
vocabulary application proof (W18). QA verifies only and does
not implement.

## Closing rules

- An item closes only when every mapped source ID's acceptance
  evidence is attached to a merged PR: grep counts at zero where
  the source queue demanded zero, DOM/keyboard checks where it
  demanded interaction, FA-RTL and EN-LTR in light and dark where
  it demanded locale/theme proof.
- Partial dialect removal keeps the item open; the re-audit
  tallies behind this queue (for example form 0/25/23 of 48,
  component 0/44/28 of 72) move only on merged code.
- D1 (no bulk actions) and D4 (no agents sorting) remain in
  force; nothing in this queue adds bulk selection, sorting, a
  new capability, or a new threshold.
- Cleanup at the end of each wave: delete merged task branches
  only, verify by read-back, never delete an active branch.

— Quantum UI Lead, UI/UX
