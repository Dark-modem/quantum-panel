# Quantum Panel — Phase 1 P0 Design Decisions

Status: final UI/UX decisions for the four P0 blockers from
[`sections-gap-review.md`](./sections-gap-review.md) (A1, T1, U1,
B1). Normative with [`phase1-acceptance.md`](./phase1-acceptance.md)
(§1 sky-blue tokens, §2 component matrix, §4 checklists) and
[`design-standard.md`](./design-standard.md); evidence in
[`ui-audit.md`](./ui-audit.md) and
[`dashboard-gap-review.md`](./dashboard-gap-review.md). Ownership:
UI/UX owns these decisions and final visual acceptance; Frontend #1
owns implementation. Docs only — this PR changes no code and no
token values. Each decision: chosen option → rationale → required
change → acceptance test. "Remove" means delete the code path, not
hide it behind a flag.

## Decision 1 — One Add-agent flow, one modal system (A1)

### 1. Chosen option

`.ent-modal` (`.ent-modal-ov` + `.ent-modal`, acceptance §2.4) is
the only modal system in the panel. The `.mtb-modal` wizard's
*content* survives — its three steps become pages inside one
`.ent-modal` with the 640px wizard modifier — but the `.mtb-modal`
shell, overlay, close button, form and footer classes are deleted.
Every other `.mtb-modal` user (agent edit/delete, tunnel
weight/delete) migrates to `.ent-modal` in the same implementation
PR; no section keeps a private modal dialect.

The single Add-agent flow, one name per language — EN "Add agent",
FA «افزودن ایجنت» — on the button, dialog title, empty-state CTA
and toast:

| Step | Fields (union of both current flows) | Rules |
|---|---|---|
| 1 Name | Server name, required, `maxlength=120`, placeholder example only | §2.5 label + hint; inline error, never toast-only |
| 2 Role & location | Role selectable cards: Iran (hub) / Foreign (node), radio semantics, border + check + `aria-pressed`; country dropdown (§2.6 pattern, not `.mtb-cdd`) shown only for Foreign; datacenter free text with datalist suggestions, `maxlength=100`, optional | Country/datacenter values carry over from the wizard (`meshtabs.js:2425` area); changing role never clears the name |
| 3 Expiry | Expiry days number input 1–365 plus preset chips 7 / 30 / 90 / 365; default **30** | Chips and input stay in sync; out-of-range is an inline §2.5 error, not a silent clamp |
| Result | Enrollment code, install-and-enroll script, enroll-only command — each readonly mono block with its own Copy secondary button; "shown only once" warning above the code | Replaces both current result screens (`index.html:3643` area, wizard token-out); values in `<bdi dir="ltr">` |

Button order (mirrors in RTL via logical properties, §3.4): footer
end-aligned, ghost first, primary last — Step 1: ghost Cancel,
primary Next. Steps 2–3: ghost Back, primary Next; final step
primary label is "Create code and command" (FA equivalent), not a
second verb. Result step: primary Done only. Next is disabled
until the step is valid **with the reason visible** as §2.5
hint/error text (acceptance §4.1/§4.2 wizard rule); submit shows
§2.1 loading, fields disabled in flight, double-submit impossible;
submit failure = error banner at top of body, values preserved
(§2.4 error state). Stepper: shared pattern, current step `--ac`,
completed step check + label, identical labels across steps.

### 1. Rationale

`.ent-modal` is already the system the acceptance matrix specifies
(§2.4: 520px/640px, `--r-lg`, `--ent-modal-bg`, focus trap/restore)
and the one used ~20 times in `index.html`; `.mtb-modal` is an
injected-style duplicate (520px, own blur/radius, width re-overridden
in `app.js:12464`) that exists only inside `meshtabs.js`. Keeping
the wizard's steps preserves the guided flow and the richer field
set (country, datacenter) that the plain `.ent-modal` form lacks,
while deleting the second shell removes the dialect at the source
instead of restyling it forever. Default expiry 30 days sits
between the two current defaults (7 in `index.html`, 365 in the
wizard): long enough to provision a server, short enough that a
leaked unused code expires; presets cover both old defaults.

### 1. Required change (Frontend #1)

1. Rebuild Add-agent as the 3-step + result flow above inside
   `.ent-modal` (640px modifier); every entry point (agents header,
   empty-state CTA, any dashboard/topology shortcut) opens this
   one dialog.
2. Migrate agent edit/delete and tunnel weight/delete dialogs to
   `.ent-modal` + §2.5 form; destructive confirms name the agent /
   tunnel and use the danger variant.
