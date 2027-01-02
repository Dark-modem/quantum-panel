# Profile process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (profile presentation, naming,
profile variants, selection and effect presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every profile or preset shown to an operator — Xray preset and
link profiles, hardening and network-optimisation profiles,
conservative/balanced/performance plans, and appearance accent
presets.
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
| Profile presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared profile treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Profile identity, contents, eligibility, effect and lifecycle semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each profile contains, whom it may apply to, and what applying
it does; UI/UX states how that profile is presented, named,
selected, and reached. Neither may invent the other's half: a
profile never states an effect, eligibility, or safety Backend
did not publish, and no recommendation, score, or outcome is
derived from a displayed name or a local guess.

## 2. Profiles on merged `dev` today

No profile component ships, and profile meaning is rebuilt per
surface in competing dialects. The word `profile` appears 46
times and `preset` 41 times across the eleven panel files
checked, while `forced-colors` appears nowhere; identity,
contents, selection, and effect are carried only by adjacency,
local classes, and styling.

The Xray profile is a preset card in one dialect and a raw
object in another. Five presets carry locally written names,
wire strings, 0–5 speed/stealth/stability meters, and
comparative hints such as fastest (`app.js:6882-6888`), while
the profile actually submitted comes from Backend
`preset_defs`, falling back locally to the Reality definition
or a hardcoded raw/Reality/Vision object when a definition is
missing (`app.js:7177-7179`), so an unpublished profile can be
selected and submitted as if published. Opening the wizard
preselects Reality (`app.js:7184`), changing direction silently
swaps Reality and XHTTP (`app.js:7246-7247`), and the topology
wizard creates a link with the Reality profile, or a bare
security-only object, without naming that choice to the
operator (`topology.js:2286-2290`). Editing advanced fields
mutates the profile in place, clears the preset name only when
transport or security changes (`app.js:7434-7437`), and the
request reattaches the preset name whenever one remains
(`app.js:7466-7467`), so a modified profile can still travel
under its original preset identity.

Agent profiles speak another dialect again. Hardening and
netopt are two buttons applying one shared, unlabelled-kind
JSON textarea starting as `{}` to a selected agent
(`mesh.js:1535-1543`), with the 120-second automatic rollback
explained only in hint prose (`mesh.js:103-104`) and invalid
JSON reduced to one generic toast (`mesh.js:1562-1563`).
Applying posts the parsed object with a locally supplied
rollback timer (`mesh.js:1564-1566`); the pending banner then
shows only the first pending profile, names the agent and the
countdown, but never which kind or contents are awaiting
confirmation (`mesh.js:2016-2028`), and confirm and rollback
report through the same generic pushed toast
(`mesh.js:2031-2039`). Selected, pushed, pending-confirmation,
confirmed, and rolled-back are therefore one prose dialect,
not named states.

Plans and appearance presets lose their contents differently.
Network optimisation names conservative, balanced, and
performance profiles in hint prose and promises per-node choice
after hardware detection, while its status and output are raw
mono regions and apply/rollback consequences live in a second
hint (`index.html:3278-3290`). Accent presets are seven locally
listed colour swatches whose name lives only in `aria-label`
and `title`, with blue represented by deleting the attribute
and storage key rather than naming a default profile
(`app.js:9065-9082`), and selection is a radio role without a
declared radiogroup keyboard contract beyond local arrow
handling (`app.js:9085-9092`). One word, profile, thus means a
scored preset card, a raw JSON object, a pending safe-apply, a
hardware plan, and a colour swatch.

## 3. The profile contract

- **A profile must earn its name.** A profile is presented
  only when it identifies a real, Backend-published bundle of
  settings and a manager verdict records why that bundle,
  rather than direct settings or a state word, carries the
  meaning. A profile never creates contents, eligibility,
  effect, safety, or a recommendation Backend did not
  publish, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a profile
  alone. D8 stands: no templates are introduced, and no
  profile is a template in profile clothing. Inventing a
  profile dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  profile is exactly one of: preset (a published starting
  bundle an operator may then modify); applied (the bundle a
  subject is running now); pending (a bundle awaiting
  confirmation before it is kept); plan (a published bundle
  chosen per subject after stated checks); custom (operator-
  modified contents no longer equal to a named preset); or
  appearance (a presentation-only bundle with no operational
  effect). Each variant states its subject, contents basis,
  and effect in the same declaration and is never a second
  badge in profile clothing.
- **Identity and contents are stated in words, never a bare
  name.** Every profile names what it applies to and what it
  contains or changes in FA and EN where the surface does not
  already name them, and the name only reinforces the words.
  A profile is never baked into markup in one language only,
  a score or meter is shown only with its published basis and
  denominator, and `title` alone is never the profile.
- **Effect is Backend semantics, stated once.** What applying,
  confirming, rolling back, or modifying a profile does, whom
  it is eligible for, and what happens on failure are
  published by Backend; the UI presents that verdict and never
  re-derives it from a name, meter, hint, or local fallback.
  A comparative claim such as fastest or stealthiest is shown
  only with its published basis and evidence, and an
  ineligible profile keeps its action disabled with the reason
  in words.
