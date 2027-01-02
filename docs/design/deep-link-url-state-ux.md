# Deep link and URL state UX — Quantum UI Lead, UI/UX

Status: design specification and code audit on merged `dev` `4c782e9`.
Open/pending pull requests receive no credit. This document changes no panel
code, invents no route, field, role or Backend contract, and claims no
browser, device, assistive-technology, screenshot or sign-off execution.
Screenshots remain **0/108**.

Related merged standards:
[navigation shell](navigation-shell-standard.md),
[search/filter toolbar](search-filter-toolbar-standard.md),
[table](table-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[empty/error state](empty-error-state-standard.md).

## 1. What ships today

The panel already has a real hash route, but three writers share it without
one contract:

- `app.js:372-388` listens to `hashchange`, maps `#t=<section>` to a tab,
  and keeps legacy aliases working (`topology` → `tunnel`, `spoof` → its
  core page). `goTab` writes the hash with `history.replaceState`
  (`app.js:447-450`), so a refresh restores the section and, for two
  sections, the open entity: `&topo=` for a topology and `&core=` for a
  core. `bootRestoreTab` (`app.js:452-460`) reads exactly that grammar.
- `meshtabs.js` owns the injected agents/tunnels tabs and writes the same
  grammar with its own fourteen `replaceState` sites: `&ag=` for an agent
  detail (`meshtabs.js:3260`), `&tun=` for a tunnel detail
  (`meshtabs.js:1284`), and list resets that strip the id
  (`meshtabs.js:2799`, `meshtabs.js:1288`). Its boot path
  (`meshtabs.js:4322-4346`) reopens an agent deep link and warms the list
  cache so Back-to-list renders.
- `mesh.js:469-498` is a second, older router with a different grammar
  (`#agent/<id>`, `#topologies/<id>`, a `notfound` page) and the only
  `document.title` updates in the panel. It is not the grammar the six
  sections use; nothing may copy it.

Consequences measured in the code:

1. **No history entries.** `history.pushState` occurs zero times and
   `popstate` zero times in the six panel files. Every navigation is a
   `replaceState`, so the browser Back button leaves the panel (or does
   nothing useful) instead of returning from a detail to its list. The
   `hashchange` handler comment promises back/forward support
   (`app.js:374`), but with no pushed entries there is nothing to go back
   to inside the panel.
2. **Filters, search and page are memory-only.** Tunnels keep
   `tuQuery`/`tuFilters` in module variables (`meshtabs.js:912`), cores
   keep `mFilter` (`meshtabs.js:1910`), agents keep their query/page in
   module state. A refresh, a shared link or a Back navigation silently
   loses the exact filtered view the operator was looking at, and the
   filtered-empty state cannot be reproduced from the URL.
3. **Invalid links fail silently.** An unknown `#t=` value falls through
   to the dashboard with no message; a stale `&topo=` is cleared without
   a word (`topology.js:1282`); a stale `&core=` waits in
   `ctunPendingCore` and simply never opens (`app.js:12836-12838`).
   Malformed percent-encoding reaches `decodeURIComponent` unguarded at
   `app.js:456-457` and `meshtabs.js:843`, which can throw during boot.
4. **No route announcement.** `topTitleSync` (`app.js:309-370`) updates
   the topbar heading and breadcrumb, but `document.title` never changes
   in the six sections, focus is not moved or restored on route change,
   and no live region announces the new section. Scroll position is not
   restored on return to a list (only one in-place re-render keeps it,
   `meshtabs.js:3270-3276`).
5. **Identifiers in the URL are uneven.** Agent id, topology id and core
   name are plain identifiers. The tunnel detail puts `tunnel_key`
   itself in `&tun=` (`meshtabs.js:955`, `meshtabs.js:1284`); whether
   that key is a shareable identifier or a credential-like value is not
   documented anywhere in the UI, and a copied link therefore carries an
   unclassified value. No token, password or session value is written to
   the hash today — that part is correct and must stay correct.
6. **Session expiry keeps the hash.** A 401 shows the login screen in
   place (`app.js:222`, `app.js:14221`) without touching the URL, and
   login re-runs `bootRestoreTab` (`app.js:4427`), so a deep link
   survives re-authentication. This behaviour is right; it is specified
   below so it cannot regress, and the hash must never be copied into a
   login redirect parameter.

## 2. Canonical route grammar

One grammar, one writer module, owned by Frontend #1; section adoption by
Frontend #2. The existing `#t=` grammar is kept — renaming it would break
every saved link for no user benefit.

```text
#t=<section>[&<entity-param>=<id>][&q=<text>][&f.<name>=<value>]…[&p=<page>]
```

- `<section>` is one of the real tab ids. The six sections here are
  `dashboard`, `magt` (agents), `tunnel` (topologies), `mtun` (tunnels),
  `cores`, `benchmark`. Legacy aliases (`topology`, `mtopo`, `spoof`)
  keep resolving and are rewritten to the canonical form with
  `replaceState`, never pushed as a separate history entry.
- Entity params stay as shipped: `ag`, `topo`, `tun`, `core`. Dashboard
  and benchmark have no entity param until a real detail surface exists;
  none is invented here.
- `q` is the section search text; `f.<name>` is one active filter using
  the filter's existing key (for tunnels: `f.topo`, `f.agent`,
  `f.engine`, `f.state`); `p` is the 1-based list page. Defaults are
  omitted, so the plain section link stays short and stable.
