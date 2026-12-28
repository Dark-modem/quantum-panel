# File download process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (download anatomy, filename and
classification presentation, preparing and outcome text, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a file the panel hands to the operator — a backup, a billing
or audit CSV, a client config, a CA certificate, or another
Backend-published download — is named, described, classified,
prepared, handed to the browser, and reported in FA/RTL and
EN/LTR, both themes, forced-colors, narrow width, and zoom.
It changes no endpoint or filename, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Download anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Download component, preparing pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Payload, classification, filename, expiry, re-auth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the file contains, whether it is public, operational, secret,
or secret shown-once, the exact filename, its size or scope
where known, whether re-authentication is required, whether
the download is audit-logged, and whether a link expires or
can be repeated. UI/UX states how that truth is presented.
Presentation never invents a classification, renames a file
away from the Backend-published name, or reports a file as
saved when the panel only handed it to the browser. A design
token is never a credential token; server and credential-token
matters stay with DevOps.

## 2. Download surfaces on merged `dev` today

No download component ships. At least four mechanisms hand a
file to the browser, each with its own naming, failure, and
success grammar, and no surface states the file's
classification before the click.

The watchdog backup list is the most descriptive surface: each
row names the backup with its size and time
(`app.js:7783-7786`) beside a Download button. But the button
is 30px, below the 32px fine-pointer and 44px touch floors
(`app.js:7789`, `base.css:179`), its accessible name is the
bare word "Download" repeated per row, and activating it
navigates the whole page to the download URL
(`app.js:7797`). There is no preparing state, no in-panel
failure — a missing file or expired session leaves the panel
for an error page — and no statement that this encrypted
backup, unlike the mesh backup below, is fetched with the
session alone and no re-authentication. The server side is
honest: it validates the name, sets `Content-Disposition`
and `Content-Length`, and serves the file (`watchdog.go:554-567`),
so the browser can show real progress; the panel just never
says so.

The CA certificate is a `window.open` to a new tab
(`app.js:8216`) from a button labelled "Download CA (Install
Once)" (`index.html:3416`). Nothing warns that a new window
opens, names the file that will arrive, or states its size;
whether the browser downloads it, displays it, or blocks the
popup is left for the operator to discover, and a failure is
a blank tab, not a panel message.

Billing CSV exists twice. The mesh tabs version is a
standalone fetch-blob copy — its own comment says it is a
separate version of the legacy helper with no dependence on
panel helpers (`meshtabs.js:3797-3798`) — that builds the
filename in the browser as `billing-<month>.csv`
(`meshtabs.js:3809`), while the server's own
`Content-Disposition` names the same report
`billing-<yyyymm>.csv` with the dashes removed
(`billing_report.go:294`): one report, two filenames,
depending on which surface asked. Success is announced as
"CSV downloaded" the moment the blob is handed to a synthetic
anchor click (`meshtabs.js:3811-3814`), before the operator
has chosen where, or whether, to save it; failure is one
generic sentence for every cause (`meshtabs.js:3816`), and
nothing disables the button or announces a preparing state,
so a slow report can be requested repeatedly. The legacy
mesh helper `downloadFile` (`mesh.js:1663-1682`) is the one
shared mechanism, serving billing and audit CSV, but it lives
only on the legacy page, surfaces the raw Backend error text
through a toast, and names the audit export a bare
`audit.csv` (`mesh.js:1811`) with no date or filter scope in
the filename, although the export honours the current search
filter — the file on disk does not say what it contains.

Two generated-blob downloads complete the picture. The client
config download serialises the built Xray config in the
browser and names it `xray-client-<datacenter-id>.json`
(`mesh.js:1914-1919`): the filename carries an internal id,
not the datacenter name the operator picked, and nothing
states that a client config can carry credential material, so
the file lands in a downloads folder with no classification
ever having been spoken. The encrypted mesh backup is the
strongest surface: re-authentication with the panel password
and a passphrase of at least 12 characters before anything is
built (`mesh.js:1983-1992`), a server that audit-logs both
denial and success and never logs the passphrase or bundle
(`backupapi.go:1-6`, `45-52`), and a fixed published filename
`quantum-panel-backup.qpbak` agreed by browser and server.
Even here, every non-OK response is reported as a wrong
password (`mesh.js:1992`), so a server failure accuses the
operator; success is toasted at anchor-click time, not at
save time; the object URL is never revoked
(`mesh.js:1995-1998`); and no size is stated before a
potentially large bundle is built entirely in browser memory
by the fetch-blob path, with no progress and no cancel.

