# Heading process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (heading presentation, level
and outline, type scale, truncation, accessible naming, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every heading and heading-like title — page and section
titles, card and dialog titles, drawer and wizard titles,
group and list headings, and entity names presented as
titles — and how each is levelled, sized, named, and read.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Heading presentation, text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared heading treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a section, group, or entity means; UI/UX states how its
heading is levelled and read. Neither may invent the other's
half: a heading never creates a status, threshold, or
priority Backend did not publish, and no meaning is derived
from a local wording guess.

## 2. Headings on merged `dev` today

No heading component ships, and the outline is rebuilt per
surface. Real heading elements are sparse and uneven: two
`<h1>`, five `<h2>`, thirty-six `<h3>`, ten `<h4>`, and
seven `<h5>` across the ten panel files, with no `<h6>`, no
`role="heading"`, and no `aria-level` anywhere. The two
`<h1>` elements are both brand marks — the sidebar wordmark
(`index.html:1469`) and the topbar title
(`index.html:1536`) — so no section owns the document's top
level, while dashboard cards jump straight to `<h4>`
(`index.html:1587-1640`) and the mesh shell injects
thirty-one `<h3>` card titles from script (`mesh.js:611`
onward). The same card therefore sits at different outline
depths depending on which shell rendered it, and heading
navigation by assistive technology cannot be predicted
from the visual hierarchy.

Heading-like titles live beside the real headings in local
dialects: `.tc-title` appears 59 times and `.tc-header` 58
in injected and static markup, with `.mc-title`,
`.dcard-title`, `.det-card-head`, `.doc-card-title`, and
dozens of section-local siblings, plus title text in plain
`<div>` and `<span>` elements that look like headings but
announce as nothing. A title's level is thus a class-name
accident: visually identical card titles are `<h3>` in one
shell, `<h4>` in another, and unlevelled text in a third.

Type is tokenised but locally overridden. Tokens declare
`--fs-h1` 24px, `--fs-h2` 19px, `--fs-h3` 16px, and
`--fs-h4` 14px with matching leading (`tokens.css:33-46`),
and `.tc-title` and `.mc-title` consume `--fs-h4`
(`index.html:172`; `enterprise.css:3207`, `3254`), but
neighbours restate literals — a hero title at 19px
(`enterprise.css:1651`), an artefact title at 14.5px
(`enterprise.css:2086`), utility classes `u-fs-18` and
`u-fs-16` pasted onto headings (`index.html:1861`) — and
weight drifts between 600 and 700 for the same card-title
role (`index.html:172` versus `enterprise.css:3254`).
Truncation is likewise local: the topbar title and
breadcrumb current item ellipsis-truncate
(`enterprise.css:1881`, `1902`) and the breadcrumb links
vanish below a width (`enterprise.css:1910`) with no named
route to the full title, while card titles wrap by default.
`forced-colors` appears nowhere in the ten panel files, so
a heading distinguished only by colour or weight has no
system-colour survival story.

## 3. The heading contract

- **A heading must earn its level.** A heading is used only
  for real, Backend-published structure and a manager
  verdict records why a label, value, or structured row
  would show it worse. A heading never creates a status,
  severity, threshold, or priority Backend did not
  publish, never buries the operative fact in a title, and
  is never the only carrier of operational state when a
  named state word exists. Inventing a title dialect per
  section is forbidden.
