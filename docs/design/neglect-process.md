# Neglect process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (neglect presentation,
naming, neglect variants, duty holder/subject/duty/access/
remedy/closure/neglect presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs neglect
itself: what care was due, from whom, by when, what
evidence shows it was or was not done, how long it is
overdue, what consequence follows, and how it is
remedied or excused
— a stored core artifact kept current by this panel, an
encrypted backup kept restorable, a certificate, key,
token, or secret kept valid on this server, and desired
state, a bundle, or a report kept converging by an
agent, a peer, or an operator. It is distinct from
stewardship, which governs care over time; from
custody, which governs who holds a subject now; from
accountability, which governs who answers for an
outcome; and from freshness, expiry, or being offline,
which name a state, not a missed duty. Neglect governs
the missed due care itself: the duty holder, the
subject, the duty and its limits, the due rule, last
care, due time, overdue span, evidence, consequence,
remedy, excuse, and closure. An old file is not
neglect, an expired certificate is not by itself
neglect, an offline agent is not by itself neglect,
and no subject is neglected by default; that judgement
is published,
never assumed. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Neglect presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared neglect treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Neglect identity, duty holder, subject, duty, access, due rule, renewal, succession, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the duty holder, the subject, the duty, the access
rule, and the due rule, renewal, succession, and closure rules; UI/UX
states how within due care, neglected, remedied, and
neglect-unknown are presented, named, and reached.
Neither may invent the other's half: neglect never
states a duty holder, a duty, or a remedy Backend did not
publish, and no surface presents age, staleness, expiry, or silence as neglect in a way another surface
contradicts. A secret beside a neglect-bearing surface
is never neglect text, and no credential, token, or
private key is ever rendered to prove who missed a duty.

## 2. Neglect on merged `dev` today

No neglect component ships, and due care is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `neglect`, `neglected`, and `overdue`
appear zero times, while `stale` appears 36, `expired`
18, `expiring` seven, `last_seen` nine, `backup` 139,
`restore` 107, `schedule` 39, `renew` 25, `rotate` 37,
`cleanup` 36, `revoked` 25, and `forced-colors` zero.
Whether a word means a missed duty, an old value, an
expiry, or a silent subject is carried by adjacency and
a local label, and no surface names duty holder,
subject, duty, due rule, last care, due time, overdue
span, evidence, consequence, and remedy together beside
the subject.

Artifact neglect is the fullest grammar, one source
named and still local, missed review reduced to keeping a binary available. The cores artifact store honestly
distinguishes its sources in code — the public
quantum-cores repo, downloaded and re-verified with
sha256 and ed25519 before storing, against the unchanged
manual upload (`app.js:13609-13614`) — renders each
stored row with engine, version, OS and architecture,
size, a "From repo" or "Manual upload" badge
(`app.js:13664`), and the upload date, with named
Replace and Delete actions (`app.js:13671-13684`), and
honestly requires a signature for manual uploads
(`app.js:14150`). Yet the badge is the whole neglect evidence:
no surface names who owed the binary a check, when it was last checked against the repo, when review was due, how overdue it is, or what consequence follows, and an unknown
source value falls into the same "Manual upload" badge
as a real upload, so within due care, neglected, and neglect-unknown are one badge apart and a source label reads as due care. Equal, older, and unknown against
the repo all render the same bare dash.

Backup neglect is the second dialect, a missed restore proof reduced to an encrypted copy and a schedule. The panel honestly names its
encrypted backups and what they contain — FRP tomls,
panel settings, peers registry, and systemd units,
encrypted with OpenSSL AES-256-CBC keyed from the panel
password (`app.js:944-945`) — and honestly offers
creating a backup now and a backup schedule in words
(`app.js:946-948`). Yet no surface names who owed each backup a restore proof, when restore was last proven, when proof was due, how overdue it is, who holds the password that opens it, or whether deleting a schedule closes existing copies, so within due care, neglected, and neglect-unknown are one card apart and encryption reads as care proven. A backup the
operator downloaded, a backup only on this server, and
a backup whose password is lost are the same grammar.

Credential neglect is the third dialect, missed rotation or renewal read as presence. The panel honestly says a connected token is
stored on this server and sent only to github.com
(`app.js:1240`), honestly requires a matched certificate
and key validated before install with the previous
certificate kept as backup (`app.js:727`), honestly
says its own authority signs for the IP for 825 days
and the CA is installed once (`app.js:726`), honestly
warns in a toast that a certificate is expiring soon
and names renewal or certbot auto-renew (`app.js:8069`),
and
honestly warns that a pasted bundle carries the link's
keys, so keep it private (`app.js:7141`). Yet no surface
names who owed each key, token, or secret rotation or renewal, when it was last done, when it was due, how overdue it is, or what consequence follows, and a secret value can be placed into a form
field (`app.js:5580`) with no neglect words beside it,
so within due care, neglected, and neglect-unknown are one field apart once the toast is gone. Presence and an expiring toast read as due care, and a kept previous certificate reads as a
declared retention rule it never states.