3. Delete `.mtb-modal-ov/.mtb-modal/.mtb-x/.mtb-form/.mtb-acts`
   styles and markup, the `app.js:12464` width override, and the
   duplicate i18n names; one name per language everywhere.
4. Migration notes: no API or payload change — the union field set
   is what the two flows already send (name, role, country,
   datacenter, expiry); country stays foreign-only; existing
   enrollment codes are unaffected. Land shell migration and flow
   unification in one PR so no intermediate state ships two flows.

### 1. Acceptance test

- Grep: `mtb-modal` = 0, `mtbAgentModal` = 0, one add-agent entry
  point; screenshots of steps 1–3 + result, FA/EN, dark/light,
  1440/375px (§4.6 naming).
- Keyboard-only completion; focus trapped, restored to invoker;
  invalid step shows inline error and focus moves to it.
- Double-click on Create mints one code; expiry default reads 30
  and chips/input stay in sync at 7/30/90/365.

## Decision 2 — Topology graph contract (T1)

### 2. Chosen option

The graph is a fixed-height block, never a horizontally scrolling
strip. `.topo-map-scroll { overflow-x:auto }`
(`enterprise.css:1359`) is removed.

| Viewport | Graph min-height | Layout |
|---|---|---|
| ≥1024px | 240px | Full content width under detail header/stats |
| 768–1023px | 240px | Full width; stats 2×2 above (§4.2) |
| 641–767px | 200px | Single column |
| ≤640px (incl. 375px) | 180px | Single column, no page horizontal scroll |

Height is final in every state (loading skeleton, empty, error,
populated) — no layout shift when data lands. The block may grow
taller with content up to `60dvh`; beyond that the graph pans
internally (below), the page never scrolls sideways.

Colors come only from tokens (acceptance §1; hue 202 once tokens
land, same token names before and after):

| Element | Token |
|---|---|
| Primary nodes / active links | `--sc1` (= `--ac`; dark `#55bbf6`, light `#0a689e`) |
| Secondary nodes / idle links | `--sc2` (`color-mix(in srgb, var(--ac) 38%, var(--mu))`) |
| Healthy / degraded / down status | `--ok` / `--wr` / `--er`, always dot + text in legend and node label |
| Selected node ring | `--ac`, 2px, plus check/label — never color alone |
| Labels | `--tx2` primary, `--mu` secondary, ≥12px |
| Grid / separators | `--ln` |
| Card surface | `--s1` on `--bg` |

Flag artwork (`topology.js:343-357`) stays the only hex exemption.
No section classes (`.topo-cable`, `.topo-port` color rules) carry
color; geometry classes may remain.

Scroll/pan/zoom rules: page has no horizontal scroll at any test
width (§3.1/§3.5). Inside the block (`overflow:hidden`), pan by
drag (pointer) and by keyboard when the graph region is focused
(arrow keys move the viewport, focus ring §2 visible); zoom via
§2.1 icon buttons Zoom in / Zoom out / Fit with accessible names
in the active language, scale clamped 0.5×–2×, Fit restores the
whole topology; Ctrl/⌘+wheel zooms, plain wheel scrolls the page
(never trapped); pinch zooms on touch, one-finger drag pans only
after a movement threshold so page scroll still works at 375px.
Node click/tap selects; keyboard Tab reaches nodes in DOM order
with labels (already true, `topology.js:751` — keep it).

States: loading = skeleton block at final height with legend
skeleton; empty (no tunnels in topology) = `.ent-empty` inside the
graph card with create CTA, header/stats still render; error =
per-card `.ent-empty.ent-error` with Retry inside the graph card,
list/detail cards stay usable, a failed graph never blanks the
page (§4.2). Legend is dot + label in all populated states.

### 2. Rationale

Horizontal scroll hides nodes off-screen with no affordance and
breaks RTL mirroring (`direction:ltr` hack in the current rule);
a min-height contract matches the dashboard chart rule (§3.1:
240/180px) so both data surfaces behave identically. Token colors
make the graph follow theme and the §1 sky-blue decision for free;
status hues stay reserved for status (design-standard §2.6).

### 2. Required change (Frontend #1)

1. Replace `.topo-map-scroll` with the fixed-height block +
   internal pan/zoom above; delete the `direction:ltr` scroll rule.
2. Map every node/link/label color to the token table; delete
   color declarations from `.topo-*` section classes.
3. Add Zoom in / Zoom out / Fit controls (§2.1, named), keyboard
   pan, and the three states at final height.

### 2. Acceptance test

