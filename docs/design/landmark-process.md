# Landmark process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (landmark presentation, naming,
variants, subject and region identity, acknowledgement,
keyboard and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every landmark relied on by an operator — the governed identity of a named semantic region, its role, accessible name, boundaries, parent, children, order, current relation, and access path — and proof it was a landmark rather than navigation, orientation, a breadcrumb, heading, section label, card, table region, tab panel, dialog, drawer, toolbar, search, form, map or graph, walkthrough, tutorial, guidance, hint, onboarding, wizard, help, reminder, notification, mandate, default, scheduling, or silent steering: the declaring source or rule, operator, subject, region, role, accessible name, boundaries, parent and children, order, current relation, neighbouring regions, entry, bypass and return paths, alternatives and exit, basis and uncertainty, scope and limits, point or condition, relevance window, version and expiry, channel, effect of entering, bypassing, leaving or opting out, completion criteria, proof, acknowledgement, residual obligation, and partial, conditional, repeated, interrupted, superseded, stale or never-established state. It is distinct from
navigation, breadcrumb, walkthrough, tutorial, guidance, hint,
suggestion, recommendation, nudge, onboarding, wizard, help, decline,
dismissal, opt-out, withdrawal, consent, permission,
acknowledgement, notification, reminder, escalation, remedy,
recovery, expiry, scheduling, and deletion: navigation moves the
operator, a breadcrumb is one path component, a walkthrough tours
stops, a tutorial teaches toward an objective, guidance sequences
task instruction, a hint explains one field or state locally,
onboarding introduces first use, a wizard collects a form in steps,
help is reference material, a heading names one region, a map or
graph shows relations, search finds candidates, a deep link arrives
at one place, a reminder re-presents an existing obligation, a
notification delivers a message, a mandate removes choice, a default
pre-selects it, scheduling creates planned work, consent grants
permission, and expiry ends a surface by time, while landmark
states region identity, role, accessible name, boundaries, parent and children, order, neighbouring regions, and the return path without moving the operator,
changing the default, narrowing the available alternatives, raising
the price of leaving, or discharging the underlying obligation — its
exact declaring source or rule, operator, subject, region identity,
parent, children and order, neighbouring regions, entry and
return paths, alternatives, basis and uncertainty, scope, point or
condition, relevance limit, channel, effect of entering, bypassing,
leaving, or opting out, quantifier (this one, each, both, all, or
none), completion criteria, proof, owner, acknowledgement, residual
obligation, exit, and what it does not cover. A Help, Guide,
Landmark, breadcrumb, or hint label with no declaring source,
region identity, role, accessible name, boundaries, parent, children, order, neighbouring regions,
bypass and return paths, and cost of leaving it is never by itself governed
landmark, `aria-orientation` on a tablist states widget axis
rather than operator region, a preselected option is a default
rather than a landmark, a ranked preferred option is a
recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than a landmark, a toast timing
out is expiry, a scheduled restart or backup is scheduling, a
Waiting label is pending, silence is never consent or refusal, and a
disabled or absent control is never by itself landmark. An
operator can be inside one landmark and choose another path,
receive one on another surface and not its downstream consumers,
and leave optional landmark while an existing obligation remains
fully in force; absence of a landmark statement is never proof
that the region was a landmark, the operator was lost, resolved, scheduled, or still
open unless the source, subject, scope, point, and denominator are
named. Two landmark claims derived from one click, poll, or push
are never independent claims. A private key, token, recovery code,
or secret beside the landmark result is never landmark text
and is never re-shown. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Landmark presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared landmark treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, operator, subject, region identity, parent, children and order, neighbouring regions, entry and return paths, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, enter/bypass/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring source or
rule, operator, subject, region identity, parent, children and order,
neighbouring regions, neighbouring destinations, entry and return paths,
alternatives, basis and evidence, confidence and uncertainty, scope,
limits, point or condition, relevance window and expiry, channel or
surface, effect, enter/bypass/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, exit, and verification; UI/UX states how that landmark
is presented, named, and reached. Neither may invent the other's
half: the landmark surface never states a parent, region,
destination, return path, urgency, or completion Backend did not
publish, and no landmark is derived from a failed fetch, a
timeout, a disabled control, a raw error string, or a guess that
silence means consent, refusal, or indifference. Credential and
server-token landmark semantics stay with DevOps; Backend
publishes the operator-facing landmark fact.

