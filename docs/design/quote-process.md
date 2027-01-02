# Quote process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (quote and excerpt
presentation, attribution naming, quote variants, mark and
rule behaviour, keyboard and touch behaviour, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that presents words or values as coming from
somewhere else — a quoted entity name inside a confirmation,
an excerpted log or error line, a cited rule or message, a
callout that borrows quote styling, and the marks that set
such text apart — and how source, completeness, and language
are declared. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev`
evidence counts.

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
| Quote presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared quote treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Source, excerpt, eligibility, and truth semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
was actually said, logged, or named, by which source, and
whether an excerpt is complete; UI/UX states how that quoted
material is presented. Neither may invent the other's half: a
quote never paraphrases, completes, or re-attributes words
Backend did not publish, and no source or freshness rule is
derived from a mark, a rule, or a local guess.

## 2. Quotes on merged `dev` today

No quote component ships, and quoted material is presented
per surface in competing dialects. Semantic quote markup is
absent across the ten panel files: `<blockquote>`, `<q>`, and
`<cite>` each appear 0 times and the CSS `quotes` property
appears 0 times, so nothing on screen declares itself a
quotation to assistive technology, and no source attribution
has a named place to live. What exists instead is punctuation
baked into strings: the Persian guillemet pair `«»` appears
20 times, mostly inside script-built messages — a tunnel name
in a delete confirmation (`meshtabs.js:289`), a name in a
mesh delete prompt (`mesh.js:253`), and type and role names
in topology explanations (`topology.js:2528`, `2530`,
`2532`) — while the same confirmation in English falls back
to straight ASCII quotes in the paired string
(`meshtabs.js:289`), so the mark system changes with the
language string that happens to carry it, not by rule.

The one excerpted-evidence surface invents its own dialect.
A matched log line is wrapped in curly quotes inside a hint
div (`app.js:4678`), the only `“”` pair in the panel files,
with no source, timestamp, or completeness stated beside it
and no path from the excerpt to the full line it came from;
the finding's own hint above it is prefixed with a bare
arrow glyph (`app.js:4677`). Quoted names elsewhere sit
inside confirmation bodies that are plain text end to end
(`app.js:252-260`), so a name, a consequence, and the panel's
own words are indistinguishable except by punctuation.

Quote styling is borrowed by surfaces that are not quotes.
An inline-start accent rule marks help text
(`enterprise.css:3086`, `.mtb-help-text`), a hint utility
(`base.css:145`, `.u-hint-accent`, used at
`index.html:2457`, `2484`), and toasts
(`quantum-mesh.css:185`, `190-191`), while physical
`border-left` and `border-right` rules survive in the page
shell (`index.html:979`, `1038-1039`), so the same visual
signal can mean help, emphasis, status, or nothing, and its
side is logical in one dialect and physical in another.
`forced-colors` appears nowhere in the panel files, so a
quote or callout whose distinction is carried by rule colour
or tint has no system-colour survival story, and with marks
baked into strings there is no declared behaviour for nested
quotes, quote direction in mixed FA/EN text, or a quoted
Latin identifier beside Persian punctuation.

## 3. The quote contract

- **A quote must earn its marks.** Text is presented as a
  quote only when it is real, Backend-published material — a
  name, message, log line, or rule that exists outside the
  sentence quoting it — and a manager verdict records why
  quoting shows it better than naming it in the panel's own
  words. A quote never creates a source, completes a partial
  excerpt, or lends borrowed authority to the panel's own
  copy, and operational status is never carried by quoted
  text alone. Inventing a mark dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** Quoted
  material is exactly one of: inline name quote (an entity
  name inside a sentence or confirmation); inline excerpt
  (a short verbatim fragment inside prose); block quote (a
  multi-line verbatim passage with attribution); evidence
  excerpt (a log, error, or config line shown as proof, with
  source and completeness); or callout (the panel's own
  emphasis, never dressed as a quote). Each variant has one
  class or utility, defined once, uses native quote semantics
  where the variant is a quotation, and states its mark and
  rule treatment in the same declaration.
- **Source and completeness are stated in words.** Every
  block quote and evidence excerpt names its source in words
  — which agent, tunnel, core, log, or rule, and when where
  Backend publishes a time — and says whether it is complete
  or cut, with a named path to the full material where one
  exists. An excerpt is never silently trimmed, re-ordered,
  or presented as current when it is stale; unknown,
  loading, and failed source states are named, never an
  empty quote or the previous excerpt presented as fresh.
- **Marks follow language by rule, not by string.** FA text
  uses `«»` and EN text uses curly `“”` with `‘’` nested,
  declared once for the family; straight ASCII quotes never
  appear in operator-facing copy, and marks are generated by
  the variant, not baked into each message string, so the
  same sentence cannot change dialect between languages.
  Quoted Latin names, identifiers, and numbers stay isolated
  in `<bdi>` under Q4, punctuation sits outside the isolated
  run, and nested quotes follow the declared order in both
  FA/RTL and EN/LTR.
- **Verbatim means verbatim, and safe.** Quoted material is
  escaped before it reaches markup, is never interpreted as
  HTML, and is copied exactly where a copy action exists;
  truncation, where a variant allows it, is declared with an
  ellipsis in words and the named path to the whole, never
  applied to a name inside a destructive confirmation, where
  the operator must see exactly what will be removed.
- **The rule is logical and survives colour loss.** A block
  quote or callout accent uses `border-inline-start` only,
  never a physical side, and its meaning is stated in words
  beside it, never by rule colour, tint, or mark alone. In
  forced-colors, the distinction between quote, callout, and
  prose survives in system colours and words.
- **Quotes keep their actions reachable.** A quote itself
  takes no tab stop; actions beside it — copy, open source,
  expand excerpt — are real controls keeping the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`), named in FA and EN, and expanding an
  excerpt never moves focus away from the control that
  opened it. A destructive confirmation quoting a name still
  confirms with focus on Cancel.
