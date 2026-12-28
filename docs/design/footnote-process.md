# Footnote process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (footnote presentation, naming,
footnote variants, reference and back-reference behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that qualifies another surface from below it —
provenance, source, freshness, method, and caveat lines under
cards, tables, figures, and values, and any reference marker
that points to them. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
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
| Footnote presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared footnote treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a footnote qualifies, where the value came from, and what its
caveat means; UI/UX states how that qualification is
presented, referenced, and reached. Neither may invent the
other's half: a footnote never states a source, age, method,
or importance Backend did not publish, and no threshold,
eligibility, or priority rule is derived from small type or a
local guess.

## 2. Footnotes on merged `dev` today

No footnote component ships, and footnote meaning is rebuilt
per surface in competing dialects. The word footnote survives
only in comments — the live-traffic card where "the lifetime
total is a footnote" (`index.html:299`, `app.js:1466`) — while
footnote semantics are absent: `<sup>` appears zero times and
`doc-endnote` and `doc-noteref` roles zero times across the
panel files, so nothing declares a reference, a note, or a
path between them. What an operator reads as a footnote is a
neighbouring `-note`, `-meta`, `-sub`, or hint line whose
footnote nature is carried by proximity and styling alone:
`-note` appears 30 times and `-meta` 30 times, `.qs-hint`
204 times and `.ent-help` 53 times, beside 35 native `<small>`
elements, so the same qualification ships as a note, a meta
line, a hint, or small text depending on the section.

The `-foot` dialect mostly means something else. `-foot`
appears 56 times, but its named surfaces are action bars, not
notes: `.sidebar-foot` (`index.html:126`), `.drawer-foot`
with full-width buttons (`index.html:662-663`), `.rs-foot`
(`index.html:1026`), `.xr-wiz-foot`
(`enterprise.css:1124`), and `.pal-foot` keyboard hints
(`enterprise.css:393`) that vanish on touch
(`enterprise.css:403`). Provenance text and actions therefore
share one suffix: `.doc-box-foot` mixes a `qs-hint`
explanation with controls (`index.html:866`,
`app.js:8334`), and `.hc-foot` mixes an uptime label with a
status pill (`index.html:1604`), so a reader cannot tell from
the dialect whether the bottom line qualifies the surface or
operates it.

Association and survival are local and uneven.
`aria-describedby` appears only 6 times across the panel
files, so almost no footnote-like line is programmatically
tied to the value, table, or card it qualifies; reading order
alone implies the relationship, and no back-reference returns
the reader to the qualified surface. Meaning also hides
outside footnotes entirely: `title=` appears 113 times,
including truncated error and detail text whose full value
lives only in `title` (`app.js:10456`, `10564`), so a
footnote-sized caveat can be reachable only by hover. Size
and colour drift locally: meta lines take the 12px token
(`index.html:856`), literal 12px with an 11.5px mono
neighbour (`meshtabs.js:688`), or `--dim` instead of `--mu`
(`enterprise.css:393`), and an empty meta line simply
disappears (`index.html:858`) with no named unknown state.
`forced-colors` appears nowhere in the panel files, so a
footnote whose hierarchy is carried by muted colour and a
top border alone has no system-colour survival story.

## 3. The footnote contract

- **A footnote must earn its place below.** Content is
  presented as a footnote only when it is real,
  Backend-published content and a manager verdict records why
  it qualifies rather than names: provenance, source,
  freshness, method, coverage, or caveat for a named surface.
  A footnote never creates data, source, age, or importance
  Backend did not publish, never substitutes for a heading,
  label, caption, or empty state, and operational status is
  never carried by a footnote alone. Inventing a footnote
  dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  footnote is exactly one of: provenance footnote (where a
  value came from); freshness footnote (when it was measured
  or updated); method footnote (how it was computed or
  sampled); coverage footnote (what membership or denominator
  it covers); caveat footnote (what limits or exceptions
  apply); or reference footnote (a numbered note reached from
  a marker in the qualified surface). Each variant has one
  class or utility, defined once, states its association and
  reference rule in the same declaration, and is never an
  action bar: controls live in a named footer variant, never
  inside a footnote.
- **Reference and back-reference are declared, not implied.**
  Every footnote is programmatically tied to the surface it
  qualifies — `aria-describedby`, or a reference link with
  `doc-noteref` semantics and a back-reference to the marker —
  so assistive technology reaches the qualification with its
  surface and the reader can return, in FA and EN. Proximity,
  small type, and muted colour never carry the relationship
  alone; a footnote is never baked into markup in one
  language only, a marker is never a bare glyph or number
  without a name in words, and `title` alone is never the
  footnote.
- **Source, age, and denominator are stated in words.** Where
  a footnote qualifies a value, its source, measurement age,
  coverage, and denominator are reachable in words ("3 of 12"
  where a proportion is shown), and a longer explanation is
  reachable where the footnote cannot carry it. Empty,
  loading, and failed surfaces keep a named footnote or state
  text and never present the previous footnote as current,
  and a footnote never silently disappears when its data is
  unknown. State text follows the single copy system in
  section 7.
