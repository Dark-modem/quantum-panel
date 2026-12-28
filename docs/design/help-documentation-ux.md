# Help and documentation UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit. No code change, no implementation
claim, no visual sign-off. Screenshots **0/108**. Evidence read from live
`dev` `4c782e9`; open/pending PRs received no credit.

Related merged standards: [state copy FA/EN](state-copy-fa-en.md),
[empty/error state](empty-error-state-standard.md),
[i18n copy pack](i18n-copy-pack-dashboard.md),
[accessibility](accessibility-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md).

## 1. What ships today (evidence)

Three help dialects ship in parallel, plus hover-only chart tooltips:

1. **Inline help text** — `.ent-help` (`enterprise.css:200`) and `.qs-hint`.
   `index.html` carries 43 `.ent-help` blocks and 104 `qs-hint` uses, but only
   **4 of the 43** `.ent-help` blocks carry `data-i18n`; the rest are
   English-only prose (e.g. `index.html:2041`, `index.html:2052`,
   `index.html:3298`). Persian users get untranslated help at exactly the
   hardest decision points (carriers, WSS, password policy, alerts).
2. **Disclosure help button** — the agents wizard pattern:
   `wizardHelpButton`/`wizardHelpText` (`meshtabs.js:2403-2408`) renders an
   info button with `aria-controls` + `aria-expanded`, toggling a hidden
   paragraph (`meshtabs.js:2637-2645`). This is the strongest pattern in the
   panel: keyboard- and touch-operable, text from `L()` keys. It exists only
   in the agents wizard.
3. **Help modal** — Matrix help (`index.html:3559-3564`, `app.js:1915-1930`):
   a `?` button with `aria-haspopup="dialog"` opens a read-only
   `.ent-modal`. Correctly separate from destructive confirmation, but it is
   a third pattern for the same job, and its copy goes through `tr('', …)`
   phrase lookup rather than keys.
4. **Hover tooltips** — chart/graph hover only (`app.js:3344`,
   `meshtabs.js:1534`, `meshtabs.js:1798`) plus native `title=` attributes
   (14 in `index.html`, ~43 in `app.js`, 32 in `meshtabs.js`). `title=` is
   unreachable by keyboard and touch and unreliable for assistive tech; it
   must never be the only carrier of help.
5. **Empty states** — one shared shell exists (`.ent-empty`,
   `enterprise.css:145`, builders at `app.js:99-110` and
   `meshtabs.js:433`), and many empties teach the next step in prose
   (e.g. `app.js:11072`, `app.js:11232`). But several are title-only with no
   action (`app.js:10017` "No topologies yet", `app.js:13064`
   "No agents enrolled yet"), copy is hardcoded English phrase lookup
   (`tr('', …)`), and **zero** of the 62 approved `state.*` keys from
   [state copy FA/EN](state-copy-fa-en.md) are wired into code.
6. **Documentation links** — none. `index.html` contains no external
   `href="https://…"` at all, so there is no "learn more" path, and also no
   dead-link risk today. Any future docs link needs a real, owned URL;
   this spec invents none.
7. **Programmatic association is rare** — `aria-describedby` appears 4 times
   in `index.html` (login error, three performance hints) and twice in
   `app.js` (field error wiring). Most inline help is visually adjacent but
   not announced with its field.

## 2. One help system, three tiers

Help is chosen by length and criticality, never by section dialect:

| Tier | Use when | Pattern |
|---|---|---|
| T1 inline | ≤2 sentences, needed before acting (format, consequence, prerequisite) | `.ent-help` text under the label/control, wired with `aria-describedby` |
| T2 disclosure | 1 short paragraph, optional depth (why, example, trade-off) | info button + expandable text — the agents-wizard pattern, promoted panel-wide |
| T3 dialog | multi-paragraph concept (Matrix family, carrier choice) | read-only `.ent-modal` help dialog, focus trapped, Esc closes, focus returns to opener |

Rules:

- One component per tier panel-wide. `.qs-hint`, `.mtb-tip-*`, `.mx-help-*`
  and ad-hoc hint classes converge onto the T1/T2/T3 components; no fourth
  dialect.
- **Tooltips are supplementary only.** A tooltip may repeat a label or show
  a chart value; it may never carry instructions, consequences, or the only
  copy of a term definition. Native `title=` is banned as a help carrier.
  Any custom tooltip must be hoverable, dismissible (Esc), and persistent
  while hovered/focused, and reachable by keyboard focus and touch tap.
- Placeholder text is not help. Format hints live in T1 text that stays
  visible while typing.
- Help never restates the label. It answers one of: what format, what
  happens, what is required first, or what the trade-off is.
- Danger consequences are T1 inline, always visible — never behind a
  disclosure, tooltip, or dialog. Confirmation dialogs keep focus on
  Cancel (the standing P0: `entConfirm` focuses the danger action,
  `app.js:260`).

## 3. Empty states teach

Every empty state uses the shared shell with this anatomy:

1. Title — approved `state.*` title key (what is missing).
2. Description — one sentence: why it is empty or what will appear.
3. Primary action — the single next step (Add agent, New tunnel, …),
   verb-first, using the approved action key. Title-only empties are
   non-conformant.
4. Optional T2 "how it works" disclosure when the concept is new
   (topologies, pools, benchmark pairs) — never a fake sample, demo data,
   or zero-filled chart in place of the empty state.

Filtered-empty ("No methods match your search", `app.js:13430`) is a
different state from first-run empty: it offers Clear filters, not Create.
Error empties offer Retry wired to the real loader; a dead Retry is
non-conformant. Loading/pending copy follows the same keys; the standing
P0 (`setBtnLoading` shadowed, `app.js:117` vs `app.js:1542`, dead
`aria-busy`) blocks honest pending help until fixed.

