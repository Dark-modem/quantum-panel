# Label process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (label presentation, naming,
label variants, association and wording behaviour, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that names a control, value, group, or region
for an operator — field labels, group and radio/checkbox
labels, icon-only and region names, KPI and stat labels, and
required/optional and unit wording inside a label — and how
that name is declared and associated. It changes no surface,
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
| Label presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared label treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a value is, whether it is required, and what a limit means;
UI/UX states how that name is presented and associated.
Neither may invent the other's half: a label never states a
requirement, unit, range, or importance Backend did not
publish, and no threshold, eligibility, or priority rule is
derived from small type or a local guess.

## 2. Labels on merged `dev` today

No label component ships, and label meaning is rebuilt per
surface in competing dialects. The examined panel files carry
272 `<label>` tags, 238 `aria-label` attributes, and 34
`aria-labelledby` attributes, but as local dialects, not one
family: `.qs-label` is defined once in the page shell
(`index.html:202`) at `--fs-body`, weight 600; `.kpi-label`
(`index.html:244`) is `--fs-small` in `--mu` at weight 500;
`.wd-stat-label` (`index.html:810`) is literal 12px, uppercase,
letter-spaced, in `--dim`; `.u-label-up` labels some fields
(`index.html:2424`, `3792`); and other labels are utility
stacks such as `u-fs-12 u-fw-700 u-ls-06 u-upper u-c-mu`
(`index.html:3812`) or `u-fs-12 u-fw-700 u-c-tx2`
(`index.html:3864`). The same naming job ships as a field
label, a KPI caption, an uppercase stat label, or a utility
stack depending on the section, and its label nature is
carried by proximity and styling alone.

Association is local and uneven. Many labels are correctly
tied with `for` (`index.html:1953`, `2343`, `3644`), and the
login fields keep screen-reader-only labels
(`index.html:1472`, `1479`), but other `<label>` elements
name no control at all: `.qs-label` is used as a step heading
with no `for` (`index.html:2303`, `2313`, `2466`), a bare
`<label>` heads a radio group (`index.html:2827`, `2893`),
and a utility-stack label has no `for` (`index.html:3812`).
Naming also hides outside labels entirely: `title=` appears
113 times and `placeholder` 153 times in the examined files,
so a name can live only in hover text or vanish the moment
the operator starts typing. Some labels are baked in one
language only, as literal English beside the control
(`index.html:2044`, `2224`, `3296`) beside `data-i18n` labels
elsewhere (`index.html:1953`, `2343`), so the same field is
translated on one surface and fixed on another; required and
optional state and units are likewise baked into label text
locally — "(optional)" (`index.html:2063`, `2486`), "TTL
(seconds)" (`index.html:2225`), "Mbit/s" (`index.html:3576`)
— with no shared rule for which part is name, which is
requirement, and which is unit.

Size, colour, and case drift locally. Label text is set from
`--fs-body` or `--fs-small` in some dialects, at literal 12px
in others, and through size-named utilities elsewhere; colour
alternates between `--tx`, `--mu`, `--dim`, and `--tx2` with
no rule for which one a field, group, or stat label takes,
and uppercase with letter-spacing is applied by dialect, not
by meaning — a transformation that cannot apply to Persian
text the same way. `forced-colors` appears nowhere in the
examined panel files, so a label whose hierarchy is carried
by muted colour, weight, or case alone has no system-colour
survival story.

## 3. The label contract

- **A label must earn its name.** Content is presented as a
  label only when it is real, Backend-published content and a
  manager verdict records why it names that control, value,
  group, or region. A label never creates a requirement,
  unit, range, or importance Backend did not publish, never
  substitutes for a hint, error, heading, or empty state, and
  operational status is never carried by a label alone.
  Inventing a label dialect per section is forbidden.
- **One family, named variants, declared semantics.** A label
  is exactly one of: field label (names one control);
  group label (names a radio, checkbox, or field group);
  choice label (names one option inside a group); value
  label (names a KPI, stat, or read-only value); or region
  name (names a card, drawer, dialog, or landmark for
  assistive technology). Each variant has one class or
  utility, defined once, and states its association rule in
  the same declaration. A `<label>` element is used only
  where it labels a control or choice; a step or section
  heading is a heading, never a label without a control.
- **Association is declared, not implied.** Every field and
  choice label is programmatically tied to its control —
  `for`/`id` or wrapping — every group label is tied to its
  group, and every region name is declared with
  `aria-labelledby` or `aria-label`, so assistive technology
  reaches the name with its subject, in FA and EN. Proximity,
  small type, and muted colour never carry the relationship
  alone; a label is never baked into markup in one language
  only, and `title` or `placeholder` alone is never the
  label: a placeholder may repeat an example, never carry
  the only copy of the name.
