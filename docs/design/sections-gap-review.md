# Quantum Panel — Five-Section Gap Review (Phase 1)

Comparison of agents, topologies, tunnels, cores and benchmark on
`dev` against [`phase1-acceptance.md`](./phase1-acceptance.md)
checklists §4.1–§4.5 (shared rules §1/§2/§3.4/§3.5). Companion to
[`dashboard-gap-review.md`](./dashboard-gap-review.md); dashboard
gaps G1–G18 there are not repeated. Docs only; no code or token
change in this PR. Ownership: UI/UX owns this gap list and final
visual acceptance; Frontend #1 owns implementation.

## Method and evidence base

- Audited `internal/panel/meshtabs.js` (agents `#tab-magt`, tunnels
  `#tab-mtun`, injected `.mtb-*` styles), `topology.js`,
  `index.html` (topology/cores/benchmark sections), `app.js`
  (cores/benchmark render), `enterprise.css`, `quantum-mesh.css`
  by targeted grep with file:line references; no file read end
  to end. Grounded in [`ui-audit.md`](./ui-audit.md) §2/§3.
- UI files are identical between local clone and upstream `dev`
  at `63538ec`: `git diff ed54b43 origin/dev` touches only docs,
  so line refs hold on current `dev`.
- Priority: **P0** blocks Phase 1 acceptance, **P1** must fix in
  the skeleton implementation, **P2** polish/consistency. Each
  gap: checklist ref → evidence → required change → acceptance
  test. Absence from this list is not a pass for unlisted items.
- Cross-cutting, already tracked in dashboard review and applying
  to all five sections: sky-blue tokens not landed (G1), button
  disabled/loading (G9), table header alignment (G10), form
  ARIA (G11), RTL `<bdi>` gaps (G13), modal drift (G15).

## Agents (§4.1)

### A1. P0 — Two "Add agent" flows, two modal systems

- Checklist: §4.1 one list surface, one §2.4 modal/wizard.
- Evidence: `.ent-modal` add-agent in `index.html:3643` area vs
  `.mtb-modal` wizard `meshtabs.js:2425` (steps
  `meshtabs.js:2429-2433`), different fields/labels/footer order
  (audit §2.3). `.mtb-modal` is 520px/16px radius/own blur
  (`meshtabs.js:525-529`); `app.js:12464` re-overrides width.
- Required: one §2.4 modal/wizard, one name per language; delete
  the other flow; edit/delete/update on same modal + §2.5 form.
- Acceptance: grep shows one add-agent entry point; screenshots
  of wizard steps FA/EN, dark/light (§4.6).

### A2. P1 — `.mtb-*` dialect: table, filter dropdown, pager, badges

- Checklist: §4.1 `.ent-tbl`, §2.6 filter, §2.1 pager buttons.
- Evidence: 519 `.mtb-` references in `meshtabs.js`; filter is
  `.mtb-cdd` custom dropdown (`meshtabs.js:1227-1235`), pager is
  `.mtb-pager2` (`meshtabs.js:2875`), meta/badge text 11–11.5px
  (`meshtabs.js:573`, `meshtabs.js:663`) below 12px minimum;
  hex fallbacks `#94a3b8` ×14, `#38bdf8` ×9 in injected styles.
- Required: promote patterns into shared §2.2/§2.6/§2.1 or map
  1:1 onto them; no `.mtb-cdd` dialect; ≥12px everywhere; token
  colors only, no dark-only hex fallbacks.
- Acceptance: grep `.mtb-cdd` = 0, font-size <12px = 0 in agents
  CSS; pager disabled ends unfocusable (keyboard test).

### A3. P1 — No stacked-card table mode; names/keys overflow risk

- Checklist: §4.1 responsive ≤640px `data-label`, RTL truncation.
- Evidence: no `data-label` anywhere in `meshtabs.js` (grep = 0);
  only narrow rule is `.mtb-key` max-width 150px at ≤640px
  (`meshtabs.js:543`); filter row scrolls horizontally instead
  of wrapping (`enterprise.css:1799`).
