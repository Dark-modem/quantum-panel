# Color input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (palette, swatch anatomy, naming,
contrast acceptance, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`,
and `benchmark`. This document governs how an operator chooses a
color the panel then uses — today the accent preset, and any
future custom color — how that choice is named, previewed,
applied, persisted, and proven readable, in FA/RTL and EN/LTR,
both themes, forced-colors, narrow width, and zoom. It changes
no palette value, no token, and no endpoint, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[chart and graph](chart-graph-standard.md),
[status and badge](status-badge-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Palette, swatch anatomy, names, contrast acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Color component and pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Persisted-preference or color-meaning truth, if server-held | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. UI/UX publishes the
palette: which colors may be chosen, what each is named in FA
and EN, which token roles each choice drives, and the contrast
pairs every choice must pass in both themes. Backend owns a
color only where it carries product truth or is persisted
server-side — what a status color means is never an operator
preference. A design token is never a credential token; server
and credential-token matters stay with DevOps.

## 2. Color surfaces on merged `dev` today

No native color input ships: `type="color"` appears nowhere in
the panel files read, and there is no custom picker, hex field,
or free color choice. The one color an operator chooses is the
accent preset, offered twice through one function: a seven-
swatch grid in Appearance settings (`index.html:3374-3377`,
rendered by `app.js:9076-9083`) and seven command-palette items
that call the same `accSet` (`app.js:9456`). The presets are
blue, indigo, violet, rose, emerald, teal, and orange
(`app.js:9065-9068`), each named in visible text and
`aria-label` from the copy keys at `app.js:1125`, inside a
`radiogroup` labelled "Accent colour" with `aria-checked` per
swatch and a 44px minimum height (`enterprise.css:269-279`).
The hint states the contract plainly: "Pick an accent colour.
Every preset is contrast-checked for both dark and light
themes" (`index.html:3376`, `app.js:1123`).

The token architecture underneath is the strongest part. The
default sky blue separates text accent from fill accent as
different lightness steps of hue 202 so text pairs stay at or
above 4.5:1, with the dark fill and light values and their
ratios recorded beside the tokens (`tokens.css:121-160`). Each
non-default preset overrides hue, saturation, and lightness
with a dark value and a light value and flips the on-fill label
color per theme (`enterprise.css:253-264`), under a comment
claiming WCAG AA checking with the dark and light criteria
stated (`enterprise.css:249-252`). The choice is applied
before first paint from storage, with a legacy-key fallback, so
neither theme nor accent flashes (`index.html:36-45`), and
choosing blue removes the stored key because blue is the
absence of a preset (`app.js:9070-9072`).

The preview is not the color applied. The swatch dot renders a
hardcoded preview value from `ACCENTS` (`app.js:9065-9068`,
`9081`), while the applied accent comes from the token
overrides, and the two differ for every non-default preset in
both themes: indigo previews at 62% lightness but applies at
68% dark and 59% light; rose previews at 50% but applies at
60% dark and 46% light; emerald and teal preview near their
dark values and far from their light ones
(`enterprise.css:253-264`). An operator in the light theme
chooses a dot the panel will not actually use, and nothing on
the surface says the dot is approximate. The command palette
repeats the same preview value as its swatch (`app.js:9456`),
so the approximation is consistent, but consistency is not
accuracy.

Checked is carried by color alone. The selected swatch differs
by border color, a 12% tint of its own preview color, text
color, and a one-pixel ring in the same color
(`enterprise.css:277`); there is no check mark, no "selected"
word, and no shape change, so with color removed — forced-
colors, monochrome print, severe color-vision deficiency — the
current choice is indistinguishable visually even though
`aria-checked` states it to assistive technology.
`forced-colors` appears nowhere in the panel files read, so
swatch, ring, and tint behavior in that mode is unproven. The
preset names are color names only; blue is never labelled the
default or brand color, so resetting to the product identity
is discoverable only by knowing blue is it.

Browsing commits. Arrow keys move selection with RTL-aware
direction, apply immediately, persist, and move focus
(`app.js:9085-9092`) — but there is no roving tabindex, so all
seven swatches are separate Tab stops, and no Home or End.
Because arrows commit, an operator cannot preview a preset by
keyboard without also storing it; there is no cancel, no undo,
and no statement beside the grid that choosing applies
immediately and persists on this device. A stored value that
is alphabetic but not a known preset is accepted before first
paint (`index.html:38-39`); `accCurrent` then returns that
unknown name (`app.js:9069`), no swatch renders checked, and
the default tokens paint — a state the surface cannot explain.
Storage failure is swallowed by design: the choice lasts the
session and nothing tells the operator it will not persist
(`app.js:9072`).

Contrast is claimed, not evidenced, per preset. The default
blue records its ratios beside its tokens (`tokens.css:151-
154`), but the six presets record only the criteria in a
comment (`enterprise.css:249-252`) and the hint repeats the
claim to the operator (`index.html:3376`); no per-preset,
per-theme ratio table or automated check is visible in the
files read, and the pairs a preset actually drives — accent
text on each surface, on-fill label, hover fill, soft tint
behind text, focus ring, chart series derived from the accent
(`tokens.css:175-176`) — are never enumerated. A claim in a
hint is copy, not acceptance evidence.

## 3. The color input contract

One color family with named variants — preset palette today,
custom color only by manager verdict — built once and consumed
by every surface that offers a choice, settings and command
palette alike. A color field declares its palette, its names,
its apply moment, and its persistence; it does not write its
own swatch grammar or contrast claim. Status and signal colors
are never operator-choosable: ok, warning, error, and info keep
their Backend-owned meanings in every preset, and no accent
choice may recolor a status, a chart series with a fixed
meaning, or a danger action.

The preview is the applied color. Each swatch renders the
exact token value the choice will apply in the current theme,
derived from the same token the panel will use, never a
parallel hardcoded approximation; switching theme re-renders
the dots to that theme's values. Where a preset drives both a
text accent and a fill accent, the swatch shows both roles —
dot for fill, name or ring for text — or states which role the
dot represents. The default preset is named as the default in
words beside its color name, and resetting is that named
choice, not tribal knowledge.

Checked survives without color. The selected swatch carries a
check mark or the word for selected in the single copy system,
plus `aria-checked`, in addition to its tint and ring; focus
is visible on every swatch in both themes and every preset,
and is distinguishable from checked. Names are words first:
every choice is identifiable by its FA or EN name alone, the
dot is decoration beside the name, and no instruction, error,
or state anywhere refers to a color without also naming it.

Contrast is proven per preset, per theme, per pair. Before a
preset ships or changes, its ratios are measured and recorded
for accent text on every surface it sits on, the on-fill label
on the fill and its hover, text on the soft tint, the focus
ring against adjacent surfaces, and any chart series derived
from it: at least 4.5:1 for text, at least 3:1 for large text,
focus indicators, and meaningful non-text marks. The hint may
repeat the claim only while the recorded evidence stands; a
preset that fails one pair in one theme does not ship with the
claim intact. Custom color, if ever approved, is constrained
by the same pairs: the native `type="color"` control paired
with a hex text field in LTR mono, inline rejection naming the
failing pair and ratio, and no silent darkening or lightening
of the operator's value to make it pass.

Apply and persistence are stated before the choice. The
surface states that choosing applies immediately, where the
choice persists — this device, this account — and what
happens when storage is unavailable, at the moment it happens:
a session-only choice says so in words instead of failing
silently. Keyboard follows one radio model: one Tab stop for
the group, arrows moving in the declared inline direction in
FA/RTL and EN/LTR, Home and End reaching the first and last
preset, and either preview-then-commit or an explicit
statement that arrows commit, with the previous choice
restorable in one action. An unknown or legacy stored value
resolves to the named default with the grid rendering that
default checked; a surface never shows no selection while
painting a color.

Geometry is one token treatment for swatch, dot, name, ring,
and check in both themes and every preset, meeting the 32px
fine-pointer and 44px touch floors, wrapping without hiding
names at narrow width, with no page sideways scroll at the
acceptance widths 1440, 1024, 768, and 375 or at 200% zoom.
State survives in forced-colors system colors with words and
shape, not hue: checked, focus, and default are each readable
with color removed, and the dot either keeps its color under
an explicit forced-color adjustment decision or is replaced
by the name and check, never left as a misleading system-
colored circle.

## 4. States on the color surface

The five states reach the color field honestly. Empty is no
stored choice, rendered as the named default checked, distinct
from a stored default only where persistence scope matters and
then stated. Loading reserves the grid's final geometry; the
pre-paint application means the operator never watches the
accent change after arrival. Error is a choice that could not
persist or a custom value that fails contrast, stated inline
naming the pair, with the previous color still applied and
checked. A stale stored value from an older palette resolves
to the named default rather than painting an unlisted color.
Partial application — a surface that did not repaint after a
choice — is a defect to be caught by evidence, not a state the
operator is asked to tolerate; the dashboard repaint on change
(`app.js:9074`) is the pattern every accent-consuming surface
follows or is proven not to need.

## 5. What this process forbids

- A section-local palette or swatch beside the shared family,
  or a custom picker without a manager verdict and the
  contrast guardrails above.
- A preview dot whose value differs from the applied token in
  the current theme, or a parallel hardcoded color list.
- Checked, focus, or default carried by hue, tint, or ring
  alone, with no word, mark, or shape.
- A contrast claim in copy or comments without recorded
  per-preset, per-theme, per-pair ratios behind it.
- Recoloring status, danger, or fixed-meaning chart colors by
  operator preference.
- Arrows that commit and persist with no statement, no
  restore, and seven Tab stops for one radio group.
- An unknown stored value rendering no selection, or storage
  failure swallowed without a session-only statement.
- Silent adjustment of a custom color to force it past a
  contrast pair.

## 6. Acceptance evidence

A color change is accepted on evidence, not on one click:
every preset proving its recorded ratios for every enumerated
pair in both themes; the preview dot proven equal to the
applied token per theme; checked, focus, and default proven
readable with color removed and in forced-colors; a screen-
reader pass proving group name, preset names, and checked
state in FA and EN; keyboard proof of one Tab stop, RTL-aware
arrows, Home and End, and the stated commit-or-preview
behavior with restore; persistence proof covering stored,
legacy, unknown, and storage-blocked values; every accent-
consuming surface proven repainted or exempt with reason; and
the acceptance widths and 200% zoom with no page sideways
scroll. Green CI alone is not acceptance, and no tally moves
without merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Preset names, the default label, and persistence statements
  are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A color choice made inside that drawer
  keeps its checked state and focus intact across open and
  close; until the drawer lands, the page drill-in is recorded
  debt, and this document claims no drawer exists. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A color surface
  whose applying state nobody can announce, or whose danger
  confirmation focuses the danger action, inherits both wounds
  and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk recolor action is hung off a
  palette and preset order is fixed by the published palette,
  not rearranged by presentation judgement. No stale threshold
  is invented; D3/D12/Q1 require Backend/QA evidence, so no
  stored choice is aged or expired from presentation
  judgement.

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
one number score. A color change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one color family with named variants,
C3 preview equal to the applied token per theme,
C4 checked, focus, and default readable without color,
C5 contrast proven per preset, theme, and pair,
C6 apply and persistence stated, unknown value resolved,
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
the only pass; the one-family, preview, checked-without-color,
contrast-evidence, and apply checks are partial because no
color component ships and the one choice offered is a local
dialect — seven named presets in a labelled radiogroup with
44px swatches and RTL-aware arrows (`index.html:3376-3377`,
`app.js:9076-9092`) over a token architecture that separates
text and fill accent by lightness (`tokens.css:121-160`,
`enterprise.css:253-264`), but preview dots hardcoded apart
from the applied tokens and wrong for the light theme
(`app.js:9065-9068`), checked carried by tint and ring alone
(`enterprise.css:277`), contrast claimed in the hint with
ratios recorded only for the default blue, arrows committing
and persisting unstated across seven Tab stops, an unknown
stored value rendering nothing checked, and storage failure
swallowed — while real strengths exist locally: names in words
in both languages, pre-paint application with legacy fallback,
one apply function behind settings and command palette, and
status colors untouched by the choice, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CLR1 | Manager verdict adopting this color input process | Manager, UI/UX |
| CLR2 | One color family: preset palette, custom only by verdict | Frontend #1, QA |
| CLR3 | Preview dot derived from the applied token per theme | Frontend #1, UI/UX |
| CLR4 | Checked, focus, and default readable without color | Frontend #1, UI/UX |
| CLR5 | Recorded contrast ratios per preset, theme, and pair | UI/UX, QA |
| CLR6 | One Tab stop, Home/End, stated commit or preview | Frontend #2, QA |
| CLR7 | Unknown stored value resolves to the named default | Frontend #2, UI/UX |
| CLR8 | Session-only statement when storage is unavailable | Frontend #1, UI/UX |
| CLR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CLR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next accent, theme, palette, or custom
color surface change so preview, checked, and contrast
semantics apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update remains
last, after a recount.
