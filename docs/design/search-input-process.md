# Search input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (search-field anatomy, scope
statement, clear affordance, result-count presentation, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a query the operator types to narrow a list, a table, a log, or
a catalogue is labelled, scoped, cleared, matched, counted, and
reported, in FA/RTL and EN/LTR, both themes, forced-colors,
narrow width, and zoom. It changes no searchable field, no
matching rule, and no endpoint, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[search, filter and toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md),
[empty and error state](empty-error-state-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Search anatomy, scope text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Search component, matching pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Searchable fields, matching, ranking truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a query can match — which fields of which entity, whether
matching is substring, tokenised, or ranked, whether it runs
on the client over the loaded set or on the server over the
whole set, and what a result count means. UI/UX states how
that truth is presented: the scope in words beside the field,
the clear control, the count, and the zero-result state.
Presentation never invents a searchable field, never promises
a match the matcher cannot make, and never lets a placeholder
claim a wider scope than the code searches. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Search surfaces on merged `dev` today

No search component ships. The shared `.quantum-input` skin is
borrowed by every search box, and each surface assembles its
own grammar around it: across the six markup and script files
read there are only eight `type="search"` fields
(`index.html:1693`, `2086`, `2575`; `meshtabs.js:2037`;
`app.js:13401`; `mesh.js:802`, `1175`, `1804`), while the two
busiest list searches — agents and tunnels — are plain inputs
with no `type` at all inside a local `.mtb-search` wrapper
with a decorative magnifier (`meshtabs.js:1327-1329`,
`2823-2825`), the log search is a labelled plain input
(`index.html:2551`), the terminal search is another
(`index.html:3467`), and the command palette is a combobox
(`index.html:3519`). One job, at least five silhouettes, and
`role="search"` or a search landmark appears once in the six
files, so almost no search region is findable as a region.

Scope is stated by placeholder and placeholder only. Every
list search is named by its placeholder repeated into
`aria-label` — "Search agents...", "Search tunnels..."
(`meshtabs.js:133`, `279`) — with no visible label, so the
scope statement vanishes the moment typing starts. Worse, the
one placeholder that names fields overpromises: the topology
field invites "Search topology name, server or IP..."
(`index.html:1693`) while the matcher tests only the topology
name and the two endpoint IPs (`topology.js:1302-1307`), so a
server name the operator was told to try can never match. The
agents and tunnels placeholders name no field at all, and
their matchers are local substring tests over hand-built
strings, so which visible columns are searchable — datacenter,
role, engine, state — is discoverable only by failing. The
log search is the honourable exception: a visible label says
"Search (filters lines)" (`index.html:2551`), stating both
scope and effect, and it is the only search that does.

Clear is three dialects, none of them a labelled control in
the field. Agents and tunnels clear through a 28px `×` button
beside the filter group (`meshtabs.js:1346`, `2829`;
`enterprise.css:2852`), below the 32px fine-pointer and 44px
touch floors, named only by a hover `title` ("All") that
touch and keyboard operators never receive, and it clears the
query and every filter together without saying so. Cores is
the strongest pattern: a real "Clear filters" button in words
(`app.js:13407`, `13431`), but it belongs to the method table,
not to the engine search above it. Everywhere else there is
no clear at all — topology, engines, errors, logs, and the
legacy mesh searches rely on select-all-and-delete, and the
native clear affordance of `type="search"` is neither styled
nor relied on consistently, since the busiest fields are not
`type="search"` in the first place. Escape clears nothing:
no list search handles it, so the one key operators reach for
does nothing, or closes a surrounding surface instead.

Counts and zero results are uneven. The errors filter is the
model: a polite live region states shown-of-total while a
query is active (`index.html:2575`, `app.js:9421`), and the
log search states lines-from-service and showing-count beside
the output (`app.js:4671`). The section lists announce
nothing: agents and tunnels re-render on every keystroke with
focus and caret carefully restored (`meshtabs.js:1430-1443`,
`2887-2897`) — real craft — but no count reaches a live
region, so a screen-reader operator types into silence. Zero
results split three ways: agents and tunnels show an honest
filtered-empty sentence distinct from the true empty
(`meshtabs.js:134`, `280`, `1424`, `2855`), the palette shows
"Nothing matches" as a status (`app.js:9470`), but the log
search shows the same "No log lines / Nothing to show for
this service yet" empty whether the service produced nothing
or the query filtered everything out (`app.js:4670`), telling
the operator the wrong story about their own query. No
zero-result state echoes the query, names the active filters,
or offers the clear action inside the empty itself.

Matching behaviour is local and undeclared. Every list search
is one substring test with `toLowerCase` over a concatenated
string, so a multi-word query can match across a field
boundary, Persian and Arabic letter variants never fold, and
no row shows why it matched — there is no highlight anywhere.
Only the palette tokenises and scores (`app.js:9465`), and
only in English. Timing is equally local: lists filter on
every keystroke with a full re-render and manual caret
restoration, the topology field carries a readonly-until-focus
hack to defeat autofill (`index.html:1693`,
`topology.js:2991-2996`), `enterkeyhint` appears nowhere so
the touch keyboard never names what Enter does, and query
state lives in page memory only, so a refresh or a shared
link silently returns the unfiltered list with no marker that
a narrowing was lost. `forced-colors` appears nowhere in the
ten panel files read, so every search treatment — magnifier,
clear glyph, focus ring — is unproven in that mode.

## 3. The search input contract

One search family with named variants — list search, table
filter, log and output search, catalogue search, and palette
search — built once and consumed by every section. A search
field declares its scope, its clear behaviour, its count, and
its zero-result state; it does not write its own placeholder
grammar, clear glyph, or matching sentence. The variant is a
presentation contract over one Backend-published matcher: the
same list searched two ways on two surfaces is a defect, not
a variant. Every search field is `type="search"` (the palette
keeps its combobox semantics), inside a labelled search
region, so the field, its scope, and its results are findable
as one unit.

Scope is stated in words and stays stated. The field carries
a visible label or, where the toolbar grammar of the merged
search-filter standard places the field label-less, a
persistent scope statement beside it naming the entity and
the searchable fields — "Search agents by name or ID" — in
the single copy system, generated from the declared matcher,
never hand-written wider than the code. The placeholder holds
exactly one job, a short example or the same scope in short
form, and the accessible name states the same scope in the
same words; placeholder and `aria-label` never diverge.
Where matching runs only over the loaded page or window, the
scope says so; where it runs over the whole set, it says
that instead. A scope the matcher cannot honour is a defect
in the text, fixed in the text or in the matcher, never left
as a promise.

Clear is one labelled control with a declared blast radius.
Every search field offers a clear control inside or directly
beside the field, meeting the 32px fine-pointer and 44px
touch floors, named in words for assistive technology —
"Clear search", never a bare `×` with a hover title — visible
exactly while a query or a narrowing is active. Clearing the
query and clearing every filter are two different actions
with two different names; one control never silently does
both. Escape inside the field clears the query first and only
then, on a second press or with an empty query, closes or
leaves the surrounding surface. After clearing, focus stays
in the field, the full list returns, and the count restates
the unfiltered total, so the operator is never dropped into
an unnamed state.

Counts are visible and announced once. While a query or
filter narrows a list, the surface states shown-of-total in
words beside the field — the errors filter is the model —
and announces the same count through one polite live region,
debounced so typing does not stream announcements, without
stealing focus or moving the caret. An unknown total is never
rendered as zero, and a count over a loaded window never
poses as a count over the whole set. The query, the active
filters, and the count agree at all times: a background
refresh re-applies the narrowing to fresh data and restates
the count, never silently widening the list under the
operator.

Zero results tell the truth about the query. Filtered-empty
is a named state distinct from true empty, from loading, and
from error: it echoes the query and the active filters, says
that nothing matches them, and offers the labelled clear
action inside the empty itself. A service that produced
nothing and a query that filtered everything out never share
a sentence. Where the matcher can say why — a field the query
cannot reach, a filter combination that excludes everything —
the empty says that instead of a generic apology. State text
comes from the single copy system in section 7; a search
field is never a second wording for a state.

Matching is declared, uniform, and explainable. One shared
matcher serves every list: per-field matching so a query
never matches across a field boundary, a declared folding
rule for case and for Persian and Arabic letter variants
applied to matching only and never rewriting the displayed
value, and a declared ranking where ranking exists — exact,
prefix, word-prefix, substring — with a stable tiebreak that
respects D4: the agents list keeps its fixed order under a
query unless a manager verdict says otherwise. Where a row
matched on a field the row does not show, the row says so;
highlighting, where used, marks the matched text without
changing its meaning and survives forced-colors. No matching
rule, folding table, or ranking is invented in presentation;
each is Backend-published or it does not ship.

Entry is complete by keyboard, touch, and paste. Typing,
pasting a whole query, and clearing all work without a mouse;
the field keeps focus and caret across re-renders, as agents
and tunnels already prove, and that behaviour is the family
contract, not a per-surface favour. `autocomplete`,
`autocapitalize`, and `spellcheck` are declared off as one
bundle on technical scopes and left honest on name scopes;
`enterkeyhint` names Enter's action, and Enter never submits
a surrounding form from a search field unless the surface
declares it. Query state has a declared lifetime: session
state is labelled as such where the list is shared or
bookmarked, and a narrowing lost to refresh or navigation is
never silent — the surface either restores it or states that
the list is unfiltered. The query is operator text: it is
never written into a toast, a log line, or an analytics
dimension, and a query that looks like a secret is treated as
one.

Geometry and direction are declared, not local. One token
treatment for field, magnifier, scope statement, clear
control, and count in both themes and every accent preset;
the magnifier is decorative and never the only cue that the
field searches; the clear control sits at the inline end and
mirrors correctly in FA/RTL without covering the query text.
The field, its scope, and its count wrap or stack without
hiding the clear control at narrow width, and the surface
never scrolls the page sideways at the acceptance widths
1440, 1024, 768, and 375 or at 200% zoom. State survives in
forced-colors system colours with words, not colour alone:
empty query, active narrowing, zero results, and disabled
search are each readable with colour removed.

## 4. States on the search surface

The five states reach the search field honestly. Empty
distinguishes no query yet, a query with zero matches, and a
list that is truly empty, each with its own copy and its own
next action. Loading of the underlying list reserves the
field's final geometry and keeps the typed query intact; a
search typed during loading applies when data arrives rather
than being discarded. Error in the underlying data keeps the
query and the filters visible and labelled, never collapsing
into a zero-result empty that blames the operator's words. A
stale list behind an active query is labelled with its
Backend timestamp rather than dressed as current, and no
stale threshold is invented. Partial data — some sources
loaded, others failed — states which part the query searched
and which it could not, so a match count is never read as
complete when it is not.

## 5. What this process forbids

- A section-local search box beside the shared family; a
  search field with no `type="search"` and no search region.
- A placeholder claiming fields the matcher cannot search, or
  a scope stated only where typing erases it.
- A bare `×` clear control named by hover title alone, below
  the 32px/44px floors, or silently clearing query and
  filters together under one unnamed glyph.
- A filtered list with no visible or announced count, an
  unknown total rendered as zero, or a window count posing
  as a whole-set count.
- Filtered-empty sharing a sentence with true empty, or a
  zero-result state with no query echo and no clear action.
- A query matching across a field boundary, folding or
  ranking invented in presentation, or a matched row that
  cannot say why it matched.
- A narrowing silently lost to refresh, navigation, or
  background re-render; a query echoed into a toast or log.
- Escape that closes a surface over an uncleared query, or
  Enter submitting a form the operator only meant to search.

## 6. Acceptance evidence

A search change is accepted on evidence, not on one happy
query: every variant proving its stated scope against the
Backend-published matcher, including a query for each named
field and a query for a field the scope excludes; the same
list on two surfaces proving one scope statement, one clear
grammar, and one count from one declaration; boundary
queries — empty, whitespace-only, one character, a pasted
multi-word query, Persian and Arabic variants of the same
name — proving per-field matching and the declared folding;
clear by pointer, by keyboard, and by Escape proving focus
retention, the declared blast radius, and the restated total
at the 32px/44px floors; zero results proving the query echo,
the active filters, and the in-empty clear action, distinct
from true empty and from error; a screen-reader pass proving
one debounced count announcement per settled query with no
focus theft; FA/RTL proving scope, query, clear, and count
unreordered in both scripts; both themes, every accent
preset, and forced-colors with every state readable in words;
and the acceptance widths and 200% zoom with no page sideways
scroll. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Scope statements, clear labels, counts, and zero-result
  sentences are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A search field that opens that drawer
  keeps the query, the count, and the list position intact on
  return; until the drawer lands, the page drill-in is
  recorded debt, and this document claims no drawer exists. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A search surface
  whose destructive confirmation focuses the danger action, or
  whose applying state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so no bulk action is hung off a search result and no
  query reorders the agents list by presentation judgement. No
  stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no result set is aged or expired from
  presentation judgement.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 taken; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned into
one number score. A search change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one search family with named variants,
C3 scope stated in words and honoured by the matcher,
C4 labelled clear control with declared blast radius,
C5 visible and announced shown-of-total count,
C6 truthful zero-result state with query echo and clear,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, scope, clear, count, and
zero-result checks are partial because no search component
ships and the fields today are local dialects — eight
`type="search"` fields beside untyped agents and tunnels
searches, scope carried by placeholder alone and in one case
promising a server name the matcher never tests
(`index.html:1693`, `topology.js:1302-1307`), clear as a 28px
`×` named by hover title that wipes query and filters
together, section lists announcing no count, and the log
search dressing a filtered-out result as a service that
produced nothing — while real strengths exist locally: the
log search's visible scope label, the errors filter's live
shown-of-total count, the cores "Clear filters" button in
words, honest filtered-empty sentences in agents and tunnels,
and focus-and-caret preservation across re-renders, while
both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SIN1 | Manager verdict adopting this search input process | Manager, UI/UX |
| SIN2 | One search family: list, table, log, catalogue, palette | Frontend #1, QA |
| SIN3 | Published searchable fields and matcher per surface | Backend, Frontend #1 |
| SIN4 | Scope statement generated from the declared matcher | Frontend #1, UI/UX |
| SIN5 | Labelled clear control; query and filters cleared apart | Frontend #1, UI/UX |
| SIN6 | Shown-of-total count, visible and announced once | Frontend #2, QA |
| SIN7 | Truthful zero-result state with query echo and clear | Frontend #2, UI/UX |
| SIN8 | Declared folding and ranking; D4 order preserved | Backend, Frontend #2 |
| SIN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SIN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next list, table, log, catalogue, or
search surface change so scope, clear, and count semantics
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
