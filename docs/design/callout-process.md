# Callout process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (callout presentation,
severity naming, callout variants, accent and icon behaviour,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that sets the panel's own guidance apart from
prose — a safe-way note beside a form, a warning before a
destructive step, a consequence the operator must not miss, a
notice strip, and the accent rule, tint, and icon that mark
such text — and how severity, source, and next action are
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
| Callout presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared callout treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Severity, eligibility, and truth semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
is actually true, how severe it is, and which entities it
covers; UI/UX states how that guidance is presented. Neither
may invent the other's half: a callout never upgrades,
downgrades, or invents a severity Backend did not publish,
and no threshold or freshness rule is derived from an accent
colour, an icon, or a local guess.

## 2. Callouts on merged `dev` today

No callout component ships, and set-apart guidance is
presented per surface in competing dialects. The word
`callout` appears 0 times across the panel files and
`role="note"` appears 0 times, so nothing on screen declares
itself a callout to assistive technology. What exists instead
is hint prose with local emphasis: `.qs-hint` appears 204
times and `.ent-help` 53 times, and the same classes carry
ordinary explanation, live status, empty states, and
must-not-miss consequence alike, so importance is carried by
proximity and wording alone. The one accent utility,
`.u-hint-accent` (`base.css:145`, an inline-start rule), has
exactly two call sites, both in one form: a hidden live
region (`index.html:2457`) and a safe-way note prefixed with
a bare checkmark glyph and bold lead-in (`index.html:2484`).

Other surfaces invent their own dialect for the same job.
Wizard help is `.mtb-help-text` (`enterprise.css:3086`, an
inline-start accent rule; built hidden at `meshtabs.js:2407`),
the cores licence strip is `.ctun-notice`
(`enterprise.css:2644`, a bordered tinted box; built at
`app.js:13334`), and a delete warning is a hint paragraph
with a warning-triangle icon (`meshtabs.js:3638`), so one
kind of guidance can be an accent rule, a tinted box, or an
icon in a hint depending on which section built it. Toasts
borrow the same accent signal (`quantum-mesh.css:185`,
`190-191`), while physical `border-left` and `border-right`
rules survive in the page shell (`index.html:979`,
`1038-1039`), so the same visual signal can mean help,
warning, status, or nothing, and its side is logical in one
dialect and physical in another.

Severity and announcement are equally local. `role="alert"`
appears 18 times and `aria-live` 21 times, attached surface
by surface with no declared rule for which callout interrupts,
which announces politely, and which stays silent; a static
safe-way note and a live bundle result share one class
(`index.html:2484` versus `2457`). `forced-colors` appears
nowhere in the panel files, so a callout whose distinction is
carried by accent colour, tint, or icon has no system-colour
survival story, and with emphasis baked into each surface
there is no declared behaviour for dismissing a callout,
stacking several, or keeping one beside the control it
governs at 200% zoom.

## 3. The callout contract

- **A callout must earn its emphasis.** Guidance is set apart
  only when it is real, Backend-published truth or a manager
  verdict records why the operator must not miss it beside
  that control. A callout never invents a severity, a
  threshold, or a consequence, never repeats the label or
  hint beside it in louder dress, and operational status is
  never carried by a callout alone. Inventing an emphasis
  dialect per section is forbidden.
- **One family, named variants, declared severity.** A
  callout is exactly one of: info (context that changes how
  the surface is read); guidance (the safe or recommended
  way, with its reason); warning (a consequence that follows
  if the operator proceeds); danger (a destructive or
  irreversible consequence, named before the action); or
  notice (attribution or licence facts, verbatim). Each
  variant has one class or utility, defined once, states its
  severity in words in the same declaration, and is never
  dressed as a quote, a toast, or a banner.
- **Severity is stated in words, never by colour alone.**
  Every callout names its kind in FA and EN — guidance,
  warning, danger — beside its content, so removing accent,
  tint, and icon loses no information. The consequence, the
  entities it covers, and the next action are stated in
  words; a checkmark, triangle, or bold lead-in may support
  the words and never replaces them.
- **Source and freshness are stated in words.** Where a
  callout rests on Backend facts, it names which agent,
  tunnel, core, or rule it covers and when, where Backend
  publishes a time. Unknown, loading, and failed source
  states are named, never an empty callout, a hidden callout
  presented as resolved, or the previous warning presented
  as current.
- **Announcement follows severity by rule.** A static
  callout takes no live region and interrupts nobody; a
  callout that appears or changes because of an operator
  action announces once, politely for info and guidance and
  assertively only for danger, declared per variant, not per
  call site. The same class never serves a static note and a
  live result.
