# Provider process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (provider presentation, naming, variants,
identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change presentation, keyboard and touch behaviour,
and visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.

This document governs provider itself: one published, governed account of
one named external-service relationship between a named provider and a named
consumer, stating identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change. A Cloudflare option was not proof which account or zone
would be written, a webhook option was not proof which script would receive
the record, an answered test was not proof the saved provider would keep
answering, a Slack, Discord, or ntfy endpoint was not proof that brand
received an alert, a GitHub token state was not proof GitHub served the
release shown, a Let's Encrypt issuer label was not proof renewal would
succeed, and silence, delay, repeated attempts, or an unverified override
never prove provider is undeclared, checking, verified, refused, partial,
failed, stale, unknown, loading, empty, blocked, legacy, and unsupported, or
absent by themselves; that judgement is published, never assumed. It changes
no surface, implements nothing, declares no provider account, and claims no
sign-off. Open pull requests are pending and receive no credit; only merged
`dev` evidence counts. Provider is distinct from origin, upstream, and
downstream relationships, a generic source label, a relay or hop, a chain or
sequence, ordering, duplicate or retransmission handling, packet loss,
goodput, throughput, traffic, usage, billable, wire, payload, overhead, ping,
latency, jitter, probe, diagnostics, benchmark, health, unknown, stale,
empty, evaluation, acceptance, sign-off, recommendation, apply, switch,
failover, fix, sync, update, and dash, zero, or badge presentation. A
credential value is never provider text: only its published state, scope,
and destination may be named, and no token, secret, private key, or webhook
secret is ever rendered or copied to prove a provider.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Provider presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared provider treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Provider identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and provider semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner declares a provider account on its own say-so, and no owner
treats another owner's silence as proof provider is undeclared,
checking, rechecking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported. QA only
verifies and does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend publishes
identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules; UI/UX states how undeclared,
checking, rechecking, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported provider are
presented, named, and reached. Neither may invent the other's half:
presentation never states a provider, account, endpoint, credential, or
capability rule Backend did not publish, and no surface presents a brand,
endpoint, or badge as governed provider in a way another surface
contradicts. A secret beside a provider-bearing surface is never provider
text, and no credential, token, private key, or webhook secret is ever
rendered or copied to prove provider. DevOps owns release, server,
credential, and server-token matters; Backend owns provider semantics;
neither ownership lets a surface invent the other's published facts.

## 2. Provider on merged `dev` today

No governed provider component ships, and whether provider means the DNS
service that writes a failover record, the script behind a webhook, the
brand behind an alert endpoint, the repository host behind a release, or
the issuer behind a certificate is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `provider` appears 74 times, `providers` 12,
`cloudflare` 59, `webhook` 39, `dns` 209, `upstream` 22, `downstream`
zero, `origin` 47, `source` 96, `manifest` 31, `license` 11, `notice` 24,
`remote` 343, `fetch` 74, `download` 110, `upload` 93, `artifact` 100,
`catalog` 79, `version` 338, `release` 173, `update` 358, `installed` 177,
and the FA provider word 3 times, while `forced-colors` and
`aria-keyshortcuts` appear zero times. No surface names identity, subject,
provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change together beside the subject.

The DNS failover card is the first dialect, provider as a select. It
honestly names Cloudflare as DNS-only with a grey cloud and a webhook for
any other DNS provider, labels the credential scope as Zone, DNS, Edit,
keeps the token saved for one provider from the other, distinguishes Off,
Error, and On, and names what the record points to, the working hubs, which
hub writes, and the last check (`index.html:2219-2245`;
`app.js:11438-11487`), but any saved value that is not exactly webhook is
read back as Cloudflare, the account and zone the token can write are never
named beside the record, the webhook help says any 2xx answer counts as
done without naming which endpoint or script answered, and a test toast
saying Cloudflare or the webhook answered carries no observed-at,
exclusions, or freshness rule, so a select value stands in for a provider
account.