## 2. Landmark on merged `dev` today

No governed landmark family ships, and semantic regions are rebuilt
per surface under competing elements and labels. Across the
twenty-one panel script, markup, and style files checked on merged
`dev`, `landmark` is zero, `<main` three, `<nav` three, `<header`
four, `<footer` one, `<aside` five, `<section` 37, and `<article`
one; explicit `role="navigation"`, `role="main"`, `role="banner"`,
`role="contentinfo"`, `role="complementary"`, `role="search"`, and
`role="form"` are all zero, while `role="region"` is seven,
`aria-label` 250, `aria-labelledby` 35, `aria-current` one,
`breadcrumb` six, `navigation` five, `orientation` two (both widget
axis), and `forced-colors` zero. Whether an element is a landmark,
a tablist, a tab panel, a scrollable table region, a card, or mere
layout is carried by element choice and adjacency, and no surface
names the declaring source or rule, operator, subject, region, role,
accessible name, boundaries, parent and children, order, current
relation, neighbouring regions, entry, bypass and return paths,
alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point, relevance limit, effect of entering or
bypassing it, channel, enter/bypass/leave/opt-out path, completion
criteria, proof, owner, acknowledgement, residual obligation, and
what the landmark does not cover beside the region.
The application shell is the clearest would-be landmark grammar and
still splits role from name. A sidebar `<aside>` (`index.html:1497`)
contains a `<nav>` overridden as a vertical tablist labelled Main
navigation (`index.html:1511`), a topbar `<header>`
(`index.html:1533`) and one `<main class="page">`
(`index.html:1582`) follow, but neither sidebar, topbar, nor main
has an accessible name, and the nav's landmark role is replaced by
tablist semantics, so banner, navigation, complementary, and main
identity is inferred from position rather than declared.
Drawer, bell, and right sidebar form a second grammar, named
regions and landmarks fused. The drawer is an `<aside>` labelled
Menu containing a second Main navigation tablist
(`index.html:1575-1577`), the bell panel is `role="region"` named
by its button (`index.html:1550`), and the right sidebar is an
`<aside>` named by `rsTitle` but inline-hidden
(`index.html:3490`). Yet no surface names which are complementary
landmarks, which are temporary regions, their parent and order,
whether duplicate Main navigation names are distinguished, or how
bypass and return work, so landmark, drawer, popover region, and
hidden layout share one aside or region label.
Section tab panels form a third grammar, page region and widget
panel fused. Dashboard, cores, benchmark, and the other tab
sections are `<section role="tabpanel">` inside main
(`index.html:1583`, `2076`, `3101`), while mesh sections are plain
`<section class="page">` elements (`mesh.html:77-92`) and injected
mesh tab panels are appended inside the same main
(`meshtabs.js:11-12`). Yet no surface names a section's accessible
landmark name, parent, order, current relation, or neighbouring
regions, so main content, current tab panel, hidden page, and
landmark share one section element.
Scrollable table regions and fleet cards form a fourth grammar,
region role and landmark fused. Topology, benchmark, method, tunnel,
and agent table wrappers use `role="region"` with a table label and
`tabindex="0"` (`index.html:1716`, `app.js:10220`, `10488`,
`meshtabs.js:1413`, `2810`, `2860`), while a fleet card is an
`<article>` named for its node with nested `<header>` and `<footer>`
(`app.js:9165-9170`). Yet no surface names whether the region is a
landmark or only a keyboard-scroll container, whether nested header
and footer are banner and contentinfo or card parts, or how region
order and bypass work, so landmark, scroll region, article, and
card chrome share one role or element.
`title=` appears 117 times across the checked files with no declared
rule for which landmark explanation a surface uses.

## 3. The landmark contract

- **Landmark must earn its place.** The landmark surface is
  presented only when it names a real, Backend-published identifying
  source or rule, operator, subject, region identity, hierarchy and
  path, neighbouring regions, neighbouring destinations, entry and return
  paths, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, relevance window
  and expiry, channel or surface, effect,
  enter/bypass/leave/opt-out path, completion criteria,
  notification, landmark proof, owner, acknowledgement, residual
  obligation, exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a heading,
  breadcrumb, hint, state word, error label, suggestion,
  recommendation, default, scheduling, or direct labelling, carries
  the meaning. Landmark never creates urgency, scarcity, social
  proof, a region, a destination, consent, or a completed
  landmark Backend did not publish, never moves the operator by
  itself, never changes a default or preselects an option, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by landmark alone.
  Inventing the landmark dialect per section, and calling
  region, navigation, breadcrumb, walkthrough, tutorial,
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, default, mandate, decline, dismissal, scheduling,
  pending, expiry, and silence the same landmark without declared
  semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social
  proof, hidden or unequal alternatives, preselection, obstruction,
  nagging past the relevance limit, and making leaving costlier than
  following.