- Required: stacked mode with `data-label` every cell (§3.5),
  filter bar wraps, long names ellipsis, CTA reachable at 375px
  with no horizontal scroll.
- Acceptance: 375px FA/EN screenshots, populated + filtered.

### A4. P2 — Validation is toast/disabled-Next, not inline §2.5

- Checklist: §4.1 inline validation, submit loading, no
  double-submit; destructive confirm names the agent.
- Evidence: wizard uses disabled Next + focus-jump
  (`meshtabs.js:2577-2634` per audit §2.5), errors via
  `mtbToast`; no field-level `aria-invalid`/describedby pattern.
- Required: §2.5 label+control+hint/error per field; submit
  loading state; danger confirm includes agent name.
- Acceptance: invalid-submit screenshot shows inline errors,
  focus moves to first error; double-click submits once.

## Topologies (§4.2)

### T1. P0 — Graph area scrolls horizontally; no min-height contract

- Checklist: §4.2 graph min-height 240/180px, no h-scroll 375px.
- Evidence: `.topo-map-scroll { overflow-x:auto; direction:ltr }`
  (`enterprise.css:1359`); no graph min-height rule found in
  `index.html`/`enterprise.css` grep; node/link colors are
  section classes (`.topo-cable`, `.topo-port`,
  `topology.js:751-797`), not `--sc1`/`--sc2`/status tokens.
- Required: graph block at final min-height in all states,
  token colors, selected ring `--ac`, legend dot+label, controls
  §2.1 with names; flags remain the only hex exemption
  (`topology.js:343-357`).
- Acceptance: 1440/375px graph screenshots dark/light; grep hex
  in topology.js outside flag artwork = 0.

### T2. P1 — Hero stats and detail header are section components

- Checklist: §4.2 §2.3 stat anatomy, one H1 24px, badge dot+text.
- Evidence: `.topo-hero` markup `index.html:1679-1686` with own
  title classes; stats via `.mtb-agstatbig`
  (`meshtabs.js:1251`, `meshtabs.js:2299`), gap 10px/18px
  off-grid (`meshtabs.js:578`); card titles 14/16/18px across
  sections (audit §2.7).
- Required: shared KPI/stat component, equal row heights, one
  H1, status badge from shared mapping, §2.1 header actions.
- Acceptance: detail screenshot 1440/768/375; stats 2×2 at 768.

### T3. P1 — Wizard selectable cards are a third implementation

- Checklist: §4.2 one stepper, selected = border+check+pressed.
- Evidence: `.tu-cards`/`.tu-pick-ok` (`topology.js:1064-1112`,
  `topology.js:2656-2702`; style `meshtabs.js:650-651`) vs
  benchmark `.pbw-card.on` and agents `.mtb-agent-card.on`
  (audit §2.3); country picker is `.topo-dd-*` dialect
  (`topology.js:477-498`).
- Required: shared selectable-card + stepper (same as §4.5);
  Next disabled with visible reason; Back/Next labels stable.
- Acceptance: wizard step screenshots; keyboard-only completion;
  selected state distinguishable without color.

### T4. P1 — Error is a page banner, not per-card with Retry

- Checklist: §4.2 per-card error, failed graph never blanks page.
- Evidence: `#topologyError` `.xr-err` banner
  (`index.html:1677`, `topology.js:265-289`); list empty/loading
  do use `.ent-empty`/`skel(2)` (`topology.js:1486-1493`) but
  detail/graph failure has no per-card Retry pattern.
- Required: list/detail/graph errors per card with Retry; other
  cards stay usable; empty detail sub-list keeps header+stats.
- Acceptance: forced-failure screenshots per card; Retry refetch.

## Tunnels (§4.3)

### U1. P0 — Two tunnels list surfaces still ship