Agent and peer neglect is the fourth dialect, a duty holder almost never named, missed convergence read as enrolment or silence. The agents hint honestly says
endpoint servers are enrolled with a token, online
agents take Matrix desired state and relay commands, and
revoked agents can never connect again (`app.js:642`),
host rows honestly name last seen beside status
(`app.js:11361`), the fleet subtitle honestly counts versions and revoked
agents in words (`app.js:3130`), and the dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands, rendering warn and "mesh
unverified" (`app.js:1501-1502`, `3735-3736`). Yet no
surface names who owed which agent, peer, desired state, bundle, or key a check, when convergence was last proven, when it was due, how overdue an offline or revoked agent is, or who owes action while a peer sync is required, so within due care, neglected, and neglect-unknown are one card grammar apart and enrolment, last seen, or silence reads as neglect or as care. `title=` appears 117 times across the
checked files.

## 3. The neglect contract

- **Neglect must earn its duty holder.** A subject is
  presented as within due care only at a strength that names a
  real, Backend-published duty holder, subject, duty, access
  rule, and due rule, renewal, succession, and closure rules, and a
  manager verdict records why that variant, rather than
  an age label, a stale badge, an expiry note,
  or direct labelling, carries the meaning. Neglect
  never creates a duty holder, a duty, a remedy, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting shared due care as sole
  neglect, a named source as a duty holder, encryption as
  due care, and an unknown duty holder as this panel are
  forbidden.
- **One family, named variants, declared semantics.**
  Neglect is exactly one of: artifact neglect (a named
  stored binary against its duty holder, access rule, and
  replace and delete consequences); backup neglect (a
  named backup copy against its duty holder, opening-key
  duty holder, and retention and destruction rules);
  credential neglect (a named certificate, key, token,
  or secret against its duty holder, reach, rotation, and
  neglect rule, never its value); agent neglect (a named
  desired state, bundle, or report against the agent or
  peer that owed it care and what revocation does to it); or
  no neglect, declared as such (duty holder unknown, in
  words). Each variant states its duty holder, subject,
  duty, access, due rule, renewal, succession, and closure in the same
  declaration and is never a second toast, badge, or
  refresh button in neglect clothing.
- **Within due care, neglected, and neglect-unknown are
  three facts.** A subject whose due care is proven, a
  subject whose published due care was missed by its due
  time, and a subject whose duty or evidence was never
  published are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Remedied, excused, closed, destroyed, lost, shared, superseded,
  revoked, and unreported are distinct further facts,
  neglect is never dressed as safe or as failed without
  the published rule, and neglect never masks down,
  cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one neglect rule.** The same subject
  keeps one declared duty holder, duty, access, and
  remedy rule on card, table, chart, meter, tooltip,
  and copied report, or the difference is a declared
  variant with its rule named in words where the values
  are compared. A repo badge beside an upload date
  judged as neglect, encryption beside a duty holder never
  named, a copy beside its duty holder, and a duty holder named
  on one surface and reversed on another are forbidden
  without that declaration; `title` alone is never the
  neglect.
- **Neglect is a Backend fact, and says so.** A duty holder,
  duty, access rule, and due rule, renewal, succession, and closure
  outcome run on the exact Backend-published due care,
  never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or a fallback duty holder, and the
  surface names that basis — and what replacing,
  downloading, importing, revoking, or deleting the
  subject does to neglect — in words where a within due care label
  could appear to contradict the evidence. Duty holders,
  duties, access, remedies, and consequences are
  Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable duty holder, duty, access rule,
  remedy, or neglect outcome is named in words and never
  a bare dash, a hidden hint, an empty plan, a duty holder
  the browser supplies, or a silently swallowed fetch;
  a failed neglect read names the failure, which part
  of the due care still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — artifact surface with duty holder
  and replace and delete consequences reachable, backup
  surface with duty holder and opening-key duty holder declared,
  credential surface with duty holder and reach declared and
  value never rendered, or agent surface with duty holder
  and revocation consequence reachable — with its
  keyboard model stated once; the same subject is never
  within due care on one surface, merely stored on another, and
  absent on a third without a verdict recording why.
  Acting on neglect states whether it downloads,
  uploads, replaces, imports, remedies, closes, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the due care, before the operator
  commits; a destructive replace, delete, or revocation
  confirms with focus on Cancel and names the neglect
  it ends.
