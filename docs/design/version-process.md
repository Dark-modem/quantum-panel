# Version process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (version presentation, naming,
version variants, channel and currency presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every version shown to an operator — the panel build in the
shell and update overview, agent reported and target versions,
core installed and latest versions, fleet version sets, and
release, channel, and rollback versions.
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
| Version presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared version treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Release identity, channel, comparison, eligibility and currency semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
each version identifies, which channel it belongs to, and how
it compares; UI/UX states how that version is presented,
named, and reached. Neither may invent the other's half: a
version never states a release, channel, currency, or
freshness Backend did not publish, and no update, outdated,
or up-to-date rule is derived from a displayed string or a
local guess.

## 2. Versions on merged `dev` today

No version component ships, and version meaning is rebuilt per
surface in competing dialects. The word `version` appears 273
times across the eleven panel files checked and `outdated` 29
times, while `forced-colors` appears nowhere; identity,
channel, and currency are carried only by adjacency, local
classes, and styling.

The panel build is a bare shell string in one dialect and a
labelled comparison in another. The sidebar version is an
unlabelled 12px line that ellipsises with no named path to the
full build (`index.html:80`, `1506`, `1576`), and the mesh
shell writes `panel_version` or blank into two places
(`mesh.js:531-532`), so an unknown build silently vanishes.
The update overview does name installed and available builds
in `<bdi>` (`index.html:3162-3171`), but both start as bare
dashes and are refilled with the same dash when unknown
(`app.js:5051-5053`, `5128-5129`), so loading, unavailable,
and unreported are indistinguishable. Comparison itself is
re-derived in the UI: version families and a state machine
mirror the backend channel rules in script
(`app.js:4867-4905`), so currency can be decided twice, once
by Backend and once by the surface that displays it.

Agent and core versions speak other dialects again. An agent
version is a mono pill with a locally added `v` prefix, or a
bare dash (`meshtabs.js:521`, `2840`), and the same prefix is
re-added in the detail tile (`meshtabs.js:3050`), while the
mesh shell shows the raw string bold beside architecture and
OS, again with a dash for missing (`mesh.js:841`), and as a
bare table cell elsewhere (`mesh.js:1419`). A core version is
a chip with no prefix (`meshtabs.js:3207`), a `v`-prefixed
repo chip (`app.js:12953-12954`), or an outdated count in
warning colour (`app.js:12971`, `enterprise.css:2035`).
Outdatedness is three-state in one place — true, false, or
unknown, with a local comparison fallback
(`app.js:13164-13167`) — and a newer-version chip whose full
meaning lives only in `title` in another (`app.js:13303-13304`),
while up-to-date is a check glyph and words only when the
comparison resolved (`app.js:13305-13306`).

Fleet and target versions lose their denominator. The
dashboard joins the distinct agent versions into one dotted
string, or a dash (`app.js:3142-3143`), with no count of agents
on each version and no word for a mixed fleet. An agent update
target is version, OS, architecture, and artifact name joined
into one line (`meshtabs.js:3454`), its reported version starts
as a dash (`meshtabs.js:3419`, `3451`), and queued is correctly
never shown as running (`meshtabs.js:3477-3478`) — the honest
exception that proves the rule is local, not declared.

## 3. The version contract

- **A version must earn its string.** A version is presented
  only when it identifies a real, Backend-published build and
  a manager verdict records why that variant, rather than a
  state word or a release name, carries the meaning. A
  version never creates a release, channel, currency, or
  eligibility Backend did not publish, never substitutes for
  a heading, caption, or empty state, and operational status
  is never carried by a version alone. Inventing a version
  dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  version is exactly one of: installed (the build running
  now); available (a published release that could replace
  it); target (the build an action would install); reported
  (what an agent or core last told the panel); fleet set
  (the distinct versions across a named population, with
  counts); or rollback (the build restored or restorable).
  Each variant states its subject, channel, and comparison
  basis in the same declaration and is never a second badge
  in version clothing.
- **Identity and channel are stated in words, never a bare
  string.** Every version names what it identifies and its
  channel in FA and EN where the surface does not already
  name them ("installed build", "available stable release",
  "reported by this agent"), and the string only reinforces
  the word. A version is never baked into markup in one
  language only, a `v` prefix is added by the variant rule
  or not at all, and `title` alone is never the version.
- **Currency is Backend semantics, stated once.** Up to
  date, update available, channel switch, unverified, and
  outdated are published by Backend with their comparison
  basis; the UI presents that verdict and never re-derives
  it from string comparison, family ranking, or a local
  fallback. A channel switch is never presented as a plain
  update, and an unverified relationship keeps its action
  disabled with the reason in words.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable version is named in words and
  never a bare dash, a blank shell line, or a vanished chip;
  a failed check names the failure and the retry; where the
  version is loading, the surface keeps its named state text
  and never presents the previous version as current. State
  text follows the single copy system in section 7.
