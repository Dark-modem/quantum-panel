# Stewardship process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (stewardship presentation,
naming, stewardship variants, steward/subject/duty/access/
handover/retirement/neglect presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs stewardship
itself: who tends a subject over time, under what
duty of ongoing care, at what cadence, with what health
checks, renewal, and succession, and how it is retired
— a stored core artifact kept current by this panel, an
encrypted backup kept restorable, a certificate, key,
token, or secret kept valid on this server, and desired
state, a bundle, or a report kept converging by an
agent, a peer, or an operator. It is distinct from
custody, which governs who holds a subject now; from
accountability, which governs who answers for an
outcome; from authority, which governs who has the
right to act; from ownership, which names whose subject
it is; and from maintenance, which names only a task.
Stewardship governs the care over time itself: the
steward, the subject tended, the duty and its limits,
the care cadence and last and next care, renewal and
rotation, succession when the steward changes, and how
neglect, end-of-life, and retirement are declared. A
stored file is not stewardship, a schedule is not a
steward, and no subject is tended by default; that judgement is published,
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
| Stewardship presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared stewardship treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Stewardship identity, steward, subject, duty, access, care cadence, renewal, succession, retirement, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the steward, the subject, the duty, the access
rule, and the care cadence, renewal, succession, and retirement rules; UI/UX
states how tended, handed over, retired, and
stewardship-unknown are presented, named, and reached.
Neither may invent the other's half: stewardship never
states a steward, a duty, or a handover Backend did not
publish, and no surface presents shared or unknown
tending as sole stewardship in a way another surface
contradicts. A secret beside a stewardship-bearing surface
is never stewardship text, and no credential, token, or
private key is ever rendered to prove who tends it.

## 2. Stewardship on merged `dev` today

No stewardship component ships, and tending is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `steward` and `stewardship` appear
zero times, while `care` appears once, `maintain`
zero, `maintenance` three, `upkeep` zero, `lifecycle`
once, `retention` zero, `retain` five, `backup` 139,
`stored` 51, `secret` 43, `owner` 38, `responsib`,
`accountab`, `oversight`, and `governance` zero, and
`forced-colors` zero. Whether a word means the steward,
a one-off task, a schedule, or a copy kept for restore
is carried by adjacency and a local label, and no
surface names steward, subject, duty, cadence, last
and next care, renewal, succession, and retirement
together beside the subject it tends.

Artifact stewardship is the fullest grammar, one source
named and still local, care reduced to keeping a binary
available. The cores artifact store honestly
distinguishes its sources in code — the public
quantum-cores repo, downloaded and re-verified with
sha256 and ed25519 before storing, against the unchanged
manual upload (`app.js:13609-13614`) — renders each
stored row with engine, version, OS and architecture,
size, a "From repo" or "Manual upload" badge
(`app.js:13664`), and the upload date, with named
Replace and Delete actions (`app.js:13671-13684`), and
honestly requires a signature for manual uploads
(`app.js:14150`). Yet the badge is the whole stewardship:
no surface names who tends the binary over time, when
it was last checked against the repo, when it is next
reviewed, who succeeds that duty, or what end-of-life
for an engine version means, and an unknown
source value falls into the same "Manual upload" badge
as a real upload, so tended, merely sourced, and
stewardship-unknown are one badge apart and a source label
reads as ongoing care. Equal, older, and unknown against
the repo all render the same bare dash.

Backup stewardship is the second dialect, care reduced
to an encrypted copy and a schedule. The panel honestly names its
encrypted backups and what they contain — FRP tomls,
panel settings, peers registry, and systemd units,
encrypted with OpenSSL AES-256-CBC keyed from the panel
password (`app.js:944-945`) — and honestly offers
creating a backup now and a backup schedule in words
(`app.js:946-948`). Yet no surface names who tends each backup, when a
restore was last proven, when the next proof is due,
who holds the password that opens it, or whether
deleting a schedule retires existing copies, so tended,
merely encrypted, and stewardship-unknown are one card apart
and encryption reads as stewardship proven. A backup the
operator downloaded, a backup only on this server, and
a backup whose password is lost are the same grammar.

Credential stewardship is the third dialect, care read as
presence. The panel honestly says a connected token is
stored on this server and sent only to github.com
(`app.js:1240`), honestly requires a matched certificate
and key validated before install with the previous
certificate kept as backup (`app.js:727`), honestly
says its own authority signs for the IP for 825 days
and the CA is installed once (`app.js:726`), and
honestly warns that a pasted bundle carries the link's
keys, so keep it private (`app.js:7141`). Yet no surface
names who tends each key, token, or secret, when it
was last rotated, when renewal is next due, who
succeeds that duty, or how neglect is declared, and a secret value can be placed into a form
field (`app.js:5580`) with no stewardship words beside it,
so tended, merely present, and stewardship-unknown are one
field apart once the toast is gone. Presence reads as
ongoing care, and a kept previous certificate reads as a
declared retention rule it never states.

