# Search relevance UX — Quantum UI Lead, UI/UX

Status: design specification and code audit on merged `dev` `4c782e9`.
Open/pending pull requests receive no credit. This document changes no panel
code, invents no entity, field, role or Backend contract, and claims no
browser, device, assistive-technology, screenshot or sign-off execution.
Screenshots remain **0/108**.

Related merged standards:
[search/filter toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md), and
[accessibility](accessibility-standard.md).

## 1. What ships today

Every list search in the six sections is one case-folded substring test
against a hand-built haystack. There is no shared matcher:

- Agents search name + id only (`meshtabs.js:2737-2740`), although the row
  also shows datacenter, linked server, role, arch and topologies. The
  placeholder says only "Search agents..." (`meshtabs.js:133`,
  `meshtabs.js:2825`), so the real scope is undiscoverable.
- Topologies search name + the two endpoint IPs
  (`topology.js:1302-1308`), while the placeholder promises "name, server
  or IP" (`index.html:1693`, `app.js:593`): the server name a user reads
  in the row is not searched. The promise and the matcher disagree.
- Tunnels search key + topology + engine id + both agent names as one
  concatenated string (`meshtabs.js:968-982`). The engine *display* name
  (for example "WireGuard", "sing-box") is not in the haystack, only the
  id; and because fields are joined with spaces, a multi-word query can
  match across a field boundary that no single field contains.
- Cores search display name + engine id (`app.js:12999-13005`) and the
  ctunnel method table searches name/title/family/transport
  (`app.js:13230-13248`). This is the closest scope/placeholder match.
- Dashboard and benchmark have no in-section search at all. The only
  tokenised, scored search in the panel is the command palette:
  whitespace tokens, all must match, word-boundary matches score better
  (`app.js:9460-9470`). It indexes destinations/actions, not entities,
  and its keywords are English only.
- Normalisation does not exist: `String.normalize`, Arabic/Persian letter
  folding, ZWNJ handling and digit folding occur zero times in the six
  panel files. A Persian name typed with Arabic ي/ك, without ZWNJ, with
  Persian digits, or with a diacritic simply does not match. The only
  folding anywhere is `toLowerCase()`.
- Highlighting does not exist: `<mark>` occurs zero times. A matched row
  gives no visual reason why it matched, which is worst exactly where the
  haystack contains fields the row does not show (agent id, tunnel key).
- Zero-result states exist but are title-only: agents
  (`meshtabs.js:134`, `meshtabs.js:2855`), tunnels (`meshtabs.js:280`,
  `meshtabs.js:1424`), topologies (`topology.js:1486`), cores
  (`app.js:13022`), methods (`app.js:13430`, the one with a real
  Clear filters button, `app.js:13407`). None echoes the query, names the
  active filters, or offers clear-search inside the empty state; the
  agents/tunnels clear is an unnamed `×` in the toolbar
  (`meshtabs.js:1346`, `meshtabs.js:2829`).
- Focus/caret preservation is real in agents/tunnels
  (`meshtabs.js:1431-1444`) and the tunnels stats strip shows the
  filtered count (`meshtabs.js:1241-1258`), but no section announces a
  result count to assistive technology.

## 2. One matcher, declared scope

One shared search module, owned by Frontend #1; section adoption by
Frontend #2. Each section declares its searchable fields in one place,
and the placeholder/aria-label is generated from that declaration, so
scope text can never again promise a field the matcher does not read.

Declared scope uses only fields already visible in the row or already in
the shipped haystack; no new data is invented:

| Section | Searchable fields (declared) |
|---|---|
| Dashboard | none in-section; entity search only via palette, §7 |
| Agents | name, id, linked-server name, datacenter, arch, topology names |
| Topologies | name, both endpoint IPs, server names, country, datacenter |
| Tunnels | key, topology, engine display name + id, both agent names |
| Cores | display name, engine id; methods: name, title, family, transport |
| Benchmark | none today; §7 gates adding one |

- Matching is per field, never across a concatenated haystack: a token
  matches a field or it does not, so cross-boundary false positives end.