- **Exactness survives display.** The displayed string is
  the published string, prefix and suffix included by rule;
  copying a version copies the exact published value with
  its subject and channel, never an ellipsised, re-prefixed,
  or locally normalised form. A queued or staged version is
  never shown as running until the subject reports it.
- **Type and colour come from tokens only.** Version text is
  set from the declared token at or above the 12px floor
  (`tokens.css:57`), mono presentation comes from the token
  family, and chip geometry comes from spacing tokens.
  Literal sizes, `.8em` pills, and per-section version
  geometry are retired; currency is never carried by
  shrinking below the floor or by warning colour alone.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; the version string stays one token
  isolated in `<bdi>` under Q4, channel and subject words
  stay with it, and no mirroring reverses installed and
  available, current and target, or a version and its
  channel. Fixed agent order under D4 is never re-sorted by
  a version.
- **Versions keep their identity and actions.** Each version
  names its subject in words, channel and currency are
  stated beside it and never by colour or glyph alone, a
  fleet set states how many subjects run each version, and
  any action inside or beside a version is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  version action or exact string is reachable only by hover.
- **Size and survival are declared.** A version wraps with
  its surface without clipping subject, channel, string, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating version
  is a named variant with a keyboard-reachable path to the
  full string, never an ellipsised shell line alone. In
  forced-colors, version identity survives in system colours
  and words; under reduced-motion, version updates still
  without moving content or implying a change that did not
  happen.

## 4. Proposal gate

Every version change is one record naming: the change class
(add, re-variant, re-channel, re-word, restyle, remove); why
a state word, a release name, or direct labelling cannot
carry the meaning as well; the release identity, channel,
comparison, and currency semantics as published by Backend,
including what each version identifies; the variant and its
prefix, channel, and exactness rule; the surfaces and
sections affected; the version and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; version wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a version to fake currency,
hide a channel switch, or carry state is forbidden. No data,
release, or comparison is invented here; an unproven version
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Version proof, every change

Proof is per surface, never per version in isolation, in FA
and EN, light and dark.

- Every version actually takes effect with its declared
  variant and semantics: the declared subject, channel, and
  prefix rule are present at that call site, verified in the
  rendered layout, not assumed from the formatter name.
- The version is announced with its subject and channel;
  currency reads in words with its comparison basis, and
  empty, loading, and failed states are named, never a stale
  version, a bare dash, or a blank shell line.
- Visual, DOM, tab, and assistive order agree in both
  directions; the string and its words stay together, and no
  installed/available or current/target pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, channel,
  string, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and currency read from words beside the
  version; removing colour and chip styling loses no
  information.
- Focus survives update and re-render; version-bearing
  controls are reachable by keyboard with effect announced,
  and a version update never strands focus or removes its
  string.
- In forced-colors, no identity or currency signal was
  secretly carried by colour or tint; under reduced-motion,
  version transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never version acceptance, and code reading alone
never passes a channel or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, channel, and exactness rule before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared version
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, channel, and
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
  of 62 keys are wired today. Version state and empty text
  follow the same rule; no version or channel word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Versions inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No version change waives either gate; a
  destructive version-adjacent action still confirms with
  focus on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no version labels a
  surface fresh, stale, online, or offline from an invented
  comparison, and no bulk-selection version pattern is
  introduced under D1.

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
one version score. A version change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3 channel,
exactness, and identity in words, C4 versions,
comparisons, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, channel and identity,
versions and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because versions
are rebuilt per surface as an ellipsised shell string, a
blank-or-dash overview pair, locally `v`-prefixed agent pills,
raw mesh strings, warning-coloured outdated counts, a
title-only newer-version chip, and a denominator-free fleet
join, with unknown, loading, and failed collapsed into one
dash and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| VER1 | Manager verdict adopting this version process | Manager, UI/UX |
| VER2 | One version family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| VER3 | Channel, prefix, and exactness declared for every variant, FA and EN | Frontend #1, Backend |
| VER4 | Subject identity, version, and channel in words, never a bare string | Frontend #1, QA |
| VER5 | Empty, loading, and failed version states named | Frontend #2, Backend |
| VER6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| VER7 | One formatter per variant, string isolation, focus survival | Frontend #1, QA |
| VER8 | Version state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| VER9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| VER10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next installed, available, target, reported, fleet-set, or rollback change so variant, channel,
identity, and exactness apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