`forced-colors` appears nowhere in the ten panel files read,
so every download treatment is unproven in that mode. No
surface states an expiry, a one-time rule, or a repeat rule;
no filename is checked for what it discloses — month, backup
name and time, datacenter id — although a filename persists
in the downloads folder and browser history long after the
panel session ends.

## 3. The file download contract

One download family with named variants — server attachment,
generated blob, and public certificate — built once and
consumed by every section. A download declares its payload,
classification, filename, and outcome reporting; it does not
write its own anchor trick, filename rule, or success
sentence. The mechanism is an implementation detail: the
operator sees one grammar whether the bytes stream from the
server with `Content-Disposition` or are assembled as a blob,
and a navigation that abandons the panel is never the
mechanism.

Before the click, the surface states in words: what the file
is, its exact filename, its type, its size or scope where
Backend publishes it — the month and row scope of a report,
the filter an export honours, the entity a config belongs to
— and its classification. Where Backend publishes no size,
the surface says the size is not published rather than
implying a small file. A secret or shown-once payload is
labelled secret before the click, with its re-authentication
requirement, its audit-logging where published, and its
expiry or repeat rule; an unclassified payload is treated as
secret until Backend classifies it. The accessible name of
the control names the file, not the bare verb, so a list of
backups is a list of distinguishable downloads.

The filename is Backend truth with one spelling. The name
the surface promises, the name in `Content-Disposition`, and
the name a blob anchor carries are the same string from the
same published rule; the browser never invents a second name
for the same report. A filename carries no secret, no
credential fragment, and no internal identifier the operator
did not already see named in words: where an entity belongs
in the name, its published display name or a declared
sanitised form is used, and the rule is stated. Scope that
changes the contents — month, filter, date range — is in the
filename or stated beside the control, so two exports taken
an hour apart are distinguishable on disk. Filenames are
bidi-isolated so a Latin name reads correctly inside FA text,
and a name is never truncated in presentation in a way that
hides its extension.

Preparing is a named state. From click until the browser
takes over, the control states it is preparing, the region
carries `aria-busy`, duplicate activation is impossible, and
one polite announcement marks the start and one the handover.
Progress is shown only where it is measured: bytes received
over a published total from a real signal, with the
denominator stated; where the server streams with
`Content-Length`, the surface says the browser shows progress
from there; where a blob is assembled in memory with no
signal, the surface shows an indeterminate preparing state
with elapsed time and never a fabricated percentage, and a
large secret bundle is never silently buffered whole where
Backend offers a streaming path. Cancellation is offered
only where Backend states what cancelling does; where the
browser owns the transfer after handover, the surface says
cancellation lives in the browser's download list.

Outcomes are honest and stay in the panel. Success states
that the file was handed to the browser under its filename —
never that it was saved, which the panel cannot know — and
where a shown-once or expiring download cannot be repeated,
that is stated before the click and again at handover, with
the recovery path named. Failure stays on the surface that
asked: session expired, re-authentication refused, file no
longer present, report empty, network lost are separate
causes mapped to copy from the single copy system, with raw
Backend text never shown as the message and a server failure
never reported as a wrong password. A failed download keeps
the operator's context — month, filter, selection — intact
for correction and retry, and retry states whether it
repeats the same file or builds a new one. A new window is
never opened silently: where a variant truly needs one, the
control says so before activation.

Secret-bearing files get the strictest presentation. The
payload is never placed in a toast, announcement, filename,
or screenshot fixture; the object URL of a secret blob is
revoked promptly after handover and never left live for the
page's lifetime; nothing about the file is stored in browser
storage. The surface states where the file will sit — the
browser's downloads folder, under the published filename —
so the operator can move it somewhere safer, and a
shown-once secret is never offered a casual re-download that
assumes it still exists server-side.

Geometry and direction are declared, not local. One token
treatment for the control, filename, classification label,
preparing state, and error in both themes and every accent
preset; controls meet the 32px fine-pointer and 44px touch
floors; the filename, size, and scope wrap or stack without
hiding the extension or the classification at narrow width.
The surface never scrolls the page sideways at the acceptance
widths 1440, 1024, 768, and 375 or at 200% zoom, and state
survives in forced-colors system colours with words, not
colour alone: public, operational, secret, preparing, handed
over, and failed are each readable with colour removed.

## 4. States on the download surface

