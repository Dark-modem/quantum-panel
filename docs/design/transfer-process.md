# Transfer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (transfer presentation,
naming, transfer variants, source/destination/payload/
direction/amount/progress/integrity/state presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every transfer shown to an operator — payload moving, or
reported as having moved, between named source and
destination: traffic volume and counted usage, file
download and upload, signed artifact fetch and staging,
setup-bundle handover, panel and agent update download,
and any future aggregate or benchmark transfer claim. A
transfer is movement of a named payload in a named
direction, never by itself a rate, a health verdict, a
connection, a session, or proof the destination accepted
or runs what arrived. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts. Bundle, backup-key, certificate-key,
and other secret payloads are never transfer text beyond
the one deliberate handover surface that owns them, and
never appear in logs, toasts, or copied reports governed
here.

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
| Transfer presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared transfer treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Transfer identity, subject, source, destination, payload, direction, amount, counting basis, progress, integrity, eligibility, effect, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes what payload moves, from where to where, in
which direction, counted how over which window, how much
has moved against which total, how integrity is verified,
when a change takes effect and persists, and what warning
point or consequence applies; DevOps owns credential and
server-token matters; UI/UX states how that transfer is
presented, named, and reached. Neither may invent the
other's half: a transfer surface never states source,
destination, payload, amount, progress, integrity, or
warning point Backend did not publish, and no queued,
transferring, verified, installed, or completed state is
derived from a browser timer, a toast, a started request,
or a guess about what probably arrived.

## 2. Transfer on merged `dev` today

No transfer component ships, and transfer meaning is
rebuilt per surface under competing grammars. Across the
eleven panel files checked, `transfer` appears once,
`Transfer` once, and `transferred` once — all three in the
FA dictionary (`i18n-fa.js:325`, `2156`) — while `download`
appears 73 times, `Download` 35, `upload` 71, `Upload` 18,
`traffic` 192, `bytes` 181, and `throughput` 25, and
`forced-colors` is zero; whether a word means bytes counted
over a window, a per-second rate derived in the browser, a
file the operator saves, an artifact the panel or agent
fetches and verifies, a secret bundle carried by copy and
paste, or an update that must still install and restart
is carried by adjacency and local labels, and no surface
names subject, source, destination, payload, direction,
amount, progress, and integrity together beside the number
or control it colours. Transfer is distinct from
throughput and connection: throughput is how fast payload
moves and a connection is the link it moves over; a
transfer is the payload, its direction, and how much of it
arrived, and either neighbour can look healthy while the
transfer is queued, partial, unverified, or never started.

Dashboard traffic is the fullest grammar and still local,
and its title names a different quantity than its values.
The card ships as "Total agent traffic" split Iran and
Foreign, Download and Upload, with bare dashes inside
`<bdi>` (`index.html:1607-1616`), yet the values are
per-second rates the browser derives from counter deltas
between polls — billable Iran download and upload, foreign
as wire remainder — rendered `N/A` until a previous poll
exists (`app.js:12392-12410`); the FA title already says
instant traffic (`i18n-fa.js:3647`), so total, rate, and
unmeasured are one card in two languages, exactly the Q5
rename this surface has not taken. The volume chart
honestly names download and upload volume in the last 24
hours, 7 days, or 30 days with Iran/Foreign series toggles
(`index.html:1649-1666`; `app.js:12558-12561`) and an honest
empty and error state (`app.js:12482`, `12572-12576`) — the
exception that proves window and direction can be stated —
yet its tooltip is hover-only, its unit basis is a second
browser formatter dividing by 1024 under `KB`/`MB`/`GB`
labels (`app.js:12100-12105`) beside the decimal quota
formatter (`app.js:8669-8675`) and the 1024-based card
formatter (`app.js:2564-2577`), and no surface names which
agents reported, which did not, or whether a flat line is
zero transfer or missing counters. Counted usage is the
honest neighbour: volume used against quota, counted
since a named date, reset monthly or by hand, cut when
used up (`app.js:8688-8707`) — and still its warning point
is a browser-chosen 90% and its used amount sums rx and
tx into one number with no direction beside it.

