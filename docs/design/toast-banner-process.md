# Toast and banner process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (feedback semantics, persistence,
announcement, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs how a surface reports an
outcome after the fact — a transient toast, a persistent banner,
or neither — without losing an error, shouting over the operator,
or announcing the same thing twice. It changes no feedback
behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[feedback and toast](feedback-toast-standard.md),
[empty and error states](empty-error-state-standard.md),
[loading and skeleton](loading-skeleton-standard.md),
[motion](motion-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Feedback semantics, persistence, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Toast/banner implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| What happened, severity, and whether it needs action | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend states what
happened and whether the operator must act; UI/UX states which
surface carries it, how long it stays, and how it is announced.
Neither may invent the other's half: a toast never promises a
retry, undo, or recovery Backend does not publish, and a real
failure is never softened into a transient note that vanishes
before it can be read.

## 2. Toast and banner behaviour on merged `dev` today

Two toast systems ship side by side, in opposite corners. The
typed one is `toastMsg` (`app.js:26-61`) rendering into
`#entToasts` (`index.html:3515`), fixed at the top inline-start
corner (`enterprise.css:112`) with width `min(92vw, 420px)`
(`tokens.css:474`). It has four kinds — `ok`, `err`, `warn`,
`info` — each with an icon, a bold title, an optional sub-line,
and a dismiss button labelled through `tr('', 'Dismiss')`. The
legacy mesh surface runs its own `toast(msg, kind)`
(`mesh.js:373-380`) into `#toasts` at the bottom inline-end
corner (`quantum-mesh.css:179-190`): text only, no icon, no
dismiss, kind carried by a 3px inline-start border colour alone.
A third fallback, the single `#toast` element
(`index.html:3514`), is used when the typed container is missing
(`app.js:28-31`) and replaces whatever it showed. Call sites are
spread across every surface — hundreds in `app.js`, dozens in
`topology.js` and `mesh.js` — with no declared rule for which
system a given outcome uses.

Persistence is a timer, not a decision. Every typed toast
auto-dismisses: errors after 5000ms, everything else after
2800ms (`app.js:38`), including errors the operator may need to
act on; the legacy toast removes itself after 4600ms whatever
its kind (`mesh.js:379`), and the fallback after 2500ms. No
toast pauses on hover or focus, none survives navigation, and
the stack silently evicts its oldest member past four children
(`app.js:60`), so a burst of outcomes deletes the first one
unread. The draining life bar is always green (`--ok`,
`enterprise.css:138`) even under an error toast, so the one
motion cue contradicts the message it times. Deduplication
exists in exactly one path: `reportErr` rate-limits repeated
errors to once per 30s and any error toast to once per 4s
(`app.js:70-74`); direct `toastErr` call sites — over two
hundred of them — have no such guard, and many pass raw
`e.message` as the sub-line (`app.js:1570`, `1606`, `2051`),
outside the single copy system.

Announcement is layered but ungoverned. The typed container is
`role="status"` with `aria-live="polite"` (`index.html:3515`),
and each toast inside it also carries its own role — `alert`
for errors, `status` otherwise (`app.js:40`) — so one message
is inserted into a live region while itself being a live
region, with no declared rule for which announcement the
operator hears. The legacy toast and the fallback carry no
role and no live region at all: their outcomes are visual
only. `aria-live="assertive"` appears nowhere in the panel.
Nineteen further polite live regions are scattered through
`index.html` as hints and status spans, each announcing its
own surface with no shared politeness, atomicity, or
rate contract, so a toast, a hint update, and a poll refresh
can speak over each other in any order.

Banners are three local constructions, not a component. The
legacy `.banner` (`quantum-mesh.css:124-132`) is `display:
none` by default and shown by script; `showGlobalBanner`
(`mesh.js:544-548`) fills it with the raw error message plus a
login link, with no role and no dismiss. The safe-apply
confirm banner (`mesh.js:2012-2052`) rewrites its countdown
text every second (`mesh.js:2046`) beside Confirm and Rollback
buttons — honest urgency, but the ticking text has no declared
announcement contract, and its warning glyph is an emoji
outside the icon system. The rescue banner (`#rscBanner`,
`index.html:1764`) is the strongest: `role="alert"`, a real
grid layout with an action (`enterprise.css:542`), and a
stacked form at narrow width — but it is a tunnels surface,
not a shared banner the other five sections can use. No banner
declares when it may be dismissed, whether dismissal persists,
or what happens to its action when the underlying condition
clears. `forced-colors` appears nowhere in the ten panel
files, so every toast surface, kind border, and banner
boundary is unproven there; reduced motion stops the typed
toast's entry and life-bar animation (`enterprise.css:142`)
but the legacy toast has no such rule of its own.

## 3. The toast and banner contract

- **One feedback family, named kinds.** An outcome is reported
  by one component in declared kinds — transient toast for a
  completed action needing no response, persistent banner for a
  condition that stands until it clears or is answered, inline
  state where the outcome belongs to a surface, and silence
  where the surface already shows the result. The same outcome
  never changes dialect between sections, and no section grows
  a private toast; the legacy `#toasts` and the `#toast`
  fallback are migration debt, not patterns.
- **Persistence follows consequence, not a timer.** Success and
  information may auto-dismiss after a declared duration.
  Errors, warnings that need a decision, and anything carrying
  an action never auto-dismiss: they stay until dismissed,
  answered, or superseded by a newer statement of the same
  condition. Hover and focus pause any timer that exists, and
  the stack never evicts an unread message to make room — it
  coalesces repeats and queues or summarises a burst honestly.
- **Announced once, at the right politeness.** One live-region
  contract governs the panel: polite for outcomes, assertive
  only for a failure the operator must know about now, never
  both a live container and a live child for the same message,
  and never a per-second countdown read aloud. A banner that
  appears announces once; its ticking or refreshing content is
  silent. Focus never moves to a toast, and a banner's action
  is reachable in normal tab order without stealing focus.
- **Copy is from the single system, never raw.** Title and
  sub-line come from the approved copy keys in the current
  language; raw Backend text, exception messages, and
  hardcoded English never reach the operator as feedback. Where
  Backend publishes a code or a next step, it is mapped to
  approved text; where it publishes nothing, the message says
  what failed and what to do next, honestly and without
  inventing a cause.
- **Kind is never colour alone.** Every kind carries an icon
  and a word; the life bar, border, and tint agree with the
  kind they time or frame. Dismiss and action controls meet
  the 32px fine and 44px touch floors, are named in the
  current language, and remain operable by keyboard and touch
  without hover. A toast that offers Undo or Retry offers it
  only where Backend publishes that semantics.
- **Placement and motion are declared.** One corner, following
  inline direction in FA/RTL and EN/LTR, clear of the topbar,
  drawer, and dialog layers at every acceptance width
  (1440/1024/768/375) and 200% zoom, never covering the
  control that produced the outcome. Entry motion follows the
  motion standard; under `prefers-reduced-motion: reduce` the
  toast appears without travel and the timer cue becomes
  static text or nothing, never a draining bar that lies.
- **Appearance is tokenised and survives forced-colors.**
  Surfaces, kind tints, borders, and text come from tokens in
  both themes and every accent preset with contrast proven on
  the rendered tint; in forced-colors the boundary, kind, and
  dismiss control survive in system colours (`Canvas`,
  `CanvasText`, `Highlight` for focus). No duration, stack
  cap, or rate limit is invented; any such number enters only
  with Backend/QA evidence on a declared profile.

## 4. Proposal gate

Every toast or banner change is one record naming: the change
class (add kind, change persistence, change announcement,
change placement, add banner condition); the section and
surface it serves; the Backend-published outcome, severity,
and action semantics it reports; why a toast, a banner, an
inline state, or silence is the right carrier; the exact FA
and EN title, sub-line, and control labels from the single
copy system; persistence and dismissal behaviour, including
what clears it; the live-region politeness and the single
announcement the operator hears; the surfaces and sections
affected; the call-site denominator counted on merged `dev`
before the change, both toast systems, the fallback, every
banner construction, and every scattered live region included;
the keyboard, touch, and assistive-technology path; contrast
pairs in both themes; the executing and accepting owners; the
single denominator that will move; and the rollback, which is
the exact merge commit to revert. A record missing any field
is returned, not queued. Inventing a duration, a severity, or
a recovery action is forbidden; an unproven outcome stays
inline and honest. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Persistence, announcement, and placement proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- An error or action-carrying message is still there after
  the success duration has passed, after navigation within
  the panel, and after a burst of further outcomes; nothing
  unread is evicted or timed away.
- A screen reader hears each outcome once, at the declared
  politeness, in the current language; it never hears a
  countdown tick, a duplicate container-and-child announcement,
  or raw Backend text.
- Hovering or focusing a timed toast pauses its timer; the
  dismiss and action controls are reachable and operable by
  keyboard and touch at the 32/44 floors, and focus is never
  moved by an arriving message.
- With colour removed entirely, kind, urgency, and the
  difference between toast, banner, and inline state are still
  distinguishable by icon, word, and placement.
- At 1440/1024/768/375 and 200% zoom the stack covers neither
  the producing control nor the topbar and drawer chrome, in
  FA/RTL and EN/LTR alike.
- In forced-colors the surface boundary, kind, and controls
  survive in system colours; under reduced motion nothing
  travels or drains, and the message loses no information.

A feedback change that cannot be proven is recorded as
unproven with its owner and next step, never rounded up to a
pass. Green CI alone is never toast or banner acceptance, and
code reading alone never passes a persistence or announcement
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, both toast systems, the fallback,
   and all three banner constructions included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kinds, persistence, and announcement contract before the
   verdict, not after.
3. **Implement** — Frontend #1 builds the shared feedback
   component on the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in
   its own sections. Persistence, announcement, and copy change
   together, never the timer now and the live region later.
4. **Verify** — QA re-checks every named surface by keyboard,
   with colour removed, in forced-colors, under reduced
   motion, and across a burst of outcomes; the denominator
   never silently shrinks, and a removed dialect needs scripted
   proof its call sites are gone from the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and interaction
   result; the manager gives the final verdict and exact merge
   order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Toast titles, sub-lines, banner text, and dismiss labels are
  copy and follow the same rule; a raw `e.message` sub-line is
  migration debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Outcomes from drawer actions report under
  this same contract — persistent where action is needed,
  announced once, never covering the drawer chrome. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No feedback change
  waives either gate; a toast reporting a destructive outcome
  never substitutes for the confirmation that should have
  focused Cancel, and a busy control's completion announcement
  cannot be made honestly while its busy state is dead.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no banner states a freshness or
  countdown limit Backend has not published, and no feedback
  surface selects in bulk or reorders what D1 and D4 fix.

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
feedback score. A toast or banner change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one feedback family with named kinds,
C3 persistence follows consequence, errors never timed away,
C4 announced once at declared politeness,
C5 copy from the single system, never raw Backend text,
C6 kind never colour alone, controls at 32/44 floors,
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
only pass; one-family kinds, consequence-based persistence,
single announcement, single-system copy, and non-colour kind
are partial because two toast systems and a fallback ship in
opposite corners (typed `#entToasts`, legacy `#toasts`, single
`#toast`), every kind auto-dismisses on a timer including
errors at 5000ms with silent stack eviction past four, the
typed container and its children are both live regions while
the legacy toast announces nothing and nineteen scattered
polite regions have no shared contract, raw `e.message`
sub-lines bypass the single copy system at hundreds of call
sites, the legacy kind is border colour alone and the typed
life bar is always green, banners are three local
constructions with no dismissal or clearing rule, and
`forced-colors` is absent panel-wide, while both P0 gates and
screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TBN1 | Manager verdict adopting this toast and banner process | Manager, UI/UX |
| TBN2 | One feedback family; retire legacy `#toasts` and `#toast` fallback | Frontend #1, UI/UX |
| TBN3 | Errors and action messages never auto-dismiss; no silent eviction | Frontend #1, QA |
| TBN4 | One live-region contract; announced once, countdown silent | Frontend #1, QA |
| TBN5 | Feedback copy from the single system; retire raw `e.message` sub-lines | Frontend #2, UI/UX |
| TBN6 | Kind by icon and word; life bar agrees with kind; 32/44 controls | Frontend #2, QA |
| TBN7 | One shared banner with declared dismissal and clearing rule | Frontend #1, QA |
| TBN8 | Tokenised surfaces both themes; forced-colors and reduced-motion layer | Frontend #2, QA |
| TBN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TBN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next toast, banner, or outcome-reporting
change so persistence, announcement, and copy apply from the
start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
