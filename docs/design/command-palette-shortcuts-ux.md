# Command palette and shortcuts UX

Owner: Quantum UI Lead — UI/UX
Status: design specification and live-code audit; no implementation claimed
Baseline: live `dev` `4c782e9` (2026-12-28); open PRs are pending and earn no credit
Screenshots: **0/108 taken; no visual sign-off**

## 1. What ships today

A real command palette already ships; this specification does not propose a
second one. It opens with Ctrl+K / Cmd+K
(`internal/panel/app.js:9512`), lists every visible sidebar destination
plus Refresh, Run diagnostics, Live Activity Stream, Log out, theme,
language, sidebar, table density and accent colour
(`internal/panel/app.js:9440`), filters by tokenised substring score
(`internal/panel/app.js:9459`), and is a modal dialog with a combobox,
listbox, `aria-activedescendant`, arrow-key selection with wrap-around,
Enter to run, Escape and backdrop click to close, and focus trapped and
returned to the opener (`internal/panel/index.html:3517`,
`internal/panel/app.js:9465`, `internal/panel/app.js:9493`,
`internal/panel/app.js:160`).

Scope is the six sections — dashboard, agents, topologies, tunnels, cores
and benchmark — because the palette is global chrome reachable from all
of them. Frontend #1 owns the palette shell, Frontend #2 owns section
command registration in its sections, Backend owns whether an action
exists and its semantics, UI/UX owns presentation, copy and acceptance,
QA verifies. No new backend action, role or threshold is invented here.

## 2. Audit matrix — 6 sections × 8 checks = 48

Checks: (1) discoverable trigger with a visible shortcut hint,
(2) search finds the section's destinations, entities and safe actions in
FA and EN, (3) complete keyboard operation (arrows, Home/End, PageUp/
PageDown, Enter, Escape), (4) danger actions are absent or confirmed with
Cancel focused, (5) focus, combobox/listbox semantics and live feedback
are correct for assistive technology, (6) RTL, theme, forced-colors and
small-viewport behaviour are designed, (7) the shortcut never hijacks
typing, the terminal or another dialog, (8) copy uses the single copy
system and every shortcut is documented in-product.

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Row |
|---|---|---|---|---|---|---|---|---|---|
| Dashboard | fail | partial | partial | partial | partial | partial | fail | partial | 0/6/2 |
| Agents | fail | fail | partial | partial | partial | partial | fail | partial | 0/5/3 |
| Topologies | fail | fail | partial | partial | partial | partial | fail | partial | 0/5/3 |
| Tunnels | fail | fail | partial | partial | partial | partial | fail | partial | 0/5/3 |
| Cores | fail | fail | partial | partial | partial | partial | fail | partial | 0/5/3 |
| Benchmark | fail | fail | partial | partial | partial | partial | fail | partial | 0/5/3 |

**Tally: 0 pass / 31 partial / 17 fail of 48.**

Evidence behind the tally:

- Check 1 fails everywhere: the only visible trigger is deliberately
  hidden — `.topbar #palBtn { display:none !important }`
  (`internal/panel/index.html:1355`) — so the palette is undiscoverable
  unless the user already knows Ctrl+K. `aria-keyshortcuts` occurs zero
  times in the panel, so assistive technology is never told the shortcut
  either. A keyboard-only feature with no visible door is a fail, not a
  delight.
- Check 2 is partial for dashboard, fail elsewhere: destinations are
  indexed by their visible label plus the English tab id
  (`internal/panel/app.js:9444`) and actions by English keywords only
  (`internal/panel/app.js:9448`), so a Persian query matches only the
  localised label, never synonyms. No entity is indexed at all — no
  agent, topology, tunnel, core or benchmark run can be found — which is
  exactly what a user in those five sections searches for. There is no
  recent/frequent ordering; empty-query order is declaration order.
- Check 3 is partial: ArrowUp/ArrowDown wrap and Enter runs
  (`internal/panel/app.js:9504`), but Home, End, PageUp and PageDown do
  nothing, unlike the sidebar tablist which implements all of them
  (`internal/panel/app.js:506`). Tab is trapped between input and the Esc
  button only, which is correct for a combobox but undocumented.
- Check 4 is partial: no destructive section action is in the palette,
  which is the right default, but Log out runs immediately with no
  confirmation (`internal/panel/app.js:9451`, `internal/panel/app.js:4637`)
  and Run diagnostics starts work on Enter. Any future danger command
  would land on `entConfirm`, which focuses the Yes button
  (`internal/panel/app.js:260`) — the known P0 — so danger commands are
  forbidden until that is fixed.
