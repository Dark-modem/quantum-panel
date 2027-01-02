# Import, export and backup UX — Quantum UI Lead, UI/UX

Specification and live-code audit for every surface that moves panel data
in or out: watchdog backups, the encrypted mesh backup, bundle import,
billing CSV export and the legacy JSON import. Evidence is merged `dev`
`4c782e9` only; open PRs earn no credit. This document changes no code,
invents no format, and claims no implementation, screenshot or sign-off
(screenshots **0/108**).

Related merged standards: [state copy](state-copy-fa-en.md),
[modal/dialog](modal-dialog-standard.md),
[form/validation](form-validation-standard.md),
[empty/error state](empty-error-state-standard.md),
[feedback/toast](feedback-toast-standard.md),
[accessibility](accessibility-standard.md).

## 1. What actually ships today (evidence)

Two parallel backup systems ship, with different formats, keys and
restore paths, and the UI exposes only one of them:

- **Watchdog backup (UI, legacy format).** The Watchdog tab creates,
  schedules, lists, downloads and restores backups of FRP tomls, panel
  settings, the peers registry and systemd units, "encrypted with
  OpenSSL AES-256-CBC keyed from your panel password"
  (`app.js:944-948`, create/list/download/restore at `app.js:7773-7801`
  and `app.js:8001-8036`). Restore asks one `entConfirm` and then
  overwrites configs and restarts services (`app.js:8029-8036`); the
  backup key can be revealed and copied after re-entering the panel
  password (`app.js:8019-8028`). Download is a plain GET navigation
  (`app.js:7797`) with no re-auth. All watchdog backup strings in this
  flow are hardcoded English (`app.js:7777`, `app.js:7789-7790`,
  `app.js:8005-8016`).
- **Mesh encrypted backup (API + CLI, no UI).** `POST /api/mesh/backup`
  requires auth + CSRF + panel-password re-auth, a passphrase of at
  least 12 characters, and streams `quantum-panel-backup.qpbak`
  (`backupapi.go:16-49`); denials and downloads are security-audited
  (`backupapi.go:31`, `backupapi.go:49`). The bundle is a tar of a
  consistent SQLite snapshot (`VACUUM INTO`), `panel.json` and
  secret-bearing key files, with a manifest carrying `panel_version`
  and a sha256 per member, encrypted wholesale with scrypt +
  AES-256-GCM (`backup.go:1-15`, `backup.go:46-69`, `backup.go:72-96`,
  `backup.go:216-251`). Restore is CLI-only
  (`quantum-panel restore --in FILE --passphrase-file F [--force]`,
  `backup.go:367-417`): it refuses a running panel without `--force`
  (`backup.go:394`), verifies the GCM tag and every member hash before
  writing (`backup.go:171-204`, `backup.go:420-437`), clamps restored
  modes to 0600/0640 and rejects unsafe member names
  (`backup.go:14-15`, `backup.go:451`). No panel UI calls
  `/api/mesh/backup` (zero references in `app.js`, `meshtabs.js`,
  `index.html`), and there is no restore UI at all.
- **Bundle import (paste, import-and-start).** Spoof and Xray flows
  paste a bundle from the Iran server and import in one step
  (`app.js:6675-6712`, `app.js:6761-6771`, `app.js:7596-7626`). The
  only client validation is non-empty (`app.js:7614`); there is no
  decode preview, no diff against the existing link, and the primary
  action is literally "Import and start" (`app.js:7607`) — applying
  and starting are the same click. Re-importing the same bundle
  updates the link (`app.js:7605`), but the operator learns
  added-vs-updated only after the fact (`app.js:7621`).
- **Billing CSV export (the only data export).** Authenticated
  fetch-blob download named `billing-<month>.csv` with a localized
  success/failure line (`meshtabs.js:3793-3820`). No other section
  exports its data; there is no agents/topologies/tunnels export.
- **Legacy JSON import (backend only).** `agents.json` /
  `topologies.json` import is idempotent upsert and never deletes
  (`internal/store/import.go:3-6`, `internal/store/import.go:49-96`);
  it has no UI, no preview and no operator-visible result.

Cross-cutting: restore/overwrite confirmations run on `entConfirm`,
whose initial focus is the danger button (`app.js:260`) — the standing
P0; no surface offers a dry-run, a contents preview or a diff; raw
backend error text reaches toasts (`app.js:8012`, `app.js:6771`); and
none of these flows uses the approved `state.*` copy (see §4).

