# Default process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (default presentation, naming,
default variants, provenance and reset presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every default shown to an operator — preselected values,
engine and system defaults, reset targets, fallbacks,
appearance preferences, and an explicit no-default choice.
It changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.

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
| Default presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared default treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Default identity, value, scope, eligibility, effect, reset and lifecycle semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each default is, whom it applies to, when it applies, and what
accepting, changing, or resetting it changes; UI/UX states how
that default is presented, named, selected, and reached.
Neither may invent the other's half: a default never states an
effect, eligibility, recommendation, or safety Backend did not
publish, and no current value is inferred from a label or a
local guess.

## 2. Defaults on merged `dev` today

No default component ships, and default meaning is rebuilt per
surface in competing dialects. The word `default` appears 121
times across the eleven panel files checked, while
`forced-colors` appears nowhere; identity, provenance, scope,
selection, recommendation, and modification are carried only
by adjacency, local classes, and styling.

A preselected transport is a baked label in one dialect and a
rebuilt local choice in another. Three setup surfaces ship TCP
already selected and labelled `TCP (Default)` in English
(`index.html:2352`, `2426`, `2499`), while changing engine
family rebuilds the select in script, starts FRP from TCP and
Backhaul from TCPMUX, and supplies those values again when the
payload is built (`app.js:4008-4038`; `topology.js:2021-2035`,
`2253-2254`), so an unpublished value can read as the chosen
and active transport. Setup values mix sources in the same
form: Backend `local_public` and GRE values are copied into
empty fields beside hardcoded GRE addresses and a local 7000
port fallback (`app.js:3910-3928`), and peer hints write a
suggested port and GRE pair directly into empty inputs
(`app.js:2478-2496`) without words saying which values are
published, suggested, or typed by the operator.

Engine and method defaults contradict one another. One tunnel
list states that no engine is the default or suggested one
and that the mark was removed (`meshtabs.js:1622-1623`), while
the mesh shell and wizard still call Matrix the default and
recommended engine (`mesh.js:93-94`; `wizard.js:313`, `327`)
and the cores catalogue tags it Recommended and Default
(`app.js:12742-12743`). An engine-default method is, by
contrast, honestly named in FA and EN with its no-pin meaning
and empty-catalogue state (`meshtabs.js:257-261`, `2043`,
`2120`) — proof the honest dialect exists, but only locally.
Schema defaults are copied into wizard inputs as ordinary
typed values (`wizard.js:261`, `268`; `meshtabs.js:2070`)
with no provenance retained beside the field.

Reset, safety, and appearance defaults lose their terms.
Reset to Defaults names its consequences only inside the
confirmation — Auto Pool on, encryption, compression, and
multiplexing off, then a tunnel restart (`app.js:6089`) — not
beside the button (`index.html:2668`). Safety defaults are
prose in hints: auto-restart and benchmark failover are off
by default (`index.html:2786`; `app.js:958`), multiplexing is
off by default with an equality requirement on both ends
(`app.js:701`), and a numeric default of 8 is a hint under its
field (`index.html:2746`). Appearance defaults are absence:
the default blue accent is represented by deleting the
attribute and storage key rather than naming a default
(`app.js:9069-9075`), storage failure silently makes the
choice session-only, and blocked storage silently keeps the
default dark theme and language (`index.html:35`, `45`;
`app.js:1463`). One word, default, thus means a baked
preselection, a payload fallback, a contradicted engine tag,
an honest no-pin method, a restart target, a safety posture,
and a deleted storage key.

## 3. The default contract

- **A default must earn its place.** A default is presented
  only when it identifies a real, Backend-published starting
  value, scope, and effect, and a manager verdict records why
  preselection, rather than an empty choice or a state word,
  carries the meaning. A default never creates a value,
  eligibility, effect, safety, or recommendation Backend did
  not publish, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by a
  default alone. Inventing a default dialect per section is
  forbidden.
- **One family, named variants, declared semantics.** A
  default is exactly one of: initial (the published value
  preselected before any operator choice); engine/system (the
  value a named engine or system applies when nothing is
  pinned); reset target (the published value set a reset
  restores); fallback (the published value used only when a
  named primary is unavailable); appearance (a
  presentation-only preference with no operational effect);
  or no-default (an explicit empty choice requiring an
  operator decision). Each variant states its subject, value
  basis, scope, and effect in the same declaration and is
  never a second badge in default clothing.
- **Identity, provenance, and scope are stated in words.**
  Every default names what it applies to, where its value
  came from, and when it applies in FA and EN where the
  surface does not already name them. A default is never
  baked into markup in one language only, a suggested or
  schema value keeps its provenance beside the field until
  accepted or edited, and `title` alone is never the default.
- **Effect and recommendation are Backend semantics, stated
  once.** What accepting, changing, resetting, or falling
  back does, whom it is eligible for, and what happens on
  failure are published by Backend; the UI presents that
  verdict and never re-derives it from a label, hint, engine
  name, or local fallback. A Recommended tag is shown only
  with its published basis and evidence, and default and
  recommended are never collapsed into one tag.
