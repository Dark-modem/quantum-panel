# Button hierarchy process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (button hierarchy, disabled and busy
meaning, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
button, its rank, its disabled state, or its busy state enters,
changes, or leaves the panel. It changes no button, implements
nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[navigation shell](navigation-shell-standard.md),
[iconography](iconography-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Button hierarchy, disabled/busy meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Button implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Action semantics, eligibility, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend states whether an action is
eligible, pending, or forbidden; UI/UX states how that truth ranks
and reads. Neither may invent the other's half: a disabled button
never encodes an eligibility rule Backend has not published, and a
busy button never promises progress Backend does not measure.

## 2. Button behaviour on merged `dev` today

Two button systems ship side by side. The named system lives in
`tokens.css:287-343`: `.quantum-btn` at `--ctl-h` 36px with four
ranks — primary on `--ac-fill`, secondary on `--s2` with a `--ln2`
border, danger as a 10% error tint, and ghost transparent — and it
is the system markup actually uses, with 59 primary, 73 secondary,
26 ghost, and 8 danger references in `index.html` alone. Beside it,
`base.css:37-90` styles every bare `button` and `.btn` as a second
system with its own `.btn.primary` and `.btn.danger`, its own hover
and active treatment, and `transition: all`, so a button's rank
depends on which stylesheet claims it, not on one hierarchy. Local
dialects multiply below both: `enterprise.css` carries
`.topo-inline-btn`, `.pal-btn`, `.mtb-fbtn`, `.ctun-iconbtn`,
`.mtb-backbtn`, pager buttons, and more, several resizing the named
button locally — 30px pill actions at `enterprise.css:1296`, 32px
terminal buttons at `enterprise.css:214` — while utility classes
shrink it further to 30px and 28px (`base.css:179-180`), below the
32px fine-pointer floor and far below the 44px touch floor
(`--ctl-touch`, `tokens.css:78`). Disabled is one opacity and
`cursor: not-allowed` for `:disabled` and `[aria-disabled="true"]`
alike (`base.css:65-68`), with no stated reason, no distinction
between ineligible, incomplete, and forbidden, and `aria-disabled`
appearing once in `index.html` and nowhere in `app.js` or
`meshtabs.js`, so the reason a button will not act is discoverable
by nobody. Busy is broken at the root: `setBtnLoading` is defined
twice, first with `aria-busy` and width preservation
(`app.js:117-121`), then shadowed by a second definition that swaps
in a spinner and loading text and never sets `aria-busy`
(`app.js:1542-1556`), so the accessible busy announcement is dead
code and busy reads to assistive technology as merely disabled.
`forced-colors` appears nowhere in the eight panel files, so rank
carried by fill, tint, and shadow has no system-colour survival
story, and danger is a tint and coloured text whose meaning a
colour-blind operator must guess from the label alone.

## 3. The button hierarchy contract

- **One system, four ranks.** Every action is `.quantum-btn` in
  exactly one rank: primary for the single main action of a surface,
  secondary for supporting actions, ghost for low-emphasis actions,
  danger only for destructive or irreversible actions. The bare
  `button`/`.btn` system and local button dialects are migration
  debt, not alternatives; a new local button class is forbidden.
- **One primary per decision.** A surface, dialog, or form shows at
  most one primary button; two primaries mean the decision is
  unmade and is returned, not styled. Primary fill is `--ac-fill`
  only, never a signal colour, and current-selection fill is not an
  action rank.
- **Danger is a meaning, not a colour.** Danger rank requires a
  destructive or irreversible consequence stated in the label or
  body, confirmation focus on Cancel, and a verb label naming the
  object. Danger never marks mere importance, and a destructive
  action is never primary-ranked by fill alone.
- **Disabled states its reason.** Disabled means ineligible,
  incomplete, or forbidden, and the reason is available to pointer,
  keyboard, and assistive technology alike — adjacent text,
  `aria-describedby`, or an announced explanation — never hover-only
  `title`. Where the operator must discover why, the button stays
  focusable with `aria-disabled="true"` and activation explains;
  where it must not act at all, native `disabled` is used and the
  reason still reads nearby. Eligibility itself is Backend truth.
- **Busy is not disabled.** A busy button keeps its label's meaning,
  shows progress only as measured, sets `aria-busy="true"` on the
  control or its region, prevents duplicate activation, preserves
  its size so layout does not jump, and announces completion or
  failure. One shared busy helper exists; the shadowed duplicate is
  removed. No spinner runs without an accessible name for what is
  pending, and reduced-motion stills the spinner without removing
  the busy meaning.
- **Size floors are hierarchy.** Height is `--ctl-h` 36px by
  default, never below 32px for fine pointers or 44px for coarse
  pointers; icon-only buttons meet the same floors in both axes and
  carry a FA/EN accessible name naming action and object. The 28px
  and 30px utilities are debt to migrate, not sizes to reuse.
- **Labels are verbs with objects.** Button text states the action
  and its object in FA and EN under the single copy system; "OK",
  "Yes", and icon-only labels without names are forbidden outside a
  named exception. The same action keeps the same label and rank in
  every section.
- **Keyboard and focus are rank-independent.** Every button is a
  real `<button>`, reachable in logical order, activated by Enter
  and Space, with the shared focus ring unclipped in every rank and
  state; `role="button"` on a non-button is forbidden. Focus never
  lands initially on danger, and disabling the focused button moves
  focus to a stated, visible place, never to the body silently.
- **Forced-colors keeps rank readable.** The forced-colors layer
  uses system colours (`ButtonFace`, `ButtonText`, `Highlight` for
  focus, `GrayText` only where truly ineligible) with borders
  surviving, so primary, danger, disabled, and busy remain
  distinguishable without fill, tint, or shadow.

## 4. Proposal gate

Every button change is one record naming: the change class (add,
re-rank, restyle, disable rule, busy rule, resize, remove); the
action and its Backend-stated semantics, including eligibility and
reversibility; the rank before and after and the surface's other
actions, proving one primary; the surfaces and sections affected;
the call-site denominator counted on merged `dev` before the
change, script-built buttons included; disabled reason and its
discovery path; busy behaviour and its announcement; size against
the 32px/44px floors; the accessible name in FA and EN; the
executing and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued. Repurposing a
rank or label to a new meaning is forbidden. No eligibility,
progress, or threshold is invented here; an unproven action stays
unranked. A proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Disabled and busy proof, every change

Proof is per surface, never per button value in isolation, in FA
and EN, light and dark.

- With no pointer at all, every button is reachable in logical
  order, its rank and state are announced, Enter and Space activate
  it, and focus is visible and never initially on danger.
- Every disabled button's reason is discoverable by keyboard and
  assistive technology, and no disabled button is a silent dead end:
  the operator learns what would make it act, or that it never will.
- Every busy button announces busy, blocks duplicate activation,
  keeps its geometry, and announces its outcome; busy and disabled
  are distinguishable without colour vision.
- At rest with no hover, primary, secondary, ghost, and danger are
  distinguishable, and the same holds in forced-colors with system
  colours and at 200% zoom.
- Touch targets meet the 44px coarse floor, fine-pointer targets
  the 32px floor, and no rank depends on precision tapping.
- Reduced-motion removes spinner and press animation without
  removing busy, rank, or focus meaning.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never button acceptance, and code reading alone
never passes a disabled or busy item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the rank,
   disabled, and busy effect before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared button treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Rank, disabled reason, and busy announcement change
   together, never the fill now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   forced-colors, disabled discovery, and busy announcement; the
   denominator never silently shrinks, and a removed button needs
   scripted proof of no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and meaning result; the
   manager gives the final verdict and exact merge order.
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
  Button labels, disabled reasons, and busy announcements are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Drawer actions follow this hierarchy, and
  closing the drawer returns focus to the invoking button. This is
  a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No button change
  waives either gate; a correctly ranked danger button is not a fix
  for focus landing on it, and a spinner is not a busy announcement.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no button state is defined from an
  invented age, and no bulk action button is introduced under D1.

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
button score. A button change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one system and four ranks only, C3 one primary per decision,
C4 disabled reason discoverable, C5 busy announced and distinct
from disabled, C6 size floors and named icon buttons, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; hierarchy, single primary, disabled discovery, busy
announcement, and size floors are partial because two button
systems and local dialects ship together, disabled carries no
reason, the busy helper is shadowed with dead `aria-busy`, and
28px/30px sizes sit below the floors, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| BTN1 | Manager verdict adopting this button hierarchy process | Manager, UI/UX |
| BTN2 | Retire bare `button`/`.btn` system and local button dialects | Frontend #1, UI/UX |
| BTN3 | One primary per decision, audited per surface | Frontend #2, UI/UX |
| BTN4 | Disabled reason discoverable by keyboard and AT | Frontend #1, Backend |
| BTN5 | One busy helper; `aria-busy` announced, duplicate blocked | Frontend #1, QA |
| BTN6 | Migrate 28px/30px sizes to 32px/44px floors | Frontend #2, QA |
| BTN7 | Forced-colors system-colour layer with surviving rank | Frontend #1, QA |
| BTN8 | Verb-and-object labels in FA and EN under one copy system | UI/UX, Frontend #2 |
| BTN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BTN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next button, rank, disabled, or busy change so
hierarchy and state meaning apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