- **One family, named variants, declared semantics.** Landmark is
  exactly one of: banner, navigation, main, complementary,
  contentinfo, search, form, or named region landmark, each with
  role, accessible name, boundaries, parent, children, order,
  current relation, neighbouring regions, and entry, bypass and
  return paths named; no-landmark (no region is a landmark, named
  in words rather than forcing a role); stale or superseded
  landmark; partial landmark; conditional landmark; repeated
  landmark; opted-out landmark; declared not landmark —
  orientation, navigation movement, breadcrumb, heading, card,
  scrollable table region, tab panel, dialog, drawer, toolbar,
  walkthrough, tutorial, guidance, hint, suggestion,
  recommendation, nudge, onboarding, wizard, help, ranking,
  default, mandate, reminder, notification, decline, dismissal,
  or scheduling; or internal handling declared as not landmark
  (pending, hold, timer expiry, queue eviction, re-render hiding,
  failure, timeout, or silence). Duplicate landmark roles require
  distinct accessible names; an unnamed section or form is not
  promoted to a landmark by styling, position, or a heading alone. Each variant states its declaring source or rule,
  operator, subject, region identity, parent, children and order,
  neighbouring regions, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope, limits, point or condition, expiry, effect of following,
  ignoring, leaving, or opting out, channel,
  enter/bypass/leave/opt-out path, completion criteria,
  notification, proof, owner, acknowledgement, residual obligation,
  exit, and verification in the same declaration and is never a
  second badge, toast, or bare dash in landmark clothing.
- **Landmark never shrinks silently.** Landmark about one
  subject never by itself discharges the wider question: every
  landmark names which region is the landmark, which neighbouring regions,
  destinations, and alternatives remain open now, what leaving it
  costs (nothing, unless Backend publishes otherwise), and who
  still owes any residual obligation, partial landmark is named
  partial in words, and a downstream acknowledgement never
  discharges an upstream residual obligation early. Landmark
  wider than the declared scope, presented past its expiry, or
  naming a landmark outside the published limit is exceeded or
  still open, named in words, and never silently clamped, extended,
  or repeated.
- **Landmark, partial landmark, and not a landmark are three
  facts.** Landmark names a named declaring source or rule
  transparently stating region identity, parent, children, order, neighbouring regions,
  neighbouring destinations, and return path for the named subject
  inside its scope, limits, and point, with alternatives and
  leaving still available; partial landmark names the part that
  is a landmark and the part explicitly not a landmark or still open; and
  not a landmark names navigation, a breadcrumb alone, a walkthrough,
  tutorial, guidance, hint, suggestion, recommendation, nudge,
  onboarding, wizard, help, mandate, default, reminder,
  notification, decline, dismissal, expiry, scheduling, pending, or
  a thing never presented. Conditionally a landmark, repeatedly
  presented, interrupted, resumed, left, opted out, superseded,
  undetermined, unreported, replaced, and not applicable are
  further distinct facts. Each is named in words and never collapsed
  into one badge, toast, dash, disabled control, or error signal.
  A landmark is never merely hidden, preselected, required,
  resolved, or absent, consent or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and a operator inside a landmark is never the owner by adjacency.
- **Source and point are stated in words, never silent
  landmark.** Every surface names its declaring source or rule,
  operator, subject, region identity, parent, children and order,
  neighbouring regions, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope and limits, the point or condition, the relevance window
  and expiry, the effect of entering, bypassing, leaving, or
  opting out, the enter/bypass/leave/opt-out path, completion
  criteria, the notification, the landmark proof, the owner, the
  acknowledgement, the residual obligation, the verifier, the
  presentation time, and what the landmark does not cover beside
  the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are
  never mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Landmark that cannot name its
  source or rule, region identity, neighbouring regions, alternatives, and
  cost of leaving it is not presented as landmark.