The inspector is the second dialect, provider by duplication. It honestly
repeats the same Cloudflare and webhook select, the same credential labels,
and the same answered test (`app.js:11963-12084`), and its summary honestly
names status, points-to, working hubs, writer, last check, and error
(`app.js:11833-11834`), but that summary has no provider row at all, its
first credential placeholder reads saved from a bare has-token flag before
the provider match is checked, and neither surface names whether they are
one provider account continued or two reads that could disagree, so
duplication stands in for identity.

The alert endpoint is the third dialect, provider as a brand in a label.
It honestly names Slack, Discord, ntfy, or any JSON endpoint beside the
webhook URL, offers Telegram as a separate channel, names the minimum gap,
and separates a test alert from saved settings (`index.html:3327-3338`;
`app.js:5515-5532`), but no account, channel, endpoint host, credential
state, delivery capability, or last accepted alert is named beside the
subject, a test sent toast does not say which provider accepted what, and
Telegram configured is reduced to whether a note is empty, so a brand list
stands in for a delivery provider.

The release repository is the fourth dialect, provider as a host. It
honestly names GitHub release access, says the token is stored on this
server and sent only to github.com, separates signed core binaries fetched
from the quantum-cores repo from a manual upload, and states release
information is cached for up to 10 minutes (`app.js:604`, `1230-1251`,
`4953-5003`; `index.html:2098`, `3198-3221`), but provider, repository,
manifest, catalogue, and artifact store share one adjacency, the account
and repository a token can read are not named beside the release shown, a
saved-token badge does not say GitHub answered, and fetched, uploaded, and
installed revisions carry no provider identity, observed-at, or integrity
rule together, so a host name stands in for a provider account.

The certificate issuer is the fifth dialect, provider as a source label.
It honestly distinguishes Let's Encrypt, your own certificate, and a
self-signed IP certificate, falls back to the issuer string, names domain,
expiry, and days left, and hides renewal for a custom certificate because
its owner renews it (`app.js:8044-8073`), but issuer, source, provider,
and owner are one label, no account, validation capability, observed-at,
exclusion, or freshness rule sits beside the certificate, and an unknown
source silently becomes whatever issuer text arrived, so an issuer label
stands in for a provider account. One word and its neighbours carry a DNS
select, an inspector summary with no provider row, an alert brand list, a
release host, and a certificate issuer with no declared kind beside any
of them.

## 3. The provider contract

- **Provider must earn its authority.** Provider is presented as
  effective only at a strength that names a real, Backend-published
  identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change rules, and a manager verdict records why that variant, rather
  than a provider label alone, an endpoint alone, a brand value alone, a
  qualitative claim, an empty state, or direct labelling, carries the
  meaning. Presentation never creates a provider rule, or
  completion claim, and never derives provider from one label, URL, badge, count, or version.

- **No silent upgrade or downgrade.** A provider label is never dressed as a
  governed account, a catalogue position is never dressed as provider identity, an
  upstream pointer is never dressed as provider service, an ok badge is never
  dressed as each record checked, a refused service is never dressed as
  verified, a conditional provider is never dressed as always available, a partial list is never dressed as the whole
  denominator, a legacy record is never dressed as freshly checked,
  and a stale check is never dressed as verified by adjacency.
  Presenting a capability as an observed check, silence as
  undeclared, a loading read as verified, a neighbour subject's
  provider as this subject's provider, and a copied list as verified are
  forbidden.

- **One family, named variants.** Every provider variant is declared as
  one of: verified account (identity, subject, provider kind, provider, consumer, credential and capability
  rule, missing and refused services, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change and sampled-at named); checking account (identity, subject, records checked so far, refusals found so far, and
  completion rule named, never final by adjacency); undeclared account (examined subject, candidate sources, and why no provider governs
  them named); branched account (branch condition, provider per branch,
  and merge rule named); partial account (covered and missing records
  or scope named); capability account (provider mechanism, credential and capability
  rule, and unrun boundary named, never an observed check);
  historical account (identity, sampled-at, age, subject, derivation,
  and read-only boundary named); entry or empty state (which account
  would appear and why none does named); applied consequence (before-
  account identity, change applied, after-account identity, and
  rollback named, never the provider account itself); or copied or
  exported account (language, redaction rule, identity, and
  completeness named). Each variant states subject, provider kind, provider, consumer, credential and capability
  rule, missing and refused services,
  scope, derivation, exclusions, position, denominator, freshness, and
  change beside the subject.

