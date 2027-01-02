# Settings and preferences UX

Owner: Quantum UI Lead — UI/UX
Status: design specification and live-code audit; no implementation claimed
Baseline: live `dev` `4c782e9` (2026-12-28); open PRs are pending and earn no credit
Screenshots: **0/108 taken; no visual sign-off**

## 1. Scope: two kinds of setting, never blurred

This specification covers theme, language/direction, density, accent and
other appearance preferences, unsaved-changes behaviour, save feedback, and
the danger zone, across the six sections — dashboard, agents, topologies,
tunnels, cores and benchmark — plus the Settings surface itself
(`internal/panel/index.html:3293`).

The panel ships two different kinds of setting and the UI must always say
which one the user is touching:

- **Device preferences** live in `localStorage` and affect only this
  browser: theme `gre_theme` (`internal/panel/app.js:566`), language
  `quantum_lang` (`internal/panel/app.js:1317`), table density
  `quantum_dens` (`internal/panel/app.js:9409`), accent `quantum_accent`
  (`internal/panel/app.js:9072`), sidebar `quantum_sb`
  (`internal/panel/app.js:9395`). Legacy pre-rebrand keys are read as a
  fallback and writes use the new key only (`internal/panel/app.js:556`).
- **Server settings** are saved through the API and affect everyone:
  panel access (`internal/panel/index.html:3342`), session idle timeout
  (`internal/panel/index.html:3350`), alerts, metrics token, 2FA, terminal
  and TLS cards in the same Settings surface.

Rule: every control is labelled, in copy, as *this device* or *the panel*;
a device preference never shows a Save button, and a server setting never
applies silently on toggle. No new preference, role or server field is
invented here; Backend owns what server settings exist and their semantics,
Frontend #1/#2 own implementation in their sections, UI/UX owns
presentation and acceptance, QA verifies.

## 2. Audit matrix — 6 sections × 8 checks = 48

Checks: (1) theme applies everywhere, follows system until chosen, and
persists, (2) language switch sets `lang`/`dir` and preserves context,
(3) density applies beyond one table token, (4) accent/preference scope is
explicit and contrast-safe, (5) unsaved changes are marked and guarded,
(6) save success/failure feedback uses approved copy, (7) danger actions
are separated and confirmation focuses Cancel, (8) keyboard/AT operation
and reset-to-default exist.

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Row |
|---|---|---|---|---|---|---|---|---|---|
| Dashboard | partial | partial | partial | partial | fail | partial | partial | partial | 0/7/1 |
| Agents | partial | partial | partial | partial | fail | partial | fail | partial | 0/6/2 |
| Topologies | partial | partial | fail | partial | fail | partial | fail | partial | 0/5/3 |
| Tunnels | partial | partial | partial | partial | fail | partial | fail | partial | 0/6/2 |
| Cores | partial | partial | partial | partial | fail | partial | fail | partial | 0/6/2 |
| Benchmark | partial | partial | partial | partial | fail | partial | partial | partial | 0/7/1 |

**Tally: 0 pass / 37 partial / 11 fail of 48.**

Evidence behind the tally:

- Check 1 is partial everywhere: `setTheme` sets `data-t` on `html` and
  `body`, persists, follows `prefers-color-scheme` live until the user
  picks, and repaints canvas charts (`internal/panel/app.js:565`,
  `internal/panel/app.js:579`). It is not a pass because the toggle label
  and `aria-label` are hardcoded English (`Switch to … theme`,
  `internal/panel/app.js:571`), there is no explicit *System* choice to
  return to after picking, and `forced-colors` occurs zero times in the
  panel CSS, so a forced-colors user gets no designed theme at all.
- Check 2 is partial: boot sets `dir=rtl`/`lang=fa` before first paint so
  RTL never flashes LTR (`internal/panel/index.html:46`,
  `internal/panel/app.js:1323`), but switching language reloads the page
  (`internal/panel/app.js:1318`), discarding any unsaved form state with
  no warning, and the choice is device-only without saying so.
- Check 3 is partial, fail for topologies: density is one token override,
  `html[data-dens="compact"] { --ent-tbl-py: var(--sp-1) }`
  (`internal/panel/tokens.css:484`), driven by an `aria-pressed` segmented
  control (`internal/panel/index.html:3379`, `internal/panel/app.js:9403`).
  Cards, forms, graph and navigation do not change density; the control
  honestly says *Table density*, so the gap is scope, not labelling.