- **One family, named variants.** A heading is exactly one
  of: page title (the section's one top heading); section
  heading (a major region of the page); card title (a
  card or panel); dialog or drawer title (a modal surface,
  including the DD1 inline-end drawer); group heading (a
  named group inside a card or form); or entity title (an
  agent, tunnel, topology, or core name presented as a
  title). Each variant has one class or utility, defined
  once, with its size, leading, and weight stated in the
  same rule from the type tokens. A size or weight outside
  the scale is a recorded exception, never a local literal.
- **Level follows structure, not size.** Heading levels
  form one outline per view with no skipped level: the
  page title is the view's single top heading, section
  headings nest under it, card and group headings nest
  under their section, and a dialog or drawer title is
  named for its surface without disturbing the page
  outline behind it. Visual size comes from the variant,
  never from choosing a deeper or shallower element to
  get a font size; where markup cannot nest, the level is
  stated explicitly and verified, never faked with a
  styled `<div>`.
- **Type comes from tokens.** Page, section, card, and
  group headings use `--fs-h1` to `--fs-h4` with their
  `--lh-h1` to `--lh-h4` leading and one declared weight
  per variant; heading spacing comes from the spacing
  scale, owned by the heading block, never by child
  margins that double the gap. Literal sizes, half-pixel
  steps, and utility size classes pasted onto headings
  are retired dialect by dialect.
- **Titles name their content in words.** Every heading
  states what its region contains in FA and EN from the
  one copy system; an icon, colour, or position never
  carries the title alone, and a count or status beside a
  title is named in words with its denominator, never a
  bare badge. Latin entity names and identifiers inside
  FA headings stay isolated in `<bdi>` under Q4, and FA
  text inside EN headings is isolated the same way.
- **Truncation never loses the title.** A heading wraps by
  default at 1440/1024/768/375 and 200% zoom; ellipsis
  truncation is allowed only where the full title is
  reachable by a named action, and never on a dialog,
  drawer, or consequence heading. A heading never forces
  page horizontal scroll or hides data to fit, and
  breadcrumb or title parts that collapse at narrow
  widths keep a named route back.
- **Reading order is the visual order.** Headings are
  announced in the order they are seen, in both
  languages, and heading navigation reaches every region
  the eye can find. With no pointer at all, a heading
  adds no tab stop unless it is itself a real control,
  focus is never clipped by a heading block, and
  interactive elements inside a heading keep the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`). In forced-colors, heading hierarchy
  survives in system colours; under reduced-motion, a
  heading never animates in a way that delays reading
  state.

## 4. Proposal gate

Every heading change is one record naming: the change class
(add, re-variant, re-level, re-size, re-name, truncate,
remove); why a label or structured row cannot show the
content as well; the meaning as published by Backend,
including what the heading must and must not claim; the
variant and its outline level before and after; the
surfaces and sections affected; the heading denominator
counted on merged `dev` before the change, script-injected
markup included; the exact FA and EN text from the one
copy system; the executing and accepting owners; the
single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any
field is returned, not queued. Repurposing a heading to
fake a status or priority is forbidden. No meaning,
grouping, or eligibility is invented here; an unproven
heading stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Heading proof, every change

Proof is per surface, never per heading in isolation, in FA
and EN, light and dark.

- Every heading actually takes effect at its declared
  variant and level: the family rule applies at that call
  site, verified in the rendered layout and the
  accessibility tree, not assumed from the class name.
- The outline has no skipped level and one top heading
  per view; heading navigation reaches every visible
  region in visual order in both languages.
- Titles wrap or truncate only by the declared rule at
  1440/1024/768/375 and 200% zoom; no heading overflows
  its container, loses its full text, or forces page
  horizontal scroll.
- The operative fact is readable first; removing a
  decorative title loses no state, and unknown or stale
  state beside a title is named in words under D3/D12/Q1,
  never implied by tone.
- FA/RTL and EN/LTR read in the same order with the same
  meaning; Latin entity names stay isolated in `<bdi>`
  and no heading flips around them.
- With no pointer at all, headings add no stray tab stop,
  focus stays visible and unclipped, and a dialog or
  drawer title is announced on open.
- In forced-colors, no hierarchy was secretly carried by
  colour; under reduced-motion, heading text appears
  without animation delay.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never heading acceptance, and code reading alone
never passes an outline, truncation, or reading-order item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, level, and text before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared heading
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, level, text, and parity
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
  of 62 keys are wired today. Headings follow the same rule;
  no title is baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The drawer title
  follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No heading change waives either gate; a
  confirmation title still confirms with focus on Cancel,
  and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no heading labels anything
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection heading pattern is introduced under D1.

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
one heading score. A heading change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 outline level
follows structure, C4 type and weight from tokens, C5 title
named in words without loss, C6 keyboard, touch, RTL, and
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
the only pass; family and variants, outline level, type from
tokens, naming without loss, and keyboard/touch/RTL/
forced-colors are partial because no heading component
ships, title dialects are named per surface, real heading
levels are sparse with both `<h1>` elements spent on brand
marks and card titles at `<h3>`, `<h4>`, or no level
depending on shell, literal sizes and weights compete with
the token scale, truncation has no named route to the full
title, and no forced-colors layer exists, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| HDG1 | Manager verdict adopting this heading process | Manager, UI/UX |
| HDG2 | One heading family, named variants; retire dialects | Frontend #1, UI/UX |
| HDG3 | One outline per view; level follows structure | Frontend #1, Backend |
| HDG4 | Type, leading, and weight from tokens only | Frontend #1, QA |
| HDG5 | Titles named in words in FA/EN; counts with denominator | Frontend #2, Backend |
| HDG6 | Truncation reachable; narrow-width route back | Frontend #2, UI/UX |
| HDG7 | Heading navigation matches visual order | Frontend #1, QA |
| HDG8 | State text beside titles from the one copy system | UI/UX, Frontend #2 |
| HDG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HDG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next page, card, dialog, drawer, or
group heading change so variant, level, type, and naming
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