## 4. Copy: one system (SC9)

Manager verdict SC9 (2026-12-28) governs all help and state text:

- The approved `state.*` keys and exact FA/EN text of
  [state copy FA/EN](state-copy-fa-en.md) (62 keys) are the **single
  source** for state text. No parallel system, synonymous key, or new
  hardcoded text may be created.
- Implementation wires those same 62 keys into code, adds `tuNoVitals`
  with the approved text from [i18n copy pack](i18n-copy-pack-dashboard.md)
  (today `meshtabs.js:1756` renders the raw key in both languages), and
  removes the 29 dead keys only after proving no consumption, with tests.
- New help strings (T1/T2/T3) enter through the same keyed dictionary with
  FA and EN together; an English-only help block is a defect, not a
  placeholder. The 39 untranslated `.ent-help` blocks are migrated, not
  copied.
- Raw backend text never reaches the user, including inside help,
  tooltips, and error descriptions.
- UI/UX owns text and acceptance; Frontend #1 and Frontend #2 own
  implementation in their sections.

## 5. Documentation links

- No docs URL is invented by this spec. A "Learn more" link may ship only
  when Backend/DevOps publish a real, maintained destination and QA
  verifies it resolves; until then T3 dialogs carry the full explanation
  in-panel and no link is shown.
- When links exist: link text names the destination topic (never
  "click here"), external links are marked as external, open without
  losing panel state or unsaved input, and the same topic is linked from
  the T2/T3 help that introduces it — one canonical target per topic.
- Version-sensitive help (carrier behaviour, limits) states the panel
  version it describes or is generated from live values; stale numbers in
  help text are defects (cf. hard-coded timings in `index.html:2052`).

## 6. Accessibility, RTL, theme, responsive

- T2 buttons: real `<button>`, accessible name names the topic
  ("Help with …"), `aria-expanded` + `aria-controls`, Esc collapses,
  focus stays on the button.
- T3 dialogs follow the modal standard: labelled by title, focus trap,
  Esc/Close, focus return to opener.
- T1 help is referenced by its control via `aria-describedby`; error text
  replaces or extends that description, never silently drops it.
- Help text meets the same contrast floor as body text in both themes;
  the info icon is never colour-only. Forced-colors keeps icon, border,
  and focus ring visible.
- FA/RTL: help paragraphs mirror, technical values (ports, CIDRs, keys)
  stay LTR inside `<bdi>`, and the info button sits at the inline end.
- Responsive: T1 wraps under the control, T2 expansion pushes content
  (no overlay clipping at 375px), T3 uses the modal widths; help is never
  hidden on small screens to save space.

## 7. Audit matrix — 6 sections × 8 checks = 48

Checks: C1 contextual help at the decision point · C2 one help pattern ·
C3 tooltip/disclosure reachable by keyboard, touch, AT · C4 empty state
teaches with a real action · C5 FA/EN parity of help text · C6 SC9 single
copy system (`state.*` keys wired) · C7 documentation path without dead
links · C8 RTL/theme/responsive help.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| dashboard | partial | partial | partial | partial | partial | fail | fail | partial |
| agents | pass | partial | partial | partial | partial | fail | fail | partial |
| topologies | partial | partial | partial | partial | partial | fail | fail | partial |
| tunnels | pass | partial | partial | partial | partial | fail | fail | partial |
| cores | partial | partial | fail | partial | partial | fail | fail | partial |
| benchmark | partial | partial | partial | partial | partial | fail | fail | partial |

**Tally: 2 pass / 33 partial / 13 fail of 48.**

Reading: help content exists and is often good (tunnels inline help,
agents wizard disclosure), but it ships in three dialects, is mostly
English-only, title/hover-only in places, and disconnected from the
approved copy system — C6 and C7 fail in all six sections. No section is
conformant today.

## 8. Fix queue

| ID | Item | Owner |
|---|---|---|
| HD1 | Promote T1/T2/T3 help components panel-wide; retire `.qs-hint`/`.mtb-tip-*`/`.mx-help-*` dialects | Frontend #1 |
| HD2 | Wire 62 `state.*` keys + `tuNoVitals`; remove 29 dead keys after proof + tests (SC9) | Frontend #1/#2, UI/UX text |
| HD3 | Translate/migrate 39 English-only `.ent-help` blocks to keyed FA/EN | Frontend #2, UI/UX text |
| HD4 | `aria-describedby` for every T1 help + field pairing; error text extends, never drops | Frontend #1 |
| HD5 | Remove `title=` as help carrier; chart tooltips keyboard/touch reachable, Esc-dismissible | Frontend #1/#2 |
| HD6 | Title-only empties gain description + primary action; filtered-empty offers Clear filters | Frontend #2 |
| HD7 | P0 gates: `entConfirm` focus on Cancel (`app.js:260`); un-shadow `setBtnLoading`, restore `aria-busy` | Frontend #1 |
| HD8 | Publish/own real docs destination or keep in-panel T3 only; no invented URL | Backend/DevOps |
| HD9 | Forced-colors + 375px + RTL pass for T1/T2/T3 with evidence | QA |
| HD10 | Screenshot pack execution for help/empty states (part of 108; currently 0/108) | QA/DevOps |

## 9. Acceptance

- Matrix re-audit: 48/48 pass requires shipped code evidence per check;
  green CI alone is not acceptance.
- Zero English-only help blocks; zero raw-key renders (`tuNoVitals`
  class); zero `title=`-only help; zero title-only empty states.
- Keyboard-only and touch-only completion of every T2/T3 help path;
  screen-reader name/expanded/description verified by QA execution, not
  claimed here.
- Screenshots remain **0/108** until the pinned run executes; no visual
  sign-off is claimed by this document.