- Check 5 is partial: combobox/listbox/option roles, `aria-selected` and
  `aria-activedescendant` are wired (`internal/panel/app.js:9476`), and
  the empty state is `role="status"` (`internal/panel/app.js:9470`). But
  `aria-expanded` is hardcoded `true`, group headers are
  `role="presentation"` so groups are never announced, the listbox label
  `Results` and the input `aria-label` are hardcoded English
  (`internal/panel/index.html:3519`), and result-count changes are not
  announced.
- Check 6 is partial: layout uses logical properties, the sheet is
  `min(640px, 100%)`, small viewports get safe-area padding and a 16px
  input that prevents iOS zoom (`internal/panel/enterprise.css:371`,
  `internal/panel/enterprise.css:403`), and the footer hints hide on
  touch. But `forced-colors` occurs zero times in the panel CSS, the
  selected row is conveyed by background and inset shadow only
  (`internal/panel/enterprise.css:386`), and the open animation has no
  palette-specific reduced-motion rule.
- Check 7 fails everywhere: the Ctrl+K handler is global with no target
  guard (`internal/panel/app.js:9512`), so it hijacks the key inside text
  fields, textareas and the interactive terminal, where Ctrl+K has its
  own meaning. It correctly refuses to open over an `.ent-modal`
  (`internal/panel/app.js:9495`) but not over every other overlay, and
  there is no documented conflict policy for future shortcuts.
- Check 8 is partial: palette strings exist in EN and FA
  (`internal/panel/app.js:1079`), but they are a parallel `pal_*` set,
  not the single copy system. Per the SC9 verdict, the 62 approved
  `state.*` keys of [state-copy-fa-en.md](state-copy-fa-en.md) are the
  only state-text source; no parallel or synonymous keys and no new
  hardcoded state text may be created, `tuNoVitals` is added with the
  approved text, and the 29 dead keys are removed only after proving no
  consumption, with tests. No in-product shortcut help exists at all.

## 3. Specification

### 3.1 One palette, one visible door

- Restore a visible trigger in the top bar on desktop and in the drawer
  on mobile, labelled Search with the platform shortcut hint (⌘K on
  Apple platforms, Ctrl K elsewhere — the platform detection at
  `internal/panel/app.js:9438` already exists). The trigger carries
  `aria-haspopup="dialog"` and `aria-keyshortcuts="Control+K"` (Meta on
  Apple platforms). Hiding the trigger while keeping the shortcut is
  forbidden.
- The palette remains the single `.ent-modal`-family dialog specified in
  [modal-dialog-standard.md](modal-dialog-standard.md): one overlay, one
  focus trap, focus returns to the opener, Escape closes only the top
  layer. It never opens over another modal, a wizard, or the login
  screen; attempting to open then is a silent no-op, never a stack.

### 3.2 What is searchable

- Three groups, in this order: **Go to** (every destination the user can
  actually open, derived from the one declarative nav list in
  [navigation-shell-standard.md](navigation-shell-standard.md), hidden or
  flag-off destinations excluded), **Actions** (safe, reversible,
  section-registered commands), **Appearance** (theme, language, sidebar,
  density, accent). Group headers are real `role="group"` labels.
- Entities join Go to only when Backend provides a stable identifier and
  a deep link that lands on the entity: agent, topology, tunnel and core
  by name, benchmark by run. Until then the palette must not fake entity
  search over whatever happens to be rendered. Entity results show name,
  section and status text (never colour alone, per
  [status-badge-standard.md](status-badge-standard.md)); stale or partial
  data is labelled with the approved state copy, never presented as live.
- Matching is tokenised, case- and diacritic-insensitive, and bilingual:
  every command registers FA and EN labels plus FA and EN keywords, so
  «تانل», "tunnel" and the tab id all find Tunnels. Ranking: exact label
  prefix, label substring, keyword, then recent use. Recent commands
  (device-local, last five, clearable in Settings) lead the empty-query
  list; nothing about queries leaves the device.
- The empty state uses approved state copy and offers the two nearest
  destinations by edit distance only if that is honest; otherwise it
  says nothing matches and how to close. It never invents a command.

### 3.3 Keyboard contract

- Open: Ctrl+K / Cmd+K. Close: Escape, backdrop, trigger again. Move:
  ArrowDown/ArrowUp with wrap, Home/End to first/last, PageUp/PageDown
  by one visible page. Run: Enter. The selected row is always visible
  (`scrollIntoView` nearest) and conveyed by more than colour: a leading
  marker plus `aria-selected`.