- **Undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported are distinct facts.** No source declared, a check in
  progress, a completed check, a subject matching its declared provider, a
  subject refused from its declared provider, a deliberately partial check,
  incomplete coverage, an account that failed, an old account, a
  question presently unanswerable, a read still in flight, no account
  loaded, an account prevented by a named blocker, a legacy record,
  and a subject with no provider mechanism never share one dash, zero,
  badge, label, glyph, or sentence. A state that cannot be returned is
  named unreturned with its owner and next step, never rounded up to
  verified or refused.

- **Identity survives comparison.** One provider account keeps one
  declared identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused services, source, scope, exclusions, position,
  denominator, derivation, freshness, evidence gap, residual risk, and
  change rule wherever it is compared. A setup list beside a wizard, a
  before-sync check beside an after-sync check, a
  capability claim beside an observed run, and a copied account beside
  the rendered account name whether they are one account continued,
  several accounts, or a recheck after new evidence, never an
  account whose provider, integrity rules, scope, or denominator
  silently changed.

- **Account, denominator, and exclusions carry the account.** Every
  provider value names provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused services, source, scope, position, denominator,
  derivation, and what was excluded: records not taken,
  records outside the scope, records beyond a stated cap, legacy records,
  and records the provider never reported. Position declares its
  denominator and whether it counts from the first shown record or the
  first record overall; a count without its denominator is a claim, and an ok badge without its integrity rule is
  not an account.

- **Absence is stated, never implied.** An unreported identity, subject,
  provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity,
  missing and refused services,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change is named in words
  and never a bare dash, supplied zero, hidden denominator, absent
  row, swallowed read, or label that quietly absorbed the gap. Records
  expected but missing, integrity rules expected but unsupported, and
  history expected but none recorded are part of the account, and the
  retry or recheck path is named without leaving a stale
  check dressed as the answer.

- **One presentation pattern per variant.** Each variant has one
  declared pattern with subject, provider kind, provider, consumer, integrity rule, state, account or endpoint,
  missing and refused services, scope, derivation, position,
  denominator, freshness, and actions reachable, and dashboard, agent,
  topology, tunnel, core, and benchmark surfaces do not each invent a
  provider dialect. A surface with subject, provider, integrity rule,
  denominator, and scope in words is never replaced by a label alone
  on one surface, a feed row alone on a second, and absence on a
  third without a verdict recording why.

- **Change is a new account.** A recheck, subject change, provider
  added or removed, credential-and-capability-rule change, service change, source change, scope change,
  derivation change, exclusion change, back navigation that reopens a
  provider, reset, or removal is a separate, named change with before and
  after identities, what evidence it preserves, what it withdraws, and
  how rollback or re-verification works. A manual recheck control, where one exists, is named as manual, names its subject,
  provider, integrity rule, scope, and denominator before it runs, and
  never silently spends a confirmation window, starts a sync, or
  replaces the previous account without naming the replacement.

- **Copy follows one system.** Provider state, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability,
  integrity rule, missing and refused services, denominator, scope,
  derivation, exclusion, empty, loading, failed, stale, blocked, and
  unsupported text follows SC9 and the approved FA/EN copy system; no
  parallel synonym, English-only label, or new hardcoded sentence
  carries provider meaning in one language only, and provider wording
  is reconciled through that
  one system. Technical values, method and engine names, addresses, URLs,
  units, and timestamps inside FA sentences are isolated with `<bdi>`
  so order survives RTL rendering.

- **Keyboard, touch, and direction are part of the account.** Every
  provider-bearing subject names its subject, provider kind, provider, consumer, integrity rule,
  state, source, scope, derivation,
  position, denominator, and freshness in words and never by colour,
  glyph, numeral, label, ring, or bold weight alone, and any action
  inside or beside a provider-bearing surface is a real control
  keeping the 32px fine-pointer and 44px touch floors. No provider
  option, subject, provider rule, derivation explanation,
  recheck path, or rollback path is reachable only by hover or `title`.