- Multi-token queries are AND across tokens (the palette contract,
  `app.js:9460-9465`, generalised): every token must match some field,
  token order does not matter, and a quoted phrase is one token.
- Separators `-`, `_`, `/` inside names/ids are token boundaries for
  word-prefix matching; dots inside IPs/versions are not split, so
  `185.10` still finds the address.
- Search stays client-side over already-loaded rows. No server search,
  index or ranking service is invented; if a list ever becomes
  server-paginated, that is a Backend contract change with its own
  verdict, not a silent behaviour change here.

## 3. Persian/Arabic normalisation

Normalisation applies to matching only. Stored and displayed values are
never rewritten, and the query box shows exactly what the user typed.

Fold, on both query and field, before comparison:

- Arabic ي (U+064A) → Persian ی (U+06CC); ك (U+0643) → ک (U+06A9);
  ة (U+0629) → ه; ى (U+0649) → ی; ؤ (U+0624) → و;
  إ/أ/آ (U+0625/U+0623/U+0622) → ا.
- Remove ZWNJ (U+200C), ZWJ (U+200D), tatweel (U+0640) and Arabic
  diacritics (U+064B–U+0652, U+0670) for matching, so a name stored with
  ZWNJ is found typed with a space, without either, or with diacritics.
- Persian digits ۰-۹ and Arabic-Indic digits ٠-٩ fold to ASCII 0-9, so
  a port, IP or version typed on a Persian keyboard matches.
- Unicode NFC first, then case-fold; NBSP and repeated whitespace
  collapse to one space. Latin diacritics fold only in names/keywords,
  never in ids, keys or IPs, where exactness is the point.
- The fold table is one tested function with a fixture per rule
  (FA and EN), owned by Frontend #1 with UI/UX acceptance; a rule is
  added only with a fixture, never ad hoc per section.

## 4. Relevance order, within D1/D4

- Where reordering is allowed, rank is: exact field match, then field
  prefix, then word prefix, then substring; name/title fields outweigh
  id/key fields, which outweigh secondary fields. Ties keep the
  section's existing deterministic order, so results never shuffle
  between keystrokes or polls.
- **Agents keep D4**: fixed order, no sorting. Search filters and
  highlights; it does not reorder agents unless a manager verdict
  explicitly supersedes D4 for search results. This spec does not.
- D1 stands: no bulk selection is introduced by search, and no
  "select all matching" affordance appears.
- Rank is never shown as a score or percentage. The user sees order and
  highlight, not an invented relevance number.

## 5. Highlighting

- Matched text is wrapped in `<mark>` in the visible cell, mapped back
  from normalised offsets to the original string, so a folded match
  (Arabic ي typed, Persian ی stored) highlights the stored characters.
- Escaping happens before marking; user text can never inject markup
  through a query or a name. Highlighting never changes the accessible
  name of a row action, and `<mark>` carries no `aria-label`.
- Mark style is token-based, readable in both themes, not colour-only
  (weight/underline in addition to background), and uses system colours
  under `forced-colors`. Truncated/ellipsised cells highlight only what
  is visible; the full value stays available as today.
- If the match is only in a non-visible field (agent id, tunnel key),
  the row shows a quiet "matched: id" hint instead of pretending the
  visible name matched. No row matches without a visible reason.

## 6. Zero-result and result-count contract

- Zero-result is distinct from genuinely-empty, loading and error in
  every section (the tunnels/cores distinction at `meshtabs.js:1424`
  and `app.js:13022` is the floor, not the ceiling). It states the
  query (escaped, in `<bdi>`), lists active filters by name, and offers
  two distinct actions where both apply: Clear search and Clear all
  filters. The toolbar clear gets a real accessible name, not `×` with
  a `title`.
- No "did you mean" suggestion is invented. The one permitted recovery
  hint is factual: if the query matches after normalisation-folding of
  a *broader* rule than §3, nothing is suggested; spelling correction
  needs real data and a verdict.
- A visible result count ("N of M") sits with the toolbar whenever a
  query or filter is active, and the same count is announced through a
  polite live region when typing settles, not on every keystroke and
  not on poll re-renders. Focus and caret stay in the search box across
  re-renders in every section, as agents/tunnels already do.
