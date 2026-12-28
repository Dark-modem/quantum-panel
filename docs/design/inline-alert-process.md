# Inline alert process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (alert kinds, severity presentation,
placement, dismissal, announcement, and visual acceptance). Scope:
the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs the message that
stays in the page beside the thing it describes — a condition the
operator must read, act on, or watch resolve — as distinct from a
toast that reports a finished action and leaves. It changes no
alert behaviour, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[feedback and toast](feedback-toast-standard.md),
[empty and error states](empty-error-state-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[responsive](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Alert kinds, severity presentation, placement, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared alert component, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Condition, severity meaning, scope, expiry, recovery action | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager
task explicitly expands scope. Backend owns what is true: whether
a condition exists, how severe it is, what it affects, when it
expires, and which recovery action is real. UI/UX owns how that
truth is presented, where it sits, how it is announced, and when
it may be dismissed. Neither may invent the other's half: the
interface never promotes a warning to an error for emphasis, never
offers a fix Backend does not publish, and never hides a condition
Backend still reports.

## 2. Inline alerts on merged `dev` today

No inline-alert component ships. The words `ent-alert` and
`callout` appear nowhere in the panel files, and the work is done
by at least eight dialects. The error block `.ent-empty.ent-error`
is built three times: `stateError` in `app.js:109-115`,
`entError` and `tuLoadError` in `meshtabs.js:435-454` and
`1262-1268`, and `topologyErrorHtml` in `topology.js:271-285`,
each with its own icon, title source, and retry wiring. Around it
sit bare red text slots `.xr-err` (seven in `index.html`, styled
only as small error-coloured text at `enterprise.css:1033`), the
tunnel-down strip `.tu-downwarn` (`meshtabs.js:758`,
`1683-1686`), the benchmark polling strip `.ctb-pollerr` and its
bare sibling `.pbw-pollerr` (`enterprise.css:2696`, `2534`;
`app.js:10204-10206`, `10468`), the cores feed block
`.ctun-feederr` (`enterprise.css:2619-2621`; `app.js:13355`), the
rescue banner `.rsc-banner` (`index.html:1764-1768`;
`enterprise.css:542-565`), info/warn notes `.xr-note`
(`enterprise.css:1017-1023`, ten emissions in `app.js`), warning
boxes `.warnbox` (eleven slots in `index.html`, styled at
`index.html:223-226`), and the legacy mesh `.banner` pair —
safe-apply confirmation and global error — in `mesh.html:73-74`
and `quantum-mesh.css:125-132`.

Severity is carried inconsistently, and sometimes by colour
alone. `role="alert"` appears 18 times across four files, but the
same role covers unlike severities: the rescue banner is a
warning surface with a warning icon announced as an alert
(`index.html:1764`), the benchmark polling strip is a warning
surface announced as an alert (`app.js:10468`), and the
tunnel-down strip is error-coloured and announced as an alert
(`meshtabs.js:1685`), while `.xr-note.warn`, every `.warnbox`,
and both legacy banners carry no role at all, and the legacy
global error (`mesh.js:545-553`) is an error with no announcement
semantics. `.xr-note` info and warn differ only in border, tint,
and icon colour with the same info glyph; `.warnbox` has no icon
and no severity word; `.pbw-pollerr` is warning-coloured bold
text with no surface, icon, or role. An operator scanning by
shape, and assistive technology scanning by role, each get a
different severity map than the colours suggest.

Copy and detail are local. The three error builders truncate raw
detail to the first line and 200 characters and render it as the
message body (`app.js:112`, `meshtabs.js:445`, `topology.js:276`),
so raw Backend text reaches the operator cut mid-thought; the
polling strip and feed block append raw error strings directly
(`app.js:10468`, `13355`), and an ownership error is rendered
verbatim (`app.js:10234`). Against that, the tunnel-down strip
keeps technical detail collapsible below the warning
(`meshtabs.js:1687-1695`) — the honest pattern, present once.
Titles come from three copy sources (`tr('state_error_title')`,
the mesh dictionary `L('errTitle')`, hardcoded English in
`topology.js:282-284`), and hardcoded English alert text ships
beside localised text (`app.js:10468`, `12884`, `13355`).

Action and dismissal have no contract. Retry exists in the error
builders but at two sizes — `u-btn-30` (30px, `base.css:179`) in
`app.js` and `u-btn-xs` in `meshtabs.js` and `topology.js` — both
under the 32px fine-pointer and 44px touch floors
(`tokens.css:76-78`). The rescue banner's fix action is a real
primary button that grows to 48px on narrow screens
(`enterprise.css:564-565`), and the safe-apply banner carries
confirm and rollback with a live countdown (`mesh.js:2012-2047`)
— real actions, each governed locally. No alert is dismissible
by contract: conditions clear when the underlying state clears or
a re-render replaces them, the topology error is repainted from
state on every render (`topology.js:266-270`), and nothing
records whether an operator may acknowledge a warning, whether
acknowledgement survives a poll, or where focus goes when the
alert holding it disappears. `forced-colors` appears nowhere in
the panel files, so every tint-and-border severity surface is
unproven there.

## 3. The inline alert contract

- **One component, named kinds.** An inline alert is one
  component in declared kinds by purpose — condition (a state
  Backend reports, such as a down tunnel), failure (an action or
  load that did not succeed, with its recovery), warning (a
  consequence the operator must weigh before proceeding), and
  notice (context that changes how nearby content is read). The
  same condition never changes dialect between sections, and no
  section grows a private strip; `.tu-downwarn`, `.ctb-pollerr`,
  `.ctun-feederr`, `.xr-note`, `.warnbox`, and the legacy
  `.banner` are migration debt, not patterns. A toast remains
  the channel for a finished action; an alert never auto-expires
  like one, and a condition that persists is never demoted to a
  toast.
- **Severity is meaning, stated in words.** Severity — error,
  warning, info — is Backend's classification of the condition,
  presented identically everywhere: a severity word or
  unmistakable title in the current language, an icon that
  differs by severity, and token colour as the third cue, never
  the only one. The interface never reclassifies: a warning is
  not rendered error-red for emphasis, an error is not softened
  to a hint, and unknown severity is stated as unknown, never
  defaulted to info. With colour removed, error, warning, and
  info alerts remain distinguishable by word, icon, and shape.
- **Placement beside the affected thing.** An alert sits in the
  reading order at the surface it describes — above the list
  whose rows are missing, inside the detail whose tunnel is
  down, beside the control whose consequence it states — never
  only in a corner, a bell, or another tab. Scope is named in
  the alert itself: which agent, tunnel, topology, core, or run
  it concerns, so two alerts on one page cannot be confused.
  An alert never replaces content it does not describe, and
  content that is stale or partial under an alert is labelled
  as such, never dressed as live.
- **Persistence and dismissal are declared.** A condition alert
  persists exactly while Backend reports the condition and
  clears when it clears, without a poll repaint resetting its
  action or stealing focus. Dismissal exists only where the
  record declares it: a notice may be acknowledged, a warning
  before an action may be passed by proceeding, and an error or
  live condition is never dismissible into invisibility while
  it is true. Where acknowledgement is allowed, its scope and
  lifetime — this session, this condition instance, until the
  condition changes — are stated, and a changed or worsened
  condition re-presents. Nothing silently expires on a timer
  Backend does not publish.
- **Announcement matches urgency, once.** A newly appearing
  error or live condition is announced assertively once
  (`role="alert"`); a warning or notice appearing in context is
  announced politely or read in place (`role="status"` where it
  reports a change), never both, and never re-announced on
  every poll or repaint. The same severity carries the same
  semantics in every section — no warning announced as an alert
  in one place and silent in another. Focus never moves into an
  alert uninvited; when an alert holding focus clears or is
  dismissed, focus lands on a named neighbour, never the page
  top or nowhere.
- **Action is real, labelled, and reachable.** An alert offers
  at most one primary recovery action plus, where Backend
  publishes it, a secondary path — retry the exact failed load,
  fix the named condition, roll back the named change — labelled
  with verb and object in FA and EN, never a bare "Fix It"
  whose object lives only in the title, and never a dead retry.
  Actions meet the 32px fine-pointer and 44px touch floors,
  state busy on themselves while running, and report their own
  failure in place without clearing the original alert. A
  destructive recovery follows the confirmation contract with
  initial focus on Cancel. No action is offered that Backend
  does not publish, and eligibility or its absence is stated,
  never hidden behind a disabled button without a reason.
- **Copy from the single system, detail kept honest.** Title
  and body come from the single copy system in FA and EN; raw
  Backend text is never the message. Where technical detail
  helps, it sits in a labelled disclosure below the plain
  message — the tunnel-down pattern generalised — complete or
  honestly marked as truncated with a path to the full text,
  never silently cut at 200 characters. Identifiers and
  technical values are bidi-isolated; timestamps and counts
  follow the format contract; no threshold, deadline, or
  freshness limit is stated that Backend has not published.
- **Appearance survives every mode.** Surfaces, borders, icons,
  and text come from tokens in both themes and every accent
  preset, with text contrast at least 4.5:1 on the rendered
  tint. In forced-colors the alert survives in system colours
  with its severity word and icon intact; at 1440/1024/768/375
  and 200% zoom the alert stacks without hiding its action,
  scope, or severity, and never causes page horizontal scroll.
  Entry motion, where allowed, is substituted — not deleted
  meaning — under reduced motion.

## 4. Proposal gate

Every inline-alert change is one record naming: the change class
(add kind, reclassify severity, move placement, add or remove an
action, change dismissal, restyle); the section and surface it
serves; the Backend-published condition, severity, scope, and
expiry it presents; why an inline alert and not a toast, badge,
empty state, or dialog; the exact FA and EN title, body, severity
word, and action labels; placement in reading order; persistence
and dismissal with acknowledgement scope and lifetime;
announcement semantics and focus behaviour on appear, clear, and
dismiss; the recovery action and its Backend semantics, busy and
failure behaviour included; the surfaces and sections affected;
the call-site denominator counted on merged `dev` before the
change, all eight dialects and every `role="alert"` site
included; the keyboard, touch, and assistive-technology path;
contrast pairs in both themes; the executing and accepting
owners; the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing any
field is returned, not queued. Inventing a severity, a recovery
action, an expiry, or a dismissal lifetime is forbidden; an
unpublished condition stays unalerted until Backend publishes it.
A proposal without a manager verdict changes nothing and receives
no credit; a pending pull request never moves a tally.

## 5. Severity, action, and announcement proof, every change

Proof is per surface, never per component in isolation, in FA
and EN, light and dark.

- With colour removed entirely, error, warning, and info alerts
  are still distinguishable by severity word, icon, and shape,
  and no alert reads as a different severity than Backend
  classified.
- A screen reader hears a new error or live condition once,
  assertively; a warning or notice once, politely or in place;
  and nothing again on poll, repaint, or re-render while the
  condition is unchanged. A worsened condition re-presents.
- The recovery action is reachable and operable by keyboard and
  touch at the 32/44 floors, states busy while running, and its
  failure is reported in place with the original alert intact;
  a dead or unpublished action is never offered.
- Dismissal, where declared, works by keyboard and touch,
  states its scope, and never hides a live error or condition;
  focus after clear or dismissal lands on the named neighbour.
- The alert names its scope, sits beside the affected surface
  in reading order, and stale or partial content under it is
  labelled; raw Backend text appears only inside the labelled
  detail disclosure, complete or honestly marked truncated.
- In forced-colors the surface, boundary, severity word, and
  action survive in system colours; at 375px and 200% zoom the
  action, scope, and severity remain visible without page
  horizontal scroll, in FA/RTL and EN/LTR alike.

An alert that cannot be proven is recorded as unproven with its
owner and next step, never rounded up to a pass. Green CI alone
is never alert acceptance, and code reading alone never passes a
severity, announcement, or dismissal item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, all eight dialects included.
2. **Verdict** — the senior manager decides; UI/UX states the
   kinds, severity presentation, and dismissal contract before
   the verdict, not after.
3. **Implement** — Frontend #1 builds the shared alert on the
   pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections.
   Severity word, icon, semantics, and action change together,
   never the colour now and the announcement later.
4. **Verify** — QA re-checks every named surface with colour
   removed, by keyboard, in forced-colors, and across a poll
   cycle; the denominator never silently shrinks, and a removed
   dialect needs scripted proof its call sites are gone from the
   merged tree, including dynamically built references, plus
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
  Alert titles, severity words, and action labels are copy and
  follow the same rule; a hardcoded English alert is migration
  debt, not a pattern.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. Alerts inside the drawer follow this
  contract — scope named, severity in words, action reachable —
  and a condition alert never moves into a dialog to be noticed.
  This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. No alert change
  waives either gate: a destructive recovery action still
  confirms with focus on Cancel, and an action's busy state is
  not accepted until the helper that announces it is the one
  that ships.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no alert states a freshness, expiry,
  or severity limit Backend has not published, and no alert
  offers a bulk recovery or reorders what D1 and D4 fix.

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
alert score. An alert change names the single denominator it
moves; moving a tally requires merged evidence re-measured on
that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one alert component with named kinds,
C3 severity meaning stated in words, never colour alone,
C4 placement beside scope with declared persistence/dismissal,
C5 announcement once, matched to urgency, focus preserved,
C6 real recovery action at target floors with honest failure,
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
only pass; one-component kinds, severity in words, placement and
dismissal, matched announcement, and honest action are partial
because eight dialects ship (three `.ent-empty.ent-error`
builders, `.xr-err`, `.tu-downwarn`, `.ctb-pollerr` with
`.pbw-pollerr`, `.ctun-feederr`, `.rsc-banner`, `.xr-note`,
`.warnbox`, and the legacy `.banner` pair), `role="alert"` covers
warning and error surfaces alike while warning boxes and the
legacy global error carry no role, severity is colour and tint
without a severity word in most dialects, raw Backend detail is
truncated into the message body, retry actions sit under the
32/44 floors, no dismissal or acknowledgement contract exists,
and `forced-colors` is absent panel-wide, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| IAL1 | Manager verdict adopting this inline alert process | Manager, UI/UX |
| IAL2 | One alert component with named kinds; retire the eight dialects | Frontend #1, UI/UX |
| IAL3 | Severity word and icon per severity; never colour alone | Frontend #1, QA |
| IAL4 | Backend severity, scope, expiry, and recovery published per condition | Backend, QA |
| IAL5 | Declared persistence and dismissal; live conditions never hidden | Frontend #2, QA |
| IAL6 | Announcement once, matched to urgency; focus preserved on clear | Frontend #1, QA |
| IAL7 | Recovery actions at 32/44 floors, busy stated, failure in place | Frontend #2, QA |
| IAL8 | Alert copy from the single system; raw detail only in disclosure | Frontend #2, UI/UX |
| IAL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| IAL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next condition banner, warning box, or inline
error surface so severity, placement, and dismissal apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
