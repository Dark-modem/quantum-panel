# Identifier process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (identifier presentation,
identifier variants, truncation and copy wording behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every identifier an operator reads — entity ids, hostnames,
addresses, interface names, key fingerprints, join and bundle
references, and the masked, truncated, unknown, and copied
forms of each. It changes no surface, implements nothing,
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
| Identifier presentation, truncation wording, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared identifier treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Identity, uniqueness, eligibility, and sensitivity semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
an identifier identifies, whether it is unique, and how
sensitive it is; UI/UX states how it is presented, shortened,
and named. Neither may invent the other's half: an identifier
never states an identity, uniqueness, or safety Backend did
not publish, and no short form is derived from a local slice
or a guess.

## 2. Identifiers on merged `dev` today

No identifier component ships, and identifier meaning is
rebuilt per surface in competing dialects. An entity id is a
mono hint beside a name in one dialect (`#${p.id}` in a
`.qs-hint mono` span, `app.js:1815`), a fabricated name in
another (`p.name || ('peer-' + p.id)`, `app.js:1795`, repeated
at `2108`, `3675`, and `3711`), and a DOM id or data attribute
elsewhere (`peer-card-${p.id}`, `app.js:1810`), so the same
identity can read as a label, a name, or nothing at all
depending on the section, and a missing name silently becomes
an identifier wearing a name's clothes. A hostname is bold
prose after a label in the mesh shell (`mesh.js:849`, with a
bare `—` when absent) and a capitalised tile value in another
(`meshtabs.js:3048`), while a generated UUID is assembled by
hand from random bytes in the browser (`meshtabs.js:1186-1187`)
with no declared grouping, case, or copy rule beside it.

Truncation and direction are local. Mono treatment exists —
table cells and code blocks read `--font-mono`
(`enterprise.css:42`, `209`) — but identifier dialects each
decide their own survival: a topology node subtitle is mono,
forced `direction: ltr` with `unicode-bidi: isolate`, and
ellipsised (`enterprise.css:684`), host and core id lines are
mono and isolated but `nowrap` (`enterprise.css:772`, `799`),
and 39 ellipsis declarations across the examined files cut
text with no shared rule for which end of an identifier may
be hidden or how the full value is reached. Latin values are
isolated three ways at once — `<bdi>` 110 times across the
scripts and markup, `dir="ltr"` 162 times, and 62 CSS
`direction`/`unicode-bidi` declarations — with no declared
rule for which mechanism an identifier uses, so an address
can reorder against its label in FA/RTL in one dialect and
hold in another.

Copy and masking are equally local. Clipboard writes are
scattered across dozens of call sites with three behaviours:
a shared helper with fallback and toast (`copyTextSafe`,
`app.js:10638`), direct `navigator.clipboard.writeText` with
a toast (`mesh.js:361`), and direct writes whose failure
only selects the input (`app.js:9334`) or is swallowed, so
the operator cannot tell from the surface whether copying
an identifier worked, failed, or copied a truncated display
form. Masked values keep their own dialect — a masked-empty
field means "keep stored" (`meshtabs.js:1113`) and schema
fields stay masked (`meshtabs.js:2258`) — with no declared
rule stating in words what is hidden, what a copy yields, or
when revealing is allowed. `forced-colors` appears nowhere
in the examined panel files, so an identifier whose state or
sensitivity is carried by tint alone has no system-colour
survival story, and an unknown identifier collapses to a
bare `—` (`mesh.js:849`) instead of a named unknown state.

## 3. The identifier contract

- **An identifier must earn its place.** An identifier is
  shown only when Backend publishes the identity it denotes
  and a manager verdict records why the raw identifier serves
  the operator better than the entity's name alone. An
  identifier never creates an identity, uniqueness, or safety
  Backend did not publish, never substitutes for a label,
  state, or empty state, and operational status is never
  carried by an identifier alone. A fabricated fallback name
  built from an id is forbidden; a missing name is a named
  state in words.
- **One family, named variants, declared semantics.** An
  identifier is exactly one of: entity id (a published row
  identity); host identifier (hostname or address); interface
  identifier (a named device or port identity); fingerprint
  (a published key or bundle reference); join reference (a
  code the operator carries to another surface); or masked
  identifier (a value whose sensitivity Backend publishes).
  Each variant has one class or utility, defined once, and
  states its grouping, case, truncation, and unknown form in
  the same declaration.
- **Identity and sensitivity are stated in words.** Every
  identifier states, in the same place in every dialect,
  what it identifies and, for masked or fingerprint variants,
  what is hidden and why; empty, loading, unknown, and
  failed identifiers keep a named state in words — never a
  bare dash, blank, previous identifier presented as
  current, or a fabricated name. State text follows the
  single copy system in section 7.
