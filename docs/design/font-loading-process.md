# Font loading process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (type standard, fallback verdict, text, and
visual acceptance). Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This document defines how
a font face is proposed, loaded, fallen back from, verified, and retired. It
adds no font, changes no code, and claims no section acceptance or sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md). The typography
standard is the size and spacing authority; this document is the loading and
fallback path that feeds it.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Face verdict, FA/EN fallback stack, weight range, text, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 wires `@font-face` and tokens | QA |
| `@font-face`, preload, token wiring, pilot adoption, drawer shell and agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Adoption in own sections, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Meaning of a value rendered in mono or tabular figures | Backend | Backend | QA |
| Serving, cache headers, release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No contributor approves its own font change. Design tokens (`--font-sans`,
`--font-mono`) are UI/UX-owned; credential and server tokens are
DevOps-owned, and the two meanings are never merged in one record. QA only
verifies and does not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope.

## 2. Merged evidence on `dev` today

Read from merged `dev` `4c782e9`; pending work receives no credit:

- One self-hosted face: `internal/panel/fonts/vazirmatn.woff2`, 111,152
  bytes, with `OFL.txt` and `SOURCE.txt` beside it. No external font host is
  referenced, so the panel renders type offline.
- `internal/panel/fonts.css` declares one `@font-face`: family `Vazirmatn`,
  normal style, variable weight `100 900`, `font-display: swap`, one
  `woff2` source. There is no `unicode-range`, so FA and EN both download
  the whole file, and no separate italic face exists.
- `index.html:12` preloads the same file with `as="font"`,
  `type="font/woff2"`, and `crossorigin`; `fonts.css` is the first
  stylesheet, before `tokens.css`, `base.css`, and `enterprise.css`.
- `tokens.css:30` sets `--font-sans: "Vazirmatn", system-ui, "Segoe UI",
  Tahoma, sans-serif` and `--font-mono: ui-monospace, SFMono-Regular,
  Menlo, Monaco, Consolas, monospace`. No mono webfont ships; mono is a
  system stack by design.
- The fallback stack is not metric-adjusted: no `size-adjust`,
  `ascent-override`, or `descent-override` fallback face exists, so a swap
  can still shift line boxes. Scattered literal `ui-monospace` stacks and an
  undefined `--mono` token with a permanent fallback also ship outside the
  token, so mono has more than one spelling today.

None of this is a loading-time claim. No millisecond budget, cache lifetime,
or subset size is invented here; timing binds only after Backend/QA
measurement on a declared profile, and cache behaviour is DevOps evidence.

## 3. When a font change may be proposed

A new face, weight, or subset is the last resort, not the first. The
proposal record proves all four points before any file lands:

1. **A named gap.** The exact script, weight, or glyph range that the
   current face or fallback renders wrongly is named, with the section and
   surface where it fails. "Looks better" is not a gap.
2. **Fallback cannot cover it.** The merged stack was tried first and the
   failure is shown in FA and EN separately; a Latin-only preference never
   justifies a second download for Persian readers, or the reverse.
3. **Licence and provenance.** The licence file and source record ship
   beside the binary, as `OFL.txt` and `SOURCE.txt` do today. A face
   without a redistributable licence is rejected, however good it looks.
4. **Byte cost is declared.** Added bytes are stated against the current
   111,152-byte preload, with the sections that pay for them. The total
   only decreases without a manager verdict; no face is added silently.

External font hosts, icon fonts, and per-section font files are not
contribution sources. Every face is self-hosted in this repository and
declared once in `fonts.css`.

## 4. Loading contract

- **One declaration:** each face is declared once in `fonts.css` with
  family, style, weight range, `font-display: swap`, and a local `woff2`
  source. No component re-declares `@font-face`, and no section ships its
  own copy.
- **Preload only what first paint uses:** the preloaded file is exactly the
  file `fonts.css` references, with `crossorigin`, and the preload is
  removed in the same change that removes the face. Preloading a face that
  first paint does not use is a defect, not an optimisation.
- **Never invisible text:** `swap` is mandatory. Text renders in the
  fallback immediately and swaps when the face arrives; no rule hides body
  text while waiting for a font, in either language.
- **Subsetting needs evidence:** a `unicode-range` split is adopted only
  with measured byte saving per language and a glyph-coverage check for
  FA, EN, digits, and punctuation. Until then the single-file cost is
  stated honestly, not hidden.
- **Versioned serving:** the served URL changes when the binary changes, so
  a cached old face never mixes with new metrics. Cache headers are DevOps
  evidence; this document invents no lifetime.

## 5. Fallback contract — FA and EN

- **FA stack:** `Vazirmatn` first, then a Persian-capable system fallback
  (`Tahoma` in the merged stack), then generic `sans-serif`. A fallback
  that lacks Persian glyphs is never the only named fallback.
- **EN stack:** the same token serves Latin text; Latin digits and
  identifiers keep tabular figures where the typography standard requires
  them, and `<bdi>` isolation for Latin values inside FA text is unchanged
  by any font swap.
- **Metric adjustment:** a metric-adjusted fallback face (`size-adjust`
  with ascent/descent overrides) is the accepted way to reduce swap shift;
  its numbers come from measured metrics of the real fallback, recorded in
  the change record, never copied from another product.