- **Selected, applied, and pending are three facts.** The
  profile an operator has chosen, the profile a subject is
  running, and a profile awaiting confirmation are named
  separately in words and never collapsed into one `on` class,
  check glyph, or pushed toast. A preselected or defaulted
  profile says so, a direction- or context-driven swap is
  announced before commitment, and a pending profile names its
  kind, subject, contents basis, deadline, and confirm and
  rollback consequences beside its actions.
- **Unknown, loading, and failed are three states.** An
  unreported, unpublished, or unavailable profile is named in
  words and never a bare dash, an empty JSON object, a silent
  fallback definition, or a vanished card; a failed apply
  names the failure and the retry; where a profile is loading,
  the surface keeps its named state text and never presents
  the previous profile as current. State text follows the
  single copy system in section 7.
- **Modification changes identity honestly.** Editing any
  published contents makes the result custom in words at the
  moment of editing, not only when one field family changes;
  the original preset name is retained only as provenance
  ("based on Reality, modified"), never as the identity of
  different contents. Copying or exporting a profile copies
  the exact published or custom contents with subject and
  variant, never a name alone, and secrets inside contents are
  never presented as profile text.
- **Type and colour come from tokens only.** Profile text is
  set from the declared token at or above the 12px floor
  (`tokens.css:57`), mono presentation comes from the token
  family, and card geometry comes from spacing tokens.
  Literal sizes, local preset geometry, and per-section
  profile geometry are retired; selection and effect are never
  carried by shrinking below the floor or by colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; profile names and technical values stay
  isolated in `<bdi>` under Q4, subject and effect words stay
  with them, and no mirroring reverses selected and applied,
  current and pending, or a profile and its subject. Fixed
  agent order under D4 is never re-sorted by a profile.
- **Profiles keep their identity and actions.** Each profile
  names its subject in words, contents and effect are stated
  beside it and never by colour, meter, or glyph alone, and
  any action inside or beside a profile is a real control
  keeping the 32px fine-pointer and 44px touch floors, with
  one declared keyboard model per variant. No profile action,
  contents summary, or exact value is reachable only by hover.
- **Size and survival are declared.** A profile wraps with
  its surface without clipping subject, contents, effect, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating profile
  is a named variant with a keyboard-reachable path to the
  full contents summary. In forced-colors, profile identity
  and selection survive in system colours and words; under
  reduced-motion, profile updates still without moving
  content or implying a change that did not happen.

## 4. Proposal gate

Every profile change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why direct
settings, a state word, or direct labelling cannot carry the
meaning as well; the identity, contents, eligibility, effect,
and lifecycle semantics as published by Backend, including
what each profile applies to; the variant and its selection,
modification, and exactness rule; the surfaces and sections
affected; the profile and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; profile wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
queued. Repurposing a profile to fake an effect, hide a
modification, or carry state is forbidden, as is introducing
a template under D8. No data, contents, or comparison is
invented here; an unproven profile stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Profile proof, every change

Proof is per surface, never per profile in isolation, in FA
and EN, light and dark.

- Every profile actually takes effect with its declared
  variant and semantics: the declared subject, contents basis,
  and effect are present at that call site, verified in the
  rendered layout, not assumed from the formatter name.
- The profile is announced with its subject and variant;
  selected, applied, pending, custom, and failed states read
  in words, and empty, loading, and failed states are named,
  never a stale profile, an empty object, or a silent
  fallback.
- Visual, DOM, tab, and assistive order agree in both
  directions; the name and its words stay together, and no
  selected/applied or current/pending pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, contents,
  effect, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity, selection, and effect read from words
  beside the profile; removing colour, meter, and card styling
  loses no information.
- Focus survives update and re-render; profile controls are
  reachable by keyboard with effect announced, and a profile
  update never strands focus or removes its name.
- In forced-colors, no identity, selection, or effect signal
  was secretly carried by colour or tint; under
  reduced-motion, profile transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never profile acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, contents, and exactness rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared profile
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, effect, and parity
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
  of 62 keys are wired today. Profile state and empty text
  follow the same rule; no profile or effect word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Profiles inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No profile change waives either gate; a
  destructive profile-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2), D4 (fixed agent order, no
  sorting), and D8 (no templates) stand. No stale threshold
  is invented; D3/D12/Q1 require Backend/QA evidence, so no
  profile labels a surface fresh, stale, online, or offline
  from an invented comparison, and no bulk-selection profile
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
one profile score. A profile change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
contents, effect, and identity in words, C4 profiles,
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
the only pass; family and semantics, contents and identity,
profiles and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because profiles
are rebuilt per surface as scored preset cards over locally
falling-back definitions, a shared raw-JSON textarea, a
kindless pending banner, hint-prose plans, and title-named
colour swatches, with selected, applied, pending, and custom
collapsed into local classes and generic toasts and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PRF1 | Manager verdict adopting this profile process | Manager, UI/UX |
| PRF2 | One profile family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRF3 | Contents, effect, and modification identity declared for every variant, FA and EN | Frontend #1, Backend |
| PRF4 | Subject identity, profile, and effect in words, never a bare name | Frontend #1, QA |
| PRF5 | Empty, loading, pending, custom, and failed profile states named | Frontend #2, Backend |
| PRF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRF7 | One control model per variant, name isolation, focus survival | Frontend #1, QA |
| PRF8 | Profile state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next preset, applied, pending, plan,
custom, or appearance profile change so variant, contents,
identity, and exactness apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
