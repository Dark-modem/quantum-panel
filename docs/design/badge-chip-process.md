# Badge and chip process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (badge and chip semantics, status
presentation, non-colour encoding, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
status badge, count badge, label chip, filter chip, or selection
chip enters, changes, or leaves the panel. It changes no badge,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[status badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Badge/chip semantics, status presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Badge/chip implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Status meaning, eligibility, counts, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states what a status, count, or
category means; UI/UX states how it is labelled, encoded without
colour alone, and reached. Neither may invent the other's half: a
badge never states a state, freshness, or threshold Backend has
not published, and a real Backend state is never hidden behind a
decorative chip.

## 2. Badge and chip behaviour on merged `dev` today

One named status badge ships and is genuinely good, surrounded by
parallel dialects. `.badge` (`base.css:18-26`) is declared in a
comment as the one component for Online/Offline/Up/Down pills,
with five variants `ok`/`err`/`warn`/`info`/`dim`, a 6px dot in
`currentColor`, token soft backgrounds and badge-border tokens
(`tokens.css:143-146`), tabular numerals, and a shared builder
that always pairs dot and text (`app.js:1534`). Beside it,
`.pill` (`quantum-mesh.css:114-122`) re-implements the same five
meanings with a different name for the error variant (`down`
instead of `err`), no dot, no border, and caption size, so the
same Backend state has two components, two sizes, and two variant
vocabularies. Count badges are two more dialects: `.nav-badge`
(`enterprise.css:417-423`, warn/err fills, white text) and
`.bell-badge` (`enterprise.css:3268-3270`, warn fill, `crit`
error fill, `pointer-events:none`), both capping display at `9+`
(`app.js:9351`, `12305`) while the true count lives elsewhere.
Local label badges multiply further — `.eng-badge` categories,
`.bw-hero-badge`, `.chart-live-badge` with its pulsing live dot
(`index.html:375-407`), `.mtb-eng-badge`, `.gw-badge`,
`.badge-sub` — each with local padding, radius, and tint math.

Chips split into two meanings sharing one shape. Filter and
selection chips are real buttons, some correctly with
`aria-pressed` (`.ctun-chip` `app.js:13391`, `.art-chip`
`app.js:14040`, `.tu-mchip` `meshtabs.js:2031`) and some with
only an `.on` class (`.mtb-eng-chip` `app.js:12998`,
`meshtabs.js:3213`, `topology.js:1522`; `.mtb-chip`
`meshtabs.js:2420`), so selected state is announced on one
surface and colour-only on the next. Label chips (`.dkpi-chip`,
`.ag-chip`, `.tun-chip`, `.topo-chip`, `.mc-chip`) are static
text in the same pill silhouette, so an operator cannot tell by
shape whether a chip is a control or a caption. Status also
escapes the badge entirely: `.status-indicator` renders a bare
coloured dot with no text at all (`app.js:1724`, `1813`, `2163`;
`index.html:173-178`), meaning carried by colour and glow alone,
and several filter chips encode engine identity as an inline
coloured `<i>` dot with a literal background
(`meshtabs.js:3213-3216`). `forced-colors` appears nowhere in
the ten panel files, so every soft tint, glow, and dot boundary
is unproven there, and badge text mixes localised strings with
hardcoded English outside the single copy system.

## 3. The badge and chip contract

- **One badge, one chip, named variants.** Status is the single
  `.badge` component in exactly the five merged variants
  `ok`/`warn`/`err`/`info`/`dim`; `.pill` and local label badges
  are migration debt, not patterns. Chips are one component in
  exactly two variants: label chip (static) and filter chip
  (interactive), visually distinguishable by more than colour.
- **Status is never colour alone.** Every status badge carries
  its state as visible text in FA and EN; the dot, tint, and
  border are redundant encoding, never the only encoding. A bare
  dot, glow, or coloured edge without adjacent state text is
  forbidden. Shape or icon may reinforce, never replace, the
  word.
- **Count badges tell the truth accessibly.** A capped count
  (`9+`) is a display abbreviation only: the owning control's
  accessible name states the exact count and what it counts, an
  unknown or failed count never renders as zero or as absence,
  and severity carried by the badge fill is also stated in text.
- **Interactive chips are real controls.** A filter or selection
  chip is a `<button>` with `aria-pressed` or an equivalent
  selected state announced to assistive technology, a visible
  non-colour selected cue, complete keyboard operation, and the
  32px fine-pointer and 44px touch floors. An `.on` class alone
  is not a state. A static label chip is never focusable, never
  has a pointer cursor, and never mimics a control.
- **Meaning comes from Backend, wording from one copy system.**
  Variant choice follows a Backend-published state; no badge
  invents a state, stale limit, or severity. Badge and chip text
  uses the single copy system; a category or engine identity
  shown as a coloured dot also names the category in text.
- **Geometry and overflow are declared.** One height, padding,
  radius, and type step from tokens; badges and chips wrap or
  stack in their container at 1440/1024/768/375 and 200% zoom,
  never truncate state text, never hide a badge to save space,
  and read correctly in FA/RTL and EN/LTR with logical
  properties and `<bdi>` isolation for Latin technical values.
- **Appearance is tokenised and survives.** Soft background,
  border, dot, and text from tokens in both themes and every
  accent preset, text contrast at least 4.5:1 on the rendered
  tint, selected and status cues at least 3:1 against adjacent
  colours, and in forced-colors the badge boundary, dot, text,
  and selected cue survive in system colours (`Canvas`,
  `CanvasText`, `Highlight` for selection and focus). Reduced
  motion stops live-dot pulsing without removing the state word.
- **Live badges stay honest.** A live, paused, stale, or pending
  badge states which it is in text; animation never implies
  freshness Backend has not published, and a paused or failed
  feed never keeps a green live badge.

## 4. Proposal gate

Every badge or chip change is one record naming: the change class
(add, remove, rename, re-variant, make-interactive, restyle); the
section and the Backend-published state, count, or category it
presents; the variant; the exact FA and EN text; the non-colour
encoding; the surfaces and sections affected; the call-site
denominator counted on merged `dev` before the change, `.pill`,
local badge, bare-dot, and `.on`-only chip carriers included; the
keyboard, touch, and assistive-technology path if interactive;
contrast pairs on the rendered tint in both themes; the executing
and accepting owners; the single denominator that will move; and
the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not queued. Repurposing a badge to
carry an action, or a chip to carry a status, is forbidden. No
state, threshold, or freshness is invented here; an unproven
badge stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Non-colour, keyboard, and count proof, every change

Proof is per surface, never per component in isolation, in FA and
EN, light and dark.

- With colour removed entirely, every status, severity, category,
  and selected chip is still identifiable from text, shape, or
  position alone; no bare dot carries meaning.
- A screen reader hears the state word for every badge, the exact
  count and its subject for every count badge, and pressed or
  selected state for every interactive chip; static chips are not
  announced as controls.
- With no pointer at all, Tab reaches every interactive chip,
  Space or Enter toggles it, focus is visible, and the selected
  cue is not colour-only; on touch, targets meet the 44px floor
  and a tap never both selects and navigates.
- An unknown, loading, or failed count or state renders as its
  honest state, never as zero, green, or silent absence.
- Badges and chips wrap without truncating state text or hiding
  data at 1440/1024/768/375 and 200% zoom, in FA/RTL and EN/LTR.
- In forced-colors the boundary, dot, text, and selected cue
  survive in system colours; with reduced motion no badge pulses
  and every state word remains.

A badge or chip that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass. Green
CI alone is never badge acceptance, and code reading alone never
passes a non-colour or keyboard item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, `.pill`, bare-dot, and `.on`-only
   carriers included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, non-colour encoding, and count honesty before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared badge/chip
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Semantics, text, and selected-state announcement
   change together, never the tint now and the word later.
4. **Verify** — QA re-checks every named surface with colour
   removed, by keyboard, by touch, and in forced-colors; the
   denominator never silently shrinks, and a removed `.pill` or
   bare-dot carrier needs scripted proof its state text lives on
   the merged tree, including dynamically built references, plus
   tests.
5. **Accept** — UI/UX accepts the visual and interaction result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken,
   never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Badge state text is state copy and follows the same rule; a
  badge never introduces a synonymous state word.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Badges inside the drawer follow this same
  contract, and the row badge and drawer badge for one entity
  never disagree. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No badge or chip
  change waives either gate; a danger badge never substitutes for
  a confirmation focused on Cancel, and a busy chip still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no badge states an age, freshness, or
  stale limit Backend has not published, and no chip ranks,
  filters into bulk selection, or reorders what D1 and D4 fix.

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

Unlike denominators are never added, averaged, or turned into one
badge score. A badge or chip change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one badge and one chip component with named variants only,
C3 status never colour alone, C4 honest accessible counts,
C5 interactive chips announced and keyboard-complete,
C6 tokenised appearance with forced-colors survival,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; one-component, non-colour status, honest counts,
announced chips, and tokenised appearance are partial because a
real five-variant badge with dot-plus-text ships beside a parallel
`.pill` dialect, bare colour-only dots, `9+` counts whose exact
value is not in the accessible name, and `.on`-only filter chips,
with `forced-colors` absent panel-wide, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| BCH1 | Manager verdict adopting this badge/chip process | Manager, UI/UX |
| BCH2 | One badge component; retire `.pill` and local label badges | Frontend #1, UI/UX |
| BCH3 | State text on every status; retire bare colour-only dots | Frontend #1, QA |
| BCH4 | Exact accessible counts; unknown never renders as zero | Frontend #1, Backend, QA |
| BCH5 | Announced selected state on every interactive chip | Frontend #2, QA |
| BCH6 | Distinguish static label chips from controls by shape | Frontend #2, UI/UX |
| BCH7 | Tokenised tints; forced-colors system-colour layer | Frontend #1, QA |
| BCH8 | Badge/chip copy in FA and EN under one copy system | UI/UX, Frontend #2 |
| BCH9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BCH10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next badge, chip, status, or count change so
semantics and non-colour encoding apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
