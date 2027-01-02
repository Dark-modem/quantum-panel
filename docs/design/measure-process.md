# Measure process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (line-length presentation,
naming, measure variants, wrapping and truncation behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that bounds how wide real content may run —
page measure, prose and hint columns, form and dialog width,
table-cell and identifier truncation, and code or log lines —
and how the bound is declared. It changes no surface,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Measure presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared measure treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how wide
that content may run. Neither may invent the other's half:
measure never promotes, groups, or demotes content Backend
did not publish, and no priority or eligibility rule is
derived from a wide or narrow column or a local guess.

## 2. Measure on merged `dev` today

No measure component ships, and line length is bounded per
surface in competing dialects. Across the panel files
`max-width` appears 192 times including media queries, with
about 99 non-media declarations, while `max-inline-size`
appears nowhere and a character-based bound appears once:
the empty-state text at `max-width: 46ch`
(`enterprise.css:238`). The page itself is bounded by one
token, `--ent-w-page: 1180px` (`tokens.css:461`), applied by
`.ent-page` (`enterprise.css:8`) and `.page`
(`index.html:155`), but a second page wrapper declares
`max-width: 1300px` literally (`.wrapg`, `base.css:13`), so
"page width" already has two answers and neither says what
line length prose inside it should keep.

Below page level the bound is a local pixel guess. Utility
classes bake widths into their names — `.u-max-w-140/180/260`
(`base.css:156-158`) and `.u-maxw-140/440/500/520/540/550`
(`index.html:1273-1278`) — and call sites add their own:
search and form fields at 420px, descriptions at 340px
(`enterprise.css:2593`), hero text at 580px
(`enterprise.css:3011`), toasts at 330px
(`enterprise.css:2886`), and table cells truncating at
180–360px by inline style in script-injected markup. The
same kind of content — a hint, a description, an identifier
— is therefore bounded differently per section, in pixels
that do not follow the reader's font size, language, or zoom.

Wrapping behaviour disagrees the same way. `overflow-wrap`
appears 43 times and `word-break` 11 times with no shared
rule for which content breaks anywhere and which breaks only
at spaces; `text-wrap: balance` appears once, on a topology
hero title (`enterprise.css:1651`), and `hyphens` nowhere,
so FA and EN prose wrap by accident of container. Against
that, `white-space: nowrap` appears 115 times and
`text-overflow: ellipsis` 44 times, so a large share of
values never wrap at all and instead truncate — sometimes
with the full value in a `title`, sometimes with no named
path to it. Line-height has tokens (`--lh-body: 1.5`,
`--lh-small: 1.45`, `--lh-caption: 1.4` in
`tokens.css:50-58`) but 92 `line-height` declarations
overall, many literal, so measure and leading are not
declared together. `forced-colors` appears nowhere in the
panel files, so a truncated or bounded value whose state is
carried by colour has no system-colour survival story.

## 3. The measure contract

- **Measure must earn its bound.** Content is bounded only
  when it is real, Backend-published content and a manager
  verdict records why an unbounded or container-width line
  would show it worse: readable prose, a scannable form, a
  bounded dialog, a truncatable identifier. Measure never
  creates priority, grouping, or importance Backend did not
  publish, never narrows running text to look calm, and
  never substitutes for a heading, label, or empty state.
  Inventing a width dialect per section is forbidden.
- **One family, named variants, declared unit.** A bounded
  surface is exactly one of: page measure (the section
  column); prose measure (paragraphs, hints, descriptions,
  empty and error text); form measure (fields and their
  hints); dialog measure (confirmation and limited forms);
  cell measure (table cells and identifiers that may
  truncate); or code measure (log, token, and command
  lines). Each variant has one class or utility, defined
  once, and states its bound and unit in the same rule.
  Prose measure is declared in `ch` so it follows font and
  language; page and dialog measure come from tokens;
  a utility that bakes a pixel width into its name is
  retired.
- **Line length is declared for both languages.** Every
  prose surface states its target line length and the
  range it stays inside in FA and EN, at the declared
  font size and line-height together — measure, leading,
  and paragraph spacing are one declaration, not three
  accidents. FA/RTL and EN/LTR keep the same variant; the
  bound is logical (`max-inline-size`), never physical,
  and Latin identifiers and numbers stay isolated in
  `<bdi>` under Q4 so wrapping never reorders them.
- **Overflow is named, never silent.** Below its bound a
  column fills its container; prose wraps, long words and
  identifiers break by the declared rule, and no bounded
  child forces a minimum width wider than the container.
  There is no page horizontal scroll at 1440/1024/768/375
  or 200% zoom. Truncation is a named variant only: the
  full value stays reachable by keyboard and touch, not
  by hover `title` alone, and operational status, errors,
  and required actions are never truncated away.