Agent and peer stewardship is the fourth dialect, a steward
almost never named, care read as enrolment. The agents hint honestly says
endpoint servers are enrolled with a token, online
agents take Matrix desired state and relay commands, and
revoked agents can never connect again (`app.js:642`),
the fleet subtitle honestly counts versions and revoked
agents in words (`app.js:3130`), and the dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands, rendering warn and "mesh
unverified" (`app.js:1501-1502`, `3735-3736`). Yet no
surface names who tends which agent, peer, desired
state, bundle, or key over time, when convergence was
last proven, what an offline or revoked agent still
needs, or who tends the state while a peer sync is
required, so tended, handed over, and
stewardship-unknown are one card grammar apart and enrolment
reads as stewardship. `title=` appears 117 times across the
checked files.

## 3. The stewardship contract

- **Stewardship must earn its steward.** A subject is
  presented as tended only at a strength that names a
  real, Backend-published steward, subject, duty, access
  rule, and care cadence, renewal, succession, and retirement rules, and a
  manager verdict records why that variant, rather than
  a source badge, a storage label, an encryption note,
  or direct labelling, carries the meaning. Stewardship
  never creates a steward, a duty, a handover, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting shared tending as sole
  stewardship, a named source as a steward, encryption as
  ongoing care, and an unknown steward as this panel are
  forbidden.
- **One family, named variants, declared semantics.**
  Stewardship is exactly one of: artifact stewardship (a named
  stored binary against its steward, access rule, and
  replace and delete consequences); backup stewardship (a
  named backup copy against its steward, opening-key
  steward, and retention and destruction rules);
  credential stewardship (a named certificate, key, token,
  or secret against its steward, reach, rotation, and
  neglect rule, never its value); agent stewardship (a named
  desired state, bundle, or report against the agent or
  peer tending it and what revocation does to it); or
  no stewardship, declared as such (steward unknown, in
  words). Each variant states its steward, subject,
  duty, access, care cadence, renewal, succession, and retirement in the same
  declaration and is never a second toast, badge, or
  refresh button in stewardship clothing.
- **Tended, handed over, and stewardship-unknown are three
  facts.** A subject whose steward and duty are
  published, a subject whose stewardship moved to a named
  new steward, and a subject whose steward was never
  published are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Retired, destroyed, lost, shared, superseded,
  revoked, and unreported are distinct further facts,
  stewardship is never dressed as safe or as failed without
  the published rule, and stewardship never masks down,
  cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one stewardship rule.** The same subject
  keeps one declared steward, duty, access, and
  handover rule on card, table, chart, meter, tooltip,
  and copied report, or the difference is a declared
  variant with its rule named in words where the values
  are compared. A repo badge beside an upload date
  judged as stewardship, encryption beside a steward never
  named, a copy beside its steward, and a steward named
  on one surface and reversed on another are forbidden
  without that declaration; `title` alone is never the
  stewardship.
- **Stewardship is a Backend fact, and says so.** A steward,
  duty, access rule, and care cadence, renewal, succession, and retirement
  outcome run on the exact Backend-published tending,
  never on a browser timer, a string comparison of
  loaded reports, a source enum the browser maps to a
  friendlier word, or a fallback steward, and the
  surface names that basis — and what replacing,
  downloading, importing, revoking, or deleting the
  subject does to stewardship — in words where a tended label
  could appear to contradict the evidence. Stewards,
  duties, access, handovers, and consequences are
  Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable steward, duty, access rule,
  handover, or neglect outcome is named in words and never
  a bare dash, a hidden hint, an empty plan, a steward
  the browser supplies, or a silently swallowed fetch;
  a failed stewardship read names the failure, which part
  of the tending still stands, and the retry, and never
  leaves a stale verdict dressed as current. State text
  follows the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — artifact surface with steward
  and replace and delete consequences reachable, backup
  surface with steward and opening-key steward declared,
  credential surface with steward and reach declared and
  value never rendered, or agent surface with steward
  and revocation consequence reachable — with its
  keyboard model stated once; the same subject is never
  tended on one surface, merely stored on another, and
  absent on a third without a verdict recording why.
  Acting on stewardship states whether it downloads,
  uploads, replaces, imports, handovers, retirements, or
  deletes, what evidence it re-reads, and what stop and
  rollback do to the tending, before the operator
  commits; a destructive replace, delete, or revocation
  confirms with focus on Cancel and names the stewardship
  it ends.
- **Stewardship is a promise kept in words.** A steward,
  duty, or access rule is never changed without the old
  and new rules both named in words before the change;
  a partial handover names which subjects moved and
  which did not, an empty or invalid stewardship field is
  refused in words, never parsed as untended, off, or a
  default, and a handed over or destroyed item is a
  named state, never a silent absence. Declared stewardship
  is part of the value: card, table, chart, meter, and
  copied report carry one subject under one declared
  stewardship rule, and stewardship never turns a
  stewardship-unknown tending into a verdict or a pending
  confirmation into ongoing care.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published steward,
  subject, duty, access, and state; artifact stewardship
  names its steward and consequences, backup stewardship its
  steward and opening-key steward, credential stewardship its
  steward and reach, and agent stewardship its steward and
  revocation consequence, and a secret beside a
  stewardship-bearing surface is never stewardship text.
  Stewardship is never auto-corrected by a decision;
  forcing a handover or retirement is a separate, confirmed
  operator action on the exact subject and steward.