- **Size and survival are declared.** A provider-bearing subject wraps
  with its surface without clipping identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability,
  integrity rule, missing and refused services,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating surface is a named variant with
  a keyboard-reachable path to the full declaration, never an omitted
  row alone. In forced-colors, identity and state survive in system
  colours and words; under reduced-motion, a provider-bearing word
  still updates in words without moving content, replaying checks, or
  implying agreement that is not published.

## 4. Proposal gate

Every provider change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a provider label alone, a URL
alone, a version badge alone, a qualitative claim, an empty state, or
direct labelling cannot carry the meaning as well; the provider
identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, and provider semantics as published by Backend, including what happens on partial
coverage, refused service, missing provider, unsupported condition, stale
evidence, open-ended exposure, sync, rollback, and re-verification and
when the state takes effect; the variant and its presentation pattern
and undeclared, checking, verified, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported rule; the surfaces and sections affected; the provider and
call-site count counted on merged `dev` before the change, script-
injected markup included; wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing provider to
fake a declared account, hide a refused service, overwrite an account
silently, spend a confirmation window silently, declare agreement
without its evidence path, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unreturned account stays unbuilt. A
proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Provider proof, every change

Proof is per surface, never per provider state in isolation, in FA and EN, light and dark.

- Every provider state actually takes effect with its declared variant
  and semantics: the declared identity, subject, provider kind, provider, consumer, credential and capability
  rule, missing and refused services, source, scope,
  exclusions, position, denominator, derivation, freshness, evidence
  gap, residual risk, and change are present at that call site,
  verified in the rendered layout, not assumed from the control name.

- The state is announced with its subject and state; subject, provider kind, provider, consumer,
  integrity rule, undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported read in words, and
  empty, loading, and failed states are named, never an exact numeral,
  a bare dash, a bare question mark, a supplied zero, a hidden
  denominator, or a silently swallowed read.

- Boundary cases are proven at the boundary: no account beside a history
  value, a history value beside a fresh account, every record verified,
  exactly one record refused, exactly one integrity rule unmeasured,
  zero records, exactly one record, two providers branched from one
  predecessor, a branch joined by the declared rule, a record refused after
  verification, a value at its denominator bound, one record
  beyond a stated cap, a partial scope beside a complete scope, a
  refused service beside a verified account, a stale account beside the
  previous account, provider label beside a verified check, a URL beside an
  provider account, FA beside EN, a capability claim beside
  an observed run, an unsupported condition beside a supported
  condition, a copied account beside the rendered account, records
  expected but none checked, a subject added while provider checks,
  monitoring off beside a checked subject, a manual recheck beside an
  automatic check, a browser fallback beside a server value, an
  alert already open for a measured subject, and across a
  recheck render the declared state, verdict, and label, an
  provider claim follows exactly the declared rule, a partial account
  names every missing record or condition, confirmation expiry rolls
  back in words, a failed read names which part of the account still
  stands, and one provider account keeps one provider record wherever
  it is compared.

- Visual, DOM, tab, and assistive order agree in both plans; the value
  and its words stay together, and no before/after, inside/outside,
  Iran/foreign, download/upload, source/destination, or giver/receiver
  pair is silently reversed.

- At 1440/1024/768/375 and 200% zoom, no identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability,
  integrity rule, missing and refused services,
  source, scope, exclusions, position, denominator, derivation,
  freshness, evidence gap, residual risk, and change, or action
  control is hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.

- Subject identity and state read from words beside the provider state;
  removing colour, badge, label, glyph, and bold
  styling loses no information.

- Focus preserves update and re-render; provider controls are reachable
  by keyboard with effect announced, a destructive removal confirms
  with focus on Cancel, and a provider change never strands focus or
  removes its result.

- In forced-colors, no identity or state signal was secretly carried by
  colour or tint; under reduced-motion, provider-bearing updates still
  read in words without moving content or replaying checks.

A surface that cannot be returned is recorded as unreturned with its
owner and next step, never rounded up to a pass. Green CI alone is never
provider acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and recovery proof

1. **Propose** — the record from section 4, with the provider call sites counted on
   merged `dev`, script literals and injected markup included.

2. **Verdict** — the senior manager decides; UI/UX states the variant, presentation
   pattern, and state rule before the verdict, not after.