- Clearing search returns to page 1 with the full list and focus back
  in the search box; the query survives section-internal re-renders and
  polling, and is never silently dropped.

## 7. Dashboard, benchmark and the palette

- No search box is added to dashboard or benchmark by this spec. If
  entity search is wanted there, it goes through the command palette
  index (agents/topologies/tunnels/cores by name) under a manager
  verdict, reusing the same matcher, normalisation and highlight rules,
  with FA keywords beside the English ones.
- Palette zero-result (`app.js:9470`) adopts §6: echo the query, keep
  the input focused, and never run a dangerous action from search.
  The P0 `entConfirm` danger-focus defect (`app.js:260`) gates any
  destructive palette command, as already specified.

## 8. Copy system (SC9) and gates

One copy system only, per the SC9 verdict: the approved `state.*` keys
and exact FA/EN text of #77 are the single source for state text; no
parallel system, synonymous key or new hardcoded text may be created.
Implementation wires the same 62 keys into code, adds `tuNoVitals` with
the approved #200 text, and removes the 29 dead keys only after proof
of no consumption, with tests. Search placeholders, zero-result text and
result-count text are new strings only through that system, with exact
FA/EN pairs owned by UI/UX; the parallel `agNoMatch`/`tuNoMatch` pairs
and the English literals at `topology.js:1486` and `app.js:13022`
migrate into it. Frontend #1 executes its sections, Frontend #2 its
own; UI/UX owns text and acceptance.

Both P0s gate acceptance: `entConfirm` initial focus on the danger
button (`app.js:260`) and the shadowed `setBtnLoading`
(`app.js:117` vs `app.js:1542`, `aria-busy` dead). No search work
claims sign-off while either stands.

## 9. Matrix (6 sections × 8 checks = 48)

Checks: C1 declared scope matches matcher · C2 multi-token AND ·
C3 Persian/Arabic normalisation · C4 relevance order within D1/D4 ·
C5 safe highlight with visible reason · C6 zero-result distinct, query
echo, clear actions · C7 visible + announced count, focus kept ·
C8 SC9 single copy system.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | partial | partial | fail | partial | fail | partial | partial | fail |
| Agents | partial | partial | fail | partial | fail | partial | partial | fail |
| Topologies | partial | partial | fail | partial | fail | partial | partial | fail |
| Tunnels | partial | partial | fail | partial | fail | partial | partial | fail |
| Cores | pass | partial | fail | partial | fail | partial | partial | fail |
| Benchmark | fail | fail | fail | fail | fail | partial | fail | fail |

**Tally: 1 pass / 25 partial / 22 fail of 48.** Normalisation (C3),
highlight (C5) and SC9 copy (C8) fail in all six sections; dashboard
partials are the command palette's, not an in-section search.

## 10. Queue

| ID | Work | Owner |
|---|---|---|
| SR1 | Shared matcher + declared-scope registry; placeholder generated from scope | Frontend #1 |
| SR2 | Normalisation fold table (§3) with FA/EN fixtures | Frontend #1, UI/UX acceptance |
| SR3 | Per-field multi-token AND; end cross-boundary matches | Frontend #1/#2 |
| SR4 | Relevance tiers + stable tiebreak; agents stay D4 without verdict | Frontend #2, manager verdict for agents |
| SR5 | `<mark>` highlight with offset mapping, escaping, forced-colors | Frontend #1 |
| SR6 | "Matched: field" hint for non-visible-field matches | Frontend #2 |
| SR7 | Zero-result contract: query echo, named filters, clear search vs clear all | Frontend #1/#2 |
| SR8 | Visible N-of-M count + settled live-region announcement; focus/caret everywhere | Frontend #1/#2, QA |
| SR9 | Palette entity index + FA keywords, only under manager verdict | Manager verdict, Frontend #1 |
| SR10 | SC9 copy migration for all search strings; P0 gates; QA matrix re-run | UI/UX text, Frontend #1/#2, QA |

Screenshots remain **0/108**; no sign-off, compliance or execution is
claimed. Acceptance is a re-run of the §9 matrix on merged code plus
the §3 fixtures, not this document.
