# Phase 1 — P2 design decisions

Final UI/UX decisions for every P2 gap in
[dashboard-gap-review.md](./dashboard-gap-review.md) (G15–G18) and
[sections-gap-review.md](./sections-gap-review.md) (A4, U4, C4, B4):
8 decisions. P0 and P1 decisions are separate
([phase1-p0-decisions.md](./phase1-p0-decisions.md),
[phase1-p1-decisions.md](./phase1-p1-decisions.md)) and are not
repeated here. Criteria references are to
[phase1-acceptance.md](./phase1-acceptance.md) §2 (component matrix),
§3 (dashboard), §4 (five sections). Each decision is final:
**Decision** (chosen option, exact values), **Change**
(implementation owner work), **Test** (acceptance).

## Dashboard (G15–G18)

### G15 — Modal dimensions and close button

- **Decision:** §2.4 exactly, no drift. Width 520px (640px
  wizard/multi-field modifier), radius `--r-lg`, max-height
  `calc(100dvh - 2*--sp-4)`; header and footer fixed, body alone
  scrolls; header/footer padding `--sp-4`, body padding `--sp-4`,
  body gap `--sp-3`. Close is a plain icon-button: 32px box fine
  pointer / 44px coarse, transparent bg, `--mu` icon, hover bg
  `--s3`, no accent tint, no glow shadow, `aria-label` in the
  active language. Existing focus trap, Escape, and focus restore
  stay unchanged.
- **Change:** Frontend #1 replaces `88dvh` whole-modal scroll and
  `14px 16px`/12px literals in the modal CSS with the values
  above; deletes close-button tint/glow rules.
- **Test:** 375px modal screenshot shows fixed header/footer with
  body scroll; keyboard test: Esc closes, Tab traps, focus
  returns to the opener; computed close-button shadow is `none`.

### G16 — KPI card hover and icon chips

- **Decision:** non-interactive KPI cards never react: no hover
  border, no icon/chip animation, no pointer cursor. The one
  interactive card (agents) is a single focusable element
  (link/button semantics) with an accessible name; hover and
  focus-visible show border `--ac-b30`, nothing else moves.
  Icon chip is one size everywhere: 18px chip, 14px icon,
  `--s2` bg, radius `--r-sm`; no per-card 36–54px variants.
- **Change:** Frontend #1 scopes hover rules to the interactive
  card class only, removes KPI icon/chip hover animations, and
  unifies chip markup/size to 18px.
- **Test:** hover screenshots of a static card (no change) and
  the agents card (border only); keyboard Tab reaches the agents
  card once with visible focus; grep finds no chip size above
  18px in dashboard render code.

### G17 — Chart x-axis labels per range

- **Decision:** labels follow the range. 1H/6H/24H: `HH:MM`.
  7D: weekday short + day (`Mon 12` / FA localized equivalent).
  30D: day + month short (`12 Dec` / FA localized). Tooltip
  always shows full date + time. Axis text stays 12px `--mu`;
  at 375px labels thin out (every other tick) instead of
  shrinking below 12px or rotating.
- **Change:** Frontend #1 formats x labels and tooltip from the
  active range and language; no time-only format for 7D/30D.
- **Test:** 7D and 30D screenshots in FA and EN show date
  labels; 375px screenshot has no overlapping or rotated labels;
  tooltip screenshot shows date + time.

### G18 — Legend/filter touch targets

- **Decision:** hit areas are explicit, not inherited from the
  global coarse rule. Legend toggle and range buttons: min-height
  32px fine pointer, 44px coarse pointer, min-width 44px coarse;
  visual chip/dot size unchanged (padding grows, glyph does
  not). Fine-pointer icon buttons stay 32px. The global
  `min-width:44px` on every button is removed once components
  carry their own coarse rules.
- **Change:** Frontend #1 adds coarse-pointer min sizes to
  legend/range controls (after the G12 shared filter pattern),
  then deletes the global button min-width rule.
- **Test:** coarse-pointer emulation tap-target audit: every
  legend/range target ≥44px both axes; fine-pointer screenshot
  unchanged at 32px; no layout shift when switching pointer type.