- Screenshots 1440/768/375px, dark/light, FA/EN: graph at contract
  height, no horizontal scrollbar, legend dot + label.
- Grep hex in `topology.js` outside flag artwork = 0; computed
  node/link colors equal the token values in both themes.
- Keyboard-only: focus graph, arrow-pan, Tab to a node, select it;
  forced graph failure shows per-card error + Retry, page intact.

## Decision 3 — One tunnels list surface (U1)

### 3. Chosen option

The runtime table tab `#tab-mtun` (`meshtabs.js:1319` area) is the
only tunnels list. The legacy div list in the topology tab
(`#tunnelsListCard`, `.tnl-head` + `#tunnelsList`,
`index.html:1775-1795`) is **retired and deleted**, not aligned:
the topology detail keeps a tunnel sub-list card that shows the
count and the top rows read-only, with one "View all tunnels"
action that opens `#tab-mtun` filtered to that topology. It has
no create button, no row actions and no second dialect.

The surviving table is `.ent-tbl` in `.ent-tbl-wrap` (§2.2) with
no `.mtb-tun-tbl` overrides. Columns, in order:

| Column | Content | Alignment |
|---|---|---|
| Name | Mono key/name, `<bdi dir="ltr">`, row-open action | Start |
| Topology | Badge-style link to topology detail | Start |
| Path | Local → remote side chips with directional icon (mirrors in RTL) | Start |
| Engine | Engine name + logo chip | Start |
| Weight | Tabular numeral, share % in title/hint | End (`.num`) |
| State | Badge dot + text: healthy / degraded / down / disabled / unknown, shared status mapping | Start |
| Traffic 7d ↓/↑ | Tabular numerals with unit | End (`.num`) |
| Traffic 30d ↓/↑ | Tabular numerals with unit | End (`.num`) |
| Actions | View, Edit weight, Delete icon buttons (§2.1, 32px fine / ≥44px coarse, named in active language) + overflow only if a fourth action is added | End |

Header is 12px/500 `--mu` text (§2.2) — icon-plus-label headers
and centered numeric headers go. Badges ≥12px. One create entry:
primary "New Tunnel" in the tunnels header at full control height
(`--ctl-h`), opening the single §2.4 create modal; the legacy
`.u-btn-30` button dies with its surface. Create/edit/weight/delete
all use `.ent-modal` + §2.5 (Decision 1); delete confirm names the
tunnel, danger variant. Unavailable actions (e.g. stop on a stopped
tunnel, if start/stop join the row) render disabled with the reason
in tooltip/hint — never hidden, never clickable-but-no-op (§4.3).

States per §2.2/§4.3: loading = skeleton rows at final height,
pending cells are skeleton bars (`.mtb-pending` opacity deleted —
pending, zero and missing stay distinct: skeleton / `0` / dim `—`);
empty = `.ent-empty` with create CTA; filtered-empty = distinct
message with Clear filters; list error = per-card error + Retry
(the existing helper pattern, `meshtabs.js:1263`, becomes the list
pattern); failed row action = inline error, row returns to prior
state, per-row spinner never shifts layout. ≤640px stacked card
mode with `data-label` on every cell, status badge and primary
action visible without expanding, no horizontal scroll at 375px.

### 3. Rationale

The table surface already has search/filter/pager, column
semantics and the full column set; the legacy div list duplicates
it with no sort, no column semantics and its own rhythm (audit
§2.1). Aligning the legacy list would keep two surfaces to test
forever; deleting it and linking from topology detail keeps one
list, one create entry and one row-action pattern (§4.3).

### 3. Required change (Frontend #1)

1. Delete `#tunnelsListCard` markup/render and its CSS; topology
   detail sub-list becomes read-only summary + filtered link.
2. Strip `.mtb-tun-tbl` overrides, `.mtb-act` dialect and
   `.mtb-pending`; map columns/actions/states to the table above.
3. Deep-link: "View all tunnels" lands on `#tab-mtun` with the
   topology filter applied and Clear filters visible (§2.6).

### 3. Acceptance test

- Grep: `tunnelsListCard` = 0, `mtb-tun-tbl` = 0, `mtb-act` = 0,
  `mtb-pending` = 0; exactly one New Tunnel CTA in the panel.
- Screenshots: table populated/empty/filtered-empty/error/loading,
  FA/EN, 1440/375px stacked; topology detail summary + filtered
  landing screenshot.
- Failed delete/weight action returns the row to its prior state
  with inline error; disabled action shows its reason.

## Decision 4 — Benchmark unmeasured state + no horizontal scroll (B1)

