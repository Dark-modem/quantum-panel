# Segmented control process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (one-of-many choice semantics,
segmented presentation, keyboard and URL contract, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
small set of mutually exclusive options is presented as one
segmented control, chosen, persisted, and shared. It changes no
control, implements nothing, waives no gate, and claims no
sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md),
[component inventory](component-inventory.md),
[keyboard/focus audit](keyboard-focus-audit.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Segmented semantics, presentation, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Segmented implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Option meaning, eligibility, effect, persistence | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend states what each option
means, whether it may be chosen, and what choosing it does; UI/UX
states how the choice is labelled, announced, reached by keyboard,
and restored. Neither may invent the other's half: a segment never
promises an effect, range, or eligibility Backend has not
published, and a real Backend option is never hidden behind a
decorative segment.

## 2. Segmented behaviour on merged `dev` today

One-of-many choice ships in at least five dialects. The largest is
`.qs-seg`: twelve groups in `index.html` and `app.js` (server role,
tunnel engine, GRE and address family, log service, table density,
limit mode, topology role, spoof role), each a `role="group"` of
buttons carrying `aria-pressed` (`index.html:204-210`,
`index.html:2304-2335`, `index.html:3379-3382`), so a mutually
exclusive choice is announced as independent toggles and every
segment is its own Tab stop with no arrow-key model. Three smaller
segmented dialects repeat the shape with different geometry and
state marking: `.rs-seg` event filter at 26px minimum height
(`index.html:1000-1004`, `index.html:3499-3502`), `.chart-filters`
traffic range at 30px (`index.html:408-412`,
`index.html:1652-1656`), both `aria-pressed`, and `.cl-seg`
cluster map/list at 32px whose selected state is the `.on` class
alone with no pressed or checked state at all
(`enterprise.css:597-599`, `index.html:2154-2157`,
`app.js:11542-11546`) — below the 32px fine-pointer and 44px touch
floors in two dialects, and colour-only in the third.

Correct radio semantics exist but are the minority and uneven. The
Matrix family segment is the strongest pattern in the panel:
`role="radiogroup"` with `role="radio"`, `aria-checked`, roving
tabindex, and Arrow/Home/End selection that moves focus
(`app.js:1933-1942`, `app.js:1964-1967`, `app.js:1983-1990`),
styled through the same `.qs-seg` shell at 40px
(`enterprise.css:92-99`). The accent grid is a radiogroup with
RTL-aware arrow selection (`app.js:9077-9092`) but no roving
tabindex and no Home/End, so every swatch is a Tab stop. The GRE
wrap tiles are a radiogroup whose picked and currently-active
options are honestly distinguished (`.sel` versus `.cur` with an
Active badge, `app.js:6203-6218`, `enterprise.css:960-969`) but
have no arrow-key handler and no roving tabindex, and disable as a
whole group with no stated reason when no GRE interface exists
(`app.js:6214`). Persistence is equally local: density, accent,
event filter, and cluster view survive in `localStorage`
(`app.js:9405-9412`, `app.js:9072`, `app.js:9033`,
`app.js:11539-11545`), traffic range and log service live only in
page memory (`app.js:12587-12594`, `app.js:4708-4721`), setup
choices wait in hidden inputs until a later save
(`index.html:2309`, `index.html:2320`), and no segmented choice
appears in the hash grammar, which carries only section and entity
identity (`app.js:450-453`), so no segmented view can be shared,
bookmarked, or restored from a link. `forced-colors` appears
nowhere in the ten panel files, so every accent-filled selected
segment is unproven there.

## 3. The segmented control contract

- **One component, one semantics.** A segmented control is a
  one-of-many choice: one named group (`role="radiogroup"` or a
  native radio group) whose segments are radios with
  `aria-checked`. `aria-pressed` is for independent toggles and is
  forbidden on a mutually exclusive segment; a class alone
  (`.on`, `.active`, `.sel`) never carries the selected state.
  The same choice never changes semantics between sections, and a
  segmented control is never a tab list: it changes a value or a
  view filter, it does not own panels.
- **The group is named, every segment is named.** The group has a
  visible label naming what is being chosen, wired with
  `aria-labelledby`; each segment's accessible name is its option
  in words, never only an icon, colour, or abbreviation whose
  expansion lives in `title`. Exactly one segment is checked at
  all times, or the group honestly states that no value is chosen
  yet and why; an unloaded or unknown value never renders as the
  first option.
- **Keyboard is the radio model.** One Tab stop per group, landing
  on the checked segment; Arrow keys move and select along the
  inline axis, mirrored correctly in FA/RTL and EN/LTR, with
  Home and End for first and last; Space selects the focused
  segment without moving; selection never scrolls the page,
  steals focus from elsewhere, or fires a destructive effect
  without the confirmation contract. Focus is visible on the
  segment, distinct from the checked fill.
- **Immediacy and persistence are declared per group.** Each
  segmented control states, in its record and where the operator
  needs it in the interface, whether choosing applies at once,
  waits for a form save, or only filters the current view; and
  whether the choice persists on the device, on the server, in
  the URL, or not at all. A choice that looks immediate but waits
  for save, or looks like a view filter but changes server state,
  is forbidden. Storage failure is announced, never silent.
- **URL state follows the deep-link contract.** A segmented choice
  that defines what a shared or bookmarked link shows belongs in
  the hash grammar with one writer, a guarded parse, and honest
  recovery from an unknown value; a purely personal preference
  (density, accent) stays device-local and out of the URL; a
  server setting is never encoded in a link. No segment value
  carrying a secret or identifier enters the URL.
- **Eligibility is discoverable.** A segment that cannot be chosen
  is disabled with its reason reachable by keyboard, touch, and
  assistive technology, never `title` alone, and arrow keys skip
  or land on it by one declared rule. Backend owns why an option
  is unavailable; UI/UX owns how the reason is reached. A group
  disabled as a whole states why beside the group.
- **Geometry survives narrow widths.** Every segment meets the
  32px fine-pointer and 44px touch floors; labels wrap or the
  control stacks at 1440/1024/768/375 and 200% zoom without
  hiding an option, truncating its name into ambiguity, or
  scrolling the page sideways. Segment order is stable and
  meaningful, never re-sorted by use.
- **Appearance is tokenised and survives.** Track, segment, and
  checked fill from tokens in both themes and every accent
  preset; checked is never colour alone (fill plus weight, shape,
  or marker), text contrast at least 4.5:1, the checked cue at
  least 3:1 against adjacent colours, and in forced-colors the
  boundary, checked segment, and focus survive in system colours
  (`Canvas`, `CanvasText`, `Highlight` for checked and focus).
  Reduced motion removes any thumb slide without removing the
  state change.

## 4. Proposal gate

Every segmented change is one record naming: the change class
(add, remove, re-semanticise, make-immediate, make-deferred,
persist, put in URL, restyle); the section and the
Backend-published options it chooses between; why a segmented
control and not a select, radio list, tabs, or toggle group; the
exact FA and EN group label and segment names; the effect and its
timing as Backend publishes them; the persistence and URL
behaviour; the eligibility rule and disabled reasons; the
surfaces and sections affected; the call-site denominator counted
on merged `dev` before the change, `.qs-seg`, `.rs-seg`,
`.chart-filters`, `.cl-seg`, and radiogroup carriers included;
the keyboard, touch, and assistive-technology path; contrast
pairs in both themes; the executing and accepting owners; the
single denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing a toggle group to carry a
one-of-many choice, or a segmented control to carry navigation,
is forbidden. No option, effect, or eligibility is invented here;
an unproven option stays unbuilt. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Non-colour, keyboard, and URL proof, every change

Proof is per surface, never per component in isolation, in FA and
EN, light and dark.

- With colour removed entirely, the checked segment, a disabled
  segment, and the focused segment are still distinguishable from
  fill, weight, shape, or marker alone.
- A screen reader hears the group name, each segment name, which
  segment is checked, and its position in the set; it never hears
  a one-of-many choice as independent pressed toggles.
- With no pointer at all, one Tab reaches the group, arrows move
  and select in the correct inline direction in both languages,
  Home and End reach the ends, and the disabled reason is
  reachable; on touch, every segment meets the 44px floor and a
  tap selects exactly once.
- A shared link restores exactly the segmented state it encodes,
  an unknown or stale value recovers honestly without silently
  choosing another option, and a device preference never leaks
  into a link.
- Reload, section switch, and background refresh never reset a
  declared-persistent choice, never lose an unsaved deferred
  choice without warning, and never move focus when a segment
  re-renders.
- In forced-colors the boundary, checked segment, and focus
  survive in system colours; with reduced motion nothing slides
  and every state cue remains.

A segmented control that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass. Green
CI alone is never segmented acceptance, and code reading alone
never passes a keyboard or URL item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all five dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   semantics, immediacy, persistence, and URL contract before the
   verdict, not after.
3. **Implement** — Frontend #1 builds the shared segmented
   treatment on the Matrix family pattern and the pilot surface
   in one pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Semantics,
   keyboard model, and persistence change together, never the
   fill now and the announcement later.
4. **Verify** — QA re-checks every named surface by keyboard, by
   touch, with colour removed, in forced-colors, and from a
   shared link; the denominator never silently shrinks, and a
   removed dialect carrier needs scripted proof its choice and
   announcement live on the merged tree, including dynamically
   built references, plus tests.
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
  Segment and group names are copy and follow the same rule; a
  segment never introduces a synonymous option word, and a
  hardcoded English group label is migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Segmented controls inside the drawer follow
  this same contract, and the row choice and drawer choice for one
  entity never disagree. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No segmented change
  waives either gate; a segment that triggers a dangerous effect
  still confirms with focus on Cancel, and a busy group still
  announces busy — which the shadowed helper cannot do today.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no segment states a range, window, or
  freshness limit Backend has not published, and no segmented
  control selects in bulk or reorders what D1 and D4 fix.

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
segmented score. A segmented change names the single denominator
it moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one component with radio semantics only,
C3 group and segment named and announced,
C4 keyboard radio model complete,
C5 immediacy, persistence, and URL declared,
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
only pass; one-component semantics, naming, keyboard model,
declared persistence, and tokenised appearance are partial
because one-of-many choice is split across `.qs-seg`, `.rs-seg`,
and `.chart-filters` groups announcing `aria-pressed` toggles, a
`.cl-seg` whose checked state is colour alone, and three uneven
radiogroups of which only the Matrix family segment has roving
tabindex with Arrow/Home/End, with persistence split between
`localStorage`, page memory, and hidden inputs, no segmented
state in the URL, segment heights of 26px and 30px below the
floors, and `forced-colors` absent panel-wide, while both P0
gates and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| SEG1 | Manager verdict adopting this segmented process | Manager, UI/UX |
| SEG2 | One segmented component on the Matrix family pattern; retire the five dialects | Frontend #1, UI/UX |
| SEG3 | Radio semantics everywhere; `aria-pressed` and class-only state off one-of-many choices | Frontend #1, QA |
| SEG4 | Keyboard radio model: one Tab stop, arrows, Home/End, RTL-correct | Frontend #1, QA |
| SEG5 | Declared immediacy and persistence per group; storage failure announced | Frontend #1, Backend, QA |
| SEG6 | Segmented view state in the hash grammar with honest recovery | Frontend #2, QA |
| SEG7 | Segment floors 32px fine and 44px touch; no hidden option at narrow widths | Frontend #2, QA |
| SEG8 | Tokenised track/segment; forced-colors system-colour layer | Frontend #1, QA |
| SEG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SEG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next one-of-many choice, view filter, or range
selector change so semantics, keyboard, and URL behaviour apply
from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
