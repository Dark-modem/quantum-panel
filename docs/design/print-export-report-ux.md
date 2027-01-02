# Print and export report UX

**Owner:** Quantum UI Lead — UI/UX
**Status:** specification and live-code audit; no implementation, device, assistive-technology, printer, or visual sign-off claim
**Evidence base:** merged `dev` `4c782e9`; open pull requests receive no credit
**Screenshots:** 0/108 taken

## 1. Scope and model

Printing and exporting are how panel data leaves the panel: onto paper, into
a PDF a colleague files, into a spreadsheet that gets forwarded, or into a
support chat. Everything that leaves must therefore carry its own context —
what it is, which window and filters produced it, when it was generated,
whether the numbers are complete, and nothing secret. A printout is a
**report**, not a screenshot of the screen: chrome, controls, and live
affordances come off; titles, provenance, and data stay.

This specification covers browser print (including print-to-PDF, which is
the only PDF route specified here — no server-side PDF renderer is invented
or promised), CSV export, and copyable plain-text reports, for the six
sections: dashboard, agents, topologies, tunnels, cores, and benchmark.
Backend owns report semantics, data quality, redaction, and every exported
field; Frontend #1 owns the print stylesheet and export chrome; Frontend #2
owns section adoption; UI/UX owns wording and acceptance; QA verifies on
real print preview and spreadsheet opens, and invents no field, format, or
retention rule.

## 2. Live evidence

What already ships and must be preserved:

- Exactly one print rule exists in the whole panel:
  `@media print { .side, .topbar button, #toasts { display: none } }`
  (`internal/panel/quantum-mesh.css:306`). There is no `@page`, no
  `page-break`/`break-inside`, no `print-color-adjust`, and no
  `window.print` call or Print button anywhere in `index.html`, `app.js`,
  or `meshtabs.js` — printing is undiscoverable and unstyled beyond that
  one line.
- The only CSV export is billing: an authenticated fetch-blob download
  (`internal/panel/meshtabs.js:3793`) of
  `api/ui/reports/billing?month=&format=csv`, rendered server-side
  (`internal/panel/billing_report.go:118`). It is formula-injection-safe —
  cells starting with `=`, `+`, `-`, `@`, tab, or CR get an apostrophe
  guard inside any quoting (`internal/panel/billing_report.go:91`) — and it
  carries provenance comment rows: window in Jalali dates with unix bounds,
  "ALL bytes are REAL bytes; no coefficient is ever applied", and the
  data-quality warning that `gaps>0` or `agents_offline>0` means a row may
  be incomplete (`internal/panel/billing_report.go:120`). Per-row quality
  columns (`gaps`, `longest_gap_s`, `unknown_counters`, `agents_offline`)
  ship in all three sections. This is the model every other export follows.
- The only copyable report is the Doctor plain-text report: English by
  design for support chats, with timestamp, score, per-tunnel verdicts,
  findings, and last error (`internal/panel/app.js:8455`,
  `internal/panel/app.js:8902`).
- Server-side secret redaction exists for logs and audit lines
  (`internal/panel/logredact.go:17`, `internal/panel/audit.go:117`):
  bearer tokens and `token|password|secret` assignments are masked before
  they leave the host through the API.

Gaps that block acceptance:

- **Dark paper.** Theme defaults to dark unless the OS prefers light
  (`internal/panel/index.html:32`), and no print rule remaps tokens, so a
  default print is light text on dark surfaces that most browsers drop or
  render as ink-heavy blocks. Status badges are soft tinted fills
  (`internal/panel/base.css:20`) whose meaning is colour-first on paper,
  and `forced-colors` occurs zero times in the audited panel files.
- **Clipped data.** Scroll regions print only their visible slice: table
  wrappers, log panes, and topology scroll areas use `overflow: auto`
  (`internal/panel/enterprise.css:1381`, `internal/panel/enterprise.css:2586`)
  and nothing expands them for print. Ellipsised names
  (`internal/panel/enterprise.css:683`) print truncated with no full-value
  fallback. Repeated table headers, row break control, and page numbers do
  not exist.