The five states reach the download honestly. Empty states
which emptiness it is — no backup stored yet, no rows in the
report month, no config built yet — each with its own copy
and next action; an empty export is either refused with that
statement or produced as a declared empty file, never a
silent zero-byte surprise. Loading of the surrounding surface
reserves the final download geometry with no invented file.
Error keeps the context intact and names the failing cause; a
stale list behind the download is labelled with its Backend
timestamp rather than dressed as current, so a backup row
that no longer exists fails as "no longer present", not as a
generic error. Partial outcomes — report built for part of
the month, bundle built with a member missing — are labelled
partial with what the file does and does not contain, in the
surface and, where Backend publishes it, in the file itself,
never collapsed into a clean success. State text comes from
the single copy system in section 7; a download is never a
second wording for a state.

## 5. What this process forbids

- A section-local download mechanism beside the shared
  family; the same report downloadable under two filenames.
- Navigation away from the panel, or a silent new window, as
  the download mechanism or its failure mode.
- "Downloaded" or "saved" claimed at anchor-click time; the
  panel reports handover to the browser, nothing more.
- A filename invented in the browser, carrying a secret or an
  unnamed internal id, or hiding the scope that changes the
  contents.
- An unclassified payload presented as ordinary, or a secret
  file with no classification, re-auth, expiry, or audit
  statement before the click.
- A fabricated progress percentage, a preparing state nobody
  can announce, or duplicate requests while preparing.
- Raw Backend error text as the operator message, or one
  generic failure — or a wrong-password accusation — for
  every cause alike.
- A secret blob's object URL left live, payload in a toast or
  announcement, or file contents in browser storage.
- A bare repeated "Download" accessible name in a list, or
  controls below the 32px/44px floors.

## 6. Acceptance evidence

A download change is accepted on evidence, not on one small
file: every variant proving its pre-click statement of
filename, type, size or scope, and classification; the
promised filename, the `Content-Disposition` filename, and
the saved filename proven identical for the same report from
every surface; a large file proving measured progress with a
stated denominator, browser-owned progress after a streamed
handover, or an indeterminate preparing state with elapsed
time where no signal exists; a secret download proving
re-authentication, its audit statement, prompt object-URL
revocation, and no payload in toast, filename, or storage; a
shown-once or expiring download proving its warning before
the click and its recovery path after; failure proving each
cause — expired session, refused re-auth, missing file, empty
report, lost network — mapped in-panel with context intact
for retry; FA/RTL proving filenames and sizes unreordered;
both themes, every accent preset, and forced-colors with
every classification and phase readable in words; and the
acceptance widths and 200% zoom with no page sideways scroll.
Green CI alone is not acceptance, and no tally moves without
merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Preparing, handed-over, and failed summaries are copy and
  follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A download inside that drawer keeps this
  contract at drawer width, and a preparing download states what
  closing the drawer does; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A download whose
  secret confirmation focuses the danger action, or whose
  preparing state nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk-download queue and no
  presentation-side reordering of downloadable files is
  introduced. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no download is aged, expired,
  or auto-retried from presentation judgement.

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
one download score. A download change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one download family with named variants,
C3 filename, size or scope, and classification stated,
C4 preparing state, measured progress, duplicate prevention,
C5 handover honesty, mapped failure, retry with context,
C6 secret handling, re-auth, expiry, and audit stated,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; the one-family, filename-and-classification,
preparing, handover, and secret checks are partial because no
download component ships and the four mechanisms today are
local dialects — a watchdog backup row naming size and time
but navigating the page away from a 30px bare-"Download"
button with no re-auth statement, a CA certificate opening a
silent new tab with no filename spoken, billing CSV built
twice with two filenames for one report and "downloaded"
announced at anchor-click time, an audit export whose bare
`audit.csv` hides its filter scope, a client config named by
internal datacenter id with no classification, and an
encrypted mesh backup with real re-authentication and audit
logging whose every failure is reported as a wrong password
and whose object URL is never revoked — while real strengths
exist locally: the watchdog server streams with
`Content-Length`, and the mesh backup's re-auth, passphrase
floor, and audit trail are the model secret handling should
follow, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FDL1 | Manager verdict adopting this file download process | Manager, UI/UX |
| FDL2 | One download family: attachment, blob, certificate | Frontend #1, QA |
| FDL3 | Published classification, filename, expiry per download | Backend, Frontend #1 |
| FDL4 | One filename spelling across surface, header, and blob | Frontend #1, Backend |
| FDL5 | Preparing state, measured progress, duplicate prevention | Frontend #1, Backend |
| FDL6 | Handover honesty and mapped in-panel failure copy | Frontend #2, UI/UX |
| FDL7 | Secret re-auth, audit statement, object-URL revocation | Frontend #1, Backend |
| FDL8 | Named controls and 32px/44px floors on every download | Frontend #2, QA |
| FDL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FDL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next backup, report, config, certificate,
or operator-file surface change so classification, filename,
and handover semantics apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