## 2. Matrix — 6 surfaces × 8 checks = 48

Checks: **C1** discoverable entry point · **C2** validation before
commit · **C3** preview / dry-run / diff before applying ·
**C4** secrets, redaction and re-auth · **C5** rollback / undo safety ·
**C6** honest progress and result · **C7** single-system copy (SC9) and
FA/EN · **C8** accessibility, RTL, theme, responsive.
`P` pass · `~` partial · `F` fail.

| Surface | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Watchdog backup create/list/download | P | ~ | F | ~ | ~ | ~ | F | ~ |
| Watchdog restore + backup-key reveal | ~ | F | F | ~ | F | ~ | F | ~ |
| Mesh encrypted backup `.qpbak` (API/CLI) | F | ~ | F | P | F | ~ | F | F |
| Bundle import (spoof / Xray paste) | P | F | F | ~ | F | ~ | ~ | ~ |
| Billing CSV export | P | ~ | F | ~ | F | P | P | ~ |
| Legacy JSON import (backend) | F | ~ | F | ~ | ~ | F | F | F |

**Tally: 6 pass / 21 partial / 21 fail of 48.** Preview/dry-run (C3)
fails on all six surfaces; no import or restore can be inspected
before it overwrites or starts something.

## 3. Specification

### 3.1 One backup model, named honestly

- The panel must present **one** backup story. Which system is
  canonical — watchdog OpenSSL bundles or the `.qpbak`
  scrypt/AES-GCM bundle — is a Backend/manager decision (IE1); until it
  lands, the UI must not silently imply the watchdog backup covers the
  mesh database or vice versa. Each backup row states what it
  contains, when it was taken, its size, and which restore path
  consumes it. No new format, extension or retention promise is
  invented by UI; retention wording follows Backend evidence only.
- A backup that cannot be restored from the panel says so at creation
  time, with the exact restore route (CLI command shape, panel must be
  stopped) — never discovered during an incident.

### 3.2 Create / export

- Creating or downloading a secret-bearing backup requires panel
  password re-auth (the `.qpbak` contract, `backupapi.go:29-32`) for
  **both** systems, including watchdog download; a stolen session tab
  must not mint or fetch backups. Denials and downloads stay
  security-audited.
- Passphrase entry (where the format has one) is a real form:
  labelled fields, show/hide, confirm field, the Backend minimum
  (12 characters today) stated before submit, inline field errors,
  and a plain warning that a lost passphrase means an unrestorable
  backup. The passphrase is never stored, logged, echoed in a toast,
  or placed in a URL.
- Before creation, a contents summary lists the member classes
  included (database snapshot, settings, key files) from Backend
  evidence — names and counts, never secret values. After creation,
  the result states file name, size, member count and time; success
  is claimed only after the bytes are written/streamed, and a
  mid-stream failure is reported as failure, not partial success.
- Data exports (CSV today) name the file with scope and period,
  state the row count when Backend provides it, and never include
  secret columns; any future export follows the same rule and is
  added only with a Backend contract, not by scraping the DOM.

### 3.3 Import / restore — validate, preview, then apply

Every import and restore is three explicit steps; no single click both
applies and starts:

1. **Validate.** File/paste is checked before anything changes:
   format/magic, integrity (GCM tag, member sha256), version
   compatibility (`panel_version` vs running panel), size caps, and
   schema errors reported per item. Validation failure changes
   nothing and says what was rejected and why, in mapped copy — raw
   backend text never reaches the operator.
2. **Preview.** A dry-run diff shows exactly what will change:
   added / updated / unchanged / removed counts with item names,
   conflicts (same name, different content), members kept from the
   current system, services that will restart, and downtime
   expectation from Backend evidence. Secrets appear only as
   "present / will be replaced", never as values. Bundle import
   previews the decoded link (endpoints, ports, mode) and whether it
   adds or updates, before "Import" is enabled; starting the link is
   a separate, later action.
3. **Apply.** Danger-tier confirmation per the modal standard:
   initial focus on **Cancel** (the `entConfirm` P0 at `app.js:260`
   blocks every restore confirmation until fixed), the consequence
   named in the body (what is overwritten, what restarts), and
   re-auth for restore. Progress is determinate where Backend reports
   steps; the result lists restored/kept/failed members — a partial
   restore is labelled partial, never "complete".

### 3.4 Rollback and safety net