- **Secrets print verbatim.** Password inputs are masked by the browser,
  but revealed bundles, backup keys, and config JSON in text areas and
  `.jsonpre` blocks (`internal/panel/quantum-mesh.css:299`) are plain text
  and print exactly as shown. There is no print redaction contract and no
  warning before printing a surface that holds a secret.
- **CSV details.** The billing CSV has no UTF-8 BOM, so Persian names open
  garbled in Excel; line endings are LF only; headers are English machine
  keys with no localized label row; there is no generated-at timestamp or
  row count; and the filename the UI saves (`billing-1405-08.csv`,
  `internal/panel/meshtabs.js:3809`) disagrees with the server's
  `Content-Disposition` name (`billing-14050801.csv`,
  `internal/panel/billing_report.go:294`). Download success/failure is a
  muted inline span, not the shared feedback system
  (`internal/panel/meshtabs.js:3780`).
- **No export parity.** Dashboard, agents, topologies, tunnels, cores, and
  benchmark have no CSV or report export at all; the six sections cannot
  produce the artefact billing already proves is wanted. Filters, search,
  and sort state that shape a screen table are recorded nowhere when data
  does leave.
- **Copy system.** Zero of the 62 approved `state.*` keys are wired into
  code and `tuNoVitals` still renders as a raw key
  (`internal/panel/meshtabs.js:1756`), so exported empty/error/stale text
  cannot yet come from the single source the SC9 verdict requires (§7).

## 3. Print contract

- Every section gets a visible **Print / PDF** action in its toolbar that
  calls `window.print()`; Ctrl/Cmd+P produces the identical result. The
  action is a normal button with an accessible name in both languages, not
  a keyboard-only secret.
- One shared print stylesheet, owned by Frontend #1, in the token layer —
  not per-section copies. It must:
  - declare `@page` with margins and a footer carrying report title, page
    counter, and generated-at timestamp; A4 portrait is the default,
    landscape only where a section's table genuinely needs it (tunnels,
    benchmark), stated per section, never guessed per print;
  - hide all chrome: sidebar, topbar, toolbars, buttons, inputs, toasts,
    modals, palette, drawers, skeletons, and live-stream affordances —
    extending, not replacing, the existing rule at
    `internal/panel/quantum-mesh.css:306`;
  - expand every scroll region (`overflow: visible`, `max-height: none`)
    so no row, log line, or graph node is silently clipped, and un-truncate
    ellipsised values or append the full value;
  - repeat `thead` on every page, keep rows and cards unbroken
    (`break-inside: avoid` on rows/cards, `break-after: avoid` on
    headings), and never split a KPI value from its label;
  - print only the active section, never the whole tab set.
- **Paper theme:** print always renders the light token set regardless of
  screen theme, with backgrounds off except where a fill carries meaning
  (then `print-color-adjust: exact` on that element only). Text meets the
  same ≥4.5:1 pairs as screen; status is never colour-only — badge text
  and shape print with it, and the sheet stays legible in grayscale and
  `forced-colors`.
- **Charts and graph:** SVG charts print as vector with axis labels, units,
  legend, and window; canvas or hover-only values get a printed data table
  or summary line with the same numbers — a chart whose values exist only
  in a tooltip does not print as a picture of nothing. Topology prints the
  graph plus its node/link list; a graph too large for one page paginates
  with the list as the complete record, never a shrunk illegible map.
- Links print their destination only where the destination is the content
  (documentation, endpoints); in-panel navigation links print as plain text.

## 4. Report provenance

Every printed, PDF, CSV, and copied report opens with the same header
block, in the report's language:

- report title and section; panel/host identity as already shown on screen;
- the exact window (start and end, with timezone Asia/Tehran stated) and
  every active filter, search term, and sort that shaped the rows;
- generated-at timestamp; data-as-of timestamp when it differs (stale data
  is labelled stale with its age source, per D3/D12 — no threshold is
  invented here, Backend/QA evidence owns the limit);