- **Type and colour come from tokens only.** Footnote text is
  set from the declared caption token at or above the 12px
  floor (`tokens.css:57`), in the one muted colour the
  variant declares, with contrast proven in light and dark.
  Literal sizes, half-pixel sizes, and sub-floor sizes are
  retired; hierarchy is never carried by shrinking below the
  floor, by colour alone, or by a border alone.
- **Truncation keeps a named path to the full text.** A
  footnote wraps by default; clamping or ellipsis is a named
  variant behaviour with a keyboard- and touch-reachable path
  to the complete footnote, never hover-only, and never on a
  consequence, error, source, or freshness statement. A
  footnote that only exists on hover-capable pointers is
  forbidden.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the footnote stays with its surface in
  both directions, marker numbering follows reading order in
  both directions, Latin identifiers and numbers stay
  isolated in `<bdi>` under Q4, and no mirroring separates a
  footnote from what it qualifies or reverses what an age or
  range means.
- **Footnotes keep their identity and actions.** Each
  footnote names what it qualifies in words, state and
  freshness are stated beside it and never by colour alone,
  and any action inside or beside a footnote is a real
  control keeping the 32px fine-pointer and 44px touch
  floors (`tokens.css:77-78`, `base.css:191-194`). A
  non-interactive footnote takes no tab stop; a reference
  marker and any link inside a footnote declare their
  destination in words.
- **Size and survival are declared.** A footnote wraps with
  its container without clipping its surface, values, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and declares its measure
  or clamp rule in the same declaration as its variant. In
  forced-colors, footnote hierarchy and state survive in
  system colours and words; under reduced-motion, footnote
  entry or update transitions still without moving content
  or implying a value change that did not happen.

## 4. Proposal gate

Every footnote change is one record naming: the change class
(add, re-variant, re-reference, re-word, re-size, restyle,
remove); why a caption, hint, prose, or stat cannot carry the
qualification as well; the data, source, age, and threshold
semantics as published by Backend, including what each
qualified value means; the variant and its reference rule;
the surfaces and sections affected; the footnote and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; footnote wording in FA and
EN; truncation and full-text-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
footnote to fake data, hide required values, or carry state
is forbidden. No data, source, or eligibility is invented
here; an unproven footnote stays unbuilt. A proposal without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Footnote proof, every change

Proof is per surface, never per footnote in isolation, in FA
and EN, light and dark.

- Every footnote actually takes effect with its declared
  variant and semantics: the declared association or
  reference is present at that call site, verified in the
  rendered layout, not assumed from the class name.
- The footnote is announced with its surface; source, age,
  coverage, and denominator read in words, the marker and
  back-reference work by keyboard, and empty, loading, and
  failed states are named, never a stale footnote or a blank
  line.
- Visual, DOM, tab, and assistive order agree in both
  directions; the footnote stays with its surface, numbering
  follows reading order, and no age or range is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no footnote, value, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, clamped footnotes keep their full-text path, and
  actions keep the 32/44 floors.
- Footnote hierarchy and state read from words beside the
  surface; removing colour, border, and small type loses no
  information.
- Focus survives update and re-render; markers and links
  inside footnotes are reachable by keyboard with destination
  announced, and following a reference returns focus by its
  back-reference.
- In forced-colors, no hierarchy or state signal was secretly
  carried by colour or tint; under reduced-motion, footnote
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never footnote acceptance, and code reading alone
never passes a reference or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and reference rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared footnote
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, reference, and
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
  of 62 keys are wired today. Footnote state and empty text
  follow the same rule; no footnote is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Footnotes inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No footnote change waives either gate; a
  destructive footnoted action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no footnote labels a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection footnote pattern is introduced under D1.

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
one footnote score. A footnote change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
reference declared and wording in words, C4 source, age, and
named states stated, C5 direction and values honest in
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
the only pass; family and semantics, reference and wording,
source and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because footnotes
are rebuilt per surface as note, meta, sub-line, and hint
dialects with no footnote semantics, the `-foot` suffix mostly
names action bars, almost none is programmatically associated
with its surface or reachable by a named reference, meaning
hides in hover-only `title`, sizes drift to literal and
half-pixel values, an unknown footnote silently disappears,
and no forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FNT1 | Manager verdict adopting this footnote process | Manager, UI/UX |
| FNT2 | One footnote family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| FNT3 | Reference and back-reference declared for every footnote, FA and EN | Frontend #1, Backend |
| FNT4 | Source, age, coverage, and denominator in words | Frontend #1, QA |
| FNT5 | Empty, loading, and failed footnote states named | Frontend #2, Backend |
| FNT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| FNT7 | Truncation full-text path and focus survival | Frontend #1, QA |
| FNT8 | Footnote state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FNT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FNT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next provenance, freshness, method,
coverage, or caveat line, or reference marker, change so
variant, reference, wording, and truncation apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