- **Shortening is declared, never local.** A short form
  states how many characters survive, from which end, and
  whether the short form is unique, in the variant
  declaration; the same identifier shortens the same way on
  every surface, and a truncated identifier never implies a
  uniqueness Backend did not publish. Ellipsis is a named
  variant behaviour with a keyboard- and touch-reachable path
  to the complete value, never hover-only and never on the
  only copy of a join reference.
- **Copy copies the exact published value.** Copying an
  identifier yields the complete published value, never the
  truncated or masked display text, by keyboard, touch, and
  pointer alike; success and failure are announced in words
  by one declared rule, and a masked identifier states
  before the action whether copy is allowed at all.
- **Direction follows one rule.** Latin identifiers stay one
  token isolated in `<bdi>` under Q4, with one declared
  isolation mechanism for the family; visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, grouping and
  separators never reorder, and no mirroring separates an
  identifier from its label or reverses what a fingerprint
  or address means.
- **Type and survival are declared.** Identifiers read the
  mono token family at or above the 12px floor, wrap or move
  with their label by default, and declare measure and
  shrink behaviour in the same declaration as the variant.
  An identifier present at 1440px is reachable at 375px
  without pushing the page into horizontal scroll at
  1440/1024/768/375 and 200% zoom, and actions beside it
  keep the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`). In forced-colors,
  identifier state and sensitivity survive in system colours
  and words.

## 4. Proposal gate

Every identifier change is one record naming: the change
class (add, re-variant, re-format, re-shorten, re-word,
re-mask, remove); why the entity name, a label, or prose
cannot carry the identity as well; the identity, uniqueness,
and sensitivity semantics as published by Backend, including
what unknown and masked each mean; the variant and its
grouping, truncation, and copy rule; the surfaces and
sections affected; the identifier and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; identifier and state wording in FA and EN;
narrow-width and full-value-path behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing an
identifier to fake a name, hide an unknown behind a dash, or
carry state is forbidden. No identity, uniqueness, or
sensitivity is invented here; an unproven identifier stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Identifier proof, every change

Proof is per surface, never per identifier in isolation, in
FA and EN, light and dark.

- Every identifier actually takes effect with its declared
  variant and semantics: the declared identity, grouping,
  truncation, and unknown form are present at that call site,
  verified in the rendered layout, not assumed from the class
  name or the data field.
- The identifier is announced with its label and what it
  identifies; masked and unknown states read in words, never
  a stale identifier, a bare dash, or a fabricated name.
- Copy yields the exact complete published value by keyboard,
  touch, and pointer, and success and failure announce in
  words; a truncated display never reaches the clipboard.
- Visual, DOM, tab, and assistive order agree in both
  directions; the identifier stays with its label and no
  grouping or separator order is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no identifier, label,
  or action is hidden, clipped without a full-value path, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Focus survives update and re-render, and removing colour
  loses no state or sensitivity information.
- In forced-colors, no signal was secretly carried by tint;
  under reduced-motion, identifier transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never identifier acceptance, and code reading alone
never passes an identity or sensitivity item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, truncation wording, and copy rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared identifier
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, formatting, copy,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect or formatter needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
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
  of 62 keys are wired today. Identifier unknown, empty, and
  state text follow the same rule; no identifier state is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Identifiers inside
  that drawer follow this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No identifier change waives either gate; a
  destructive action beside an identifier still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no identifier calls a
  surface fresh, stale, online, or offline from an invented
  age, and no bulk-selection identifier pattern is introduced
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
one identifier score. An identifier change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
identity, sensitivity, and named states stated, C4 grouping,
truncation, and copy rules declared, C5 direction honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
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
the only pass; family and semantics, identity and named
states, grouping, truncation and copy rules, direction, and
keyboard/touch/RTL/forced-colors are partial because
identifiers are rebuilt per surface as hint, fabricated name,
or DOM attribute, unknown collapses to a bare dash, ellipsis
and nowrap survival is decided per dialect with no
full-value path, isolation uses three competing mechanisms,
copy success and failure announce three different ways, and
there is no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| IDN1 | Manager verdict adopting this identifier process | Manager, UI/UX |
| IDN2 | One identifier family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| IDN3 | Identity, sensitivity, and named unknown states in words | Frontend #1, Backend |
| IDN4 | Grouping, case, and truncation rules declared once | Frontend #1, QA |
| IDN5 | Copy yields the exact complete value; success and failure announced | Frontend #2, Backend |
| IDN6 | Masked identifier wording and reveal rules published | Backend, UI/UX |
| IDN7 | Direction and isolation parity in FA/RTL and EN/LTR | Frontend #2, UI/UX |
| IDN8 | Narrow-width survival and full-value path | Frontend #1, QA |
| IDN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| IDN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next entity id, hostname, fingerprint,
join reference, or masked identifier change so variant,
truncation, copy, and direction rules apply from the start.
It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