- Checklist: §4.3 exactly one list, the table surface.
- Evidence: runtime table tab `#tab-mtun` (`meshtabs.js:550-554`)
  plus legacy div list in topology tab: `#tunnelsListCard` with
  div header row (`index.html:1775-1795` area, `role="rowgroup"`
  div list), own "New Tunnel" `.u-btn-30` (`index.html:1780`)
  vs full-height primary elsewhere (`meshtabs.js:1323`).
- Required: retire or align legacy list in implementation; one
  row-action pattern, one detail header, one create entry.
- Acceptance: grep legacy list ids = 0 or aligned to `.ent-tbl`;
  one create CTA per surface, same height.

### U2. P1 — `.mtb-tun-tbl` overrides and 11px badges

- Checklist: §4.3 `.ent-tbl` no overrides, tabular numerals,
  badge dot+text, §2.1 row actions, no `.mtb-act`.
- Evidence: override block `meshtabs.js:581-601` (padding token
  swap, centered headers, 13px action icons
  `meshtabs.js:597`, badge 11.5px→11px
  `meshtabs.js:598-601`); numeric RTL special-cased instead of
  logical properties (audit §2.10).
- Required: shared table metrics; ≥12px; logical alignment;
  icon actions named in active language, 32px/≥44px coarse.
- Acceptance: table screenshots FA/EN; grep `.mtb-tun-tbl`
  overrides = 0; touch-target check coarse pointer.

### U3. P1 — Pending/empty/zero look alike; action error handling

- Checklist: §4.3 empty vs filtered-empty, per-card error+Retry,
  failed action returns row to prior state, skeleton rows.
- Evidence: `.mtb-pending { opacity:.55 }` (`meshtabs.js:541`)
  for not-yet-loaded cells; legacy list has only an
  "empty/hint slot" comment (`index.html:1795`); table empty is
  a plain row (audit §2.9). Error card helper exists
  (`meshtabs.js:1263`) but is not the tunnels-list pattern.
- Required: distinct empty/filtered-empty/error/loading per
  §2.2; per-row spinner without layout shift; inline action
  error, never stuck spinner.
- Acceptance: state screenshots (empty, filtered, error,
  loading, failed start/stop) one theme/language (§4.6).

### U4. P2 — Disabled actions hidden or no-op instead of reasoned

- Checklist: §4.3 disabled with tooltip/hint reason.
- Evidence: row actions in overflow popover
  (`meshtabs.js:1371-1372`); no disabled-with-reason pattern in
  tunnels grep; state-unavailable actions follow section logic.
- Required: unavailable action visible, disabled, reason in
  hint/tooltip in active language.
- Acceptance: stopped-tunnel row screenshot shows disabled stop
  with reason; keyboard focus skips it.

## Cores (§4.4)

### C1. P1 — `.eng-*` card/button/skeleton dialect

- Checklist: §4.4 shared card shell, §2.1 buttons, `.ent-skel`.
- Evidence: `.eng-card` (`app.js:13632`), `.eng-act`/`.pri`
  (`app.js:13620-13622`), bespoke `.eng-skel-*`
  (`app.js:13561`, `enterprise.css:2020-2022`), card padding
  12px vs `--sp-4` (audit §2.8); second card dialect
  `.mtb-eng-card` padding 12px (`app.js:12342-12346`).
- Required: one shared card, §2.1 variants only, `.ent-skel`
  at final height, grid 3/2/1 columns equal heights.
- Acceptance: grid screenshots 1440/768/375; grep `.eng-act`
  = 0; no reflow when data lands.

### C2. P1 — Four-state badge mapping not one shared mapping

- Checklist: §4.4 active/installed/stopped/not-installed badge
  dot+text, filter chips §2.6 selected `--ac`.
- Evidence: state rendering split between card action logic
  (`app.js:13620-13622`: Unavailable/Update/Manage) and
  `.mtb-eng-state` (`app.js:12346`); no single status-mapping
  table in code (audit §3 cores); gold/purple can read as
  status in cores (audit §2.6).
- Required: one mapping, four states distinguishable without
  color; chips selected by `--ac` border/text (§1).