- completeness: row count, and data-quality flags in the billing model —
  gaps, offline agents, unknown counters — stated in words, not only as
  codes. Incomplete numbers are never printed as if complete, and absent
  data prints as the approved no-data text, never as zero.
- Units on every figure (bytes vs bits, per-second rates per Q5), real
  values with no coefficient applied unless the coefficient itself is a
  labelled column, exactly as billing already states.

## 5. CSV contract

- CSV is the machine format: raw numeric values (no thousands separators,
  no localized digits, no unit suffixes in cells), stable English machine
  headers that never change spelling between releases, one header row per
  section, and the provenance block as `#` comment rows exactly as billing
  ships today (`internal/panel/billing_report.go:120`). A localized label
  row may follow the machine header; it never replaces it.
- Encoding is UTF-8 **with BOM** so Persian names open correctly in Excel,
  CRLF line endings, RFC 4180 quoting, and the existing formula-injection
  guard preserved for every cell (`internal/panel/billing_report.go:91`) —
  names are user input and a leading `=` must never become a formula in a
  forwarded spreadsheet.
- Filename is one name from one owner: `quantum-<section>-<window>.csv`
  with the window in the same calendar the UI showed, identical between
  the UI download attribute and the server `Content-Disposition`.
- Export respects the current filters and says so in the provenance block;
  "export all" is a separate explicit choice, never a silent widening.
  Empty result exports a valid file with header, provenance, and zero rows
  plus the approved empty text as a comment — not an error, not a blank
  download.
- Download feedback uses the shared feedback system: progress for large
  exports, success naming the file and row count, failure with retry and
  no raw Backend text. The muted inline span
  (`internal/panel/meshtabs.js:3780`) is retired.
- Each of the six sections gains CSV parity with billing, in queue order
  (§8); which fields each section exports is Backend-owned semantics —
  UI/UX does not invent a column. JSON export, where Backend already
  serves it (billing CLI/API), follows the same provenance and redaction
  rules; no new format (XLSX, server PDF) is promised without a manager
  verdict and Backend evidence.

## 6. Redaction and safety

- Nothing secret leaves in a report: passwords, tokens, bundles, backup
  keys, private keys, and session material are never printed, exported, or
  copied — not masked-with-asterisks that reveal length, simply absent,
  replaced where structure requires by the approved redacted label.
  Revealed-on-screen secrets are excluded by the print stylesheet and by
  export field selection alike; "it was visible, so it prints" is
  explicitly not the rule.
- Free-text fields (names, reasons, findings, log excerpts, Doctor notes)
  pass the same server redaction as logs
  (`internal/panel/logredact.go:17`) before export; the Doctor report's
  findings and last-error detail (`internal/panel/app.js:8471`) are in
  scope. Client-side-only redaction is not accepted as the guarantee.
- Printing or exporting from a surface that currently displays a secret
  warns first, in approved copy, that the secret is excluded — it never
  silently includes or silently drops without telling the operator.
- Export actions are audited like other mutations where Backend audit
  exists, recording section, window, row count, and actor — never the
  exported content itself. Whether an export needs re-authentication is a
  Backend/manager decision (PE2); the UI invents no gate and removes none.
- The known P0s gate this work: `entConfirm` focuses the danger button
  (`internal/panel/app.js:260`), so any export confirmation opens armed on
  the affirmative; and the shadowed `setBtnLoading`
  (`internal/panel/app.js:117` vs `internal/panel/app.js:1542`) leaves
  `aria-busy` dead on the download button. Both are Frontend #1 fixes
  before export confirmations ship.

## 7. Language, RTL, and copy

- A report is generated in the operator's current language and direction:
  FA reports are RTL with Jalali dates, EN reports LTR with Gregorian
  dates, timezone always stated (Q4). Technical values — IDs, IPs, engine
  names, hashes — stay LTR inside `<bdi>` isolation in both, in print and
  in CSV comment rows alike.
- CSV machine headers and raw values never localize (§5); only the
  provenance comments and optional label row follow the report language,
  so a FA and an EN export of the same window diff cleanly in the data.
