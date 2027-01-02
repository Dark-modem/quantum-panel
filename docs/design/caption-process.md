# Caption process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (caption presentation, naming,
caption variants, association and alternative-text behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that explains another surface in small words —
figure and table captions, chart subtitles and legends, KPI
sub-lines, card footnotes, field hints, and meta lines — and
how that explanation is declared and associated. It changes
no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Caption presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared caption treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the captioned surface shows, over what range, and what its
values mean; UI/UX states how that explanation is presented
and associated. Neither may invent the other's half: a caption
never states a range, unit, freshness, or importance Backend
did not publish, and no threshold, eligibility, or priority
rule is derived from small type or a local guess.

## 2. Captions on merged `dev` today

No caption component ships, and caption meaning is rebuilt per
surface in competing dialects. Semantic caption markup is
absent across the panel files: `<figcaption>` and `<caption>`
appear zero times and `<figure>` zero times, while `<table>`
appears 41 times and `role="img"` 15 times, so no table or
figure declares its caption in markup. The word caption
survives only as a type token — `--fs-caption` at 12px, the
declared project minimum (`tokens.css:57-59`) — used 55 times
against 162 uses of `--fs-small`, also 12px, so two names
carry one size and neither names a caption. What an operator
reads as a caption is a neighbouring sub-line, hint, legend,
or footnote whose caption nature is carried by proximity and
styling alone: `.kpi-sub` (`index.html:247`), `.chart-sub`
(`index.html:428`), `.dkpi-sub` (`enterprise.css:2732`),
`.chart-legend` (`index.html:438`) beside `.cl-legend`
(`enterprise.css:639`), and dozens of local `-sub`, `-hint`,
`-desc`, `-note`, `-meta`, and `-foot` classes.

Association is local and uneven. `aria-describedby` appears
only 6 times across the panel files, so almost no caption,
hint, or legend is programmatically tied to the figure,
table, value, or control it explains; reading order alone
implies the relationship. Meaning also hides outside captions
entirely: `title=` appears 113 times, including values whose
full text lives only in `title` (`app.js:1837`, `2319`), so a
caption-sized fact can be reachable only by hover. The one
native small-text element, `<small>`, appears 35 times with a
single global rule (`base.css:8`) beside the class dialects,
so the same explanation ships as an element, a class, or a
tooltip depending on the section.

Size, colour, and truncation drift locally. Caption-like text
is set at the 12px token in some dialects, at literal 12px
(`index.html:804`, `enterprise.css:1167`, `2396`), at 12.5px
(`enterprise.css:2560`), and below the declared floor at 10px
and 11px in seven declarations. Colour alternates between
`--mu` and `--dim` (`tokens.css:223-224`, `256-257`) with no
rule for which one a caption, hint, or legend takes.
Truncation is equally local: a KPI sub-line is clamped to two
lines (`index.html:272`), a release summary ellipsises on one
(`index.html:756`), and a topbar sub-line ellipsises at 32vw
(`enterprise.css:1903`), each without a named path to the full
text. `forced-colors` appears nowhere in the panel files, so
a caption whose hierarchy is carried by muted colour alone
has no system-colour survival story.

## 3. The caption contract

- **A caption must earn its small words.** Content is
  presented as a caption only when it is real,
  Backend-published content and a manager verdict records why
  it explains rather than names: what the surface shows, over
  what range, in what unit, how fresh, or what to do next. A
  caption never creates data, range, unit, or importance
  Backend did not publish, never substitutes for a heading,
  label, or empty state, and operational status is never
  carried by a caption alone. Inventing a caption dialect per
  section is forbidden.
- **One family, named variants, declared semantics.** A
  caption is exactly one of: figure caption (what a drawing
  shows, its range and unit); table caption (what a table
  lists, its membership and count); value caption (the
  sub-line under a KPI or stat, its denominator or delta);
  legend caption (what a series, swatch, or mark means);
  field caption (the hint under a control, its format or
  consequence); or footnote caption (provenance, freshness,
  or source under a card). Each variant has one class or
  utility, defined once, uses native caption semantics where
  the variant has them, and states its association rule in
  the same declaration.
- **Association is declared, not implied.** Every caption is
  programmatically tied to the surface it explains —
  `<figcaption>`, `<caption>`, or `aria-describedby` — so
  assistive technology reaches the explanation with its
  surface, in FA and EN. Proximity, small type, and muted
  colour never carry the relationship alone; a caption is
  never baked into markup in one language only, and `title`
  alone is never the caption.
