# State copy and i18n re-audit — Quantum UI Lead, UI/UX

Owner: Quantum UI Lead — UI/UX. Status: re-audit only; this document
changes no code and claims no implementation. Evidence base: live
`dev` `18da5ad` (merged code only; open PRs are pending and earn no
credit). Real screenshots: **0/109**; no visual sign-off is claimed.

Contracts re-measured: state copy FA/EN (#77,
[`state-copy-fa-en.md`](./state-copy-fa-en.md)), six-section RTL/theme
review (#184, [`six-section-rtl-theme-review.md`](./six-section-rtl-theme-review.md)),
dashboard copy pack (#200,
[`i18n-copy-pack-dashboard.md`](./i18n-copy-pack-dashboard.md)), with
the empty/error presentation contract in
[`empty-error-state-standard.md`](./empty-error-state-standard.md)
(#154) and status vocabulary in
[`status-badge-standard.md`](./status-badge-standard.md) (#139/#177).

## 1. How copy actually ships today (three systems)

1. **Keyed EN dictionary + FA phrase map** (`app.js`): `I18N.en`
   (`internal/panel/app.js:584`) holds **777** keys; `tr()`/`tv()`
   (`app.js:1330`, `app.js:1356`) resolve a key to English, then
   `faText()` (`app.js:1364`) translates by exact phrase, then by
   known phrases inside the string, against `window.FA_TEXT`
   (`internal/panel/i18n-fa.js:3`, ~3,890 phrase entries). A DOM
   MutationObserver pass (`app.js:1421`) translates everything else
   that reaches the page. Unknown text stays English; a sentence
   still mostly English is deliberately left whole (`app.js:1383`).
2. **Bilingual pair dictionary** (`meshtabs.js`): `TXT[k] = [fa, en]`
   (`internal/panel/meshtabs.js:59`), `L(k)` at `meshtabs.js:343`
   falls back to `[k, k]` — a missing key renders the raw key name
   in **both** languages.
3. **Hardcoded English + phrase pass**: static markup text and JS
   string literals (e.g. `tr('', 'No agents enrolled yet')`,
   `app.js:3130`) depend entirely on system 1's phrase map.

None of the three is the #77 contract: **0 of the 62 `state.*` keys**
defined in #77 appear anywhere in shipped code (scripted search over
`app.js`, `meshtabs.js`, `index.html`, `i18n-fa.js`, `topology.js`).

## 2. Measured key health (scripted, live `dev` `18da5ad`)

| Surface | Denominator | Result |
|---|---|---|
| `I18N.en` keys | 777 | 5 EN values lack an exact FA phrase (below) |
| `data-i18n` in `index.html` | 316 occ / 276 unique | **29 dead** unique keys (no dictionary entry) |
| `data-i18n-aria` | 39 occ / 21 unique | 1 dead (`Notifications`) |
| `data-i18n-ph` | 9 occ / 9 unique | 0 dead |
| `tr('key')` calls in `app.js` | 167 occ / 141 unique | 4 static keys missing (`cl_load_err`, `cl_role_hub`, `cl_role_spoke`, `doc_unset`, plus dynamic prefixes) |
| `L()/Lf()` calls in `meshtabs.js` | 502 occ / 313 unique | **1 missing: `tuNoVitals`** (`meshtabs.js:1756`) |
| `TXT` dictionary | 382 unique keys | 72 keys never referenced by a static `L()` call |
| #77 `state.*` keys in code | 62 | **0 present** |
| #200 decided strings applied | 11 | 0 fully applied, 1 partial, 10 open |

Dead `data-i18n` keys (29, unchanged from #184): `Activate`,
`Deactivate`, `Delete`, `Edit`, `Notifications`, `active`,
`badge_plan`, `bench_hist_d`, `bench_hist_t`, `dash_trf_total`,
`fw_apply_hint`, `fw_hint`, `fw_title`, `nav_firewall`,
`nav_netopt`, `netopt_apply_hint`, `netopt_hint`, `netopt_status`,
`netopt_title`, `ops_agent`, `ops_detect`, `ops_fw_plan`,
`ops_fw_teardown`, `ops_no_plan`, `ops_no_rollback`, `ops_ports`,
`planned_badge`, `topology_stat_total`, `upd_install_specific`.
A dead key is not blank — `applyTranslations` skips it
(`app.js:1333`) and the English markup fallback renders, with FA
left to the phrase pass — but the key is a lie in the markup and
breaks the moment the fallback text changes.

The 5 EN values with no exact FA phrase: `Xray` (`nav_xray`),
`GRE + FRP` (`setup_eng_frp`), `Backhaul` (`setup_eng_bh`) — proper
nouns, acceptable untranslated — and two real gaps:
`x038` "No benchmark metrics yet. Click \"Run Carrier Benchmark\"."
(`app.js:1174`, benchmark empty state) and `carrier_switch_confirm`
(`app.js:1229`, a `{id}` template the phrase pass cannot match
whole). Re-measured by exact-phrase match against `FA_TEXT`; #184
reported 36/777 by its count, so phrase coverage has improved, but
the two state/confirm strings above still ship English-only in FA
except for any substring the phrase pass catches.

`tuNoVitals` is still the sole missing `L()` key (#184 fail,
#200 §6 exact bilingual text supplied): tunnels detail renders the
literal text `tuNoVitals` to users in both languages
(`meshtabs.js:1756`, fallback `[k, k]` at `meshtabs.js:343`).

## 3. Matrix — 6 sections × 8 checks = 48

Checks: (1) empty copy keyed, verbatim #77 FA/EN; (2) error copy +
shared Retry, no raw backend text; (3) loading/pending copy, no
fake percentage/zero; (4) disabled copy with visible reason;
(5) no dead/missing keys in section; (6) FA coverage, no raw key or
English-only state string; (7) numerals/date/unit + `<bdi>` for
technical values (Q4); (8) decided labels/vocabulary applied
(Q2/Q5/Q6 dashboard, #139/#177 elsewhere).

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Row |
|---|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | fail | fail | partial | partial | fail | 0/5/3 |
| agents | partial | partial | partial | partial | partial | pass | partial | partial | 1/7/0 |
| topologies | partial | partial | partial | fail | partial | fail | partial | partial | 0/6/2 |
| tunnels | partial | partial | partial | partial | fail | fail | partial | partial | 0/6/2 |
| cores | partial | partial | partial | partial | partial | partial | partial | partial | 0/8/0 |
| benchmark | partial | partial | partial | fail | fail | partial | partial | partial | 0/6/2 |

**Total: 1 pass / 38 partial / 9 fail of 48.** No section passes
check 1: state copy everywhere is ad-hoc literals or legacy keys
(`state_error_title` `app.js:1195`, `empty_bench_title`
`app.js:1198`, `tr('', …)` literals), never the #77 strings.

Evidence highlights, by section:

- **dashboard** — dead keys `dash_trf_total` (`index.html:1607`)
  and `active` (`index.html:1633`) still ship; Q2/Q5/Q6 labels from
  #200 are not applied ("Total agent traffic", "Active
  connections" `index.html:1640`, "Uptime" `index.html:1604` still
  render). Live badge is unkeyed markup (`index.html:1651`) though
  `rs_live`/`rs_paused` exist (`app.js:1117`) — the 1 partial of
  #200's 11. `<bdi>` is used for values (`index.html:1610` etc.)
  but there is no global numeral/date helper (Q4/R14 open).
- **agents** — strongest: `TXT` pairs give real FA/EN for state
  strings (`agNoEng`, `agNoTopo`, `st_unknown` `meshtabs.js:212`),
  hence the sole pass (check 6). Still not #77 copy, and 72 `TXT`
  keys are unreferenced dead weight.
- **topologies** — hardcoded strings in topology markup/JS remain
  the FA weak spot (#184: ~65); state copy rides the phrase pass.
- **tunnels** — `tuNoVitals` raw key (check 5/6 fail) is the only
  user-visible raw-key defect in the panel; fix text already
  supplied in #200.
- **cores** — uniform partial: `.eng-empty` dialect
  (`app.js` ×3) beside `.ent-empty` (×37), copy ad-hoc.
- **benchmark** — dead `bench_hist_t`/`bench_hist_d` keys, `x038`
  empty string without exact FA, disabled reason not the #77 copy.

Cross-cutting: error copy still exposes raw backend text in places
(`toastErr(…, e.message)` e.g. `app.js:5868`; `stateError` takes a
caller message, `app.js:109`), violating #77's rule and #154.
Pending copy exists (`setBtnLoading` shadowed, `app.js:117` vs
`app.js:1542`, so the aria-busy path still never runs).

## 4. Acceptance re-score

| Contract | Denominator | Closed | Partial | Open |
|---|---|---|---|---|
| #77 sign-off (wire keys; FA/EN screenshots match) | 2 | 0 | 0 | 2 |
| `state.*` keys wired (62 #77 + 7 approved shared) | 69 | 0 | 0 | 69 |
| #184 i18n fails (tuNoVitals; dead keys; FA gaps) | 3 | 0 | 1 | 2 |
| #200 decided strings | 11 | 0 | 1 | 10 |

## 5. Fix queue (owners; QA verifies only)

| ID | Fix | Owner |
|---|---|---|
| SC1 | Add `tuNoVitals` with the approved #200 §6 text (text owned by UI/UX); add a missing-key test so `L()` fallback can never ship raw | Frontend #2 (tunnels section); UI/UX owns text; QA verifies |
| SC2 | Wire all 69 `state.*` keys (62 #77 + 7 approved shared, §7) with their exact FA/EN text (shared keys once) in all six sections; delete ad-hoc duplicates | Frontend #1 + #2 (own sections) |
| SC3 | Remove the 29 dead `data-i18n` + 1 dead aria keys only after proof of no use, with a test; CI grep gate | Frontend #1 + #2 (own sections) |
| SC4 | Apply #200 Q2/Q5/Q6 dashboard labels + keyed Live/Paused + range accessible names | Frontend #2 |
| SC5 | FA phrases for `x038` and `carrier_switch_confirm` (template-aware), or key them properly | Frontend #2 |
| SC6 | Stop raw backend text in error copy (`feedback.*`/`state.*` mapping, #154) | Frontend #1 + Backend |
| SC7 | Prune 72 unreferenced `TXT` keys or document dynamic use; same for missing `tr()` keys | Frontend #2 |
| SC8 | Global numeral/date/unit helper + `<bdi>` audit (Q4/R14), FA Jalali / EN Gregorian explicit locale | Frontend #1 |
| SC9 | **Decided 2026-12-28 (manager verdict, §7): one copy system only** — the #77 `state.*` keys with their exact FA/EN text are the single source for state copy; no parallel system, no synonym key, no new hardcoded state text. Disposition 2026-12-29 (§7): badge keys in the same registry under `badge.*`; 7 shared keys approved into the same registry, denominator 62 → 69 (§7) | Frontend #1 + #2 (own sections); UI/UX owns text + acceptance |

## 6. QA plan (real execution, not claimed here)

FA-RTL and EN-LTR screenshots per section × state (empty/error/
loading/pending/disabled) matched verbatim against #77; grep gates
for dead/missing keys in CI; raw-key scan of rendered DOM in both
languages; numeral/date/bidi cases from #200 §4 on device. Until
then: screenshots **0/109**, no sign-off.

## 7. Manager verdict on SC9 (2026-12-28)

Recorded verbatim in substance from the senior manager's verdict of
2026-12-28: **there is only one copy system.** The approved #77
`state.*` keys and that document's exact FA/EN text are the single
source for state copy. No parallel system, no synonym key and no
new hardcoded state text may be created.

Implementation must therefore:

1. wire the same 62 #77 keys into the code (SC2);
2. add `tuNoVitals` with the approved #200 text (SC1);
3. remove the 29 dead keys only after proof of no use, with a test
   (SC3).

### Disposition (manager verdict, 2026-12-29)

Option 2 with the single-copy-system constraint:

1. **Badge keys.** The 15 badge label keys required by the
   status/badge standard leave the `state.*` namespace and sit in the
   same single copy registry under a separate `badge.*` namespace
   (`badge.healthy` … `badge.no_tunnels`). No parallel system is
   created and the 62-key denominator is unchanged.
2. **Shared keys.** The 7 shared keys proposed by the empty/error
   standard were not added in parallel; after mapping and the
   non-synonym proof below, the manager approved all 7 into the same
   registry on 2026-12-29 (denominator 62 → 69):

   | Approved key | Exact FA / EN (approved 2026-12-29) | Existing equivalent | Disposition |
   |---|---|---|---|
   | `state.shared.no_results.title` | نتیجه‌ای پیدا نشد / No results found | none — section empty titles say "No X yet", a different state (never created vs filtered out) | **approved into registry** |
   | `state.shared.no_results.description` | جستجو یا فیلترها را تغییر دهید تا موارد بیشتری ببینید. / Try a different search or clear the filters to see more. | none | **approved into registry** |
   | `state.shared.clear_filters` | پاک‌کردن فیلترها / Clear filters | none — shared actions are only `retry` / `add_agent` | **approved into registry** |
   | `state.shared.offline.title` | اتصال برقرار نیست / You're offline | none — section error titles name a section load failure, not panel-unreachable | **approved into registry** |
   | `state.shared.offline.description` | پنل در دسترس نیست — اتصال را بررسی کنید و دوباره تلاش کنید. / The panel is unreachable — check your connection and retry. | none | **approved into registry** |
   | `state.shared.partial.title` | بخشی از داده‌ها بارگیری نشد / Some data could not be loaded | none — error titles say the whole section failed | **approved into registry** |
   | `state.shared.partial.description` | موارد نمایش‌داده‌شده ممکن است کامل یا به‌روز نباشند. / What's shown may be incomplete or out of date. | partial only: `state.dashboard.error.description` covers stale values for dashboard alone | **approved into registry** |

   Non-synonym proof: each gap names a state or action no #77 key
   names (filtered-out vs never-created; clear-filters action;
   panel-unreachable vs section failure; partial load vs total
   failure), so reusing an existing key would mislabel the state.
   **Approval (manager verdict, 2026-12-29): all 7 keys are approved
   into the same single copy registry with the exact texts above
   (one spelling correction: «جستجو» in the no-results description);
   the explicit denominator is now 62 → 69.** Implementation remains
   0/69 wired, plus `tuNoVitals`; no hardcoded substitute ships and
   no pass is declared until real wiring + QA verification. The
   synonym-retention clause for legacy titles stays removed.
3. **Dead keys.** Removal only after proof of no consumption + a
   test; the condition is now referenced explicitly in the i18n copy
   pack and dashboard spec.
4. **`tuNoVitals`.** Text owned by UI/UX (#200 wording); execution
   Frontend #1/#2 in their own sections (tunnels: Frontend #2); QA
   verifies.
5. **Form keys (manager verdict, 2026-12-29).** The 16 `form.*` keys
   of the form standard stay, like `badge.*`, a separate namespace in
   this same single copy registry. Their denominator is **16**,
   independent of and never counted inside the 69 `state.*` keys;
   implementation is **0/16 wired**. No parallel or synonym copy;
   UI/UX owns text and acceptance, Frontend #1/#2 wire their own
   sections, QA verifies. Drawer form acceptance is the separate
   DF1–DF8 submatrix in #251 §6 (denominator 8, never summed with
   the form 48).

The verdict is recorded in the SC1–SC9 queue above and returned to
the owners: execution belongs to Frontend #1 for their sections and
Frontend #2 for their sections; UI/UX (Quantum UI Lead — UI/UX)
remains owner of the text and of acceptance. Quality first, speed
second; all 10 team rules stand. This verdict is a decision, not
implementation: until the wiring ships and is re-measured, the
tallies in §2–§4 stand unchanged and screenshots remain **0/109**
with no sign-off.

## 8. Dependency / order

No hard dependency. Independent; preferably before Frontend state-
widget migration so SC1–SC4 are in scope from the start. SC9 is
decided (§7), so Frontend builds against the single #77 system
from the start; no further verdict is needed for copy-system
choice.
