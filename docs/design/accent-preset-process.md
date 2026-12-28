# Accent preset process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (preset standard, contrast acceptance,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how an accent preset
enters, changes, or leaves the panel. It adds no preset, changes no
colour value, implements nothing, waives no gate, and claims no
sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts. The preset source on merged `dev` is
`internal/panel/tokens.css` plus `internal/panel/enterprise.css`; a
preview page is never the source of truth.

Related merged standards: [design standard](design-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[chart and graph](chart-graph-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Preset set, values, contrast acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Preset implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, status meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A preset is a device appearance preference,
never a server or account setting, and no preset may encode a Backend
state: Backend owns what a state means, UI/UX owns how the accent
looks, and the two never trade places.

## 2. Presets on merged `dev` today

Seven presets ship: the default sky-blue brand (no `data-acc`
attribute) plus `indigo`, `violet`, `rose`, `emerald`, `teal`, and
`orange` (`app.js:9065-9068`). The default is hue 202 with separate
text and fill steps: dark `--ac` is `hsl(202 90% 65%)` with
`--ac-fill` at `hsl(202 88% 38%)`, light `--ac`/`--ac-fill` are both
`hsl(202 88% 33%)`, and `--ac-on` is white in both themes
(`tokens.css:121-160`). The six named presets work differently: each
sets only `--accent-h/s/l` and `--ac-on`, so `--ac-fill` falls back to
`var(--ac)` and the fill is the text accent itself
(`tokens.css:128-132`, `enterprise.css:253-264`). Dark presets carry a
near-black label (`--ac-on:#09090b`); light presets re-declare a darker
lightness and a white label. A comment claims the presets are
contrast-checked in both themes (`enterprise.css:249-252`) and the
appearance hint repeats that claim to the user (`index.html:3376`),
but no pair register is recorded on merged `dev`; a comment is not
contrast evidence.
The picker is a real radio group: `role="radiogroup"` with
`role="radio"` swatches, `aria-checked`, FA/EN labels, arrow-key
movement that respects RTL, and a 44px minimum target
(`index.html:3377`, `app.js:9076-9092`, `enterprise.css:269-278`). The
choice persists per device in `localStorage` under `quantum_accent`,
is applied before first paint, choosing blue removes the key, and
blocked storage keeps the choice for the session only
(`index.html:36-45`, `app.js:9070-9075`). Two gaps ship today: the
boot script accepts any lowercase stored value without an allowlist
against the seven known names (`index.html:39`), and every swatch
colour in `ACCENTS` differs in lightness from the value actually
applied in either theme (for example rose swatches at 50% lightness
while 60% dark and 46% light are applied), so the dot the user picks
is not the colour either theme renders. `forced-colors` appears in
none of the preset rules; that layer is missing, not optional.

## 3. What a preset may and may not change

- A preset changes the accent family only: `--ac`, `--ac-fill`,
  `--ac-on`, and tints derived from them by `color-mix`. It never
  recolours a signal token (`--ok`, `--wr`, `--er`, `--info`), a
  surface, or a content token; a healthy state stays signal-green
  under every preset, including emerald and teal.
- The accent means primary action or current selection under every
  preset; it is never a status. A preset whose hue sits near a signal
  hue (rose near error, orange near warning) needs the badge contract
  — token colour plus text plus shape — proven, not assumed, so
  selection is never read as alarm.
- Chart and graph series derived from the accent (`--sc1` is
  `var(--ac)`) change with the preset; series identity therefore
  needs a non-colour cue under every preset, not only the default.
- The swatch is part of the contract: the dot and the checked border
  show the value the current theme will apply, in that theme, so the
  picker never promises a colour the panel does not render.
- A preset name is a stable stored value. Renaming or removing a
  preset is a migration of every device that stored it, with a named
  fallback to the default brand; it is never a silent rename that
  strands a stored value outside the allowlist.
- Raw preset values live in the token layer only. A literal accent
  colour in a consumer is leakage with a named owner and a migration
  denominator, not a local exception, and it will not follow the
  user's preset.

## 4. Proposal gate

Every preset change is one record naming: the change class (add,
change value, rename, or remove); the preset name and its FA/EN label;
old and new `--accent-h/s/l` and `--ac-on` in both themes; whether
fill and text accent are one step or two, and why; the swatch value
per theme; the sections and surfaces affected, chart series included;
the call-site denominator counted on merged `dev` before the change;
every contrast pair re-proven (section 5); the stored-value migration
and fallback; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
queued. No preset count target, deprecation period, or forced
migration date is invented here; any such number needs a manager
verdict with Frontend evidence. A proposal without a manager verdict
changes nothing and receives no credit; a pending pull request never
moves a tally.

## 5. Contrast proof, both themes, every preset

Contrast is proven per pair, never per colour in isolation, in the
dark theme and the light theme, for the default brand and for every
preset the change touches — and a new preset is proven against the
same pairs the existing seven must pass, so the set never contains a
weaker member.

- Accent as normal text meets at least 4.5:1 on every surface it sits
  on (`--bg`, `--s1`, `--s2`, `--s3`) in both themes, including text
  on its own `--ac-soft` tint at rendered strength.
- The fill label pair is proven as rendered: `--ac-on` on `--ac-fill`
  and on `--ac-hover`, at least 4.5:1, in both themes. Because named
  presets fill with the text accent while the default fills darker,
  the two shapes are proven separately and never averaged.
- Focus indicators, essential icons, the checked swatch border, and
  control boundaries meet at least 3:1 against adjacent colours in
  both themes.
- Signal pairs are re-proven unchanged under the new preset, and
  accent-versus-signal distinguishability is stated where hues are
  neighbours; status is never carried by colour alone.
- Chart series colours are proven against the chart surface under the
  preset, with label, shape, or pattern wherever identity matters.
- `forced-colors` behaviour is stated in the record: system colours
  carry text, boundaries, selection, and focus (`Highlight`), the
  checked swatch stays identifiable without its hue, and no meaning
  may exist only in a preset colour that forced-colors will replace.

A pair that cannot be computed because the surface is data-driven is
recorded as unproven with its owner and next step, never rounded up to
a pass. Green CI alone is never contrast acceptance, code reading
alone never passes a visual item, and the existing comment claim of
checked presets does not discharge this proof for any preset.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the call-site
   denominator counted on merged `dev`, literals included.
2. **Verdict** — the senior manager decides; UI/UX states the contrast
   and visual effect in both themes before the verdict, not after.
3. **Implement** — Frontend #1 changes the token layer and the pilot
   surface in one pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Both themes, the
   swatch values, the FA/EN labels, and the stored-value allowlist
   change in the same pull request, never one theme now and the other
   later.
4. **Verify** — QA re-checks every named pair in both themes, the
   picker keyboard and RTL behaviour, persistence across reload,
   blocked-storage behaviour, and an unknown stored value falling
   back to the default brand; the denominator never silently shrinks
   during migration.
5. **Accept** — UI/UX accepts the visual result in both themes; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken in
   both themes under the changed preset, never carried over.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. A preset label is copy like any
  other and may not start a second copy system.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. This is
  a decision, not an implementation claim. The drawer renders under
  the user's preset like every other surface.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No preset change waives either gate; a
  focus-ring colour that follows the preset is not a fix for focus
  landing on the danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no preset encodes freshness.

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
| Accent presets, 7 | 7 ship; 0 with a recorded pair register |

Unlike denominators are never added, averaged, or turned into one
preset score. A preset change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 preset inventory and default brand declared, C3 contrast pair
record in both themes, C4 swatch shows the applied value,
C5 persistence, allowlist, and fallback proven, C6 forced-colors
layer, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | fail | fail | fail |
| agents | pass | partial | partial | partial | partial | fail | fail | fail |
| topologies | pass | partial | partial | partial | partial | fail | fail | fail |
| tunnels | pass | partial | partial | partial | partial | fail | fail | fail |
| cores | pass | partial | partial | partial | partial | fail | fail | fail |
| benchmark | pass | partial | partial | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the only
pass; inventory, pair records, swatch truth, and persistence are
partial because this process is not yet adopted by verdict, no pair
register is recorded, swatch lightness differs from the applied value
in both themes, and the boot script has no stored-value allowlist,
while the forced-colors layer, both P0 gates, and screenshot evidence
fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| ACP1 | Manager verdict adopting this accent preset process | Manager, UI/UX |
| ACP2 | Contrast pair register for all seven presets, both themes | UI/UX, QA |
| ACP3 | Swatch values equal the applied value per theme | Frontend #1, UI/UX |
| ACP4 | Stored-value allowlist with default-brand fallback at boot | Frontend #1, QA |
| ACP5 | Accent-versus-signal neighbour-hue proof (rose, orange, emerald, teal) | UI/UX, QA |
| ACP6 | Forced-colors layer with system colours and `Highlight` focus | Frontend #1, QA |
| ACP7 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACP8 | Wire the 62 SC9 keys and `tuNoVitals`; remove dead keys after proof | Frontend #1, Frontend #2 |
| ACP9 | Implement the DD1 drawer shell and agent-detail connection | Frontend #1, QA |
| ACP10 | Produce the 108 screenshots in both themes before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next preset is added or any preset value changes,
so pair proof in both themes and swatch truth apply from the start. It
takes its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