- Check 4 is partial: seven accent presets ship as a real radiogroup with
  arrow-key handling that respects RTL (`internal/panel/app.js:9065`,
  `internal/panel/app.js:9085`), but no copy states the choice is
  device-only, and the light-theme orange preset text is a known contrast
  violation (4.29:1), so *contrast-checked* in the hint
  (`internal/panel/index.html:3376`) overclaims.
- Check 5 fails everywhere: the only dirty tracking in the panel is the
  performance form's *Unsaved changes* badge (`internal/panel/index.html:2669`,
  `internal/panel/app.js:5798`). `beforeunload` occurs zero times; tab
  switches, language reload and logout discard edits in every other form,
  including server settings, silently.
- Check 6 is partial: saves disable their button and show progress text
  (e.g. `internal/panel/app.js:5556`), but feedback copy is ad-hoc per
  card, raw Backend text can still reach the user, and none of it uses the
  single copy system (SC9: the 62 approved `state.*` keys of
  [state-copy-fa-en.md](state-copy-fa-en.md) are the only state-text
  source; no parallel or synonymous keys, no new hardcoded state text).
- Check 7 fails where danger actions exist: `entConfirm` focuses the Yes
  button (`internal/panel/app.js:260`), the known P0, and danger actions
  sit inside ordinary cards — Remove Domain beside Get Certificate
  (`internal/panel/index.html:3403`), Disable metrics, Disable 2FA — with
  no separated danger zone. Dashboard/benchmark are partial only because
  they expose fewer danger actions.
- Check 8 is partial: accent radiogroup and density `aria-pressed` are
  real, but there is no reset-to-default for any preference, no way back
  to *follow system* theme, and storage-blocked failure (private mode) is
  swallowed silently in every preference write.

## 3. Theme, language, density, accent — the preference contract

- **Theme** is a three-way choice: *System / Light / Dark*. *System* is
  the default, follows `prefers-color-scheme` live, and remains selectable
  after a manual pick; choosing it clears `gre_theme` rather than storing
  a third value the boot script must special-case. The toggle button is a
  shortcut for Light/Dark only and its label/aria-label come from the
  approved copy system in both languages. Canvas surfaces repaint on
  change, as they already do. A `forced-colors` layer maps surfaces,
  borders and focus to system colours; until it exists, no forced-colors
  support is claimed. See
  [six-section-rtl-theme-review.md](six-section-rtl-theme-review.md) and
  [accessibility-standard.md](accessibility-standard.md).
- **Language** offers exactly the shipped pair, English and Persian, sets
  `lang` and `dir` together, and keeps technical values (IPs, ports, IDs)
  in `<bdi>` Latin runs per the Q4 verdict. If a reload remains the
  mechanism, switching with unsaved changes first asks through the
  unsaved-changes guard (§4); the control states the choice applies to
  this device. No language is added without full copy coverage.
- **Density** either stays honestly scoped as *Table density* or grows
  into a real density scale over the spacing tokens of
  [typography-spacing-standard.md](typography-spacing-standard.md) —
  comfortable/compact over `--sp-*` and row/control heights — applied to
  tables, cards and forms in all six sections. A half-applied density
  that changes one padding token is not labelled as a panel-wide
  preference. Compact never drops a touch target below the accessibility
  floor and never hides data.
- **Accent** keeps the sky-blue default (hue 202) and only presets whose
  text pairs pass 4.5:1 in both themes; the orange preset is fixed or
  removed, and the *contrast-checked* hint is true or deleted. The
  radiogroup keeps roving focus and RTL-aware arrows; the selected preset
  is announced, not colour-only.
- **Persistence honesty:** when storage is blocked, the preference still
  applies for the session and a single non-blocking notice says it will
  not be remembered on this device. Silent swallow is removed. Legacy-key
  fallback stays read-only and is deleted only after proof of no
  consumption, with tests, mirroring the SC9 dead-key rule.
- **Reset:** one *Reset appearance on this device* action clears theme,
  language, density, accent and sidebar keys and returns to system
  defaults. It touches no server setting and needs no danger
  confirmation, but it does announce what it reset.