### 4. Chosen option

Every results row carries an explicit state; state is data, not
copy. Mapping from run status to row state:

| Row state | When | Rank | Metric cells |
|---|---|---|---|
| `measured` | Run finished for this method with values | Rank among measured only; best = badge + "Best" label | Tabular value + unit |
| `unmeasured` | Method not run / skipped / not applicable in this run | No rank, ever | Dim `—`, no fake zero |
| `pending` | Queued or running, result not in yet | No rank | Skeleton bar per cell |
| `error` | Method attempted and failed | No rank | Dim `—` + cause in Note |

Copy (one name per language, same words in table, summary and
history):

| State | EN badge | FA badge | Note copy |
|---|---|---|---|
| measured | Measured | اندازه‌گیری شد | — (values speak) |
| unmeasured | Unmeasured | اندازه‌گیری نشد | EN "Not run in this benchmark — not ranked." FA «در این بنچمارک اجرا نشد — رتبه‌بندی نمی‌شود.» |
| pending | Pending | در انتظار | EN "Waiting for result…" FA «منتظر نتیجه…» |
| error | Failed | ناموفق | Plain cause, no raw codes in the title (§3.3 rule) |

Visuals: non-measured rows show badge dot + text in the Status
column — unmeasured `--mu` dot on `--s2`, pending `--ac` dot with
§2.1 spinner (static under `prefers-reduced-motion`), error `--er`
dot on `--er-soft`; measured rows show values with no badge except
Best (`--ok` dot + label, never color alone). Unmeasured/pending/
error rows sort after measured rows in method order and are
excluded from rank computation and from "best" comparison; the
existing copy "Unmeasured methods are not ranked" (`app.js:1005`)
stays as a caption under the table, now backed by the state model.
Partial results on run/poll error stay visible, labeled partial,
with inline error + Retry/re-run (§4.5); history rows use the same
four states.

Horizontal scroll is removed, not shrunk: delete
`.ent-tbl.bench-results { min-width:620px }`
(`enterprise.css:475`) and apply the shared responsive strategy —
≥1024px full table (Method, Status, Source, Loss, Jitter, RTT,
Goodput, Rank, Note); 641–1023px full table with Note wrapping
and Source truncating with ellipsis, numeric columns tabular and
end-aligned; ≤640px stacked card mode with `data-label` on every
cell (§3.5), Method + Status badge + Rank as the card header line,
metrics as label/value rows. Method names truncate with ellipsis,
rates/latencies render LTR in `<bdi>`; no horizontal scroll at
375px in either language, and the stepper fits 375px without
scrolling (shared stepper, §4.2 rules).

### 4. Rationale

Today "unmeasured" exists only as a sentence (`app.js:1005`) while
rows render `—` for everything non-measured, so unmeasured,
pending, failed and zero are indistinguishable and ranking
correctness is unverifiable visually (sections review B1). An
explicit four-state model makes §4.5 testable from a screenshot.
Stacked mode is the panel-wide ≤640px table rule (§3.5); the 620px
min-width is the last table exempting itself from it.

### 4. Required change (Frontend #1)

1. Add the row-state field/mapping above to results + history
   rendering; rank and best computed over `measured` rows only.
2. Badge + copy per the tables; caption retained; partial-results
   labeling on error.
3. Delete the 620px min-width; stacked `data-label` mode ≤640px;
   stepper fits 375px (no `.pbw-steps` overflow scroll).

### 4. Acceptance test

- Results screenshot with all four row states in one run, FA/EN,
  dark/light: unmeasured shows badge + `—`, no rank, no zero;
  pending shows skeleton cells; error shows cause; best labeled.
- 375px stacked screenshot, both languages: no horizontal
  scrollbar (page or table), every cell labeled.
- Grep: `min-width:620px` / `bench-results` min-width = 0;
  unmeasured row state present in code (grep `unmeasured` > 0).

## Implementation order and sign-off

1. Decision 1 + 3 (surface unification) first — deletes duplicate
   dialects at the source; then Decision 2 + 4 (acceptance
   blockers). Each lands as its own small PR to `dev`.
2. Each implementation PR attaches §4.6 screenshots for the
   sections it touches (1440/375px × dark/light × FA/EN populated,
   plus empty/error/loading in one theme/language) and lists any
   acceptance item that cannot pass with reason + follow-up;
   silent skips fail acceptance.
3. UI/UX final visual review is against this document plus
   `phase1-acceptance.md` §4; QA signs off per section. Merge
   stays with the employer; PRs go only to `dev`.