- Values are `encodeURIComponent`-encoded on write and decoded inside a
  guard on read; a malformed value is treated as absent and reported by
  the invalid-link rule in §5, never thrown.
- Unknown params are ignored on read and dropped on the next canonical
  write. Param order on write is fixed as above so copied links compare
  equal.

## 3. History contract (Back/Forward)

- Opening a section from navigation, opening an entity detail, and
  applying a filter/search/page change that the operator explicitly
  committed (Enter, chip click, pager click) **push** one history entry.
- Typing in search, live re-renders, polling refreshes, alias rewrites
  and invalid-link cleanup **replace** the current entry. No keystroke
  may create a history entry.
- Back from a detail returns to the exact list state (query, filters,
  page, scroll position) that opened it; Forward reopens the detail.
  Back never lands on a duplicate of the current view.
- A route change moves focus to the section heading (or restores it to
  the row/control that opened the detail on return), updates
  `document.title` to `<section or entity> — Quantum`, and announces the
  section through the existing polite live region. The breadcrumb
  behaviour already in `topTitleSync` is kept.
- Leaving the panel with unsaved form input still follows the
  settings/form dirty-guard rules; the router must not bypass them, and
  a blocked navigation leaves the URL unchanged.

## 4. What may and may not enter the URL

- **Allowed:** section id, entity identifier, search text, filter values,
  page number, and the existing topology/core/agent ids.
- **Forbidden, always:** passwords, tokens, session or CSRF values,
  bundle contents, private keys, one-time codes, and any value the
  copy/clipboard classification marks secret. A link must be safe to
  paste into a ticket or chat.
- The `tun` value is unclassified today. Until Backend states in writing
  that `tunnel_key` is a non-secret identifier, the tunnel detail link
  must be treated as sensitive: no "copy link" affordance for it, and
  DL2 below owns replacing it with the numeric tunnel id already present
  in the row (`meshtabs.js:955`) if Backend cannot confirm. No new
  identifier is invented by the UI.
- Search text is operator-typed and may contain anything; it is encoded,
  length-capped to the input's own limit, and never logged by the UI.

## 5. Invalid, stale and forbidden links

- Unknown section: land on the dashboard **and** say so with the
  single-copy-system message (§7); silently showing a different page
  than the link named is forbidden.
- Known section, missing/deleted entity: land on that section's list,
  keep its filters, and show the not-found state for the named entity
  with a Clear/Back-to-list action. The stale id is removed from the
  URL with `replaceState`.
- Entity still loading: the detail shows its loading state; the link is
  not declared stale until the load actually resolves without it.
