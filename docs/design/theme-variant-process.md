# Theme variant process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (theme standard, variant acceptance, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a theme variant —
system, light, dark, an accent preset, or the forced-colors layer —
enters, changes, or leaves the panel. It changes no theme value,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[six-section RTL/theme review](six-section-rtl-theme-review.md),
[accessibility](accessibility-standard.md),
[status and badge](status-badge-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Theme variants, values, contrast and visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Theme implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, status meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A theme is a device preference: it is never
stored as a server setting, never synced to another operator, and never
read as a Backend state.

## 2. Theme variants on merged `dev` today

Three behaviours ship, but only two are named choices. Before first
paint, `index.html:30-35` reads the saved `gre_theme` preference, falls
back to `prefers-color-scheme`, and sets `data-t` on `html` and `body`;
`app.js:577-581` keeps following the system live, but only while no
saved choice exists. The toggle (`app.js:549`, `app.js:576`,
`index.html:4046-4070`) offers light and dark only, and every toggle
persists, so once a user picks, there is no way back to following the
system: "system" is a behaviour, not yet a variant the user can choose
or return to. Toggle labels are hardcoded English (`Light`/`Dark`,
`app.js:568-572`) and `setTheme` removes `data-i18n`, so the control
does not follow the FA/EN copy system.

Token values live in `tokens.css`: dark is the default on `body`
(`tokens.css:205-236`, `color-scheme: dark`), light overrides on
`:root[data-t="light"]` and `body[data-t="light"]`
(`tokens.css:239-275`, `color-scheme: light`), and the page declares
`<meta name="color-scheme" content="dark light">` (`index.html:7`).
The `theme-color` meta is fixed at the dark value `#09090b`
(`index.html:8`) and does not follow the light theme. Accent presets
multiply the variants: seven accents ship (`app.js:9065-9068`), six of
them through `data-acc` with per-theme lightness overrides
(`enterprise.css:253-264`), so every preset is a light variant and a
dark variant that each need the same proof as the sky-blue default
(hue 202). Storage failure is handled by silence: a blocked
`localStorage` keeps the default and the choice lasts the session
(`index.html:35`, `app.js:566`), with nothing announced to the user.
`forced-colors` appears nowhere in the panel stylesheets or scripts;
`prefers-contrast` and `prefers-reduced-transparency` adjust only the
glass material (`tokens.css:178-185`). The forced-colors layer is
missing, not optional.

## 3. The variant contract

- **Three named choices.** The theme control offers System, Light, and
  Dark as one explicit choice with the current value exposed to
  assistive technology, and returning to System is always possible.
  System means: follow `prefers-color-scheme` live, including changes
  while the panel is open, until the user picks Light or Dark.
- **One source of truth.** The resolved theme is `data-t` on `html` and
  `body`, set before first paint so neither theme flashes the other,
  and changed only through the single theme function. No section,
  chart, or canvas keeps a private theme flag; canvas surfaces repaint
  from the same resolved value.
- **Parity, never one theme later.** A variant change declares every
  token it touches in both themes in the same pull request. A token
  defined in dark and silently inherited by light is a defect, not a
  default, unless the record names it as intentionally shared.
- **Presets are variants.** Every `data-acc` preset is proven in light
  and dark like the default; adding a preset without both proofs is
  adding two unproven themes.
- **Forced-colors is a variant, not a patch.** In forced-colors mode,
  system colours carry text, boundaries, selection, and focus
  (`Highlight`); status keeps its text and shape, never colour alone;
  shadows and tints carry no meaning that forced-colors would erase.
  `forced-color-adjust: none` needs a named exception record per
  surface and is never the default fix.
- **Chrome follows.** `color-scheme` matches the resolved theme so
  scrollbars and form controls agree, and `theme-color` follows the
  resolved theme instead of staying at the dark value.
- **Honest persistence.** The choice is device-local; if storage is
  blocked, the panel says the choice will not persist instead of
  failing silently, and the session still honours the pick. Legacy
  preference keys keep being read once so an update never resets a
  user's theme.
- **Copy follows SC9.** Theme labels and announcements come from the
  single copy system in FA and EN; a hardcoded English label on the
  theme control is a defect under the same rule as any other.

## 4. Proposal gate

Every theme-variant change is one record naming: the variant and
change class (add, change value, rename, remove, or preset); old and
new value in both themes and every affected preset; the sections and
surfaces affected; the call-site denominator counted on merged `dev`
before the change, literals included; every contrast pair re-proven
(section 5); forced-colors behaviour; the executing and accepting
owners; the single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing an existing variant name to a new
meaning is forbidden. No deprecation period, migration date, or
contrast exception is invented here; any duration or exception needs a
manager verdict with Frontend evidence. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Contrast and state proof, every variant

Proof is per pair, never per colour in isolation, in light and dark,
for the default palette and every preset the change touches.

- Normal text pairs meet at least 4.5:1 in both themes, including the
  quietest content token on the lightest surface it sits on.
- Large text, essential icons, focus indicators, and control
  boundaries meet at least 3:1 against adjacent colours in both
  themes; the focus ring stays visible on every surface in both.
- A fill that carries text is proven with its actual text colour on
  it; a `color-mix` tint is proven at rendered strength over the real
  surface; signal text on its own soft tint is a named pair.
- Hover, active, selected, disabled, and focus states are proven in
  both themes: a state visible in dark and invisible in light (or the
  reverse) fails, and no state is carried by colour alone.
- Chart, graph, and canvas colours are proven against their surface in
  both themes and repaint on theme change without stale colours.
- Forced-colors behaviour is stated in the record: text, boundaries,
  selection, and focus survive with system colours, and status keeps
  text plus shape.

A pair that cannot be computed because the surface is data-driven is
recorded as unproven with its owner and next step, never rounded up to
a pass. Green CI alone is never theme acceptance, and code reading
alone never passes a visual item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator
   counted on merged `dev`, literals included.
2. **Verdict** — the senior manager decides; UI/UX states the visual
   and contrast effect in both themes before the verdict, not after.
3. **Implement** — Frontend #1 changes the tokens and the pilot
   surface in one pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Light, dark, every
   affected preset, and forced-colors change together, never one
   variant now and the rest later.
4. **Verify** — QA re-checks every named pair and state in both
   themes, the system-follow behaviour with and without a saved
   choice, storage-blocked behaviour, and first paint without flash;
   the denominator never silently shrinks, and a removed variant
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual result in both themes; the
   manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken in
   both themes, never carried over from the old value.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. Theme labels are copy and follow
  the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer;
  the separate detail page is removed; dialog is only for confirmation
  or a limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. The
  drawer is themed in both variants like every other surface. This is
  a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No theme change waives either gate; a
  focus-ring colour that reads well in both themes is not a fix for
  focus landing on the danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no "stale theme" state is defined by this process.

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

Unlike denominators are never added, averaged, or turned into one
theme score. A theme change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 system/light/dark as named choices with return to system,
C3 light/dark token parity, C4 preset proof in both themes,
C5 first paint, chrome, and honest persistence, C6 forced-colors
layer, C7 P0 gate closed, C8 screenshot evidence in both themes.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | fail | fail | fail |
| agents | pass | partial | partial | partial | partial | fail | fail | fail |
| topologies | pass | partial | partial | partial | partial | fail | fail | fail |
| tunnels | pass | partial | partial | partial | partial | fail | fail | fail |
| cores | pass | partial | partial | partial | partial | fail | fail | fail |
| benchmark | pass | partial | partial | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the only
pass; named system choice, token parity, preset proof, and first-paint
behaviour are partial because system is a behaviour without a return
path, labels bypass the copy system, `theme-color` stays dark, and
storage failure is silent, while the forced-colors layer, both P0
gates, and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| THV1 | Manager verdict adopting this theme variant process | Manager, UI/UX |
| THV2 | System/Light/Dark as one named choice with return to system | Frontend #1, UI/UX |
| THV3 | Theme labels and announcements through the SC9 copy system, FA/EN | Frontend #1, UI/UX |
| THV4 | Light/dark token parity register, shared tokens named explicitly | UI/UX, Frontend #1 |
| THV5 | Per-preset (`data-acc`) pair and state proof in both themes | UI/UX, QA |
| THV6 | `theme-color` and `color-scheme` follow the resolved theme | Frontend #1, QA |
| THV7 | Storage-blocked announcement; session pick still honoured | Frontend #1, UI/UX |
| THV8 | Forced-colors layer with system colours and `Highlight` focus | Frontend #1, QA |
| THV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| THV10 | Produce the 108 screenshots in both themes before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next theme value, preset, or theme-control change
so variant proof applies from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update remains
last, after a recount.
