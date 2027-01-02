# Link affordance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (link vocabulary, destination
meaning, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how a
link, a link-styled control, an external destination, or a download
enters, changes, or leaves the panel. It changes no link, implements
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
| Link vocabulary, destination meaning, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Link implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Destination semantics, URL safety, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A link promises a destination; a button
promises an action. Styling never swaps that promise, and no owner
may approve a destination whose safety semantics Backend has not
stated.

## 2. Link behaviour on merged `dev` today

Real anchors are rare and navigation is mostly scripted. Across the
eight panel files read on merged `dev`, only nine `<a` openings ship
(three in `index.html`, five built in `app.js`, one in
`meshtabs.js`), against 374 `onclick` attributes and 90 click
listeners, so most things that move the operator are buttons or
click handlers wearing no link semantics: no open-in-new-tab, no
copy-link, no visited state, and no destination announced before
activation. The anchors that do ship are internal hash destinations
(`#t=malert` at `index.html:1556`, `#t=magt` at `index.html:1620`,
breadcrumb links built at `app.js:330-353`, `#t=tunnel` at
`meshtabs.js:3112`), plus one anchor that is not a link at all:
`href="#"` with `onclick` and `return false` at `index.html:2253`,
a button in anchor clothing whose destination is a lie. Affordance
is colour alone: `base.css:11` removes the underline from every
anchor, no `:visited` rule ships anywhere, and the named link
classes (`.dsum-link`, `.mtb-bc-link`, `.ctun-uplink`, `.hc-link`)
all set `text-decoration: none` and rely on accent colour plus a
hover background (`enterprise.css:2647`, `2858-2859`, `3264`,
`3365`), so at rest, on touch, and in forced-colors — which appears
nowhere in the panel files, with no `LinkText` system colour — a
link inside text is indistinguishable from emphasis. External
behaviour has exactly one correct exemplar and one gap: the ctunnel
upstream link opens a new tab with `target="_blank"` and
`rel="noopener noreferrer"`, an icon, and `<bdi dir="ltr">` around
the URL (`app.js:13329`), while the TLS CA download opens
`window.open(..., '_blank')` with no `rel` equivalent and no
new-window warning (`app.js:8216`). Downloads use three dialects:
that `window.open`, a `location.href` navigation for watchdog
backup (`app.js:7797`) that replaces the panel if the response is
not an attachment, and a script-built anchor with a `download`
filename for billing CSV (`meshtabs.js:3807-3809`) that no keyboard
user ever sees. No `mailto:` or `tel:` link ships, no `role="link"`
ships, and `aria-current` appears once in the panel
(`topology.js`), so current-location meaning in navigation is
carried by class alone.

## 3. The link affordance contract

- **A link goes somewhere; a button does something.** Navigation to
  a section, detail, document, or file is an anchor with a real
  `href`; an in-page action is a `<button>`. `href="#"`,
  `href="javascript:..."`, and click handlers that navigate are
  forbidden, and a control styled as a link must behave as one:
  middle-click, copy-link, and open-in-new-tab all work.
- **Affordance is never colour alone.** A link inside prose or a
  value list carries underline or an equivalent non-colour cue at
  rest, in both themes; hover and focus strengthen the cue, they do
  not create it. Standalone navigation links may drop the underline
  only where position, container, and label already announce
  navigation, and that exception is named per surface.
- **The label names the destination.** Link text states where the
  operator lands, in FA and EN, without "click here", a bare URL as
  the only label for an internal destination, or an icon alone.
  Repeated labels to different destinations carry distinguishing
  context in the accessible name; the same destination keeps the
  same label everywhere.
- **External means announced.** A destination outside the panel is
  marked before activation with the external icon and text in the
  accessible name, opens per the stated rule for its class, and
  always carries `rel="noopener noreferrer"` when it opens a new
  browsing context. `window.open` without the same protection and
  warning is forbidden. No external URL is invented here; a
  documentation or support destination exists only when Backend or
  DevOps publishes the real address.
- **New window is the exception, warned.** Same-context navigation
  is the default inside the panel. A new tab or window is used only
  where losing panel state would harm the operator, is announced in
  the label, and never traps the operator without a way back.
- **Downloads say what arrives.** A download control names the file
  kind and, where known, the filename or scope before activation;
  it is a real anchor or a button whose result is announced, never
  a silent `location.href` that can strand the operator on an error
  page. A failed download is an error state, not a blank tab.