- **Requirement, unit, and range are stated in words.**
  Where a label qualifies a value, whether it is required or
  optional, its unit, and its range are reachable in words
  in the same place in every dialect, with the denominator
  stated where a proportion or limit is shown. Empty,
  loading, and failed surfaces keep a named label or state
  text and never present the previous label as current.
  State text follows the single copy system in section 7.
- **Type and colour come from tokens only.** Label text is
  set from the declared label token at or above the 12px
  floor, in the one colour the variant declares, with
  contrast proven in light and dark. Literal sizes,
  half-pixel sizes, size-named utilities, and sub-floor sizes
  are retired; hierarchy is never carried by shrinking below
  the floor, by colour alone, or by uppercase/letter-spacing
  that does not survive FA text.
- **A label survives every width.** A label wraps with its
  control or value by default; hiding, clamping, or
  ellipsising a name at a narrow width is a named variant
  behaviour with a keyboard- and touch-reachable path to the
  complete label, never hover-only, and never on a required,
  unit, or consequence statement. A name present at 1440px
  is reachable at 375px.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the label stays with its subject in
  both directions, Latin identifiers, units, and numbers
  stay isolated in `<bdi>` under Q4, and no mirroring
  separates a label from what it names or reverses what a
  range means.
- **Labels keep their identity and actions.** Each label
  names what it labels in words, state and freshness are
  stated beside it and never by colour alone, and any action
  inside or beside a label is a real control keeping the
  32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). Clicking a field
  or choice label focuses or toggles its control; a
  non-interactive value label takes no tab stop.
- **Size and survival are declared.** A label wraps with its
  container without clipping its subject, values, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and declares its measure or clamp
  rule in the same declaration as its variant. In
  forced-colors, label hierarchy and state survive in system
  colours and words; under reduced-motion, label entry or
  update transitions still without moving content or
  implying a value change that did not happen.

## 4. Proposal gate

Every label change is one record naming: the change class
(add, re-variant, re-associate, re-word, re-size, restyle,
remove); why a heading, hint, caption, or prose cannot carry
the name as well; the requirement, unit, and range semantics
as published by Backend, including what each labelled value
or control means; the variant and its association rule; the
surfaces and sections affected; the label and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; label wording in FA and EN;
narrow-width and full-text-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a
label to fake data, hide required values, or carry state is
forbidden. No requirement, unit, or eligibility is invented
here; an unproven label stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Label proof, every change

Proof is per surface, never per label in isolation, in FA and
EN, light and dark.

- Every label actually takes effect with its declared
  variant and semantics: the declared association is present
  at that call site, verified in the rendered layout, not
  assumed from the class name.
- The label is announced with its subject; requirement,
  unit, and range read in words, and empty, loading, and
  failed states are named, never a stale label or a blank
  line.
- Visual, DOM, tab, and assistive order agree in both
  directions; the label stays with its subject and no range
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no label, value, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, narrow-width labels keep their full-text path, and
  actions keep the 32/44 floors.
- Label hierarchy and state read from words beside the
  subject; removing colour, case, and small type loses no
  information.
- Focus survives update and re-render; clicking a label
  reaches its control by keyboard, touch, and pointer alike.
- In forced-colors, no hierarchy or state signal was secretly
  carried by colour or tint; under reduced-motion, label
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never label acceptance, and code reading alone never
passes an association or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and association rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared label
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
  of 62 keys are wired today. Label state and empty text
  follow the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Labels inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No label change waives either gate; a destructive
  labelled action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no label calls a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection label pattern is introduced under D1.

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
one label score. A label change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
association declared and wording in words, C4 requirement,
unit, and named states stated, C5 direction and values honest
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
the only pass; family and semantics, association and wording,
requirement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because labels
are rebuilt per surface as `.qs-label`, `.kpi-label`,
uppercase stat labels, and utility stacks with no label
semantics, some `<label>` elements name no control, meaning
hides in hover-only `title` and vanishing `placeholder`, some
labels are baked in one language, requirement and unit
wording is local, sizes and case drift by dialect, and no
forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LBL1 | Manager verdict adopting this label process | Manager, UI/UX |
| LBL2 | One label family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LBL3 | Association declared for every label, FA and EN | Frontend #1, Backend |
| LBL4 | Requirement, unit, and range in words | Frontend #1, QA |
| LBL5 | Empty, loading, and failed label states named | Frontend #2, Backend |
| LBL6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| LBL7 | Narrow-width survival, full-text path, focus survival | Frontend #1, QA |
| LBL8 | Label state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LBL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LBL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next field label, group label, KPI
label, region name, or required/optional wording change so
variant, association, wording, and narrow-width survival
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