- **Range, unit, and denominator are stated in words.** Where
  a caption qualifies a value, its range, unit, denominator,
  and freshness are reachable in words ("3 of 12" where a
  proportion is shown), and a longer description is reachable
  where the caption cannot carry the values. Empty, loading,
  and failed surfaces keep a named caption or state text and
  never present the previous caption as current. State text
  follows the single copy system in section 7.
- **Type and colour come from tokens only.** Caption text is
  set from the declared caption token at or above the 12px
  floor, in the one muted colour the variant declares, with
  contrast proven in light and dark. Literal sizes, half-pixel
  sizes, and sub-floor sizes are retired; hierarchy is never
  carried by shrinking below the floor or by colour alone.
- **Truncation keeps a named path to the full text.** A
  caption wraps by default; clamping or ellipsis is a named
  variant behaviour with a keyboard- and touch-reachable path
  to the complete caption, never hover-only, and never on a
  consequence, error, range, or freshness statement.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the caption stays with its surface in
  both directions, Latin identifiers and numbers stay
  isolated in `<bdi>` under Q4, and no mirroring separates a
  caption from what it explains or reverses what a range
  means.
- **Captions keep their identity and actions.** Each caption
  names what it explains in words, state and freshness are
  stated beside it and never by colour alone, and any action
  inside or beside a caption is a real control keeping the
  32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). A non-interactive
  caption takes no tab stop; a link inside a caption declares
  its destination in words.
- **Size and survival are declared.** A caption wraps with
  its container without clipping its surface, values, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and declares its measure
  or clamp rule in the same declaration as its variant. In
  forced-colors, caption hierarchy and state survive in
  system colours and words; under reduced-motion, caption
  entry or update transitions still without moving content
  or implying a value change that did not happen.

## 4. Proposal gate

Every caption change is one record naming: the change class
(add, re-variant, re-associate, re-word, re-size, restyle,
remove); why a heading, label, prose, or stat cannot carry
the explanation as well; the data, range, unit, and threshold
semantics as published by Backend, including what each
captioned value means; the variant and its association rule;
the surfaces and sections affected; the caption and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; caption wording in FA and
EN; truncation and full-text-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
caption to fake data, hide required values, or carry state is
forbidden. No data, range, or eligibility is invented here;
an unproven caption stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Caption proof, every change

Proof is per surface, never per caption in isolation, in FA
and EN, light and dark.

- Every caption actually takes effect with its declared
  variant and semantics: native caption markup or the
  declared association is present at that call site, verified
  in the rendered layout, not assumed from the class name.
- The caption is announced with its surface; range, unit,
  denominator, and freshness read in words, and empty,
  loading, and failed states are named, never a stale caption
  or a blank line.
- Visual, DOM, tab, and assistive order agree in both
  directions; the caption stays with its surface and no range
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no caption, value, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, clamped captions keep their full-text path, and
  actions keep the 32/44 floors.
- Caption hierarchy and state read from words beside the
  surface; removing colour and small type loses no
  information.
- Focus survives update and re-render; links inside captions
  are reachable by keyboard with destination announced.
- In forced-colors, no hierarchy or state signal was secretly
  carried by colour or tint; under reduced-motion, caption
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never caption acceptance, and code reading alone
never passes an association or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and association rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared caption
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, association, and
   parity change together, never the surface now and parity
   later.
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
  of 62 keys are wired today. Caption state and empty text
  follow the same rule; no caption is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Captions inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No caption change waives either gate; a
  destructive captioned action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no caption labels a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection caption pattern is introduced under D1.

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
one caption score. A caption change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
association declared and wording in words, C4 range, unit,
and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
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
the only pass; family and semantics, association and wording,
range and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because captions
are rebuilt per surface as sub-lines, hints, legends, and
footnotes with no caption semantics, almost none is
programmatically associated with its surface, meaning hides
in hover-only `title`, sizes drift to literal, half-pixel, and
sub-floor values, truncation has no named full-text path, and
no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CAP1 | Manager verdict adopting this caption process | Manager, UI/UX |
| CAP2 | One caption family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CAP3 | Association declared for every caption, FA and EN | Frontend #1, Backend |
| CAP4 | Range, unit, denominator, and freshness in words | Frontend #1, QA |
| CAP5 | Empty, loading, and failed caption states named | Frontend #2, Backend |
| CAP6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| CAP7 | Truncation full-text path and focus survival | Frontend #1, QA |
| CAP8 | Caption state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CAP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next figure, table, KPI sub-line,
legend, field hint, or card footnote change so variant,
association, wording, and truncation apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