- **Dialog and form measure keep the decision reachable.**
  A bounded dialog stays fully inside the viewport at every
  width and zoom, its actions keep the 32px fine-pointer
  and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`), and content taller than the viewport
  scrolls inside the dialog with title and actions
  reachable. Form fields keep label, hint, and error in
  one measure so the reading edge stays stable in FA and
  EN; measure is geometry only and waives no P0 gate.
- **Code and identifiers keep their truth.** Code, log, and
  token lines declare wrap or scroll as a named variant:
  wrapped lines keep their line breaks readable, scrolled
  lines sit in a labelled region reachable by keyboard,
  and neither silently clips. An identifier that truncates
  says so and offers the full value; copy actions copy the
  full value, never the truncated display.
- **Grouping and state are stated in words.** Measure is
  layout, not meaning: headings, labels, or landmarks say
  what the bounded block is and why it matters, and
  removing the bound loses no information, only
  arrangement. Width, truncation, and wrapping alone never
  encode status, freshness, or severity; unknown or stale
  content is named in words under D3/D12/Q1, never narrowed
  or truncated to imply it.
- **Keyboard, touch, and motion agree.** With no pointer
  at all, every action inside a bounded surface is
  reachable in logical order with visible focus the bound
  never clips, and the bounded container adds no tab stop
  or announcement of its own. A truncated value's full-text
  path is a real control keeping the 32/44 floors; a
  decorative bound takes no tab stop. In forced-colors,
  bounded and truncated content survives in system colours
  and words; under reduced-motion, any measure transition
  stills without moving content.

## 4. Proposal gate

Every measure change is one record naming: the change
class (add, re-variant, re-bound, re-unit, re-wrap,
re-truncate, restyle, remove); why container-width layout
cannot show the content as well; the content and priority
as published by Backend, including what the bound means;
the variant and unit; the surfaces and sections affected;
the measure and call-site denominator counted on merged
`dev` before the change, script-injected styles included;
line length and leading in FA and EN; overflow and
truncation behaviour with the full-value path; dialog
geometry at collapse widths where relevant; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued.
Repurposing measure to fake priority, hide required
content, or carry state is forbidden. No priority,
grouping, or eligibility is invented here; an unproven
bound stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Measure proof, every change

Proof is per surface, never per bounded block in isolation,
in FA and EN, light and dark.

- Every bounded surface actually takes effect at its
  declared bound and unit: the variant rule applies at
  that call site, verified in the rendered layout, not
  assumed from the class name.
- At 1440/1024/768/375 and 200% zoom, prose stays inside
  its declared line-length range, no child forces
  overflow, no data is hidden, and no page horizontal
  scroll appears.
- A bounded dialog is fully reachable at every width,
  actions keep the 32/44 floors, and focus order and
  initial focus follow the modal standard.
- Truncated values expose the full value by keyboard and
  touch; status, errors, and required actions are never
  truncated; copy copies the full value.
- FA/RTL and EN/LTR keep the same variant by logical
  properties; no physical-width recipe remains unrecorded.
- Removing the bound loses no information; grouping,
  priority, and state still read from words.
- With no pointer at all, every action is reachable in
  logical order with visible, unclipped focus.
- In forced-colors, no state signal was secretly carried
  by width, truncation, or colour; under reduced-motion,
  measure stills without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never measure acceptance, and code reading alone
never passes an overflow or line-length item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, unit, and line length before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared measure
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, unit, bound, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Bounded state blocks follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Bounded content
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No measure change waives either gate; a bounded
  destructive action still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is bounded or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection measure pattern is introduced
  under D1.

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
one measure score. A measure change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and unit only, C3 line
length and leading declared in FA and EN, C4 overflow and
truncation declared with full-value path, C5 direction logical
in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and unit, line length and leading,
overflow and truncation, logical direction, and
keyboard/touch/RTL/forced-colors are partial because measure
is rebuilt per surface in token, literal-pixel, utility-name,
and inline-style dialects, prose has one character-based
bound in the whole panel, wrapping and truncation rules
disagree across sections, physical `max-width` sits
unrecorded inside an FA/RTL panel with no `max-inline-size`
anywhere, and no forced-colors layer exists, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LNM1 | Manager verdict adopting this measure process | Manager, UI/UX |
| LNM2 | One measure family, named variants and unit; retire dialects | Frontend #1, UI/UX |
| LNM3 | Prose line length in `ch` with leading, FA and EN | Frontend #1, Backend |
| LNM4 | Page measure one token; retire the second page width | Frontend #1, QA |
| LNM5 | Truncation variant with keyboard full-value path | Frontend #2, Backend |
| LNM6 | Logical direction only; adopt `max-inline-size` | Frontend #2, UI/UX |
| LNM7 | Dialog and form measure reachable at every width | Frontend #1, QA |
| LNM8 | Bounded state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LNM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LNM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next page column, prose block, form or
dialog width, or truncating cell change so variant, unit,
line length, and overflow apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