- **Reading order agrees.** Visual order, DOM order, and
  assistive-technology order present attribution, quote, and
  consequence in the same sequence in both directions; a
  long excerpt scrolls in a labelled region reachable by
  keyboard, and under reduced-motion no quote entry
  transition moves content.

## 4. Proposal gate

Every quote change is one record naming: the change class
(add, re-variant, re-mark, re-attribute, re-style, remove);
why naming the material in the panel's own words cannot show
it as well; the source, completeness, and freshness semantics
as published by Backend, including what a cut excerpt hides;
the variant and its mark and rule treatment; the surfaces and
sections affected; the quote and call-site denominator
counted on merged `dev` before the change, script-injected
markup and baked string marks included; attribution and
completeness wording in FA and EN; long-excerpt, scroll, and
focus behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
queued. Repurposing a quote to fake a source, hide a
consequence, or carry status is forbidden. No source,
completeness, or eligibility is invented here; an unproven
quotation stays unbuilt. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Quote proof, every change

Proof is per surface, never per quote in isolation, in FA and
EN, light and dark.

- Every quote actually takes effect with its declared variant
  and semantics: native quote markup or the declared role is
  present at that call site, verified in the rendered layout,
  not assumed from the class name.
- Source and completeness read in words; a cut excerpt states
  what is hidden with a named path to the whole, and unknown,
  loading, and failed source states are named, never an empty
  quote or a stale excerpt.
- Marks follow the declared language rule in both languages,
  nested quotes keep their order, and quoted Latin runs stay
  isolated without punctuation jumping sides.
- At 1440/1024/768/375 and 200% zoom, no quote, attribution,
  or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Quoted material renders escaped and copies verbatim;
  removing marks, rule, and colour loses no information about
  what is quoted, whose it is, or what follows from it.
- Focus survives expand, collapse, and re-render; a scrolling
  excerpt is a labelled region reachable by keyboard to both
  ends.
- In forced-colors, no distinction was secretly carried by
  rule colour or tint; under reduced-motion, quote transitions
  still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never quote acceptance, and code reading alone never
passes a source, completeness, or mark item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals,
   injected markup, and baked string marks included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, semantics, and mark rule before the verdict, not
   after.
3. **Implement** — Frontend #1 changes the shared quote
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, attribution, and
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
  of 62 keys are wired today. Quote attribution and state text
  follow the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Quotes inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No quote change waives either gate; a destructive
  confirmation quoting a name still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no excerpt is labelled
  fresh, stale, online, or offline from an invented age.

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
one quote score. A quote change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
source and completeness in words, C4 marks follow the
language rule in FA and EN, C5 verbatim, escaped, and
copyable without loss, C6 keyboard, touch, RTL, and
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
the only pass; family and semantics, source and completeness,
mark rule, verbatim handling, and
keyboard/touch/RTL/forced-colors are partial because no
semantic quote markup ships, marks are baked into strings and
change dialect between FA guillemets, EN straight quotes, and
one curly-quoted log excerpt, no excerpt names its source or
completeness or offers a path to the whole, quote styling is
borrowed by help, hint, and toast surfaces with logical and
physical rules side by side, and no forced-colors layer
exists, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| QTE1 | Manager verdict adopting this quote process | Manager, UI/UX |
| QTE2 | One quote family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| QTE3 | Source and completeness in words, FA and EN | Frontend #1, Backend |
| QTE4 | Mark rule declared per language; unbake string marks | Frontend #1, QA |
| QTE5 | Evidence excerpt path to the full material | Frontend #2, Backend |
| QTE6 | Logical rule only; callout separated from quote | Frontend #2, UI/UX |
| QTE7 | Long-excerpt scroll region and focus survival | Frontend #1, QA |
| QTE8 | Quote attribution labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| QTE9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| QTE10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next quoted name, evidence excerpt,
block quote, or callout change so variant, semantics, source,
and marks apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