File transfer is a second grammar, a button with no
progress. Backup rows honestly name file, size, and time
beside Download and Restore (`app.js:7780-7802`), and the
key copy honestly warns a downloaded backup cannot be
opened without this server's key (`index.html:2928-2931`);
yet Download navigates the page to the file with no
started, transferring, completed, or failed word beside
the control, Restore confirms overwrite and restart
honestly (`app.js:8029-8036`) in English only, and no
surface offers uploading a downloaded backup back, so the
return half of the transfer does not exist as a named
path. The CA download opens a new tab with no payload,
size, or completion word (`index.html:3416`;
`app.js:8215-8216`), and the TLS upload honestly names
paste, upload, or server path as exactly one method,
validated before install with the previous certificate
kept (`index.html:3421-3424`; `app.js:8159-8166`) — the
exception that proves method can be stated — yet its
progress is a disabled button reading "Installing…", its
failure is an English-only toast, and the private key
being transferred is named nowhere beside the control
that sends it.

Signed artifacts are a third grammar, verification named
and movement invisible. The store honestly names signed
core binaries agents install, fetched from the repo or
uploaded manually (`index.html:2098`), lists core, version,
OS/arch, size, source, and uploaded time, and honestly
names repo checked, repo feed error, and not checked yet
(`app.js:13691-13732`); submit honestly labels
"Downloading and verifying…" or "Uploading and verifying…"
with sha256 and ed25519 verified before anything is stored
(`app.js:14128-14170`), and channel staging honestly
refuses to claim the running version from a staged
artifact (`app.js:14052-14072`). Yet no surface names bytes
transferred against total, source host, or elapsed time,
so a slow fetch, a stalled fetch, and verification are one
busy label; the modal cannot be closed while busy
(`app.js:13925-13928`) with no cancel word beside it; and
deleting an artifact honestly warns agents still
downloading it will fail their integrity pin
(`app.js:14205-14215`) — proof the in-flight transfer is
real, named only at the moment it is broken.

Bundle handover is a fourth grammar, secret payload moved
by hand. Setup honestly names the direction — copy the
bundle to the foreign server, paste it there, one paste
fills everything (`index.html:2392-2396`, `2456`;
`app.js:3865-3878`) — join honestly parses the pasted
bundle in the browser and names engine, Iran server, port,
and transport before connecting (`app.js:4324-4366`), and
Xray honestly warns the bundle carries the link's keys, so
keep it private (`app.js:7136-7141`). Yet the same payload
also travels through a toast and an action-output box
"also in logs" (`app.js:1611-1613`), copy failure falls
back to a prompt or a warning toast carrying the bundle
itself (`app.js:3880`, `6553-6556`), and no surface names
whether the destination received, accepted, or rejected
the bundle, so copied, pasted, applied, and merely shown
are one success word for the most sensitive payload the
panel moves.

Update download is a fifth grammar, started dressed as
done. The agent update honestly names https, pinned
signature, architecture, and that the agent downloads,
verifies, swaps, and restarts (`meshtabs.js:109-124`), the
channel path honestly queues and waits for the agent to
report its running version with no optimistic swap
(`meshtabs.js:3460-3482`), and the panel update honestly
names downloading and verifying, expected downtime, and
guarded rollback if the new version does not answer
(`app.js:5300-5310`, `5355-5400`). Yet the GitHub and manual
agent paths close the modal on a started response with an
"Update started" toast and no progress, failure, or
running-version word beside the agent afterwards
(`meshtabs.js:3371-3382`, `3526-3538`), group update
reports only the last group's ok/failed count, and no
surface names artifact size transferred against total on
any update path, so queued, downloading, verifying,
installed, restarted, and failed are one toast.
`title=` appears 113 times across the checked files, with
no declared rule for which signal a transfer uses.

Everywhere else transfer coverage is absent without a
word. Topologies, tunnels, and benchmark surfaces show
state, latency, and score with no companion word for what
payload moved, in which direction, counted how, or what
its interruption would do, so a subject that transferred
everything and a subject that transferred nothing are one
picture, and no surface names transfer coverage as
unreported rather than fine. Absence, movement, and
arrival are the same signal.

## 3. The transfer contract