- Acceptance: screenshot with all four states + chip row,
  dark/light; grayscale check still distinguishable.

### C3. P1 — Artifact/checker sub-lists are table-like divs

- Checklist: §4.4 §2.2 table or shared rows; checker pass/fail
  badge + plain-language failing check, no raw codes in title.
- Evidence: `.art-skel-row` div rows (`app.js:14342`,
  `app.js:15018`); artifact/checker errors are inline
  `.eng-act` Retry blocks, not `.ent-empty.ent-error`
  (audit §2.9); search is bare input in `.eng-search`
  (`index.html:2089`, `enterprise.css:1953-1956`).
- Required: shared table/rows with header metrics, stacked
  `data-label` ≤640px; checker not-run empty with Run CTA
  distinct from all-passed; search = §2.6 pattern.
- Acceptance: artifact + checker screenshots incl. not-run,
  failed check, load error with Retry.

### C4. P2 — Install/update loading and double-install guard visual

- Checklist: §4.4 loading with progress text, disabled while
  running, unavailable disabled with visible reason.
- Evidence: disabled exists for no-release
  (`app.js:13620`, title tooltip only); no §2.1 loading/progress
  pattern in cores grep; reason is `title` attribute, not
  visible hint text.
- Required: §2.1 loading + progress text; visible reason;
  failed install returns card to prior state with per-card error.
- Acceptance: installing + failed-install screenshots; double
  click installs once.

## Benchmark (§4.5)

### B1. P0 — Results rows have no explicit unmeasured state; h-scroll

- Checklist: §4.5 measured/unmeasured/pending/error rows,
  unmeasured not ranked, no fake zero; stacked ≤640px.
- Evidence: "Unmeasured methods are not ranked" is copy only
  (`app.js:1005`); no `unmeasured` row state in code (grep = 0);
  results table scrolls horizontally (audit §3 benchmark);
  poll errors are inline `.pbw-pollerr` spans
  (`app.js:10184-10186`, `enterprise.css:2512`).
- Required: explicit row states with badge dot+text for
  non-measured; best = badge+label; stacked `data-label`
  results, no horizontal scroll at 375px.
- Acceptance: results screenshot with all four row states;
  375px stacked screenshot; unmeasured shows no rank/zero.

### B2. P1 — `.pbw-*` duplicates stepper/cards/hints/progress

- Checklist: §4.5 shared stepper/selectable-card (§4.2 rules),
  token progress, phase named in text, consent ≥12px `--mu`.
- Evidence: `.pbw-steps` scrolls horizontally
  (`enterprise.css:2421`, `app.js:9794`); `.pbw-card`
  (`app.js:9990-9992`) third selectable-card; `.pbw-hint`
  12.5px (`enterprise.css:2504`) used for status, help and
  unavailable-measurement (`app.js:9935`, `app.js:10075`).
- Required: shared stepper/cards; `--ac` on `--s2` progress
  with tabular % and phase text; cancel §2.1; consent body
  text, never fine print.
- Acceptance: wizard + running screenshots; stepper fits
  375px without scroll; cancel disabled only in flight.

### B3. P1 — Empty/history states hide instead of empty pattern

- Checklist: §4.5 no-history empty + run CTA; pre-run results
  empty pattern; run/poll error inline + Retry, partial kept.
- Evidence: `.ent-empty-sm` only inside wizard steps
  (`app.js:9997`, `app.js:10052` area); history card hidden
  when empty (audit §2.9); unavailable measurement is a hint
  line (`app.js:9935`), not an error/empty state with next step.
- Required: empty patterns with CTA; partial results labeled
  partial and kept visible on error.
- Acceptance: no-history, pre-run, failed-run-with-partial
  screenshots.

### B4. P2 — Summary labels and RTL stepper mirroring unverified

- Checklist: §4.5 summary restates choices with same labels;
  §3.4 stepper/card/footer mirror; `<bdi>` rates/latencies.
