# Hint process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (hint presentation, naming,
hint variants, association and wording behaviour, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that helps an operator act correctly before
acting — field hints, format and consequence notes, section
and card guidance, empty-state next steps, wizard guidance,
and inline help beside a control — and how that help is
declared and associated. It changes no surface, implements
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
| Hint presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared hint treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Data, eligibility, threshold and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
a value must be, what an action does, and what a limit means;
UI/UX states how that help is presented and associated.
Neither may invent the other's half: a hint never states a
format, range, consequence, or importance Backend did not
publish, and no threshold, eligibility, or priority rule is
derived from small type or a local guess.

## 2. Hints on merged `dev` today

No hint component ships, and hint meaning is rebuilt per
surface in competing dialects. The word hint appears 404
times across the panel files, but as class dialects, not one
family: `.qs-hint` 204 times, defined once in the page shell
(`index.html:203`) at `--fs-small` in `--dim`; `.ent-help` 54
times (`enterprise.css:200`), the same size and colour under
another name; `.u-hint-12` and `.u-hint-11` utilities that bake
the size into the name (`base.css:172`), the 11px one below
the declared 12px floor; `.field .hint` in the mesh dialect
(`quantum-mesh.css:148`); `.mtb-help-text` with an accent rule
(`enterprise.css:3086`); and local one-offs such as
`.pbw-hint` at 12.5px (`enterprise.css:2526`),
`.tun-empty-hint` (`index.html:661`), and
`.mtb-del-foot-hint` (`enterprise.css:3118`). The same help
ships as a hint, a help, a note, a sub-line, or a placeholder
depending on the section, and its hint nature is carried by
proximity and styling alone.

Association is local and uneven. `aria-describedby` appears
only 6 times across the panel files — three performance
inputs (`index.html:2716`, `2721`, `2745`), the login form,
and the scripted field-error path (`app.js:126`, `130`) — so
almost no hint is programmatically tied to the control it
explains; reading order alone implies the relationship, and
the one scripted association is for errors, not help. Help
also hides outside hints entirely: `title=` appears 113 times
and `placeholder` 149 times in the script and markup files,
so format help can live only in hover text or vanish the
moment the operator starts typing. Some hints are baked in
one language only, as literal English under a control
(`index.html:3868`, `3875`, `3911`) beside `data-i18n` hints
elsewhere, so the same guidance is translated on one surface
and fixed on another.

Size, colour, and survival drift locally. Hint text is set
from `--fs-small` or `--fs-caption` in some dialects, at
literal 12px, at 12.5px (`enterprise.css:2108`, `2526`), and
below the floor through `.u-hint-11`; colour alternates
between `--dim`, `--mu`, and `--tx2` with no rule for which
one a field hint, guidance note, or consequence takes. A hint
can also disappear by width: the delete-dialog foot hint is
`display:none` below 760px (`enterprise.css:3121`), so help
present on desktop is absent exactly where space is tightest,
with no named path to it. `forced-colors` appears nowhere in
the panel files, so a hint whose hierarchy is carried by
muted colour or an accent rule alone has no system-colour
survival story.

## 3. The hint contract

- **A hint must earn its help.** Content is presented as a
  hint only when it is real, Backend-published content and a
  manager verdict records why it helps before the action:
  what format is expected, what the action does, what a
  limit means, or what to do next. A hint never creates a
  format, range, consequence, or importance Backend did not
  publish, never substitutes for a label, error, or empty
  state, and operational status is never carried by a hint
  alone. Inventing a hint dialect per section is forbidden.
- **One family, named variants, declared semantics.** A hint
  is exactly one of: field hint (format, unit, or example
  under a control); consequence hint (what saving, applying,
  or deleting will do, beside the action); guidance hint
  (how a section, card, or wizard step works, before its
  controls); empty-state hint (why a surface is empty and
  the named next step); or recovery hint (how to fix a
  rejected value, beside its error). Each variant has one
  class or utility, defined once, and states its association
  rule in the same declaration.
- **Association is declared, not implied.** Every hint is
  programmatically tied to the control, action, or surface
  it helps — `aria-describedby` for a control, a declared
  grouping for guidance — so assistive technology reaches
  the help with its subject, in FA and EN. Proximity, small
  type, and muted colour never carry the relationship alone;
  a hint is never baked into markup in one language only,
  and `title` or `placeholder` alone is never the hint: a
  placeholder may repeat an example, never carry the only
  copy of the format.
- **Format, limit, and consequence are stated in words.**
  Where a hint qualifies a value or action, its format,
  unit, range, and consequence are reachable in words, with
  the denominator stated where a proportion or limit is
  shown. Empty, loading, and failed surfaces keep a named
  hint or state text and never present the previous hint as
  current. State text follows the single copy system in
  section 7.