- All state text in reports — empty, error, stale, partial, redacted,
  incomplete — comes from the single copy system of the SC9 verdict: the
  62 approved `state.*` keys and exact FA/EN text of
  [state-copy-fa-en.md](state-copy-fa-en.md) are the sole source; no
  parallel system, synonymous key, or new hardcoded text is created.
  Implementation wires those 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and #2 execute their own sections;
  UI/UX owns text and acceptance. The Doctor report's deliberate
  English-only rule (`internal/panel/app.js:8455`) is the one stated
  exception, labelled as such in the UI before copying.
- Numbers in print follow the screen's tabular figures; a printed total
  always equals the sum of its printed rows or states why it does not
  (rounding, quality gaps) — reports never contradict themselves.

## 8. Audit matrix and fix queue

Checks: C1 discoverable print/export entry · C2 print layout (chrome off,
scroll expanded, page breaks, repeated headers) · C3 paper theme and
grayscale/forced-colors legibility · C4 provenance and completeness
(window, filters, generated-at, quality) · C5 CSV parity and formula
safety · C6 redaction of secrets · C7 RTL/FA-EN, dates, numerals ·
C8 single copy system (SC9) and five states in the artefact.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Dashboard | fail | partial | fail | partial | fail | partial | partial | fail |
| Agents | fail | partial | fail | fail | fail | fail | partial | fail |
| Topologies | fail | partial | fail | fail | fail | partial | partial | fail |
| Tunnels | fail | partial | fail | partial | fail | fail | partial | fail |
| Cores | fail | partial | fail | fail | fail | partial | partial | fail |
| Benchmark | fail | partial | fail | partial | fail | partial | partial | fail |

Matrix 6 sections × 8 checks = 48: **0 pass / 19 partial / 29 fail**.
C2 partial everywhere is the single existing print rule
(`internal/panel/quantum-mesh.css:306`); C7 partial is the working RTL
shell with no print/CSV direction contract; C1, C3, C5, and C8 fail on
every section. Billing CSV and the Doctor report sit outside the six
sections and are the positive models in §2, not credit for any row above.
Screenshots remain 0/108 and no print, PDF, or spreadsheet execution is
claimed by this audit.

| ID | Item | Owner |
|---|---|---|
| PE1 | Backend evidence: exportable fields per section, audit-of-export, generated-at/data-as-of source; no invented column or format | Backend |
| PE2 | Manager/Backend verdict: re-auth gate for export, server PDF or XLSX ever, report retention | Manager, Backend |
| PE3 | Shared print stylesheet: `@page`, chrome off, scroll expansion, thead repeat, break control, light paper tokens, grayscale status | Frontend #1 |
| PE4 | Print / PDF action per section toolbar, identical Ctrl/Cmd+P result, active section only | Frontend #1, #2 |
| PE5 | Provenance header block (window, filters, generated-at, quality, units) for print, CSV, and copied reports | Frontend #1, Backend |
| PE6 | CSV parity for the six sections on the billing model; BOM, CRLF, formula guard, one filename owner, empty-export file | Backend, Frontend #2 |
| PE7 | Redaction: secrets excluded from print/export/copy, free-text server redaction, secret-surface warning | Backend, Frontend #1 |
| PE8 | Chart/graph print: vector SVG, units and legend, data-table alternative, topology list as complete record | Frontend #1, #2 |
| PE9 | RTL/FA-EN report generation, Jalali/Gregorian per Q4, `<bdi>` technical values, SC9 copy wiring incl. `tuNoVitals` | Frontend #1, #2; UI/UX text |
| PE10 | P0 gates (`entConfirm` danger focus, `setBtnLoading` shadow) plus QA print-preview, PDF, Excel/LibreOffice CSV, grayscale, and RTL evidence | Frontend #1, QA |

Related standards: [table-standard.md](table-standard.md),
[chart-graph-standard.md](chart-graph-standard.md),
[accessibility-standard.md](accessibility-standard.md),
[state-copy-fa-en.md](state-copy-fa-en.md). Acceptance is PE1–PE10 with
real print-preview and spreadsheet evidence per section and language;
until then print and export remain specified, not signed off.
