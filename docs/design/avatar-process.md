# Avatar process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (avatar and identity-image
presentation, naming, fallback and presence wording, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that shows a compact identity image for a
person, agent, engine, operating system, country, or group —
avatars, initials, identity logos, flag marks, and avatar
groups — and how identity, fallback, and presence are
declared. It changes no surface, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Avatar/identity presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared avatar treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Identity meaning, eligibility, presence semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes whose
identity an avatar stands for, which identities exist, what
image or initials source is authoritative, and what any
presence state means; UI/UX states how the image, name,
fallback, and presence are presented. Neither may invent the
other's half: presentation never renames, merges, or reassigns
an identity Backend published, and no presence meaning, image
source, or eligibility rule is derived from a colour or a
local guess.

## 2. Avatars on merged `dev` today

No avatar component ships. In the ten panel files, `avatar`,
`initials`, `gravatar`, and `presence` appear nowhere, and no
person image, initials disc, or presence marker exists. The
signed-in operator is a username only: login asks for it
(`index.html:1470-1474`) and access settings restate it in
words (`app.js:5537`, `5540`), with no image standing for the
account. "Profile" is configuration vocabulary, not a person:
an Xray wizard profile (`app.js:6874`, `7184`) and an agent
hardening profile (`mesh.js:103-107`, `1541`). None of these
may be renamed an avatar to borrow this contract.

Identity images instead live in neighbouring dialects, each
with its own grammar. Engine logos are the closest relative
and ship in at least three copies of one art map: cores cards
render a 40px rounded tile with the display name as `alt`
beside the same name in words (`app.js:12739`, `12939`,
`12973-12978`; `enterprise.css:1999-2003`), tunnels and agents
render a 46px circular tile, also with the name as `alt`
(`meshtabs.js:1195-1201`, `1339`, `1975`, `3142-3150`;
`enterprise.css:2986-2988`), and topology renders the same
art with empty `alt` (`topology.js:1529-1534`). Engines
without brand art fall back to the panel's own mark in every
dialect (`app.js:12745`; `meshtabs.js:1200`; `topology.js:1533`),
so the fallback says "no art", never which engine. Whether
the image repeats the name, is decorative, or is the only
identity signal therefore depends on which section drew it.

The other identity marks disagree the same way. Operating
system logos are inline SVG with `aria-hidden` in a 22px box
(`meshtabs.js:2999-3007`; `enterprise.css:2903-2904`), honest
only where the OS name stands beside them in words. Country
flags are 18x13 images with empty `alt` inside a badge that
also carries text (`meshtabs.js:2378-2385`), while the
dropdown variant crops flags with `object-fit:cover`
(`enterprise.css:2810`). The panel's own logo is decorative
on login (`index.html:1452`) and a 110px hero mark in the
agent wizard (`meshtabs.js:2945`, `2976`;
`enterprise.css:3012`), and the favicon is declared twice
(`index.html:9-10`). Circular icon discs carry state by
colour — agent summary discs tint ok/err
(`enterprise.css:3030-3040`; `meshtabs.js:2300-2311`) — and
status dots repeat the pattern at 6-9px (`base.css:20`;
`index.html:143`, `174`, `183`), usually but not always beside
a word (`app.js:1534-1536`, `1724`, `1813`). `forced-colors`
appears nowhere in the ten panel files, so an identity ring,
presence dot, or initials disc would have no system-colour
survival story, and no image declares a loading, broken, or
unknown state: a failed engine image leaves its `alt` or
nothing, never a named fallback.

## 3. The avatar contract

- **An avatar must earn its place.** An avatar is allowed
  only where Backend publishes a real identity — a person,
  agent, engine, system, or group — the image or initials
  source is authoritative, and a manager verdict records why
  the name in words alone would misrepresent or slow the
  task. Operational state, alerts, and errors are never
  avatar-only: the same identity and state stay readable in
  words beside or instead of the image. Inventing an avatar
  dialect per section, or borrowing a logo tile, flag, or
  status disc as one, is forbidden.
- **One family, named variants.** An avatar is exactly one
  of: image (authoritative picture or logo); initials
  (letters derived from the published name by one stated
  rule); glyph (one named icon for a class, never a
  specific identity); or group (a stated set with its
  denominator). Each variant keeps one shape, size scale,
  and corner rule across sections; a circular engine tile, a
  rounded cores tile, and a flag badge are one family or
  they are not avatars. Tab, menu, badge, or button naming
  is never borrowed for a non-interactive avatar.
- **Identity is stated in words.** Every avatar stands
  beside its identity in visible words, or carries that
  identity as its accessible name where space is proven too
  small, never as image, colour, initials, or flag alone.
  Where the name already stands beside it, the image is
  decorative and hidden from assistive technology, so the
  identity is announced once, not twice and not zero times.
  Initials follow the published name in FA and EN alike,
  Latin technical names stay in `<bdi>` under Q4, and two
  identities that would share initials are disambiguated in
  words, never by colour alone.
- **Fallback is honest and ordered.** Missing, loading,
  broken, and unknown images are separate named states with
  one declared fallback order — image, then initials, then
  glyph, then the name alone — and the fallback never
  impersonates another identity, a generic person where a
  specific agent failed to load, or a healthy state. An
  unknown identity reads as unknown in words, never as an
  empty disc, a question mark alone, or the previous
  identity presented as current. A broken image announces
  nothing broken to the operator unless the identity itself
  is affected, and then in words.