## 4. Unsaved changes and save behaviour

- Every server-settings form and every section form tracks dirty state
  against its loaded values, generalising the performance form's existing
  pattern. Dirty is shown as text plus shape (badge), never colour alone,
  and the Save button's enabled state follows dirty + valid, per
  [form-validation-standard.md](form-validation-standard.md).
- Leaving with unsaved changes — tab switch, language switch, logout,
  page unload — asks once: *Discard unsaved changes?* with focus on the
  safe choice. `beforeunload` covers unload only; in-panel navigation
  uses the same dialog, never the browser prompt. Device preferences are
  instant-apply and never enter this guard.
- Save is explicit for server settings: button shows busy state
  (`aria-busy`, disabled, spinner per the loading standard), success is
  confirmed in approved copy naming what changed and any consequence
  (e.g. panel restart for access changes, already hinted at
  `internal/panel/index.html:3341`), and failure keeps the user's edits,
  shows the mapped `state.*` message — never raw Backend text — and
  offers retry of the same save. Partial success (some fields saved) is
  stated as partial, with the unsaved remainder still marked dirty.
- Optimistic apply is forbidden for server settings that restart or
  re-address the panel; the UI shows the old value until the Backend
  confirms, then the new value with its consequence.

## 5. Danger zone

- Destructive or hard-to-reverse actions — remove domain/certificate,
  disable 2FA, rotate/disable metrics token, kill terminal session,
  uninstall a non-ctunnel core (D11), delete tunnel/agent — live in a
  visually separated danger zone at the end of their card or section,
  with a heading, a one-line consequence, and a danger-styled button that
  is never the primary action of the card.
- Confirmation follows [modal-dialog-standard.md](modal-dialog-standard.md):
  single `.ent-modal`, consequence named in approved copy, **focus on
  Cancel** (fixing the `entConfirm` P0 at `internal/panel/app.js:260`),
  Escape cancels, and typed confirmation only where Backend semantics
  make the action irreversible. Where a real undo/rollback exists it is
  offered after the fact; where it does not, none is implied (D9/D11).
- Danger copy states scope exactly: what stops, what keeps running
  (tunnels keep running during panel restart is the model), and what
  cannot be recovered. No danger action is reachable by a single
  accidental Enter from a focused form field.

## 6. Fix queue

| ID | Item | Owner |
|---|---|---|
| SP1 | Theme three-way System/Light/Dark, clearable to system, localised toggle copy | Frontend #1, UI/UX copy |
| SP2 | `forced-colors` layer for surfaces, borders, focus; QA evidence before any claim | Frontend #1, QA |
| SP3 | Language switch through unsaved-changes guard; device-scope label; `<bdi>` technical values | Frontend #1/#2 |
| SP4 | Density: honest table-only scope or full spacing-token scale, all six sections | Frontend #1, UI/UX acceptance |
| SP5 | Accent orange contrast fix or removal; device-scope copy; true-or-deleted hint | Frontend #1, UI/UX |
| SP6 | General dirty tracking + unsaved-changes guard (tab, language, logout, unload) | Frontend #1/#2 |
| SP7 | Save feedback on SC9 copy: 62 `state.*` keys wired, no raw Backend text, partial stated | Frontend #1/#2, UI/UX text |
| SP8 | Danger zone separation + Cancel focus (entConfirm P0) in Settings and sections | Frontend #1/#2 |
| SP9 | Reset appearance on this device; storage-blocked notice instead of silent swallow | Frontend #1 |
| SP10 | Acceptance: keyboard/AT pass, RTL/theme matrix re-run, screenshots into the 108 pack | QA, UI/UX |

## 7. Acceptance

- Matrix re-audit reaches 48/48 only on live merged code; pending PRs
  earn no credit. Screenshots remain **0/108** until the pinned run
  executes; no visual sign-off, device, AT or compliance claim is made
  here. Feedback presentation follows
  [feedback-toast-standard.md](feedback-toast-standard.md) and
  [empty-error-state-standard.md](empty-error-state-standard.md).
- Quality first, speed second; all 10 team rules stand. This document is
  a specification and audit, not an implementation.