- `aria-expanded` reflects reality, `aria-activedescendant` tracks the
  selection and is removed when there are no results, and a polite live
  region announces "N results" / the empty state using approved copy.
  Input, listbox and option labels are localised; no hardcoded English
  remains in the accessibility tree.
- Shortcuts beyond Ctrl+K are single, documented and remappable-or-off:
  no single-letter shortcut fires while typing in an input, textarea,
  select, contenteditable or the terminal; modifier shortcuts check the
  event target and yield to the terminal and to any open dialog. Every
  shortcut is listed in a Shortcuts help dialog reachable from the
  palette footer and Settings, with `aria-keyshortcuts` on its control.
  Browser-reserved combinations are never claimed.

### 3.4 Danger actions

- The palette runs navigation and safe actions only. Destructive or
  irreversible commands (delete, uninstall, revoke, restart, rotate,
  restore) are never palette commands; at most the palette navigates to
  the surface where the action lives, labelled as navigation.
- Log out and any state-changing action that stays (diagnostics, refresh)
  is labelled with its effect; Log out requires the standard confirmation
  with Cancel focused. This is blocked on the `entConfirm` P0
  (`internal/panel/app.js:260`): until Cancel is the initial focus, no
  confirmation-bearing command may be added.
- A command that is unavailable (flag off, no permission, offline) is
  either absent or shown disabled with the reason in approved copy —
  never present-and-silently-dead, and never leaking a destination the
  user cannot open.

### 3.5 RTL, theme, viewport

- Full RTL mirroring with logical properties; the shortcut hint and any
  Latin technical value sit in `<bdi>`; arrow keys are vertical only, so
  no RTL reversal ambiguity. FA and EN labels never mix direction inside
  one row.
- Both themes from tokens only, no hex in palette CSS; a designed
  `forced-colors` layer (system colours, visible selected outline) and a
  reduced-motion rule that removes the open animation, per
  [accessibility-standard.md](accessibility-standard.md) and
  [motion-standard.md](motion-standard.md).
- At 375px the sheet is full-width with safe-area padding, rows keep a
  44px minimum target, the footer hints hide on touch, and the on-screen
  keyboard never covers the selected row. No horizontal page scroll at
  1440/1024/768/375, per
  [responsive-layout-standard.md](responsive-layout-standard.md).

## 4. Fix queue

| ID | Item | Owner |
|---|---|---|
| CP1 | Restore visible trigger (top bar + drawer) with shortcut hint and `aria-keyshortcuts` | Frontend #1 |
| CP2 | Guard Ctrl+K by event target: never hijack inputs, contenteditable, terminal or open dialogs; document conflict policy | Frontend #1 |
| CP3 | Bilingual FA/EN labels + keywords for every command; diacritic-insensitive matching | Frontend #1, UI/UX copy |
| CP4 | Home/End/PageUp/PageDown, honest `aria-expanded`, group roles, localised AT labels, result-count live region | Frontend #1 |
| CP5 | Log out confirmation with Cancel focused; ban danger commands until `entConfirm` P0 closes | Frontend #1 |
| CP6 | Entity search only on Backend stable id + deep link, with status text and stale labelling | Backend, Frontend #2 |
| CP7 | Recent commands (device-local, clearable) and ranking contract | Frontend #1 |
| CP8 | Forced-colors layer, selected-row non-colour marker, reduced-motion rule, token-only palette CSS | Frontend #1 |
| CP9 | Shortcuts help dialog from palette footer and Settings; `aria-keyshortcuts` everywhere | Frontend #1, UI/UX copy |
| CP10 | Acceptance: keyboard-only run of all six sections, RTL + both themes, 375px, screenshots into the 108 pack | QA, UI/UX |

## 5. Acceptance

- A first-time user finds the palette without being told the shortcut,
  in both languages and both themes.
- Keyboard-only: open, search in FA and EN, Home/End/Page, run, Escape,
  focus returns to the opener — from each of the six sections, with no
  focus loss and no hijack inside a form field or the terminal.
- No danger command exists in the palette; Log out confirms with Cancel
  focused. The `entConfirm` P0 and the `setBtnLoading` shadow P0 remain
  blockers for any wider command set.
- Screenshots: **0/108 taken; no visual sign-off.** Palette shots join
  the pack in [screenshot-execution-pack.md](screenshot-execution-pack.md)
  only when actually taken; this document claims no execution, no
  assistive-technology pass and no compliance.