- **Default, chosen, current, and recommended are four
  facts.** The value preselected for an operator, the value
  they chose, the value now in effect, and a value
  recommended to them are named separately in words and never
  collapsed into one `selected` attribute, `on` class, check
  glyph, or tag. A context-driven swap is announced before
  commitment, and accepting a default names what it replaces
  and what operator input it preserves.
- **Unknown, loading, and failed are three states.** An
  unreported, unpublished, or unavailable default is named in
  words and never a bare dash, an empty field silently
  refilled, a hardcoded fallback, or a deleted storage key; a
  failed load, save, or reset names the failure and the
  retry, and a session-only preference says so. Where a
  default is loading, the surface keeps its named state text
  and never presents the previous value as current. State
  text follows the single copy system in section 7.
- **Editing and resetting stay honest.** Editing any
  defaulted value makes the result custom or modified-from in
  words at the moment of editing; the original default is
  retained only as provenance, never as the identity of a
  different value. A reset names every value it restores,
  every operator value it discards, and every restart or
  interruption it causes beside the action, before
  confirmation. Copying a default copies the exact published
  value with subject, variant, and scope, never a label
  alone, and secrets inside a value are never default text.
- **Type and colour come from tokens only.** Default text is
  set from the declared token at or above the 12px floor
  (`tokens.css:57`), mono presentation comes from the token
  family, and control geometry comes from spacing tokens.
  Literal sizes and per-section default geometry are retired;
  selection and effect are never carried by shrinking below
  the floor or by colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; default names and technical values stay
  isolated in `<bdi>` under Q4, subject and effect words stay
  with them, and no mirroring reverses default and chosen,
  current and reset target, or a default and its subject.
  Fixed agent order under D4 is never re-sorted by a default.
- **Defaults keep their identity and actions.** Each default
  names its subject in words, value, provenance, and effect
  are stated beside it and never by colour or glyph alone,
  and any action inside or beside a default is a real control
  keeping the 32px fine-pointer and 44px touch floors, with
  one declared keyboard model per variant. No default action,
  value summary, or exact value is reachable only by hover.
- **Size and survival are declared.** A default wraps with
  its surface without clipping subject, value, provenance,
  effect, or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating default is a named variant with a
  keyboard-reachable path to the full value summary. In
  forced-colors, default identity and selection survive in
  system colours and words; under reduced-motion, default
  updates still without moving content or implying a change
  that did not happen.

## 4. Proposal gate

Every default change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an empty
choice, a state word, or direct labelling cannot carry the
meaning as well; the identity, value, scope, eligibility, effect, reset,
and lifecycle semantics as published by Backend, including
what each default applies to; the variant and its selection,
provenance, and exactness rule; the surfaces and sections
affected; the default and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; default wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
queued. Repurposing a default to fake an effect, hide a
modification, or carry state is forbidden. No data, value, or comparison is
invented here; an unproven default stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Default proof, every change

Proof is per surface, never per default in isolation, in FA
and EN, light and dark.

- Every default actually takes effect with its declared
  variant and semantics: the declared subject, value basis,
  and effect are present at that call site, verified in the
  rendered layout, not assumed from the formatter name.
- The default is announced with its subject and variant;
  default, chosen, current, recommended, modified-from, and failed states read
  in words, and empty, loading, and failed states are named,
  never a stale default, an empty object, or a silent
  fallback.
- Visual, DOM, tab, and assistive order agree in both
  directions; the name and its words stay together, and no
  default/chosen or current/reset-target pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, value,
  effect, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity, provenance, selection, and effect read from words
  beside the default; removing colour, meter, and card styling
  loses no information.
- Focus survives update and re-render; default controls are
  reachable by keyboard with effect announced, and a default
  update never strands focus or removes its name.
- In forced-colors, no identity, selection, or effect signal
  was secretly carried by colour or tint; under
  reduced-motion, default transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never default acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, value, and exactness rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared default
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, provenance, effect, and parity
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
  of 62 keys are wired today. Default state and empty text
  follow the same rule; no default or effect word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Defaults inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No default change waives either gate; a
  destructive default-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold
  is invented; D3/D12/Q1 require Backend/QA evidence, so no
  default labels a surface fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection default
  pattern is introduced under D1.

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
one default score. A default change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
value, provenance, effect, and identity in words, C4 defaults,
selection, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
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
the only pass; family and semantics, value and identity,
defaults and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because defaults
are rebuilt per surface as baked preselections, payload
fallbacks, contradicted engine tags, hint-only safety
postures, and deleted storage keys, with default, chosen,
current, and recommended collapsed into local classes and
tags and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| DFT1 | Manager verdict adopting this default process | Manager, UI/UX |
| DFT2 | One default family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DFT3 | Value, provenance, scope, effect, and reset identity declared for every variant, FA and EN | Frontend #1, Backend |
| DFT4 | Subject identity, default, and effect in words, never a bare name | Frontend #1, QA |
| DFT5 | Empty, loading, no-default, modified-from, and failed default states named | Frontend #2, Backend |
| DFT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DFT7 | One control model per variant, name isolation, focus survival | Frontend #1, QA |
| DFT8 | Default state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DFT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DFT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next initial, engine/system, reset
target, fallback, appearance, or no-default change so
variant, provenance, identity, and exactness apply from the
start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