- **Type and colour come from tokens only.** Hint text is
  set from the declared hint token at or above the 12px
  floor, in the one muted colour the variant declares, with
  contrast proven in light and dark. Literal sizes,
  half-pixel sizes, size-named utilities, and sub-floor sizes
  are retired; hierarchy is never carried by shrinking below
  the floor or by colour alone.
- **A hint survives every width.** A hint wraps with its
  control or surface by default; hiding, clamping, or
  ellipsising help at a narrow width is a named variant
  behaviour with a keyboard- and touch-reachable path to the
  complete hint, never hover-only, and never on a format,
  consequence, or recovery statement. Help present at
  1440px is reachable at 375px.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the hint stays with its subject in both
  directions, Latin identifiers, examples, and numbers stay
  isolated in `<bdi>` under Q4, and no mirroring separates a
  hint from what it explains or reverses what a range means.
- **Hints keep their identity and actions.** Each hint names
  what it helps in words, state and freshness are stated
  beside it and never by colour alone, and any action inside
  or beside a hint is a real control keeping the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`). A non-interactive hint takes no tab
  stop; a link inside a hint declares its destination in
  words.
- **Size and survival are declared.** A hint wraps with its
  container without clipping its subject, values, or actions
  at 1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and declares its measure or clamp
  rule in the same declaration as its variant. In
  forced-colors, hint hierarchy and state survive in system
  colours and words; under reduced-motion, hint entry or
  update transitions still without moving content or
  implying a value change that did not happen.

## 4. Proposal gate

Every hint change is one record naming: the change class
(add, re-variant, re-associate, re-word, re-size, restyle,
remove); why a label, prose, caption, or error cannot carry
the help as well; the format, limit, and consequence
semantics as published by Backend, including what each
hinted value or action means; the variant and its association
rule; the surfaces and sections affected; the hint and
call-site denominator counted on merged `dev` before the
change, script-injected markup included; hint wording in FA
and EN; narrow-width and full-text-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a hint
to fake data, hide required values, or carry state is
forbidden. No format, limit, or eligibility is invented here;
an unproven hint stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Hint proof, every change

Proof is per surface, never per hint in isolation, in FA and
EN, light and dark.

- Every hint actually takes effect with its declared variant
  and semantics: the declared association is present at that
  call site, verified in the rendered layout, not assumed
  from the class name.
- The hint is announced with its subject; format, unit,
  range, and consequence read in words, and empty, loading,
  and failed states are named, never a stale hint or a blank
  line.
- Visual, DOM, tab, and assistive order agree in both
  directions; the hint stays with its subject and no range
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no hint, value, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, narrow-width hints keep their full-text path, and
  actions keep the 32/44 floors.
- Hint hierarchy and state read from words beside the
  subject; removing colour and small type loses no
  information.
- Focus survives update and re-render; links inside hints
  are reachable by keyboard with destination announced.
- In forced-colors, no hierarchy or state signal was secretly
  carried by colour or tint; under reduced-motion, hint
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never hint acceptance, and code reading alone never
passes an association or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant and association rule before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared hint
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
  of 62 keys are wired today. Hint state and empty text
  follow the same rule; no hint is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Hints inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No hint change waives either gate; a destructive
  hinted action still confirms with focus on Cancel, and a
  busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no hint labels a surface
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection hint pattern is introduced under D1.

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
one hint score. A hint change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
association declared and wording in words, C4 format, limit,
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
format and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because hints are
rebuilt per surface as `.qs-hint`, `.ent-help`, size-named
utilities, and local one-offs with no hint semantics, almost
none is programmatically associated with its subject, meaning
hides in hover-only `title` and vanishing `placeholder`, some
hints are baked in one language, sizes drift to literal,
half-pixel, and sub-floor values, help disappears below
760px with no named path, and no forced-colors layer exists,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| HNT1 | Manager verdict adopting this hint process | Manager, UI/UX |
| HNT2 | One hint family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| HNT3 | Association declared for every hint, FA and EN | Frontend #1, Backend |
| HNT4 | Format, unit, range, and consequence in words | Frontend #1, QA |
| HNT5 | Empty, loading, and failed hint states named | Frontend #2, Backend |
| HNT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| HNT7 | Narrow-width survival, full-text path, focus survival | Frontend #1, QA |
| HNT8 | Hint state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| HNT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| HNT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next field hint, consequence note,
guidance block, empty-state next step, or wizard help change
so variant, association, wording, and narrow-width survival
apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last,
after a recount.