- **Failure is a rendered state:** if the webfont fails to load, every
  section stays fully usable in the fallback stack — no clipped labels, no
  missing glyph boxes, no layout that only works in Vazirmatn. Failure is
  tested by blocking the font request, not assumed.
- **Mono is one token:** mono text uses `--font-mono` only. Literal
  `ui-monospace` stacks and the undefined `--mono` spelling are migration
  debt, removed with a declared call-site denominator, never extended.

## 6. Weight and style contract

- The variable range `100 900` is the whole contract: components request
  weights inside it through the typography tokens, and no static weight
  files are added beside the variable face.
- No synthetic bold or italic: `font-synthesis` behaviour is declared, and
  italic is never faked for FA text. Emphasis uses weight or color tokens,
  not an oblique transform of Persian glyphs.
- A weight that only reads at one size is a typography defect, fixed in
  the size scale, not by adding a face.

## 7. Verdicts and gates that bind this process

- **SC9, one copy system:** the 62 approved `state.*` keys and exact FA/EN
  text of #77 are the single source for state text. No parallel system,
  synonymous key, or new hardcoded text may be created. `tuNoVitals` is
  added only with the approved #200 text, and the 29 dead keys are removed
  only after proving no consumption, with tests. Font work never introduces
  a second copy path; 0 of 62 keys are wired today.
- **DD1:** D5 is formally amended from dialog-only to an inline-end detail
  drawer for agent detail, with no separate detail page and dialog only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  This is a decision, not an implementation claim.
- **Both P0s gate acceptance:** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading` with dead
  `aria-busy` (`app.js:117` versus `1542`) stay open. No font change
  waives either, and no section passes while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented under D3/D12/Q1; Backend owns that
  evidence.

Denominators stay separate and are never summed: criteria 7/41/11 of 59,
screenshots **0/108** taken (94 shootable, 14 blocked), pilot 0/48,
keyboard 11/32/5 of 48, RTL/theme 12/35/1 of 48, accessibility audit
0/43/5 of 48, queue 1 at 2/14/12 of 28, and SC9 at 0 of 62 keys wired.

## 8. Readiness matrix — 6 sections × 8 checks = 48

Checks: C1 ownership and change record; C2 FA fallback stack; C3 EN/Latin
fallback and tabular figures; C4 preload and `swap`, no invisible text;
C5 mono single token; C6 weight range, no synthetic style; C7 failure,
offline, and versioned serving; C8 screenshot evidence in both languages.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | pass | partial | partial | partial | fail |
| agents | pass | partial | partial | pass | partial | partial | partial | fail |
| topologies | pass | partial | partial | pass | partial | partial | partial | fail |
| tunnels | pass | partial | partial | pass | partial | partial | partial | fail |
| cores | pass | partial | partial | pass | partial | partial | partial | fail |
| benchmark | pass | partial | partial | pass | partial | partial | partial | fail |

Tally: **12 pass / 30 partial / 6 fail of 48.** Ownership and the
preload/`swap` shell pass everywhere because they are shared; FA/EN fallback
is partial everywhere because the stack is not metric-adjusted and the whole
111,152-byte file loads for both languages; mono is partial because literal
stacks and the undefined `--mono` spelling ship beside the token; weight is
partial because synthesis behaviour is undeclared; failure/offline is
partial because local serving exists but no blocked-font test or versioned
URL evidence is recorded; screenshot evidence fails everywhere at **0/108**.
No section acceptance, compliance, or sign-off is claimed.

## 9. Queue FP1–FP10

| ID | Item | Owner | Evidence to close |
| --- | --- | --- | --- |
| FP1 | Record the font change template: gap, licence, byte cost, denominator | UI/UX | Merged record used by the next font PR |
| FP2 | Metric-adjusted FA fallback face from measured Tahoma metrics | Frontend #1 | Swap-shift measurement FA, QA verified |
| FP3 | Metric-adjusted EN fallback face from measured system metrics | Frontend #1 | Swap-shift measurement EN, QA verified |
| FP4 | Decide `unicode-range` subsetting with per-language byte evidence | UI/UX verdict, Frontend #1 | Coverage check FA/EN/digits, manager verdict |
| FP5 | Migrate literal mono stacks and undefined `--mono` to `--font-mono` | Frontend #1, Frontend #2 own sections | Declared call-site denominator, grep proof |
| FP6 | Declare `font-synthesis` behaviour; no faux italic for FA | Frontend #1 | Rendered FA/EN emphasis check |
| FP7 | Blocked-font failure test for all six sections | QA | Run record with font request blocked |
| FP8 | Versioned font URL and cache-header evidence | DevOps | Served headers on the release build |
| FP9 | Close both P0 gates before any section font acceptance | Frontend #1 | Merged fix plus QA re-measurement |
| FP10 | Screenshot evidence FA/EN at the frozen seed, then sign-off review | QA, UI/UX acceptance | 108-shot set, none claimed today |

## 10. Retirement

A face is retired only with a recorded verdict, a declared call-site
denominator for every family name and token that referenced it, scripted
proof of no remaining consumption on the merged tree, and removal of its
preload in the same change. The licence and source records are removed with
the binary, never before it. No retirement duration is invented; an unknown
consumer blocks removal, and rollback is the exact merge SHA.