## Sections (A4, U4, C4, B4)

### A4 — Agents: inline validation in the single flow

- **Decision:** §2.5 inline validation replaces toast/disabled-
  Next in the unified Add-agent flow (P0 decision 1). Next stays
  enabled; on advance/submit each invalid field shows border
  `--er`, 12px `--er` message under the field replacing the hint,
  `aria-invalid="true"`, `aria-describedby` to the message; focus
  moves to the first error. Toast is reserved for server/network
  failure only. Submit shows §2.1 loading, fields disabled, no
  double-submit. Delete confirm names the agent in the active
  language («حذف ایجنت «نام»؟» / "Delete agent “name”?").
- **Change:** Frontend #1 wires field-level error state into the
  wizard steps, removes validation toasts and the disabled-Next
  gate, adds submit loading and named delete confirm.
- **Test:** invalid-advance screenshot shows inline errors with
  focus on the first; double-click submit sends once; delete
  confirm screenshot FA/EN contains the agent name.

### U4 — Tunnels: disabled actions with reason

- **Decision:** an unavailable row action stays visible and
  disabled, never hidden and never a silent no-op. Disabled
  style per §2.1 (reduced opacity, no hover), reason shown as
  visible hint text in the overflow popover under the action
  (12px `--dim`, active language), not tooltip-only; e.g. stop
  on a stopped tunnel: «تونل متوقف است» / "Tunnel is stopped".
  Keyboard focus skips disabled actions; the reason is still
  readable in the popover.
- **Change:** Frontend #1 renders state-unavailable actions
  disabled with reason strings for every tunnel state; removes
  hide/no-op branches.
- **Test:** stopped-tunnel row screenshot shows disabled stop
  with reason FA/EN; keyboard walk skips it; no action in any
  state is hidden for state reasons.

### C4 — Cores: install/update loading and reason

- **Decision:** install/update uses §2.1 loading: button spinner
  16px + progress text in the active language («در حال نصب…» /
  "Installing…", «در حال به‌روزرسانی…» / "Updating…"), button and
  sibling card actions disabled while running, card keeps its
  layout (no height jump). Unavailable install (no release)
  stays visible disabled with visible 12px `--dim` reason text
  under the button, not `title` only. Failed install returns the
  card to its prior state with a per-card error message and
  Retry; double-click installs once.
- **Change:** Frontend #1 adds the loading/progress state and
  double-install guard visual, replaces `title`-only reason with
  visible hint, adds per-card failure state.
- **Test:** installing and failed-install screenshots FA/EN;
  double-click triggers one install; card height identical
  before/during/after.

### B4 — Benchmark: summary labels and RTL stepper

- **Decision:** the summary restates choices with the exact step
  labels of the active language (same strings, no paraphrase, no
  mixed language). Stepper mirrors logically in RTL: step order,
  progress direction, and scroll follow inline direction
  (`dir`-aware, logical properties only, no physical
  left/right). Rates and latencies render tabular inside
  `<bdi>`; at 375px summary lines ellipsis instead of wrapping
  mid-value or scrolling horizontally.
- **Change:** Frontend #1 builds the summary from the step label
  strings, converts stepper CSS to logical properties, wraps
  numerals in `<bdi>`, adds 375px ellipsis.
- **Test:** summary screenshots FA/EN match step labels word for
  word; RTL stepper screenshot order equals step sequence;
  375px screenshot has no horizontal scroll and no broken
  numerals.

## Implementation sequence

1. G15 + G16 + G18 — shared modal/card/target polish (one pass
   over shared CSS).
2. A4 + U4 + C4 — state honesty: inline validation, disabled
   with reason, loading with progress.
3. G17 + B4 — labels and RTL finishing (chart dates, summary
   labels, stepper mirroring).
4. Sign-off: §3.6/§4.6 screenshot set re-shot for touched
   surfaces in both themes, FA RTL and EN, at 1440/1024/768/375;
   UI/UX approves against §2–§4 before phase 1 closes.