- **Position, relevance, and opt-out are explicit.** Current
  position, hierarchy, evidence, condition, and relevance are
  different promises and are never interchanged: the surface states
  the subject, region identity, each landmark and why it matters,
  neighbouring destinations, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw the region,
  what entering, bypassing, and leaving each cost, how long it
  stays valid, what completes region, and how the operator
  leaves, defers, or opts out of the class. Leaving landmark is
  costless unless Backend publishes a real consequence in words; a
  stored flag never converts leaving into completion or consent;
  and landmark is never presented as the decision itself.
- **Scheduling, pending, and expiry are not landmark.** A
  scheduled restart or backup, a pending or Waiting label, a
  preselected default, timer expiry, queue eviction, re-render
  hiding, navigation away, and loss of focus happen without
  transparent landmark and are named as such, never as a landmark
  or acknowledged. An error or action prompt that must be seen
  follows the feedback standard and is not hidden into silence;
  where landmark is allowed, every alternative remains reachable
  by a named path of equal dignity.
- **Leaving and opting out survive the landmark.** Enter,
  bypass, leave, defer, and opt-out paths are named before commit,
  remain reachable by keyboard, and carry equal dignity; none is
  hidden, shamed, or made costlier than following. Focus after any
  choice lands on the invoking control or a named successor, never
  on the document body by accident, and the result, including any
  relevance or opt-out state, is announced in words.
- **Landmarks, region identity, and non-interference.** Every
  landmark names its element or region in words, why it is shown,
  what the operator should notice, and what action, if any, is
  expected; region identity is stated in words and by
  `aria-current` or `aria-selected` as appropriate, never by colour,
  position, icon, or separator alone, and a spotlight, dimmed
  backdrop, arrow, or coach mark never traps focus outside the
  declared landmark controls, never blocks the underlying task
  beyond the declared modal behaviour, and never activates, edits,
  submits, or deletes a landmark on the operator's behalf. A
  missing, hidden, moved, or re-rendered landmark or subject pauses
  or ends the landmark in words with a named resume or exit
  path, never silently substitutes an unrelated place or claims the
  surface was a landmark. Back and return restore the named prior
  position, focus, scroll, and selection, or state in words what
  could not be restored.
- **Keyboard, touch, direction, and forced-colors.** Landmark
  controls are reachable and operable by keyboard, Escape behaviour
  is declared per variant and never silently follows, ignores, or
  decides the subject, and touch targets keep the 32px floor and
  44px preferred size. Visual, DOM, tab, and assistive order agree
  in FA/RTL and EN/LTR, with the point beside the region identity
  in both directions and hierarchy separators that do not reverse
  parent and child silently. In forced-colors, operator, subject,
  and region identity and state survive in system colours
  and words; under reduced-motion, landmark still happens
  without moving content or implying a decision that did not
  happen.

## 4. Proposal gate

Every landmark change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a heading,
breadcrumb, hint, state word, error label, suggestion,
recommendation, default, scheduling, or direct labelling cannot
carry the meaning as well; the declaring source or rule, operator,
subject, region identity, parent, children and order, neighbouring regions,
neighbouring destinations, entry and return paths, alternatives,
basis and evidence, confidence and uncertainty, scope, limits,
point or condition, relevance window and expiry, effect, channel,
enter/bypass/leave/opt-out path, completion criteria,
notification, proof, owner, acknowledgement, residual obligation,
exit, verification anchor, and consequence semantics as published by
Backend, including what happens on silence, leaving, failure,
compromise, loss, expiry, replacement, partial or conditional
region, interrupted, left, or opted-out region, and
escalation and when the landmark takes effect; the variant and
its control pattern and landmark/partial-landmark/not-a-landmark
standard; the surfaces and sections affected; the declaring source
or rule, operator, subject, region identity, point, scope, and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; landmark wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing landmark to fake a decision, hide a
still-open thing, widen the landmark silently, exceed the
relevance limit, preselect an option, shame or obstruct leaving it,
shrink the residual obligation silently, or carry state is
forbidden. No data, threshold, point, or effect is invented here; a
still-open claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Landmark verification, every change