- **Transfer must earn its movement claim.** A transfer
  surface is presented only when it names a real,
  Backend-published transfer fact for a named subject and
  payload and a manager verdict records why that variant,
  rather than a state word, a rate alone, or direct
  labelling, carries the meaning. It never creates a
  source, destination, payload, amount, progress,
  integrity, or warning point Backend did not publish,
  never substitutes for a heading, caption, or empty
  state, and operational status is never carried by
  transfer alone. Inventing a transfer dialect per section,
  and calling counted traffic, a saved file, and a pasted
  secret bundle the same transfer without a published
  meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Transfer is exactly one of: counted traffic (bytes by
  direction over a named window, reporting population
  named); counted usage (used against quota, period and
  reset named); file download (named file, size, and
  destination the operator controls); file upload (named
  file and method, validation and retention named);
  artifact fetch or staging (signed payload, source,
  version, arch, and verification named, staged never
  running); bundle handover (secret payload, direction and
  destination surface named, receipt never assumed); or
  update download (artifact, target subject, and the
  download/verify/install/restart chain named). Each
  variant states its subject, source, destination, payload,
  direction, amount, progress, integrity, and failure
  consequence in the same declaration and is never a
  second toast, badge, or bare button in transfer clothing.
- **Queued, transferring, and completed are three facts.**
  Queued is a transfer accepted but not started with its
  subject named, transferring is payload moving with
  amount against total or an honest unknown total, and
  completed is the destination's published receipt,
  verification, or running report, each with its
  consequence; each is named in words and never collapsed
  into one toast, badge, glyph, or success signal. A
  started request is never shown as downloaded, a staged
  artifact is never shown as running, a copied bundle is
  never shown as applied, a stale amount is never shown as
  a fresh amount, and a rate is never titled a total.