- A section the operator cannot open (feature flag off, e.g. terminal)
  behaves as unknown-section, not as a blank page.
- After session expiry and re-login, the original hash is honoured
  exactly once through the same validation; it is never reflected into
  a redirect parameter or an external URL.

## 6. Copy link affordance

- Detail pages and filtered lists offer one labelled "Copy link" action
  that copies the canonical URL and confirms through the single toast
  system, naming what was copied and never echoing the URL's values.
- The action is absent where §4 forbids the value (unclassified `tun`)
  rather than present-but-unsafe.
- Links in the UI are real anchors with the canonical `href`, so
  open-in-new-tab, middle-click and copy-address work; buttons that
  navigate are reserved for actions, per the navigation standard.

## 7. Copy system (SC9)

One copy system only: the approved `state.*` keys and exact FA/EN text
of the merged state-copy standard are the single source for state text;
no parallel system, synonymous key or new hardcoded text may be created.
Implementation wires the same 62 keys into code, adds `tuNoVitals` with
the approved dashboard copy-pack text, and removes the 29 dead keys only
after proving no consumption, with tests. Route messages (unknown
section, entity not found, link copied) are new keys in that same system,
owned by UI/UX for text and acceptance; Frontend #1/#2 execute their own
sections. Both P0s gate acceptance: `entConfirm` initial focus on the
danger button (`app.js:260`) and the shadowed `setBtnLoading` with dead
`aria-busy`.

## 8. Matrix — six sections × eight checks

Checks: C1 canonical section route survives refresh; C2 entity detail
deep link; C3 Back/Forward history entries; C4 search/filter/page in
URL; C5 invalid/stale link recovery is honest; C6 nothing secret or
unclassified in URL; C7 title/focus/announcement on route change;
C8 single copy system (SC9) for route messages.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | pass | fail | partial | fail | partial | pass | partial | fail |
| agents | pass | pass | partial | fail | partial | pass | partial | fail |
| topologies | pass | pass | partial | fail | partial | pass | partial | fail |
| tunnels | pass | pass | partial | fail | partial | partial | partial | fail |
| cores | pass | pass | partial | fail | partial | pass | partial | fail |
| benchmark | pass | fail | partial | fail | partial | pass | partial | fail |

**Tally: 15 pass / 19 partial / 14 fail of 48.** C4 and C8 fail in all
six sections; C3 is partial everywhere because `hashchange` routing
exists but no entry is ever pushed. Dashboard and benchmark fail C2
because they have no detail surface to link to — that is honest, not a
defect to paper over with an invented entity.

## 9. Fix queue

| ID | Item | Owner |
|---|---|---|
| DL1 | One router module: canonical parse/write, guarded decode, alias rewrite, unknown-param drop | Frontend #1 |
| DL2 | Classify `tunnel_key` in writing; if not a public identifier, link tunnels by numeric id | Backend, then Frontend #2 |
| DL3 | Push/replace history contract (§3) incl. scroll and focus restoration | Frontend #1 |
| DL4 | `q`/`f.*`/`p` URL state for agents, topologies, tunnels, cores lists | Frontend #2 |
| DL5 | Invalid/stale/forbidden link recovery (§5) with SC9 messages | Frontend #1/#2, UI/UX text |
| DL6 | `document.title`, heading focus and live-region announcement per route | Frontend #1 |
| DL7 | Copy-link action with secret classification gate (§4, §6) | Frontend #2 |
| DL8 | Real anchors for in-panel navigation links | Frontend #2 |
| DL9 | Retire the second `mesh.js` grammar or document it as non-panel; no third grammar | Frontend #1 |
| DL10 | Route tests: refresh, Back/Forward, stale id, malformed encoding, 401 return, secret scan of generated URLs; then screenshot evidence | QA with Frontend #1/#2 |

Dependency: none hard. Prefer landing before the Frontend shell/list
implementation wave so DL1/DL3/DL4 are in scope from the start; exact
merge place follows a fresh manager verdict and QA verdict, never green
CI alone. The design index update remains last. Screenshots **0/108**;
no sign-off.
