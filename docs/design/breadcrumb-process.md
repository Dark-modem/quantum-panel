# Breadcrumb process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (trail semantics, parent/current
presentation, keyboard and URL contract, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
drill-in states where the operator is, how the way back to the
parent list is offered, and how that trail survives a shared link,
a narrow topbar, and both languages. It changes no navigation,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[navigation shell](navigation-shell-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[keyboard/focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Trail semantics, presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Breadcrumb implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Entity identity, parent relation, existence | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend states what an entity is,
what its parent is, and whether it still exists; UI/UX states how
the trail is labelled, announced, reached by keyboard, and
restored from a link. Neither may invent the other's half: a crumb
never promises a parent Backend does not publish, and a real
parent is never hidden behind a decorative title.

## 2. Breadcrumb behaviour on merged `dev` today

One builder ships: `topTitleSync` (`app.js:308`) rewrites the
topbar `h1` into a two-crumb trail for exactly four drill-ins —
an open topology on the tunnel tab, a tunnel detail, an agent
detail, and a core detail page (`app.js:327-358`). Each trail is
the same shape: a parent anchor (`.mtb-bc-link`, `href` to the
section hash), a `‹` separator span, and the current name as a
plain span (`.mtb-bc-cur`), all inside the heading. The parent
label is read from the sidebar item, with hardcoded English
fallbacks (`Topology`, `Tunnels`, `Agents`, `Cores`); the current
name is set with `textContent`, so it cannot inject markup, but
it is not bidi-isolated, and the tunnel crumb shows the tunnel
key, not a display name (`meshtabs.js:1614`). Dashboard and
benchmark are flat and carry no trail, which is correct today
and ungoverned tomorrow.

The trail has no breadcrumb semantics. There is no `nav`
landmark labelled as a breadcrumb, no ordered list, and no
`aria-current="page"` on the current crumb — the only
`aria-current` in the panel is a wizard step
(`topology.js:1979`). A screen reader hears a heading containing
a link and a name, not a location. Two style dialects style the
same classes: the topbar pill at 24px height with its own border
and fill (`enterprise.css:1886-1895`), below the 32px
fine-pointer and 44px touch floors, and a generic accent-text
rule with hover tint and an LTR separator mirror
(`enterprise.css:2857-2862`). At 700px and below the parent link
and separator are removed entirely (`enterprise.css:1909-1911`),
so the topbar way back disappears exactly where space is
tightest; in-page back buttons partly cover this for tunnels and
agents (`.mtb-backbtn` at 34px, `meshtabs.js:1733`,
`meshtabs.js:3035`), with separate carriers for topology and
cores (`topology.js:2844`, `app.js:13567`).

Going back is four scattered document click handlers, one per
drill-in (`topology.js:1157-1163`, `meshtabs.js:4028`,
`meshtabs.js:4157-4163`, `app.js:13600-13606`), because the
native hash jump alone leaves the detail view stuck on screen.
None of them restores focus to the list, the row, or the section
heading after the clicked crumb is removed from the document.
The URL grammar carries section plus entity identity
(`#t=` with `&topo=`/`&core=` in `app.js:447-450`, `&ag=`/`&tun=`
in `meshtabs.js`), but every writer uses `replaceState`;
`pushState` and `popstate` appear nowhere, so the browser Back
button never returns a detail to its list and the trail is the
only way back. `topTitleSync` never updates `document.title`;
only the legacy mesh surface does (`mesh.js:498`, `mesh.js:835`,
`mesh.js:1275`), so a bookmarked or shared detail link is titled
like the panel root. `forced-colors` appears nowhere in the ten
panel files, so the pill boundary, separator, and current crumb
are unproven there.

## 3. The breadcrumb contract

- **One trail, real semantics.** A drill-in trail is a `nav`
  landmark with a localized breadcrumb label containing an
  ordered list: each ancestor a real link to its list or parent
  view, the current entity last, not a link, carrying
  `aria-current="page"`. The trail lives beside the heading, not
  inside it; the heading names the current entity alone. The
  same drill-in never changes trail shape between sections, and
  a flat section shows no trail rather than a one-crumb trail.
- **The trail states real ancestry.** Crumbs follow the parent
  relation Backend publishes — section, then entity — never the
  operator's click history, never a filter, search, or wizard
  step dressed as ancestry. A stale or deleted entity recovers
  honestly: the trail says the entity is gone and offers the
  parent list, never a silent redirect to another entity. An
  unknown parent is stated as unknown, never guessed.
- **Names are complete and isolated.** The parent crumb is the
  section name in the current language from the single copy
  system, never a hardcoded English fallback. The current crumb
  is the entity's display name, bidi-isolated with
  `<bdi dir="ltr">` where the name is a Latin identifier, key, or
  address, so a Persian trail never reorders it. Truncation
  ellipsises the middle of the trail first and the current name
  last, and the full name stays reachable by keyboard, touch,
  and assistive technology, never `title` alone.
- **The way back never disappears.** At every acceptance width
  (1440/1024/768/375) and 200% zoom, at least the parent crumb
  remains visible and operable; narrow topbars collapse
  ancestors behind one labelled control, they do not delete the
  parent. The parent crumb meets the 32px fine-pointer and 44px
  touch floors, is reachable in one Tab stop in trail order, and
  its focus ring is never clipped by the topbar chip. The
  in-page back button and the parent crumb are the same action
  with the same label and destination, never two grammars.
- **Back lands somewhere named.** Activating the parent crumb
  returns to the parent list with its search, filter, page, and
  scroll context intact where that context was declared, and
  focus lands on the list heading or the row the operator came
  from — never on `body` because the crumb was removed. Browser
  Back and Forward follow the declared history contract: a
  drill-in is a history entry, so Back returns detail to list
  and Forward reopens it, with the trail re-rendered to match.
- **URL and title agree with the trail.** The hash grammar has
  one writer; a shared detail link restores exactly the entity
  and trail it encodes, a stale entity value recovers to the
  parent list with an honest message, and no secret, token, or
  session value enters the URL. `document.title` names the
  current entity and section in the current language, so tabs,
  bookmarks, and history entries are distinguishable. Route
  change moves focus and announces the new location once.
- **Appearance is tokenised and survives.** Crumb, separator,
  and current text from tokens in both themes and every accent
  preset; the current crumb is never colour alone (weight plus
  `aria-current`), text contrast at least 4.5:1, the separator
  mirrors with inline direction in FA/RTL and EN/LTR and is
  hidden from assistive technology, and in forced-colors the
  link, boundary, and focus survive in system colours
  (`LinkText`, `CanvasText`, `Highlight` for focus). Reduced
  motion removes any trail transition without removing the
  location change.

## 4. Proposal gate

Every breadcrumb change is one record naming: the change class
(add trail, add ancestor, collapse, restyle, change destination,
change history behaviour); the section and drill-in it serves;
the Backend-published parent relation it states; why a trail and
not only a back button, tabs, or a heading; the exact FA and EN
landmark label, parent name, and current-name source; the URL
grammar and history behaviour; the narrow-width collapse rule;
the surfaces and sections affected; the call-site denominator
counted on merged `dev` before the change, all four
`topTitleSync` drill-ins, both style dialects, and every in-page
back carrier included; the keyboard, touch, and
assistive-technology path; contrast pairs in both themes; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued.
Inventing an ancestor, a parent relation, or an entity name is
forbidden; an unproven parent stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Non-colour, keyboard, and URL proof, every change

Proof is per drill-in, never per component in isolation, in FA
and EN, light and dark.

- A screen reader announces a breadcrumb landmark, the parent
  link, and the current page; it never hears the trail as a
  heading with an unexplained link, and the separator is silent.
- With no pointer at all, Tab reaches the parent crumb in trail
  order, Enter returns to the parent list, and focus lands on
  the named list target; on touch, the parent crumb meets the
  44px floor at 375px wide and a tap goes back exactly once.
- With colour removed entirely, parent, separator, and current
  crumb are still distinguishable, and the current crumb is not
  mistaken for a link.
- A shared detail link restores the entity, trail, and document
  title it encodes; a stale entity recovers honestly to the
  parent list; browser Back returns detail to list and Forward
  reopens it, with focus and announcement following.
- Reload, language switch, and background refresh never drop
  the trail, rename the current entity to its key, or move focus
  when the trail re-renders.
- In forced-colors the link, boundary, and focus survive in
  system colours; with reduced motion nothing slides and every
  location cue remains.

A trail that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never breadcrumb acceptance, and code reading alone never
passes a keyboard or URL item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all four drill-ins and both style
   dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, collapse, and history contract before the verdict,
   not after.
3. **Implement** — Frontend #1 builds the shared trail on the
   pilot drill-in in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Semantics, focus landing, and URL behaviour change together,
   never the pill now and the announcement later.
4. **Verify** — QA re-checks every named drill-in by keyboard,
   by touch, with colour removed, in forced-colors, and from a
   shared link; the denominator never silently shrinks, and a
   removed back carrier needs scripted proof its destination and
   focus landing live on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Trail labels are copy and follow the same rule; a hardcoded
  English parent fallback is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. The drawer states its location with the
  same trail contract, and closing it returns focus to the row;
  the trail never claims a page that no longer exists. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No breadcrumb change
  waives either gate; leaving a drill-in with unsaved work still
  confirms with focus on Cancel, and a busy parent list still
  announces busy — which the shadowed helper cannot do today.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no crumb states a freshness limit
  Backend has not published, and no trail selects in bulk or
  reorders what D1 and D4 fix.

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

Unlike denominators are never added, averaged, or turned into one
breadcrumb score. A breadcrumb change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one trail with breadcrumb semantics,
C3 parent and current named and announced,
C4 keyboard path and focus landing complete,
C5 URL, history, and title declared,
C6 tokenised appearance with forced-colors survival,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-trail semantics, naming, keyboard landing,
declared URL behaviour, and tokenised appearance are partial
because the four drill-in trails are a link and a plain span
inside the heading with no breadcrumb landmark, ordered list, or
`aria-current="page"`, the parent pill is 24px and is deleted
below 700px, four scattered click handlers restore no focus,
every hash writer uses `replaceState` so browser Back never
returns a detail to its list, `document.title` never follows
the trail, and `forced-colors` is absent panel-wide, while both
P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| BRC1 | Manager verdict adopting this breadcrumb process | Manager, UI/UX |
| BRC2 | One trail component; retire the two style dialects and four click handlers | Frontend #1, UI/UX |
| BRC3 | Breadcrumb landmark, ordered list, `aria-current="page"` on the current crumb | Frontend #1, QA |
| BRC4 | Parent crumb survives narrow widths; floors 32px fine and 44px touch | Frontend #2, QA |
| BRC5 | Focus lands on the named list target after going back | Frontend #1, QA |
| BRC6 | History contract: drill-in is an entry, Back and Forward declared | Frontend #1, QA |
| BRC7 | Document title follows entity and section in both languages | Frontend #2, QA |
| BRC8 | Tokenised trail; forced-colors system-colour layer | Frontend #1, QA |
| BRC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BRC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next drill-in, detail page, or drawer change
so semantics, keyboard landing, and URL behaviour apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