- **Subject, direction, amount, and progress are stated in
  words, never a bare number.** Every transfer surface
  names its subject, source, destination, payload,
  direction, amount with unit basis, window or total,
  progress or honest unknown progress, integrity state,
  and what happens on interruption, refusal, or failure in
  FA and EN where the surface does not already name them
  ("agent update: downloading 42 MB of 68 MB from the
  release channel; signature verified before install"), and
  any meter or badge only reinforces the word. Counting
  basis, unit basis, integrity meaning, effect, and
  warning points are Backend facts and are never decided
  by a browser formatter, markup constant, or hardcoded
  preference; `title` alone is never the transfer.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable source, destination, payload,
  amount, progress, or integrity result is named in words
  and never a bare dash, a bare `?`, a hidden hint, an
  empty status, or a silently swallowed fetch; a failed
  transfer names the failure, what arrived, and the retry
  and never leaves a partial or unverified payload dressed
  as completed, and a stale amount shown before fresh data
  is never shown as fresh. State text follows the single
  copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — explicit start action with
  named progress, read-only declaration, or
  download/upload field — with its keyboard model stated
  once; the same transfer is never an unnamed glyph on one
  surface and a named pair on another without a verdict
  recording why. Starting a transfer states whether it can
  be cancelled, what interruption leaves behind, what it
  will replace or retain, and what the rollback is, before
  the operator commits; a destructive action beside
  transfer confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Queued,
  transferring, verifying, completed, failed, interrupted,
  never-started, unavailable, not applicable, and
  unreported are different facts, each named in words;
  none is encoded only as a check, a cross, a zero, an
  empty field, a missing row, or a bare dash. A changed
  amount, total, or threshold is never applied silently:
  the typed value and the value that will apply, in the
  same unit basis, are both named before saving, a total
  is never silently defaulted, clamped, or converted, and
  an emptied field is rejected in words rather than read
  back as a browser default or as zero transferred.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published source, destination, payload,
  direction, amount, and integrity state; a converted or
  truncated value is named as transformed beside the
  published spelling and never silently replaces it, a
  value is never shown without its subject, direction, and
  window, an amount names the population and period it
  counts over, and a secret payload is never transfer text
  outside its one handover surface. Card, table, chart,
  and copied report carry the same value at the same
  declared unit basis and precision, or name why they
  differ.
- **Type and colour come from tokens only.** Transfer text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Queued, transferring,
  verifying, completed, failed, and warning states are
  never carried by accent colour, badge, dot, meter, or
  glyph alone; the state reads in words and in its pressed
  or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical transfer values stay one
  token isolated in `<bdi>` under Q4, subject and scope
  words stay with them, and no mirroring reverses queued
  and transferring, transferring and completed, download
  and upload, transferred amount and total, Iran and
  foreign, source and destination, or rate and volume.
  Fixed agent order under D4 is never re-sorted by
  transfer.
- **Transfer keeps its identity and actions.** Each
  transfer surface names its subject in words, its source,
  destination, payload, direction, amount, progress, state,
  and consequence are stated beside it and never by colour
  or glyph alone, and any action inside or beside it is a
  real control keeping the 32px fine-pointer and 44px touch
  floors. No transfer option, amount, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Transfer wraps with
  its surface without clipping subject, source,
  destination, payload, direction, amount, progress, state,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating transfer surface is a named variant with a
  keyboard-reachable path to the full declaration, never
  an omitted row alone. In forced-colors, transfer identity
  and state survive in system colours and words; under
  reduced-motion, transfer changes still without moving
  content or implying movement that did not happen.

## 4. Proposal gate

Every transfer change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a rate alone, or direct labelling cannot
carry the meaning as well; the transfer identity, subject,
evidence, source, destination, payload, direction, amount, progress, integrity, effect, and
persistence semantics as published by Backend, including
what happens on failure, refusal, interruption, verification failure, and rollback
and when the transfer takes effect; the variant and its
control pattern and queued/transferring/completed rule; the
surfaces and sections affected; the transfer and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; transfer wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not measured. Repurposing
transfer to fake evidence, hide a pending change, widen a
threshold silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unproven transfer
stays unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Transfer proof, every change

Proof is per surface, never per transfer in isolation, in
FA and EN, light and dark.

- Every transfer surface actually takes effect with its
  declared variant and semantics: the declared subject,
  evidence, source, destination, payload, direction, amount, progress, state, and consequence are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- Transfer is announced with its subject and scope;
  queued, transferring, and completed read in words, and
  empty, loading, and failed states are named, never a stale
  amount, a bare dash, a bare `?`, a hidden hint, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  queued/transferring, transferred/total, download/upload, Iran/foreign, or
  source/destination pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, source, destination,
  payload, direction, amount, progress, state, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  transfer; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; transfer controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and a
  transfer change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  transfer transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never transfer acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared transfer
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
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
  of 62 keys are wired today. Transfer state and empty text
  follow the same rule; no transfer or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a totaled form. Frontend #1 owns both
  the drawer shell and the agent-detail drawer connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Transfer inside that
  drawer follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No transfer change waives either gate; a
  destructive transfer action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no transfer labels a
  surface connecting, connected, or disconnected from an invented
  comparison, and no bulk-selection transfer pattern is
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
one transfer score. A transfer change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, payload, and identity in words, C4 transfer,
progress, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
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
the only pass; family and semantics, source, destination, and identity,
transfer and named states, direction, and keyboard/touch/
RTL/forced-colors are partial because one meaning carries a
total-traffic title over browser-derived per-second rates
beside an honest volume chart, file downloads with no
progress or completion word, signed artifacts whose
verification is named but whose byte progress is not,
secret bundles moved by copy and paste, and updates
whose started, queued, downloaded, verified, installed,
and running states collapse into toasts, with unknown, loading, and
failed collapsed into dashes and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TRF1 | Manager verdict adopting this transfer process | Manager, UI/UX |
| TRF2 | One transfer family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TRF3 | Subject, evidence, source, destination, payload, direction, amount, progress, integrity, effect, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| TRF4 | Subject identity, source, destination, payload, direction, amount, progress, state, and consequence in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| TRF5 | Unknown, loading, and failed transfer states named | Frontend #2, Backend |
| TRF6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| TRF7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| TRF8 | Transfer state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TRF9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TRF10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next traffic-volume, file, artifact, bundle, or
update transfer change so
variant, subject, source, destination, payload, direction, amount, and completion apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a
recount.