Landmark is per subject and point, never per prompt in isolation,
in FA and EN, light and dark.
- Every landmark answer actually takes effect with its declared
  variant and semantics: the declared declaring source or rule,
  operator, subject, region identity, parent, children and order,
  neighbouring regions, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope, limits, point or condition, relevance window and expiry,
  effect, channel, enter/bypass/leave/opt-out path, completion
  criteria, notification, proof, owner, acknowledgement, residual
  obligation, and verification are present at that call site,
  verified in the rendered layout, not assumed from the control
  name.
- The result is announced with its declaring source or rule,
  subject, region identity, neighbouring regions, and point; landmark,
  partial landmark, and not a landmark read in words, and empty,
  loading, and failed states are named, never an unpresented thing
  dressed as a landmark or an expired toast dressed as a landmark, a
  bare dash, a hidden hint, or a silently swallowed read.
- A destructive act on the landmark is provably stated before
  commit with focus on Cancel, including the downstream residual
  obligation, and a still-open thing provably names its standing
  and point beside the control.
- Visual, DOM, tab, and assistive order agree in both directions;
  the value and its words stay together, landmark order stays
  subject to operator to region identity to region, and no
  landmark/open, operator/subject, parent/child, or scope/elapsed
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or rule,
  operator, subject, region identity, hierarchy, region, scope,
  point, evidence, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Operator, subject, and region identity read from words beside
  the landmark; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; landmark controls are
  reachable by keyboard with effect and point announced, Escape and
  close do not silently complete, ignore, opt out, or decide the
  subject, a destructive edit confirms with focus on Cancel, and
  the landmark change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, landmark
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is
never landmark acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared landmark treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors, across collapse widths and both directions; the denominator never silently shrinks, and a removed dialect needs scripted proof of no consumption on the merged tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same denominators; screenshots are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Landmark state and empty text follow the
  same standard; no landmark word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The landmark surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No landmark change waives either gate; a destructive landmark action
  still confirms with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or point is invented; D3/D12/Q1
  require Backend/QA evidence, so no landmark surface labels a thing
  a landmark, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-landmark pattern is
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

Unlike denominators are never added, averaged, or turned into one
landmark score. The landmark change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and
region identity in words, C4 declaring source or rule,
operator, subject, region identity, parent, children and order, neighbouring regions,
neighbouring destinations, entry and return paths, alternatives,
basis and evidence, confidence and uncertainty, scope, point or
condition, relevance window and expiry, effect, channel,
enter/bypass/leave/opt-out path, completion criteria,
notification, proof, acknowledgement, residual obligation, and named
states stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, operator and region identity,
declaring source or rule, operator, subject, region identity,
parent, children and order, neighbouring regions, entry and
return paths, alternatives, basis and evidence, confidence and
uncertainty, scope, point or condition, relevance window and expiry,
effect, channel, enter/bypass/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement and named
states, direction, and keyboard/touch/RTL/forced-colors are partial
because navigation shell and breadcrumb, onboarding, wizard steps,
and hint, dialog close, and toast expiry read in words while
declaring source or rule, operator, subject, region identity,
role, accessible name, boundaries, parent, children, order, neighbouring regions, bypass and return paths,
alternatives, basis and evidence, scope, point, relevance limit,
effect of leaving it, channel, enter/bypass/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement,
and residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| LMK1 | Manager verdict adopting this landmark process | Manager, UI/UX |
| LMK2 | One landmark family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| LMK3 | Declaring source or rule, operator, subject, region identity, parent, children and order, neighbouring regions, entry and return paths, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, enter/bypass/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| LMK4 | Operator, subject, and region identity in words beside the subject, never silent landmark or a collapsed Not Now label | Frontend #1, QA |
| LMK5 | Unknown, loading, and failed landmark states named, decision recorded or not | Frontend #2, Backend |
| LMK6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-region-identity-to-landmark order both directions | Frontend #2, UI/UX |
| LMK7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| LMK8 | Landmark state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| LMK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| LMK10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next navigation, breadcrumb, region,
walkthrough, tutorial, guidance, hint, suggestion, recommendation,
default, wizard, onboarding, help, autopilot decision, scheduling,
dialog, drawer, toast, banner, or feedback change so variant,
declaring source or rule, operator, subject, region identity,
parent, children and order, neighbouring regions, entry and
return paths, alternatives, basis and evidence, confidence and
uncertainty, scope, point or condition, relevance window and
expiry, channel or surface, effect, enter/bypass/leave/opt-out
path, completion criteria, notification, proof, owner,
acknowledgement, and residual obligation apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
