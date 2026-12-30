# Status and Badge Re-audit (Phase 2)

Owner: Quantum UI Lead — UI/UX. Evidence read on live `dev`
`6bb227d`; open PRs (including #177 spec-vocabulary alignment and the
other re-audits) were treated as pending and given no credit — only
merged `dev` code and merged docs were scored. Contract:
[status-badge-standard.md](status-badge-standard.md) (#139) §3–§9,
§12 migration; vocabulary target also #177 (pending, not merged).
Real screenshots remain **0/109**; no visual sign-off, device, AT, or
forced-colors claim is made here.

## 1. Census (merged code only)

- `.badge` is real and broad: `class="badge` sites app.js 75,
  meshtabs.js 18, topology.js 5, index.html 32; geometry/variants at
  `base.css:18`–`26` match §3.1/§3.2 (6px dot, five variants, token
  tint/text/border). The `ok` dot glow §3.1 removes is still present
  (`base.css:22`), and the hollow `dim` dot §5.1 requires is not:
  `.badge .dot` is filled `currentColor` for every variant
  (`base.css:20`), so shape does not yet separate `dim` from the rest.
- Retired dialects all still ship: `.pill` with `down` variant
  (`quantum-mesh.css:114`–`122`, tabular rule `:295`, link-pill rules
  `:420`,`:429`,`:432`); `.topo-state-pill`
  (`enterprise.css:1319`–`1324`, `st-none` `:1713`, 45% border mixes
  instead of `--*-badge-b`); `.status-indicator`
  (`index.html:173`–`178`, `:792`–`795`, `active` = `--info` blue at
  `:176`); bare `.dot` 8px (`index.html:183`), `.ns-dot` 8px
  (`index.html:799`–`802`), `.eng-art-feed .dot` 7px
  (`enterprise.css:2090`–`2091`), `.ctb-running .dot`
  (`enterprise.css:2694`). Dot sizes remain 6/7/8px, not the single 6px.
- Category still borrows status colour: `badge info` protocol
  (`app.js:1726`), `badge warn` "FRP" (`app.js:1805`), `badge info`
  engine (`app.js:2170`, `:2307`), `u-pill-sky`/`u-pill-violet`
  (`base.css:186`–`187`), one-off `badge-exp/cat/repo/upl` (app.js 4,
  enterprise.css 6 references). §3.4 neutral chips do not exist yet.
- Copy keys §9.3 do not exist: `state.healthy|degraded|down|checking|
  pending|running|completed|stopped|unknown|unmeasured|not_installed|
  outdated|stale_age|revoked|no_tunnels` = 0 matches in app.js,
  meshtabs.js, topology.js, index.html. Section keys remain
  (`meshtabs.js:212`–`213`).
- Raw status still leaks: `topology.js:985` renders `a.status`
  verbatim (`online`/`offline`, `—` fallback) inside a badge;
  benchmark pending falls back to the raw string `s`
  (`app.js:10191`); `UNKNOWN` is hard-coded English (`app.js:8479`).
- Unknown is still warning-yellow in topologies:
  `.topo-state-pill.st-unknown` uses `--wr`
  (`enterprise.css:1324`, class chosen `topology.js:1179`, label
  `topology.js:1181`), violating principle 3 / §3.3 (`dim`). Agents
  do it right: `STATE_KIND` + `dim` fallback (`meshtabs.js:410`–`413`).
- No stale treatment: "stale" still means outdated core version
  (`coresStale` `app.js:12868`, "{n} outdated" `app.js:12971`) or
  filter state (`app.js:13008`–`13012`); no age/stale badge per §6,
  correctly gated on D3/D12 evidence but also no age shown.
- Motion/semantics: status pulses remain multiple (`index.html:511`
  `pulse`, `enterprise.css:2694` `ctbBeat`); `prefers-reduced-motion`
  is absent from quantum-mesh.css and tokens.css (0 matches each;
  enterprise.css 15, index.html 6); `forced-colors` = 0 everywhere.
  `role="status"` exists (app.js 28, index.html 4) but no per-section
  announcement rule is implemented in code.

## 2. Vocabulary vs #139 §4 and pending #177

Merged specs still carry pre-#177 wording, so #177 remains necessary
and uncredited: agents spec maps pending to `--wr`
(`agents-design-spec.md:65`) where §4 requires `info`; tunnels spec
lists healthy/disabled display states (`tunnels-design-spec.md:68`,
`:103`) where §4/#177 retire those display terms; cores/benchmark
spec already separates not-installed (`cores-benchmark-design-spec.md:68`)
but stale/outdated wording predates §6. In code, tunnel words are
`active/degraded/down` (`app.js:1820`), fleet words
`Healthy/Degraded` (`app.js:1099`–`1100`, aggregation
`app.js:9144`–`9164`), agents `online/offline/unknown/revoked`
(`meshtabs.js:212`–`213`) — the §4 one-word-per-section pattern is
mostly present, but `up` still appears as a display-adjacent kind
(`meshtabs.js:410`, `agTunUp` `meshtabs.js:3225`) and checking has no
badge of its own in merged code.

## 3. Matrix — 6 sections × 8 checks = 48

Checks: B1 single `.badge` dialect (§3.3 retired gone); B2 five
variants, token-only (§3.2); B3 §4 vocabulary, one word/section;
B4 text + shape non-colour cue (§5.1, hollow `dim`); B5 category ≠
state (§3.4); B6 unknown neutral + raw fallback (§2.3, §4);
B7 pending/checking/stale/age (§6, D2/D3/D12); B8 semantics, live
region, reduced-motion, forced-colors (§5.2, §8).

| Section | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 | Row |
|---|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | partial | fail | fail | partial | partial | 0/6/2 |
| agents | partial | pass | partial | partial | partial | pass | partial | partial | 2/6/0 |
| topologies | fail | fail | partial | partial | partial | fail | partial | partial | 0/5/3 |
| tunnels | partial | partial | partial | partial | fail | partial | partial | partial | 0/7/1 |
| cores | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| benchmark | partial | partial | partial | partial | fail | partial | partial | partial | 0/7/1 |

**Total: 2 pass / 39 partial / 7 fail of 48.** Dashboard B5/B6 fail
on category colour in tunnel rows (`app.js:1805`) and blue `active`
dot-only indicator (`index.html:173`–`178`); topologies fails B1/B2/B6
on `.topo-state-pill` + yellow unknown; tunnels/benchmark B5 fail on
`badge warn` FRP and coloured protocol pills (`base.css:186`–`187`).
Agents is strongest (central `STATE_KIND`, neutral unknown); no
section passes B1, B4, B7, or B8 — the shell work (§12 step 1) has
not landed.

### 3.1 Agent detail drawer header badge submatrix (manager verdict 2026-12-29)

The status badge in the agent detail drawer header (Online/Offline/
Pending beside the agent name, aggregation, live announcement of a
status change, and stale behaviour inside the agent detail drawer) is
scored separately, denominator **7**, tally **0 pass / 6 partial /
1 fail of 7**, never summed with the main 48 or the migration
denominator 5; no combined total is announced. Badge text comes only
from the SC9 single copy registry under the `badge.*` namespace
(15 keys, separate from the 69 `state.*` keys); no parallel or
synonym text is created, and the stale word is only «کهنه»
(`badge.stale_age`), never «قدیمی» for stale («قدیمی» is the separate
outdated state). Only truly applicable criteria are scored:
B1 single `.badge` dialect partial, B2 five variants/token-only
partial, B3 §4 vocabulary from `badge.*` **fail** (0 wired; merged
`dev` still names the keys in `state.*`), B4 text + shape non-colour
cue partial, B6 unknown neutral + no raw fallback partial,
B7 pending/checking/stale/age partial (stale only «کهنه», limit from
Backend/QA evidence, never invented), B8 semantics/live region/
reduced-motion/forced-colors partial. B5 category ≠ state is
excluded with reason, not scored to fill the matrix: the header shows
entity status only and carries no category chip; category colour is
scored in the main 48. The agents row may not pass until all seven
checks pass with merged Frontend #1 implementation, QA verification
and the real defined agent detail drawer screenshot (0/109, no
sign-off). Fixes ride existing SB1/SB2/SB6/SB7/SB8/SB9; no new queue
denominator is created.

## 4. Migration re-score (#139 §12, denominator 5)

**0 closed / 1 partial / 4 open.** Step 1 (formalise `.badge`:
hollow `dim`, remove glow, stale slot, reduced-motion, forced-colors)
is partial — base component exists, none of the five additions do.
Steps 2–5 (dashboard+agents pilot, topologies+tunnels, cores+
benchmark, delete retired dialects) are open in merged code; pending
PRs were not credited.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| SB1 | Shell: hollow `dim` dot, remove `ok` glow (`base.css:20`–`22`), reduced-motion + forced-colors border in badge shell | Frontend #1 |
| SB2 | Add §9.3 `badge.*` FA+EN keys in the SC9 single registry (separate namespace, never counted in the 69 `state.*`); migrate section keys, no raw fallback (`topology.js:985`, `app.js:10191`, `app.js:8479`) | Frontend #1 |
| SB3 | Topologies: `.topo-state-pill` → `.badge`, unknown yellow → `dim` (`enterprise.css:1324`, `topology.js:1179`) | Frontend #2 |
| SB4 | Category chips neutral: protocol/engine/FRP/version (`app.js:1726`,`:1805`,`:2170`), delete `u-pill-*` and `badge-exp/cat/repo/upl` | Frontend #1/#2 |
| SB5 | Retire `.pill`, `.status-indicator`, bare `.dot`/`.ns-dot`/eng/ctb dots; one 6px dot; dot-only only §5.3 with aria name + legend | Frontend #1/#2 |
| SB6 | Checking `info` badge; pending per D2 (Backend transition, no UI threshold) | Frontend #2 + Backend |
| SB7 | Age shown everywhere values age; stale badge only after D3/D12 Backend/QA limits, never invented | Frontend #2 + Backend/QA |
| SB8 | One pulse (§8), retire extra status animations; per-section polite live region, no poll spam | Frontend #1 |
| SB9 | Merge/apply #177 vocabulary alignment, then grep proof: retired names = 0, `badge.*` keys present both locales in the SC9 single registry | Manager verdict, Frontend #1 |

## 6. QA plan (real tests, not done here)

Screenshot subset from the 109 pack per section × state × FA/EN ×
light/dark at 1440/375, plus greyscale pass (principle 1); contrast
measurement of the five variant pairs both themes recorded in the
adopting PR; screen-reader pass on badge text + live announcements;
forced-colors and 200% zoom; reduced-motion static check. Until
then: screenshots 0/109, no sign-off.

Dependency: none hard; independent docs. Prefer before Frontend
badge migration so SB1/SB3/SB4 are in scope from the start; #177
merge would close only the spec-wording part of B3.