- Evidence: summary built from step state (`app.js:9810-9814`
  counts/methods line); no `<bdi>` in benchmark render grep;
  `.pbw-steps` physical overflow scroll (`enterprise.css:2421`)
  risks RTL order/scroll mismatch.
- Required: same labels per language in summary; logical
  mirroring; tabular `<bdi>` numerals; ellipsis at 375px.
- Acceptance: summary screenshots FA/EN; RTL stepper order
  matches step sequence.

## Already satisfied (verified in code, no gap)

- Agents: skeleton `skel(3)` (`meshtabs.js:2281`), error card
  with Retry helper (`meshtabs.js:443-450`), empty hero with
  Add CTA (`meshtabs.js:2808`), `aria-pressed` filter chips
  (`meshtabs.js:2031`), `<bdi dir="ltr">` numeric cells
  (`meshtabs.js:899-904`).
- Topologies: list filtered-empty `.ent-empty` with guidance
  (`topology.js:1486`), skeleton row (`topology.js:1488`),
  flag hex is artwork (`topology.js:343-357`), cable/node
  keyboard focusable with labels (`topology.js:751`).
- Tunnels: error/empty helpers exist (`meshtabs.js:433`,
  `meshtabs.js:1263`), pager present (`meshtabs.js:1382-1395`),
  `<bdi>` endpoints (`meshtabs.js:904`).
- Cores: disabled no-release action (`app.js:13620`), skeleton
  cards exist (`app.js:13561`), search focus border `--ac`
  (`enterprise.css:1956`).
- Benchmark: selectable cards are real buttons with
  `aria-pressed` + disabled (`app.js:9990`, `app.js:10010`),
  empty-step `.ent-empty-sm` (`app.js:9997`), poll errors
  surfaced (`app.js:10184-10186`).
- Shared: focus-visible, reduced-motion, coarse 44px targets,
  Vazirmatn (dashboard review, already-satisfied list).

## Visual-acceptance screenshot plan (§3.6/§4.6)

Plan only — no screenshots are taken or claimed in this PR.
Each implementation PR attaches, per section it touches:
1440px and 375px × dark/light × FA/EN (8 shots) of the section
populated, plus empty, error and loading in one theme/language.
Dashboard follows §3.6 identically. Naming convention:
`<section>-<state>-<width>-<theme>-<lang>.png`, e.g.
`agents-populated-1440-dark-fa.png`,
`tunnels-error-375-light-en.png`. States per section:

| Section | Populated | Empty | Error | Loading | Extra |
|---|---|---|---|---|---|
| dashboard | KPI+chart | no agents/tunnels | API fail per widget | first-load skeleton | chart empty vs error |
| agents | table+filter+pager | no agents; filtered-empty | list fail+Retry | skeleton rows | add wizard steps, delete confirm |
| topologies | list; detail+graph | no topologies; no tunnels in detail | list/detail/graph fail | skeleton rows/stats/graph | wizard steps, selected card |
| tunnels | table | no tunnels; filtered-empty | list fail; failed start/stop | skeleton rows; row spinner | disabled action with reason |
| cores | card grid 4 states | no artifacts; checker not run | load/install fail | card skeletons | installing progress, checker fail |
| benchmark | wizard; results 4 row states | no history; pre-run | run/poll fail, partial kept | progress running | summary FA/EN, consent copy |

Rules: same data fixture across themes/languages; 375px shots
must show no horizontal scroll; any checklist item that cannot
pass is listed in the PR with reason + follow-up (§3.6/§4.6);
silent skips fail acceptance. QA signs off per section against
§4.1–§4.5 plus this plan's file list.

## Suggested implementation order for Frontend #1

1. U1 + A1 surface unification (one tunnels list, one add-agent
   flow) — removes duplicate dialects at the source.
2. B1 + T1 acceptance blockers (row states/stacked results,
   graph min-height/tokens).
3. Shared-component migration A2/T2/T3/C1/C3/B2, then state
   patterns T4/U3/B3/C3, responsive A3/U2, polish A4/U4/C4/B4.
4. Screenshot plan above attached per implementation PR.
