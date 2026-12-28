# Issuer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (issuer presentation, naming, variants,
identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour, and visual
acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs issuer itself: one published, governed account
of the named issuer in the named subject, naming identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change. A issuer
label was not proof of an issuer account, an issued label was
not proof of who verified what by which issuer value, an issuer phase was
not proof of a result, a no-issuer label was not proof a check ran
and failed, a checksum match was not an issuer value, a signed
subject was not an issuer subject, a toast was not proof of a
issued-at or an evidence gap, and an issued label was not proof the
basis was current or complete, and silence, delay, repeated
attempts, or an unverified override never prove issuer is
undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed, or
absent by themselves; that judgement is published, never assumed. It changes no surface, implements nothing,
declares no issuer account, and bases no sign-off. Open pull
requests are pending and receive no credit; only merged `dev` evidence
counts. Issuer is distinct from certificate, anchor, certification, pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
generic update, upgrade, downgrade, reinstall, repair, rollback,
restart, reconnect, version, release, snapshot, backup, restore,
archive, export, download, upload, artifact, repository, registry,
catalog, inventory, manifest, source, provider, origin, upstream, and
downstream relationships, relay or hop, chain or sequence, ordering,
duplicate or retransmission handling, packet loss, goodput,
throughput, traffic, usage, billable, wire, payload, overhead, ping,
latency, jitter, probe, diagnostics, benchmark, health, unknown,
stale, empty, evaluation, acceptance, sign-off, recommendation,
apply, save, confirm, draft, staged, transaction, revision, history,
conflict, checksum, certificate, anchor, certification, expiry,
counter, seed, random, switch, failover, fix, sync, typography, and dash, zero, or
badge presentation. A credential value is never issuer text: only a
published credential status, source, and destination may be named, and
no token, secret, password, or private key is ever rendered or copied
to prove issuer provenance.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation
shell](navigation-shell-standard.md), [keyboard and focus
audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and
dialog](modal-dialog-standard.md), [open design
decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Issuer presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared issuer treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Issuer identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and issuer semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Issuer verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares an issuer account on its own say-so, and no owner
treats another owner's silence as proof issuer is undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change
rules; UI/UX states how undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed issuer states are presented, named, and
reached. Neither may invent the other's half: presentation never
states an issuer, predecessor issuer, issuer boundary, or
expiry rule Backend did not publish, and no surface presents a
label, KPI, toast, chip, card, or comment as governed issuer in a
way another surface contradicts. A secret beside an issuer-bearing
surface is never issuer text, and no credential, token, or private
key is ever rendered or copied to prove issuer. DevOps owns release,
server, credential, and server-token matters; Backend owns issuer
semantics; neither ownership lets a surface invent the other's
published facts.

## 2. Issuer on merged `dev` today

No governed issuer component ships, and whether issuer means the
fallback issuer string in the panel TLS status, Let's Encrypt through
certbot, the panel's own authority, your own certificate with no named
issuer, a certificate the panel makes for a tunnel or domain, a bundle
the panel issues, or an expiry KPI with no issuer at all is rebuilt
surface by surface from competing dialects. Across the seventeen
non-vendored panel script, markup, and style files checked on merged
`dev`, `issuer` appears once, `issuers` zero, `issued` zero, `issuing`
5 times, `issuance` zero, `authority` 5, `certificate` 89,
`self-signed` 7, and `certbot` 10; `forced-colors` and
`aria-keyshortcuts` appear zero times. No surface names identity,
subject, issuer kind, issuer identity and status, issued items, scope,
basis, issued-at, expires-at, renewal and revocation, inclusions,
exclusions, observed-at, freshness, evidence gap, residual risk, and
change together beside the subject. A private key or credential value
is never shown to prove any of it.

The panel TLS status is the first dialect, issuer as a fallback
string. It honestly names days left or no certificate, a source of
Let's Encrypt, your own certificate, or self-signed IP certificate,
and falls back to the issuer value only when the source is none of
those (`app.js:8052`), but issuer identity and status, issued items,
scope, issued-at, renewal and revocation, inclusions, and exclusions
do not stand beside the line, so a fallback string stands in for an
issuer account.

Let's Encrypt through certbot is the second dialect, issuer as a
brand and a tool. It honestly names certbot issuing a Let's Encrypt
certificate for the domain, the A record and port 80 prerequisites,
issuing labels with a time bound, and renewal in the last 30 days
(`app.js:8040`, `8059`, `8069`, `8102`; `i18n-fa.js:1572`, `1574`,
`1584-1585`), but which issuer identity issued which items, its
status, scope, issued-at, revocation, and the evidence gap are not
named beside the action, so a brand and a tool stand in for an issuer
account.

The panel's own authority is the third dialect, issuer as an
authority claim. It honestly names the panel creating its own
authority, signing a certificate for the IP for 825 days, installing
the CA once, and issuing with tunnels running (`app.js:725-726`,
`8195`; `index.html:3410-3411`; `i18n-fa.js:818-821`, `1604-1607`),
but no authority identity or status, issued items beyond the IP
certificate, scope, issued-at, expires-at, or revocation path stands
beside the actions, so an authority claim stands in for an issuer
account.

Your own certificate is the fourth dialect, issuer by absence. It
honestly names using your own certificate by paste, upload, or path
with validation before install (`app.js:724`, `727`;
`index.html:3420`; `i18n-fa.js:824`, `1565`), but the issuer who
issued it, its identity and status, issued-at, and revocation are not
shown before install, and the private key beside it must never be
rendered or copied as proof, so absence stands in for an issuer
account.

Certificates the panel makes are the fifth dialect, issuer as a
maker sentence. They honestly name the panel making a certificate
for the TLS server name with the dialing end trusting only that one,
and a certificate the panel makes for the domain in the Cloudflare
Full link (`app.js:7298`, `7358`; `i18n-fa.js:2982`, `2995`), but no
issuer identity or status, issued items, scope, issued-at, expiry,
revocation, inclusions, or exclusions stands beside either sentence,
so a maker sentence stands in for an issuer account.

Bundle issuance is the sixth dialect, issuer as a button verb. It
honestly names issuing and re-issuing a connection bundle in EN and
FA (`i18n-fa.js:348`, `357`, `1739`, `1741`), but who issued which
bundle to which subject, issuer identity and status, issued-at,
expiry, revocation, inclusions, and exclusions are not named beside
the verb, so a button verb stands in for an issuer account.

The dashboard expiry KPI is the seventh dialect, issuer omitted. It
honestly names valid, expiring, expired, and no certificate with days
left or a dash (`mesh.js:32-33`, `171-172`, `609`, `636-640`), but
subject, issuer, source, issued items, observed-at, and freshness are
not named beside the tile, and missing days collapse to a dash, so a
tile with no issuer stands in for an issuer account.

## 3. The issuer contract

- **Issuer must earn its authority.** Issuer is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than an issuer label alone, a KPI alone, a toast alone, a comment
  alone, an empty state, or direct labelling, carries the meaning.
  Presentation never creates an issuer rule, or completion basis, and
  never derives issuer from one label, value, toast, phase, or
  version shape.

- **No silent issuer or change.** A issuer label is never dressed
  as a governed account, a signed subject is never dressed as
  verified, a selected candidate is never dressed as issued, a
  derived kind is never dressed as a reported one, a shared word is
  never dressed as shared provenance, a partial subject list is never
  dressed as the whole denominator, a legacy issuer is never dressed
  as a declared issuer, and a stale value is never dressed as
  current by adjacency. Presenting a fallback basis as an observed
  check, silence as undeclared, a loading read as current, a neighbour
  subject's issuer as this subject's issuer, and a copied list as
  current are forbidden.

- **One issuer, named variants.** Every issuer variant is declared
  as one of: declared account (identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change named); issuer value account (subject,
  issuer, issuer identity and status, and issued-at named,
  never issuer by adjacency); boundary account
  (issuer, channel, basis expiry, issuer boundary, and result
  named, never an upgrade, downgrade, or channel switch by itself);
  undeclared account (examined subject, candidate issuers, and why
  no issuer governs them named); empty account (issuer, subject,
  and why nothing was verified named); legacy account (legacy issuer,
  declared-issuer relation, and unrun boundary named, never a
  declared check); partial account (covered and missing subjects
  named); fallback account (issuer mechanism, predecessor issuer, and unrun
  boundary named, never an observed check); historical account
  (identity, observed-at, age, subject, issuer, predecessor issuer, and
  read-only boundary named); entry or empty state (which account would
  appear and why none does named); applied consequence (before-account
  identity, change applied, after-account identity, and rollback
  named, never the issuer account itself); or copied or exported
  account (language, redaction rule, identity, and completeness
  named). Each variant states subject, issuer kind,
  predecessor issuer, replacement relation, scope and content,
  issuer, issuer identity and status, channel, issued-at, expires-at, missing and
  excluded subjects, issuer result, exclusions, position, denominator,
  freshness, and change beside the subject.

- **Undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed are distinct facts.** No issuer declared for the subject, a status read in progress, no issuer declared as issued, issuance or renewal running, an item issued but not yet shown valid for this subject, an issuer valid for the named subject names at the observed time, an issuer inside its published renewal window, an issuer past expires-at, an issuer revoked by its issuing authority, subject names that do not match the subject, an issuer that fails validation, an issuer whose matching key is absent, an issuer account with nothing in it, a question presently unanswerable, a read still in flight, an account prevented by a named blocker, a legacy issuer, a subject with no issuer mechanism, an issuer chosen in a select, deliberately partial coverage, incomplete coverage, and an issuance or install that failed never share one dash, zero, badge, label, glyph, or sentence. A state that cannot be returned is named unreturned with its owner and next step, never rounded up to valid.

- **Identity survives comparison.** One issuer account keeps one
  declared identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change rule wherever it is compared. A verified subject beside
  an unverified subject, a panel issuer beside an agent issuer, a
  before-check beside an after-check, and a copied account beside the
  rendered account name whether they are one account continued,
  several accounts, or a re-check after new evidence, never an account
  whose issuer kind, predecessor issuer, scope, or denominator silently
  changed.

- **Account, denominator, and exclusions carry the account.** Every
  issuer value names issuer, issuer identity and status, scope, basis,
  issued-at, expires-at, revocation,
  inclusions, exclusions,
  issuer, observed-at, missing and excluded subjects, position,
  denominator, and what was excluded: subjects not taken, subjects
  outside the scope, subjects beyond a stated cap, legacy subjects,
  and subjects the issuer never reported. Position declares its
  denominator and whether it counts from the first shown subject or
  the first subject overall; a count without its denominator is a
  basis, and a verified value without its issuer result is not an
  account.

- **Absence is stated, never implied.** An unreported identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change is named in
  words and never a bare dash, supplied zero, hidden denominator,
  absent row, swallowed read, or label that quietly absorbed the gap.
  Subjects expected but missing, issuer expected but
  unsupported, and issuer subject expected but none recorded are part of the
  account, and the retry or re-check path is named without leaving a
  stale value dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, issuer kind,
  predecessor issuer, replacement relation, scope and content,
  issuer, issuer identity and status, channel, issued-at, expires-at, state,
  observed-at, missing and excluded subjects, issuer boundary,
  position, denominator, freshness, and actions completed,
  and dashboard, agent, topology, tunnel, core, and benchmark surfaces
  do not each invent an issuer dialect. A surface with subject,
  issuer, predecessor issuer, denominator, and scope in words is never
  replaced by a label alone on one surface, a toast alone on a second,
  and absence on a third without a verdict recording why.

- **Change is a new account.** A re-check, subject change, subject
  added or removed, issuer subject change, issuer value change,
  evidence change, result change, exclusion change, back navigation that
  reopens an issuer, reset, or removal is a separate, named change
  with before and after identities, what evidence it preserves, what
  it withdraws, and how rollback or re-issue works. A manual
  re-check control, where one exists, is named as manual, names its
  subject, basis, predecessor issuer, scope, and denominator before it
  runs, and never silently spends a confirmation window, starts a
  change, or replaces the previous account without naming the
  replacement.

- **Copy follows one system.** Issuer state, subject, issuer kind,
  basis, predecessor issuer, replacement relation, scope and
  content, issuer, issuer identity and status, channel, issued-at, expires-at,
  issuer result, observed-at, missing and excluded subjects,
  denominator, scope, exclusion, empty, loading, failed, stale,
  blocked, and unsupported text follows SC9 and the approved FA/EN
  copy system; no parallel synonym, English-only label, or new
  hardcoded sentence carries issuer meaning in one language only,
  and issuer wording is reconciled through that one system.
  Technical values, issuer value and engine names, addresses, URLs, units,
  and timestamps inside FA sentences are isolated with `<bdi>` so
  order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  issuer-bearing subject names its subject, issuer kind,
  predecessor issuer, replacement relation, scope and content,
  issuer, issuer identity and status, channel, issued-at, expires-at, state,
  issuer boundary, position,
  denominator, and freshness in words and never by colour, glyph,
  numeral, label, ring, or bold weight alone, and any action inside or
  beside an issuer-bearing surface is a real control keeping the 32px
  fine-pointer and 44px touch floors. No issuer option, subject,
  issuer subject, issuer explanation, re-check path, or rollback
  path is reachable only by hover or `title`.

- **Size and survival are declared.** A issuer-bearing subject wraps
  with its surface without clipping identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with a
  keyboard-completed path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, an issuer-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every issuer change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why an issuer label alone, a
KPI alone, a toast alone, a qualitative basis, an empty state, or
direct labelling cannot carry the meaning as well; the issuer identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change,
and issuer semantics as published by Backend, including what happens
on partial coverage, excluded subject, missing issuer, unsupported
condition, stale evidence, open-ended exposure, issuer change,
rollback, and re-issue and when the state takes effect; the
variant and its presentation pattern and undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed rule; the surfaces and
sections affected; the issuer and call-site count counted on merged
`dev` before the change, script-injected markup included; wording in
FA and EN; truncation, wrap, and scroll behaviour; direction behaviour
in FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing issuer to fake a declared account, hide an
excluded subject, overwrite an account silently, spend a confirmation
window silently, declare agreement without its evidence path, or carry
state is forbidden. No data, state, rule, or effect is invented here;
an unreturned account stays unapplied. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Issuer proof, every change

Proof is per surface, never per issuer state in isolation, in FA and
EN, light and dark.

- Every issuer state actually takes effect with its declared variant
  and semantics: the declared identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change are present at that call site,
  completed in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, issuer
  kind, basis, issuer subject, issuer value, evidence, expected and observed
  value or digest, result, issued-at, owner, undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed read in words, and empty,
  loading, and failed states are named, never an exact numeral, a bare
  dash, a bare question mark, a supplied zero, a hidden denominator,
  or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a
  declared issuer, an empty issuer beside a declared issuer,
  every subject covered, exactly one subject excluded, exactly one
  predecessor issuer unmeasured, zero subjects, exactly one subject, two
  bases offered for one subject, a legacy issuer beside a
  declared issuer, a subject excluded after issuer, a value at
  its denominator bound, one subject beyond a stated cap, a partial
  scope beside a complete scope, an excluded subject beside a
  completed account, a stale value beside the previous account,
  checksum beside a signature, a busy label beside an issuer
  account, FA beside EN, a fallback basis beside an observed run, an
  unsupported condition beside a supported condition, a copied account
  beside the rendered account, subjects expected but none covered, a
  subject added while a check runs, monitoring off beside a covered
  subject, a manual re-check beside an automatic check, an upgrade
  beside an issuer change, a downgrade beside an issuer change, a
  verified subject beside an unverified subject, a mismatch beside
  expired evidence, a rejected basis beside missing evidence, a panel
  issuer beside an agent issuer, a signed subject beside a
  verified subject, a checksum beside a signature, an unverified
  update path beside a verified upgrade, a mesh-unverified state beside
  a topology-unverified state, a cleanup-unverified line beside an
  operator-override label, a
  draft beside an applied change, and across a re-check render the
  declared state, verdict, and label, an issuer basis follows exactly
  the declared rule, a partial account names every missing subject or
  condition, confirmation expiry rolls back in words, a failed read
  names which part of the account still stands, and one issuer
  account keeps one issuer wherever it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, or action control is
  hidden, clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.

- Subject identity and state read from words beside the issuer
  state; removing colour, badge, label, glyph, and bold styling loses
  no information.

- Focus preserves update and re-render; issuer controls are completed
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and an issuer change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried
  by colour or tint; under reduced-motion, issuer-bearing updates
  still read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is
never issuer acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the issuer call
   sites counted on merged `dev`, script literals and injected markup
   included.

2. **Verdict** — the senior manager decides; UI/UX states the variant,
   presentation pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared issuer treatment
   and the pilot surface in one pull request per task branch, titled
   with name and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the surface now
   and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in
   forced-colors, across collapse widths and both plans; issuer never
   silently shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically built
   references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the
   manager gives the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same issuer accounts; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no remaining references, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and acceptance; QA
  verifies. Zero of 62 keys are wired today. Issuer state and empty
  text follow the same rule; no issuer or state word is baked into
  markup in one language only, and existing issuer wording is
  reconciled through that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. Issuer
  for a subject inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation basis.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No issuer change waives either gate; a
  destructive action beside an issuer-bearing surface still confirms
  with focus on Cancel, and a busy action still announces busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no issuer
  label calls an account current, stale, online, or offline from an
  invented comparison, no bulk-selection issuer pattern is introduced
  under D1, no agent sorting is introduced under D4, and the wizard-only
  weight edit keeps its declared steps rather than gaining a parallel
  path. `aria-keyshortcuts` is not invented for a manual issuer
  control; any shortcut follows its own governed process.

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

Unlike denominators are never added, averaged, or turned into one
issuer score. A issuer change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
issuer with named variants and semantics only, C3 identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, and identity
in words, C4 issuer state, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; issuer and semantics, subject and issuer value and identity,
issuer state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning
carries fallback-string, brand-and-tool, authority-claim,
absence, maker-sentence, button-verb, and omitted-issuer dialects with no declared
identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change, an issuer word shared between a fallback string, a brand and tool, an authority claim,
absence, a maker sentence, a button verb, and an omitted issuer, values carried without their issuer value or issued-at,
excluded subjects with no place beside the issuer subject, and
issuer carried only by fallback strings, brands, tools, claims, absence,
sentences, verbs, and tiles,
with undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed collapsed into labels, numerals, dashes, absence, or
swallowed reads and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is basised.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ISS1 | Manager verdict adopting this issuer process | Manager, UI/UX |
| ISS2 | One governed issuer, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ISS3 | Identity, subject, issuer kind, subject names, serial and fingerprint identity, not-before, expires-at, renewal and revocation, result, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| ISS4 | Subject identity and issuer in words beside the issuer-bearing form, never a bare badge, count, comment, position, pointer, or shared label | Frontend #1, QA |
| ISS5 | Undeclared, checking, absent, issuing, issued, valid, expiring, expired, revoked, mismatch, invalid, missing-key, empty, unknown, loading, blocked, legacy, unsupported, selected, partial, and failed issuer states named | Frontend #2, Backend |
| ISS6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ISS7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| ISS8 | Issuer labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ISS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ISS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next issuer, certificate, anchor, certification, pinning, trust, verification, signing, attestation, provenance, generation, revision, commit, build, family, channel,
downgrade, upgrade, version, snapshot, archive, repository, registry,
catalog, inventory, manifest, artifact, source, provider, origin,
downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status,
or tunnel-alerting change so variant, identity, subject, issuer kind, issuer identity and status, issued items, scope, basis, issued-at, expires-at, renewal and revocation, inclusions, exclusions, observed-at, freshness, evidence gap, residual risk, and change apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