3. **Implement** — Frontend #1 changes the shared provider treatment and the pilot
   surface in one pull request per task branch, titled with name
   and role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.

4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors,
   across collapse widths and both plans; provider never silently
   shrinks, and a removed dialect needs scripted proof of no
   remaining references on the merged tree, including dynamically
   built references, plus tests.

5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives
   the final verdict and exact merge order.

6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same
   provider accounts; screenshots are re-taken, never carried over
   from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single baseline for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation paths the same 62 keys, adds `tuNoVitals`
  with the approved #200 text, and removes the 29 dead keys only after
  proof of no remaining references, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today. Provider
  state and empty text follow the same rule; no provider or state word
  is baked into markup in one language only, and existing provider
  wording is reconciled through
  that one system, never by a new synonym.

- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or
  a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own
  sections. Provider for a subject inside that drawer follows this
  process, and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.

- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section
  until closed with merged evidence. No provider change waives either
  gate; a destructive action beside a provider-bearing surface still
  confirms with focus on Cancel, and a busy action still announces
  busy.

- D1 (no bulk in phase 2), D4 (fixed agent order, no sorting), and D7
  (wizard-only weight edit) stand. No stale-evidence threshold is
  invented; D3/D12/Q1 require Backend/QA evidence, so no provider
  label calls an account verified, stale, online, or offline from an
  invented comparison, no bulk-selection provider pattern is
  introduced under D1, no agent sorting is introduced under D4, and
  the wizard-only weight edit keeps its declared steps rather than
  gaining a parallel path. `aria-keyshortcuts` is not invented for a
  manual provider control; any shortcut follows its own governed
  process.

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
provider score. A provider change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 identity, subject,
provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity,
freshness,
evidence gap, residual risk, and change, and identity in words, C4
provider state, consequence, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-
colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, subject and refusal and identity,
provider state and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one meaning carries
DNS-select, inspector-summary, alert-endpoint, release-repository, and
certificate-issuer dialects with no declared identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change, a provider word shared between a DNS select, an inspector summary with no provider row, an alert endpoint, a release repository, and a certificate issuer, brands and endpoints carried without their account, credential state, or capability,
refused and excluded services with no place beside the provider subject,
and provider carried only by brand values, endpoints, comments, positions, and pointers, with
undeclared, checking, verified, refused, partial, failed, stale,
unknown, loading, empty, blocked, legacy, and unsupported collapsed
into labels, numerals, dashes, absence, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot evidence fail
in every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PVD1 | Manager verdict adopting this provider process | Manager, UI/UX |
| PVD2 | One provider family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PVD3 | Identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change declared for every variant, FA and EN | Frontend #1, Backend |
| PVD4 | Subject identity and provider in words beside the provider-bearing form, never a bare brand, endpoint, comment, position, pointer, or shared label | Frontend #1, QA |
| PVD5 | Undeclared, checking, verified, refused, partial, failed, stale, unknown, loading, empty, blocked, legacy, and unsupported provider states named | Frontend #2, Backend |
| PVD6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PVD7 | One presentation pattern per variant, state, focus preservation | Frontend #1, QA |
| PVD8 | Provider labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PVD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PVD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next provider, origin, downstream, upstream, relay, hop, chain, sequence, ordering,
duplicate, retransmission, goodput, benchmark, diagnostics, ping,
packet-loss, latency, jitter, speed, rate, throughput, traffic, usage,
billable, wire, payload, overhead, coefficient, ratio, numerator,
denominator, coverage, gap, sampling, evaluation, trigger, arming,
disarming, firing, threshold, spike, alert, watchdog, schedule,
failover, fallback, retry, escalation, on-call, backup-responder,
agent-state, tunnel-state, certificate, alerting, repair, restore,
rollback, backup, update, credential, engine-purge, resilience,
reliability, availability, stability, uptime, downtime, agent-status, or
tunnel-alerting change so variant, identity, subject, provider kind, provider, consumer, service, account or endpoint, credential state, capability, observed-at, derivation, inclusions, exclusions, integrity, freshness, evidence gap, residual risk, and change apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