- **Presence is a state, not a decoration.** A presence or
  status marker on an avatar ships only with Backend-
  published meaning, eligibility, and freshness; it states
  its state in words beside the avatar or in the accessible
  name, never as a coloured dot alone, and unknown or stale
  presence is named as such under D3/D12/Q1 with its
  timestamp, never shown as online, offline, or healthy
  from an invented age. Presence never recolours the whole
  avatar as its only signal, and removing the marker never
  removes the identity.
- **Groups state their denominator.** An avatar group
  states how many identities it holds and how many are
  hidden — "5 agents, 2 more" in the single copy system —
  in visible text or an accessible name, never as stacked
  discs alone. The hidden identities stay reachable by a
  named action or a list; overflow is never the only record
  that an identity exists, and group order follows the
  Backend-published order, with D4's fixed agent order
  untouched.
- **Interactive avatars are real controls.** An avatar that
  acts is a button or link whose name states the identity
  and the action, meets the 32px fine-pointer and 44px
  touch floors (`tokens.css:77-78`, `base.css:191-194`)
  even where the disc itself is smaller, shows focus
  visibly, and never relies on hover or a tooltip for its
  name. A non-interactive avatar takes no tab stop, fires
  nothing, and never looks pressable. Destructive actions
  reached from an avatar confirm with focus on Cancel,
  announce busy and result once, and never fire twice.
- **Keyboard, touch, and direction agree.** With no pointer
  at all, every interactive avatar and group action is
  reachable in logical order and named for its identity;
  decorative images take no focus and add no announcement.
  Geometry holds at 1440/1024/768/375 and 200% zoom with no
  page horizontal scroll, no neighbouring data hidden, and
  no layout shift when an image loads, fails, or falls
  back — the box is reserved before the image arrives.
  Identity, presence, focus, and boundary survive
  forced-colors in system colours and words; FA/RTL and
  EN/LTR place the avatar, name, and presence marker in the
  same logical order, and an image is never mirrored to
  fake direction.

## 4. Proposal gate

Every avatar change is one record naming: the change class
(add, re-variant, re-source, re-fallback, restyle, remove);
why the name in words alone would misrepresent or slow the
task; the identity semantics, eligibility, and image source
as published by Backend, including what presence, selection,
or an avatar action actually changes; the variant; the
surfaces and sections affected; the avatar and call-site
denominator counted on merged `dev` before the change,
script-built images included; identity wording, initials
rule, and fallback order; presence meaning and freshness;
keyboard, touch, and direction behaviour; the executing and
accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued. Repurposing
an avatar to hide required state, or implying a person,
presence, or health Backend did not publish, is forbidden. No
image source, presence meaning, or eligibility is invented
here; an unproven avatar stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Avatar proof, every change

Proof is per surface, never per avatar in isolation, in FA
and EN, light and dark.

- With no pointer at all, every interactive avatar and group
  action is reachable in logical order and named for its
  identity and action; decorative images take no focus and
  announce nothing.
- Identity reads in words beside or as the accessible name
  of every avatar; initials match the published name;
  same-initials identities are told apart without colour.
- Missing, loading, broken, and unknown images each read as
  their named state and fall back in the declared order;
  unknown never reads as a specific identity, empty, or
  current, and the reserved box prevents layout shift.
- Presence, where approved, states its meaning and freshness
  in words; unknown and stale presence never read as online
  or healthy, and colour removal loses no state.
- Groups state their denominator and hidden count; hidden
  identities are reachable by a named action; order follows
  the published order.
- At 1440/1024/768/375 and 200% zoom, interactive avatars
  meet the 32/44 floors, images crop or contain as declared
  without hiding identity, and no page horizontal scroll or
  neighbouring-data hiding appears.
- In forced-colors, identity boundary, presence, and focus
  survive in system colours and words; under reduced-motion,
  any avatar transition stills without removing the
  identity or state signal.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never avatar acceptance, and code reading alone
never passes a presence or fallback item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected images included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, identity wording, and fallback effect before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared avatar
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, identity wording,
   fallback, and presence change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across image success, missing,
   and broken states, presence freshness, and group overflow;
   the denominator never silently shrinks, and a removed
   dialect needs scripted proof of no consumption on the
   merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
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
  of 62 keys are wired today. Avatar identity, presence,
  fallback, group, and action labels are copy and follow the
  same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. An avatar inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No avatar change waives either gate; a
  destructive avatar action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no presence is labelled
  fresh, stale, online, or offline from an invented age, and
  no bulk-selection avatar pattern is introduced under D1.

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
one avatar score. An avatar change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants only, C3 identity stated in
words, C4 fallback order and unknown state named, C5 presence
meaning and freshness in words, C6 keyboard, touch, RTL, and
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
the only pass; family, identity in words, fallback, presence,
and keyboard/touch/RTL/forced-colors are partial because no
avatar ships while identity images live in engine-logo, OS-
logo, flag, and status-disc dialects that disagree on alt
text, shape, and fallback, presence has no published meaning
or freshness wording, and no forced-colors layer exists,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| AVT1 | Manager verdict adopting this avatar process | Manager, UI/UX |
| AVT2 | One avatar family; retire local identity dialects | Frontend #1, UI/UX |
| AVT3 | Identity in words; decorative images hidden once | Frontend #1, Backend |
| AVT4 | Fallback order; missing/broken/unknown named | Frontend #1, QA |
| AVT5 | Presence meaning and freshness in words | Frontend #2, Backend |
| AVT6 | Groups state denominator and hidden count | Frontend #2, UI/UX |
| AVT7 | Interactive avatars are named real controls | Frontend #1, QA |
| AVT8 | Avatar copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| AVT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| AVT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next avatar, identity logo, initials
disc, presence marker, or avatar group change so identity,
fallback, and presence apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