- **Type and colour come from tokens only.** Stewardship
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Tended,
  handed over, stewardship-unknown, warning, and critical
  states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state
  reads in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical stewardship values
  stay one token isolated in `<bdi>` under Q4, steward
  and handover words stay with them, and no mirroring
  reverses steward and subject, giver and receiver,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a stewardship state.
- **Stewardship keeps its identity and actions.** Each
  stewardship-bearing subject or verdict names its subject
  in words, its steward, duty, and access are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a stewardship-bearing surface is a
  real control keeping the 32px fine-pointer and 44px
  touch floors. No stewardship option, subject, steward, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A stewardship-bearing
  subject wraps with its surface without clipping
  subject, steward, duty, access, handover, retirement,
  neglect, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating stewardship surface is a named
  variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, stewardship identity and state survive in
  system colours and words; under reduced-motion, a
  stewardship-bearing word still updates in words without
  moving content or implying a handover that has not
  arrived.

## 4. Proposal gate

Every stewardship change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
source badge, a storage label, an encryption note, or
direct labelling cannot carry the meaning as well; the
stewardship identity, steward, subject, duty, access,
care cadence, renewal, succession, retirement, and coverage semantics as
published by Backend, including what happens on failure,
pending, partial handover, conflict, confirmation
expiry, rollback, and re-measurement and when the
stewardship takes effect; the variant and its presentation
pattern and tended/handed over/stewardship-unknown rule; the
surfaces and sections affected; the stewardship and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; stewardship wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing stewardship to fake ongoing care, hide a
steward, overwrite a tending silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven stewardship stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Stewardship proof, every change

Proof is per surface, never per stewardship in isolation, in
FA and EN, light and dark.

- Every stewardship actually takes effect with its declared
  variant and semantics: the declared steward, subject,
  duty, and access rule are present at that call site,
  verified in the rendered layout, not assumed from the
  control name.
- The stewardship is announced with its subject and scope;
  tended, handed over, and stewardship-unknown read in words,
  and empty, loading, and failed states are named, never
  an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed
  read.
- Boundary cases are proven at the boundary: subjects
  at handover, at retirement, and across neglect render the
  declared state, verdict, and label, a ongoing care
  claim follows exactly the declared rule, a partial
  handover names every subject's outcome, confirmation
  expiry rolls back in words, a failed read names which
  part of the tending still stands, and one subject
  keeps one stewardship rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  steward/subject, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  steward, duty, access, care cadence, renewal, succession, retirement,
  consequence, or action control is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep
  the 32/44 floors.
- Subject identity and state read from words beside the
  stewardship; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; stewardship controls
  are reachable by keyboard with effect announced, a
  destructive replace, delete, or revocation confirms
  with focus on Cancel, and a stewardship change never
  strands focus or removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, stewardship-bearing updates still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never stewardship acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared stewardship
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
  are wired today. Stewardship state and empty text follow
  the same rule; no stewardship or scope word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A tended subject
  inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This
  is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No stewardship change waives either gate;
  a destructive action beside a stewardship-bearing surface
  still confirms with focus on Cancel, and a busy action
  still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no
  stewardship labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection stewardship pattern is introduced under D1.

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
into one stewardship score. A stewardship change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, steward, duty, access, handover,
retirement, neglect, and identity in words, C4 stewardship, stewardship
state, and named states stated, C5 direction and values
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
is the only pass; family and semantics, steward and duty
and identity, stewardship and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries artifact, backup, credential, and agent
dialects with no declared steward, duty, access, handover,
retirement, or neglect, a source badge with no steward beside
it, an encrypted backup with no copy steward beside it, a
stored token with no reach beside the result, and
unreported counterparts rendered as the same dash as a
mismatch, with unknown, loading, and failed collapsed
into dashes, absence, fallback stewards, or swallowed
reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| STW1 | Manager verdict adopting this stewardship process | Manager, UI/UX |
| STW2 | One stewardship family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| STW3 | Subject, steward, duty, access, care cadence, renewal, succession, and retirement declared for every variant, FA and EN | Frontend #1, Backend |
| STW4 | Subject identity, steward, and duty in words beside the stewardship-bearing form, never a bare silence or badge | Frontend #1, QA |
| STW5 | Unknown, loading, and failed stewardship states named | Frontend #2, Backend |
| STW6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| STW7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| STW8 | Stewardship state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| STW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| STW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next artifact, backup,
credential, or agent change so variant, subject, steward,
duty, access, and handover apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