- **Neglect is a promise kept in words.** A duty holder,
  duty, or access rule is never changed without the old
  and new rules both named in words before the change;
  a partial remedy names which subjects were remedied and which were not, an empty or invalid neglect field is
  refused in words, never parsed as unwithin due care, off, or a
  default, and a remedied or destroyed item is a
  named state, never a silent absence. Declared neglect
  is part of the value: card, table, chart, meter, and
  copied report carry one subject under one declared
  neglect rule, and neglect never turns a
  neglect-unknown due care into a verdict or a pending
  confirmation into due care.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published duty holder,
  subject, duty, access, and state; artifact neglect
  names its duty holder and consequences, backup neglect its
  duty holder and opening-key duty holder, credential neglect its
  duty holder and reach, and agent neglect its duty holder and
  revocation consequence, and a secret beside a
  neglect-bearing surface is never neglect text.
  Neglect is never auto-corrected by a decision;
  forcing a remedy or closure is a separate, confirmed
  operator action on the exact subject and duty holder.
- **Type and colour come from tokens only.** Neglect
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are closed. Within due care,
  neglected, neglect-unknown, warning, and critical
  states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical neglect values
  stay one token isolated in `<bdi>` under Q4, duty holder
  and remedy words stay with them, and no mirroring
  reverses duty holder and subject, giver and receiver,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a neglect state.
- **Neglect keeps its identity and actions.** Each
  neglect-bearing subject or verdict names its subject
  in words, its duty holder, duty, and access are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a neglect-bearing surface is a
  real control keeping the 32px fine-pointer and 44px
  touch floors. No neglect option, subject, duty holder, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A neglect-bearing
  subject wraps with its surface without clipping
  subject, duty holder, duty, access, remedy, closure,
  neglect, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating neglect surface is a named
  variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, neglect identity and state survive in
  system colours and words; under reduced-motion, a
  neglect-bearing word still updates in words without
  moving content or implying a remedy that has not
  arrived.

## 4. Proposal gate

Every neglect change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
age label, a stale badge, an expiry note, or
direct labelling cannot carry the meaning as well; the
neglect identity, duty holder, subject, duty, access,
due rule, renewal, succession, closure, and coverage semantics as
published by Backend, including what happens on failure,
pending, partial remedy, conflict, confirmation
expiry, rollback, and re-measurement and when the
neglect takes effect; the variant and its presentation
pattern and within-due-care/neglected/neglect-unknown rule; the
surfaces and sections affected; the neglect and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; neglect wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing neglect to fake due care, hide a
duty holder, overwrite a due care silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven neglect stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Neglect proof, every change

Proof is per surface, never per neglect in isolation, in
FA and EN, light and dark.

- Every neglect actually takes effect with its declared
  variant and semantics: the declared duty holder, subject,
  duty, and access rule are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The neglect is announced with its subject and scope;
  within due care, neglected, and neglect-unknown read in words,
  and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: subjects
  at remedy, at closure, and across neglect render the
  declared state, verdict, and label, a due care
  claim follows exactly the declared rule, a partial
  remedy names every subject's outcome, confirmation
  expiry rolls back in words, a failed read names which
  part of the due care still stands, and one subject
  keeps one neglect rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  duty holder/subject, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  duty holder, duty, access, due rule, renewal, succession, closure,
  consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  neglect; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; neglect controls
  are reachable by keyboard with effect announced, a
  destructive replace, delete, or revocation confirms
  with focus on Cancel, and a neglect change never
  strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, neglect-bearing updates still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never neglect acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared neglect
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both plans; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected
   tallies are re-measured on the same denominators;
   screenshots are re-taken, never carried over from the
   old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single basis
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Neglect state and empty text follow
  the same rule; no neglect or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A within due care subject
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No neglect change waives either gate;
  a destructive action beside a neglect-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  neglect labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection neglect pattern is introduced under D1.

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
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one neglect score. A neglect change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, duty holder, duty, access, remedy,
closure, neglect, and identity in words, C4 neglect, overdue span,
consequence, remedy, and named states stated, C5 direction and values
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

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, duty holder and duty
and identity, neglect and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries artifact, backup, credential, and agent
dialects with no declared duty holder, duty, access, remedy,
closure, or neglect, an age label with no duty holder beside
it, an encrypted backup with no copy duty holder beside it, a
stored token with no reach beside the result, and
unreported counterparts rendered as the same dash as a
mismatch, with unknown, loading, and failed collapsed
into dashes, absence, fallback duty holders, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| NGT1 | Manager verdict adopting this neglect process | Manager, UI/UX |
| NGT2 | One neglect family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| NGT3 | Subject, duty holder, duty, access, due rule, renewal, succession, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| NGT4 | Subject identity, duty holder, and duty in words beside the neglect-bearing form, never a bare silence or badge | Frontend #1, QA |
| NGT5 | Unknown, loading, and failed neglect states named | Frontend #2, Backend |
| NGT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| NGT7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| NGT8 | Neglect state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| NGT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| NGT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next artifact, backup,
credential, or agent change so variant, subject, duty holder,
duty, access, and remedy apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