- **Keyboard parity is total.** Every link is reachable in logical
  order, activates with Enter, shows the shared focus ring unclipped,
  and keeps a visited or current-location cue that does not depend
  on colour: `aria-current` for the current section, and a visited
  treatment where return recognition matters. Skip links and
  breadcrumb links follow the navigation standard, not local habit.
- **Forced-colors keeps the link a link.** The forced-colors layer
  uses `LinkText` for links, `VisitedText` where visited is shown,
  and `Highlight` for focus, with the underline or cue surviving;
  meaning never depends on the accent colour surviving.
- **RTL and bidi are part of the destination.** URLs, hostnames, and
  file paths render LTR inside `<bdi dir="ltr">` in FA text, the
  external icon mirrors only if it is directional, and the label
  reads correctly in both directions at 200% zoom without
  truncation hiding the destination.

## 4. Proposal gate

Every link change is one record naming: the change class (add link,
retarget, restyle affordance, externalise, download, remove); the
destination and its owner-stated semantics, including whether it
leaves the panel; the surfaces and sections affected; the call-site
denominator counted on merged `dev` before the change, script-built
anchors and click-navigation included; the affordance cue at rest,
hover, focus, visited, and forced-colors; new-window behaviour and
its warning; the keyboard path and accessible name in FA and EN;
the executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not queued.
Repurposing an existing label to a new destination is forbidden.
No destination, retention, or safety property is invented here; an
unproven destination stays unlinked. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. External and keyboard proof, every change

Proof is per surface, never per link value in isolation, in FA and
EN, light and dark.

- With no pointer at all, every link is reachable in logical order,
  its destination is announced before activation, Enter follows it,
  and focus lands visibly on arrival or returns honestly on failure.
- At rest with no hover, a link inside text is identifiable without
  colour vision, and the same holds in forced-colors with system
  colours and at 200% zoom.
- Every external or new-window link announces that fact before
  activation, carries `noopener noreferrer`, and leaves the panel
  state intact behind it; no link opens a context the operator did
  not agree to.
- Every download names its file before activation and its failure
  is a recoverable error state inside the panel, never a blank tab
  or a lost session.
- Middle-click, copy-link, and open-in-new-tab work on everything
  styled as a link, and nothing styled as a button secretly
  navigates.
- Touch targets for standalone links meet the 44px coarse floor,
  and inline links never require precision tapping to separate from
  surrounding text actions.

A surface that cannot be proven without a pointer is recorded as
unproven with its owner and next step, never rounded up to a pass.
Green CI alone is never link acceptance, and code reading alone
never passes a keyboard or external item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, script literals included.
2. **Verdict** — the senior manager decides; UI/UX states the
   destination meaning and affordance effect before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared link treatment
   and the pilot surface in one pull request per task branch,
   titled with name and role; Frontend #2 adopts in its own
   sections. Semantics, affordance, and keyboard path change
   together, never the colour now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   forced-colors, external warning, and download failure; the
   denominator never silently shrinks, and a removed link needs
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
  Link labels, external warnings, and download names are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A link into agent detail opens that drawer
  and keeps a copyable destination; closing it returns focus to the
  link. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No link change waives
  either gate; a well-labelled link is not a fix for focus landing
  on the danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no link state is defined from an invented
  age.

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
link score. A link change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 link-versus-button semantics honest, C3 affordance never colour
alone at rest, C4 external and new-window announced and protected,
C5 keyboard reach, focus, visited and current cues, C6 download
named with recoverable failure, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the
only pass; semantics, affordance, external warning, keyboard cues,
and download naming are partial because real anchors are rare,
underline is globally removed, visited and forced-colors treatments
are absent, and only one external link carries the full contract,
while both P0 gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| LNK1 | Manager verdict adopting this link affordance process | Manager, UI/UX |
| LNK2 | Replace `href="#"` and click-navigation with honest link or button semantics | Frontend #1, UI/UX |
| LNK3 | Non-colour affordance at rest for in-text links, both themes | Frontend #1, UI/UX |
| LNK4 | External and new-window warning plus `noopener noreferrer` everywhere | Frontend #1, Backend |
| LNK5 | Visited and `aria-current` cues independent of colour | Frontend #2, QA |
| LNK6 | Downloads named before activation; failure recoverable in-panel | Frontend #2, Backend |
| LNK7 | Forced-colors `LinkText`/`VisitedText` layer with surviving cue | Frontend #1, QA |
| LNK8 | Destination labels in FA and EN under the single copy system | UI/UX, Frontend #2 |
| LNK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LNK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next link, external destination, or download
change so semantics and affordance apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
