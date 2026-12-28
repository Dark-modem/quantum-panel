# Color palette process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (palette standard, contrast acceptance,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a colour enters,
changes, or leaves the palette. It changes no colour value, implements
nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts. The palette source on merged `dev` is
`internal/panel/tokens.css`; a preview page is never the source of truth.

Related merged standards: [design standard](design-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[chart and graph](chart-graph-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Palette roles, values, contrast acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Palette implementation, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, status meaning, thresholds | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own
a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. A colour that encodes a Backend state is not
approved until Backend confirms the state's meaning; UI/UX owns how it
looks, never what it means.

## 2. The palette on merged `dev` today

`tokens.css` declares four role families in its header
(`tokens.css:5-8`): surface (`--bg`, `--s1`, `--s2`, `--s3`, `--sunk`),
content (`--tx`, `--tx2`, `--mu`, `--dim`, `--faint`, all declared at
least 4.5:1), accent (`--ac` for text and rings, `--ac-fill` for the
primary action and current selection only), and signal (`--ok`, `--wr`,
`--er`, `--info`, status only, with `--*-fill` carrying white text).
The default brand is sky-blue hue 202: dark `--ac` is
`hsl(202 90% 65%)` with `--ac-fill` at `hsl(202 88% 38%)`
(`tokens.css:125-155`), and light `--ac`/`--ac-fill` are both
`hsl(202 88% 33%)` (`tokens.css:156-159`); `--ac-on` is white.
Signal fills are separate darker values (`--ok-fill`, `--wr-fill`,
`--er-fill`, `--info-fill`, `tokens.css:110-113`), and the light theme
re-declares signal and content values rather than reusing the dark ones
(`tokens.css:254-275`). Tints are derived with `color-mix` from the
parent token (`--ac-soft`, `--ok-soft`, `--wr-soft`, `--er-soft`,
`--info-soft`), never copied as literals. Accent presets exist through
`data-acc` and fill with their own accent (`tokens.css:130`), so every
preset is a palette variant that needs the same proof as the default.
`forced-colors` appears nowhere in `tokens.css`; that layer is missing,
not optional.

## 3. One colour, one meaning

- A signal colour means status and nothing else; it is never decoration,
  never a chart series colour chosen for variety, and never an accent.
- The accent means primary action or current selection; it is never a
  status, so a healthy state is never painted accent-blue.
- A new hue needs a role no existing family covers, stated before any
  value is proposed. "Looks different" is not a role.
- Status is never carried by colour alone: the badge contract (token
  colour plus text plus shape) applies to every palette change, and a
  colour-vision-deficiency check is part of acceptance, not a later
  audit.
- Raw hex belongs in `tokens.css` only. A literal colour in a consumer
  is palette leakage with a named owner and a migration denominator,
  not a local exception.

## 4. Proposal gate

Every palette change is one record naming: the role and family; the
change class (add, change value, rename, remove, or preset); old and
new value in both themes; the sections and surfaces affected; the
call-site denominator counted on merged `dev` before the change; every
contrast pair re-proven (section 5); the executing and accepting
owners; the single denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing any field is
returned, not queued. Repurposing an existing name to a new meaning is
forbidden: mint a new token and deprecate the old one. No deprecation
period or forced migration date is invented here; any duration needs a
manager verdict with Frontend evidence. A proposal without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Contrast proof, both themes, every preset

Contrast is proven per pair, never per colour in isolation, in the
dark theme and the light theme, for the default palette and for every
`data-acc` preset the change touches.

- Normal text pairs meet at least 4.5:1 in both themes, including the
  quietest content token (`--faint`) on the lightest surface it sits on.
- Large text, essential icons, focus indicators, and control boundaries
  meet at least 3:1 against adjacent colours in both themes.
- A fill that carries text (`--ac-fill`, `--ok-fill`, `--wr-fill`,
  `--er-fill`, `--info-fill`) is proven with its actual text colour on
  it, not against the page background.
- A `color-mix` tint is proven at its rendered strength over the surface
  it actually sits on; signal text on its own soft tint is a named pair,
  not an assumption.
- Chart and graph series colours are proven against the chart surface
  and against each other where series must be told apart, with a
  non-colour cue (label, shape, or pattern) wherever identity matters.
- `forced-colors` behaviour is stated in the record: system colours
  carry text, boundaries, and focus (`Highlight`), and no meaning may
  exist only in a palette colour that forced-colors will replace.

A pair that cannot be computed because the surface is data-driven is
recorded as unproven with its owner and next step, never rounded up to
a pass. Green CI alone is never contrast acceptance, and code reading
alone never passes a visual item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the call-site
   denominator counted on merged `dev`, literals included.
2. **Verdict** — the senior manager decides; UI/UX states the contrast
   and visual effect in both themes before the verdict, not after.
3. **Implement** — Frontend #1 changes `tokens.css` and the pilot
   surface in one pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Both themes and every
   affected preset change in the same pull request, never one theme now
   and the other later.
4. **Verify** — QA re-checks every named pair in both themes and the
   affected denominators; the denominator never silently shrinks during
   migration, and a removed colour needs scripted proof of no
   consumption on the merged tree, including dynamically built
   references, plus tests.
5. **Accept** — UI/UX accepts the visual result; the manager gives the
   final verdict and exact merge order.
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
  Zero of 62 keys are wired today. A palette change may not colour a
  second copy system into looking approved.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. This is
  a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block acceptance in every section until
  closed with merged evidence. No palette change waives either gate; a
  focus-ring colour change is not a fix for focus landing on the danger
  button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA evidence,
  so no "stale colour" is defined by this process.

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
palette score. A palette change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 role families adopted without leakage, C3 contrast pair record in
both themes, C4 preset proof, C5 migration denominator declared,
C6 forced-colors layer, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | fail | fail | fail |
| agents | pass | partial | partial | partial | partial | fail | fail | fail |
| topologies | pass | partial | partial | partial | partial | fail | fail | fail |
| tunnels | pass | partial | partial | partial | partial | fail | fail | fail |
| cores | pass | partial | partial | partial | partial | fail | fail | fail |
| benchmark | pass | partial | partial | partial | partial | fail | fail | fail |

Tally: **6 pass / 24 partial / 18 fail of 48**. Ownership is the only
pass; role adoption, pair records, preset proof, and migration
denominators are partial because this process is not yet adopted by
verdict and literal colours still ship beside the tokens, while the
forced-colors layer, both P0 gates, and screenshot evidence fail in
every section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| PAL1 | Manager verdict adopting this palette process | Manager, UI/UX |
| PAL2 | Literal-colour inventory with call-site denominator on merged `dev` | Frontend #1, Frontend #2 |
| PAL3 | Contrast pair register, both themes, per family | UI/UX, QA |
| PAL4 | Per-preset (`data-acc`) pair proof, default included | UI/UX, Frontend #1 |
| PAL5 | Signal-on-soft-tint pairs named and proven | UI/UX, QA |
| PAL6 | Forced-colors layer with system colours and `Highlight` focus | Frontend #1, QA |
| PAL7 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PAL8 | Wire the 62 SC9 keys and `tuNoVitals`; remove dead keys after proof | Frontend #1, Frontend #2 |
| PAL9 | Implement the DD1 drawer shell and agent-detail connection | Frontend #1, QA |
| PAL10 | Produce the 108 screenshots in both themes before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next colour value or preset change so pair proof in
both themes applies from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last, after
a recount.