- **The accent is logical and survives colour loss.** A
  callout accent uses `border-inline-start` only, never a
  physical side, and its meaning is stated in words beside
  it, never by rule colour, tint, or icon alone. In
  forced-colors, the distinction between callout, prose, and
  quote survives in system colours and words.
- **Callouts keep their actions reachable.** A callout itself
  takes no tab stop; actions beside or inside it — dismiss,
  open detail, apply the safe way — are real controls keeping
  the 32px fine-pointer and 44px touch floors
  (`tokens.css:77-78`, `base.css:191-194`), named in FA and
  EN. Dismissing a callout never dismisses the consequence
  it named, a dismissed danger callout returns when its
  condition recurs, and a destructive confirmation still
  confirms with focus on Cancel.
- **Reading order agrees.** Visual order, DOM order, and
  assistive-technology order present severity, consequence,
  and next action in the same sequence in both directions;
  the callout stays beside the control it governs at
  1440/1024/768/375 and 200% zoom, Latin names, identifiers,
  and numbers stay isolated in `<bdi>` under Q4, and under
  reduced-motion no callout entry transition moves content.

## 4. Proposal gate

Every callout change is one record naming: the change class
(add, re-variant, re-severe, re-word, re-style, remove); why
ordinary hint prose beside the control cannot carry it as
well; the severity, eligibility, and freshness semantics as
published by Backend, including what the callout must not
claim; the variant and its accent, icon, and announcement
treatment; the surfaces and sections affected; the callout
and call-site denominator counted on merged `dev` before the
change, script-injected markup and hint-class emphasis
included; severity and consequence wording in FA and EN;
dismiss, stacking, and focus behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners;
the single denominator that will move; and the rollback,
which is the exact merge commit to revert. A record missing
any field is returned, not queued. Repurposing a callout to
fake a severity, hide a consequence, or carry status is
forbidden. No severity, threshold, or eligibility is invented
here; an unproven callout stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Callout proof, every change

Proof is per surface, never per callout in isolation, in FA
and EN, light and dark.

- Every callout actually takes effect with its declared
  variant and severity: the declared class and semantics are
  present at that call site, verified in the rendered layout,
  not assumed from the class name.
- Severity, consequence, covered entities, and next action
  read in words; unknown, loading, and failed source states
  are named, never an empty callout or a stale warning.
- Announcement follows the declared rule: static callouts
  stay silent, changed callouts announce once at their
  variant's politeness, and nothing announces twice.
- At 1440/1024/768/375 and 200% zoom, no callout, severity
  word, or action is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Removing accent, tint, and icon loses no information about
  what kind of guidance it is, what follows from it, or what
  to do next.
- Focus survives dismiss, re-render, and condition change; a
  dismissed danger callout returns when its condition
  recurs, with focus never stolen.
- In forced-colors, no distinction was secretly carried by
  accent colour or tint; under reduced-motion, callout
  transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never callout acceptance, and code reading alone
never passes a severity, announcement, or consequence item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals,
   injected markup, and hint-class emphasis included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, severity wording, and announcement rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared callout
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, semantics, wording, and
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
  of 62 keys are wired today. Callout severity and state text
  follow the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Callouts inside that
  drawer follow this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No callout change waives either gate; a danger
  callout still confirms with focus on Cancel, and a busy
  action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no callout is labelled
  fresh, stale, online, or offline from an invented age.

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
one callout score. A callout change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and severity only, C3
severity and consequence in words, C4 announcement follows
the variant rule in FA and EN, C5 source and freshness in
words without loss, C6 keyboard, touch, RTL, and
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
the only pass; family and severity, consequence wording,
announcement rule, source and freshness, and
keyboard/touch/RTL/forced-colors are partial because no
callout component or `role="note"` ships, emphasis is hint
prose with one two-site accent utility beside wizard-help,
notice-strip, and icon-warning dialects, severity is carried
by checkmark, triangle, tint, and bold lead-in rather than
words, static notes and live results share one class with
announcement attached surface by surface, no callout names
its source or freshness or declares dismiss behaviour, and no
forced-colors layer exists, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CAL1 | Manager verdict adopting this callout process | Manager, UI/UX |
| CAL2 | One callout family, named variants and severity; retire dialects | Frontend #1, UI/UX |
| CAL3 | Severity and consequence in words, FA and EN | Frontend #1, Backend |
| CAL4 | Announcement rule declared per variant; split static from live | Frontend #1, QA |
| CAL5 | Source and freshness in words on fact-based callouts | Frontend #2, Backend |
| CAL6 | Logical accent only; callout separated from quote and toast | Frontend #2, UI/UX |
| CAL7 | Dismiss and stacking behaviour with focus survival | Frontend #1, QA |
| CAL8 | Callout severity labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CAL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next safe-way note, warning, danger
consequence, or notice strip change so variant, severity,
announcement, and accent apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