- Before any restore or import overwrites live state, the panel takes
  or requires a current-state safety backup (or states plainly that
  none exists and what that means). Rollback to the pre-restore state
  is offered from the result screen while Backend semantics support
  it; where rollback is impossible, that is stated **before** apply,
  not after.
- Restore against a running panel follows the CLI contract
  (`backup.go:394`): refuse, or require an explicit force choice with
  the risk named — never a silent overwrite of a live database.
- Idempotent re-import (legacy JSON, bundle update) is labelled as
  upsert: preview shows updates as updates, and "never deletes"
  behaviour is stated where it holds.

### 3.5 Secrets and redaction

- Backup keys and passphrases are shown once, masked by default, with
  copy-to-clipboard as an explicit action and a "store outside this
  server" warning; they are never rendered into lists, logs, toasts,
  audit entries or URLs. Revealing a key requires re-auth every time.
- Exported files and previews redact secret fields server-side; the
  UI never receives a secret value it does not need to display.
- Audit entries record who created/downloaded/restored/imported what
  and when (member counts, file names), never passphrases or contents.

### 3.6 States, copy, accessibility

- Five states per surface (empty backup list, loading, error with
  retry of the failed step only, pending apply, disabled with reason)
  use the single copy system of §4. An empty list is an empty state
  with a create action, not a bare hint line (`app.js:7777`).
- All flows are fully keyboard-operable, focus returns to the opener,
  file inputs have visible labels and accepted-format hints, progress
  and results are announced via live regions, and filenames, hashes
  and Latin technical values render in `<bdi>`/LTR islands inside FA
  RTL. Backup rows wrap without hiding actions at 375px (the current
  wrap at `index.html:828-829` is the floor, not the target).
  `forced-colors` support is required (zero occurrences today).

## 4. Copy — SC9 single system

Manager verdict SC9 (2026-12-28) applies unchanged: the 62 approved
`state.*` keys and exact FA/EN text of
[state-copy-fa-en.md](state-copy-fa-en.md) are the single source for
state text; no parallel system, synonymous key or new hardcoded text
may be created. Implementation wires those same 62 keys into code,
adds `tuNoVitals` with the approved #200 text, and removes the 29
dead keys only after proving no consumption, with tests. The
hardcoded English watchdog backup strings (`app.js:7777-8016`) are
migration targets under this rule, not a precedent. UI/UX owns text
and acceptance; Frontend #1/#2 execute in their own sections.

## 5. Fix queue

| ID | Item | Owner |
|---|---|---|
| IE1 | Decide and publish the canonical backup model (watchdog vs `.qpbak`): contents, key, restore route, retention evidence; UI labels each system honestly until then | Backend + manager verdict, UI/UX text |
| IE2 | Wire the `.qpbak` download into the UI (re-auth + passphrase form per §3.2) or explicitly deprecate the API; no invisible backup path | Frontend #1, Backend contract |
| IE3 | Re-auth on watchdog backup download and restore; audit both | Frontend #1, Backend |
| IE4 | Validate → preview/diff → apply for restore (§3.3), incl. version and integrity results before overwrite | Frontend #1, Backend dry-run |
| IE5 | Bundle import decode preview + add/update diff; separate Import from Start | Frontend #2, Backend decode |
| IE6 | Pre-restore safety backup + rollback offer, or explicit no-rollback warning before apply (§3.4) | Backend semantics, Frontend #1 |
| IE7 | Fix `entConfirm` danger focus (`app.js:260`, P0) — blocks every restore/import confirmation | Frontend #1 |
| IE8 | Migrate watchdog backup strings to the SC9 single copy system; map raw backend errors, never toast them raw | Frontend #1/#2, UI/UX text |
| IE9 | Key/passphrase handling per §3.5: masked once-only reveal, no URL/log/toast leakage, redacted previews/exports | Frontend #1, Backend redaction |
| IE10 | QA evidence pack: restore drill on a stopped panel, wrong-passphrase and corrupt-bundle cases, 375px/RTL/forced-colors checks, screenshots toward 108 | QA, UI/UX acceptance |

## 6. Acceptance

- Matrix re-audit reaches 48/48 pass only with live evidence per
  check; a merged spec or green CI alone closes nothing.
- A restore drill (backup → stop → restore → verify) and a corrupt /
  wrong-passphrase rejection are demonstrated before any restore UI
  is called done.
- Screenshots remain **0/108** until the pinned run executes; no
  visual sign-off is claimed by this document.
