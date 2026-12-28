# Illustration asset process — Quantum Panel

Owner: Quantum UI Lead — UI/UX. Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`.

This document defines how an illustration may be proposed, provenanced,
reviewed, implemented, verified, replaced, and retired. It does **not** claim
that any illustration, external asset, licence, source library, generated
image, screenshot, or visual acceptance exists today. Open pull requests are
pending inventory and receive no credit; only merged `dev` evidence counts.

Related merged standards:
[iconography](iconography-standard.md),
[empty and error states](empty-error-state-standard.md),
[state copy](state-copy-fa-en.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[dashboard copy pack](i18n-copy-pack-dashboard.md), and
[screenshot preparation](screenshot-run-preparation.md).

## 1. Non-negotiable gates

1. **No external asset is approved by implication.** Stock, third-party,
   generated, copied, traced, hotlinked, CDN-hosted, or user-supplied artwork
   must not ship until its provenance and permitted use are recorded and the
   manager gives a verdict for that asset and use. This document invents no
   licence, vendor, source, consent, model, prompt, or rights claim.
2. **An illustration never carries the only meaning.** State, consequence,
   identity, status, and the next action remain available as real text and
   controls. Removing or failing to load the image must not remove the task.
3. **No baked-in copy.** Words, numbers, logos presented as interface copy,
   status labels, and instructions are not embedded in artwork. FA and EN use
   the same text-free asset unless a manager verdict records a real exception.
4. **No fake operational evidence.** Artwork must not imitate a chart, map,
   topology, agent state, tunnel health, core result, benchmark rank, or live
   value. Decorative imagery is never presented as measured data.
5. **Both P0s remain release gates:** `entConfirm` initially focuses the
   danger action at `app.js:260`, and `setBtnLoading` is shadowed
   (`app.js:117` versus `app.js:1542`) with dead `aria-busy`. Illustration work
   cannot waive either defect.
6. **SC9 is explicit:** the 62 approved `state.*` keys and exact FA/EN text
   from #77 are the single source for state text. No parallel copy system,
   synonymous key, or new hardcoded state text is allowed. `tuNoVitals` uses
   only the approved #200 text. The 29 dead keys may be removed only after
   proof of no consumption, with tests. Currently 0 of 62 keys are wired.
7. **DD1 is explicit:** D5 is formally amended from dialog-only agent detail
   to an inline-end detail drawer, with no separate detail page and dialogs
   only for confirmation or a limited form. Frontend #1 owns both the drawer
   shell and agent-detail connection; UI/UX owns text and acceptance; QA
   verifies; Frontend #2 owns drawer connection only in its own sections.
   This is a decision, not an implementation claim.
8. D1 (no bulk in phase 2), D4 (fixed agents order, no sorting), and the
   D3/D12/Q1 rule against inventing a stale threshold remain unchanged.

## 2. Ownership

| Decision or work | Accountable owner |
|---|---|
| Need, visual standard, composition, text/acceptance | Quantum UI Lead — UI/UX |
| Asset implementation, pilot, drawer shell, agent-detail connection | Frontend #1 |
| Section adoption and drawer connection in own sections | Frontend #2 |
| Meaning of operational data and any threshold evidence | Backend |
| Hosting, delivery, server, credential-token matters | DevOps |
| Verification of the named evidence | QA |
| Final verdict, external-asset approval, exact merge order | Senior manager |

No owner approves its own exception. If rights ownership is not established,
the record says `unproven`, names the manager as decision owner, and the asset
does not ship. “Probably free”, a search result, or possession of a file is
not provenance.

## 3. When an illustration is allowed

A proposal starts with the user problem, not with artwork. It must name:

- section, surface, state, and the exact task the image supports;
- why iconography, layout, a data table, or text alone is insufficient;
- whether the image is decorative or informative;
- the text and primary action that remain when the image is absent;
- FA/EN and RTL behaviour, including whether mirroring is semantically safe;
- light, dark, and forced-colors behaviour;
- loading, failure, reduced-motion, zoom, and narrow-viewport behaviour;
- the denominator and evidence that will prove acceptance.

An illustration is rejected when it only fills space, repeats the heading,
softens an error without explaining recovery, implies a capability the panel
does not have, or makes an empty state look populated. Empty, filtered-empty,
loading, partial, stale, offline, and error states keep their distinct copy
and actions under SC9; one generic picture does not collapse them.

## 4. Provenance and asset record

Every candidate receives one immutable record before implementation:

| Field | Required evidence |
|---|---|
| Asset ID and version | Stable ID; replacement creates a new version |
| Purpose | Section, surface, state, decorative/informative class |
| Origin | Creator/source and creation method, stated only when proven |
| Rights | Licence/permission evidence and permitted modifications, or `unproven` |
| Source file | Repository path and SHA-256 of the reviewed source |
| Derivatives | Export settings and SHA-256 of each shipped derivative |
| Text check | Confirmation that no interface copy is baked in |
| Accessibility | Alt text key or decorative rationale; FA/EN parity |
| Theme/RTL | Token mapping, forced-colors result, mirroring decision |
| Performance | Measured bytes and decode/render evidence on the named profile |
| Lifecycle | Owner, review verdict, replacement and retirement condition |

No file-size, dimension, format, compression, or loading-time target is
invented here. A binding budget requires measured evidence and a manager
verdict. Until then, the record reports actual bytes and the denominator of
assets measured; missing measurement is `unmeasured`, never zero.

External references inside SVG, scripts, event handlers, embedded fonts,
tracking pixels, and remote fetches are forbidden in shipped artwork. A
candidate that cannot be sanitised and reviewed as a self-contained asset is
rejected. Secrets, identifiers, private topology details, credentials, and
real customer data must never appear in source artwork, filenames, metadata,
alt text, or review screenshots.

## 5. Visual and interaction contract

- Colour comes from design tokens or `currentColor`; raw hex is not a new
  illustration palette. Status is never conveyed by illustration colour alone.
- The asset remains legible in light and dark themes. In forced-colors mode,
  essential shapes use system colours or the image is removed without losing
  meaning; a photographic treatment is not forced into a false equivalent.
- Directional artwork is mirrored only when direction is part of its meaning.
  Logos, charts, maps, clocks, media controls, and asymmetric real objects are
  not mechanically flipped for RTL.
- Informative images have concise FA/EN alternative text naming the conveyed
  information, not “image of”. Decorative images are hidden from assistive
  technology. Adjacent visible text is not repeated verbatim as alt text.
- The layout reserves the final aspect ratio before load. Failure leaves the
  heading, explanation, and action in place with no broken-image glyph as the
  only feedback and no layout jump that moves the primary action.
- Motion is optional decoration only, stops under reduced-motion preference,
  never loops to demand attention, and never represents progress or liveness.
- At narrow widths and 200% zoom, artwork may shrink or disappear before data,
  labels, or actions are hidden. It must not create page horizontal scrolling.
- An illustration is not a button, link, status badge, chart substitute, or
  selection target unless the whole control independently meets the relevant
  component, keyboard, focus, target-size, and naming standards.

## 6. Lifecycle

1. **Proposed:** need, surface, class, owner, and acceptance denominator.
2. **Provenanced:** origin and rights evidence complete, or explicitly
   `unproven` and blocked.
3. **Design-reviewed:** composition, tokens, FA/EN, RTL, theme, forced-colors,
   semantics, and failure behaviour reviewed by UI/UX.
4. **Implemented:** Frontend owner ships the reviewed derivative only; source
   and derivative hashes match the record.
5. **Verified:** QA checks the named states and evidence; code reading alone
   does not pass visual, keyboard, assistive-technology, or device checks.
6. **Re-measured:** the same denominator is reported after merge; pending work
   is not credited.
7. **Retired:** replacement or removal proves no remaining reference, including
   dynamic references, and preserves the historical provenance record.

Replacement is a new review when meaning, rights, composition, text, or
semantic class changes. A byte-identical re-export still records its new hash.
Rollback names the exact merged SHA being restored; it never silently swaps
in an unreviewed external file.

## 7. Denominators and current evidence

Unlike denominators are never added or averaged:

- visual criteria: **7 pass / 41 partial / 11 fail of 59**;
- screenshots: **0 taken of 108** (94 shootable, 14 blocked);
- frontend pilot: **0 pass of 48**;
- keyboard: **11 / 32 / 5 of 48**;
- RTL/theme: **12 / 35 / 1 of 48**;
- accessibility audit: **0 / 43 / 5 of 48**;
- queue 1: **2 closed / 14 partial / 12 open of 28**;
- SC9 wiring: **0 of 62** approved keys.

No illustration inventory, rights register, measured asset budget, approved
external asset, screenshot baseline, compliance claim, or sign-off is claimed.

## 8. Readiness matrix

Legend: `P` pass, `~` partial, `F` fail. Checks are ownership; need record;
provenance/rights; theme/forced-colors; FA/EN/RTL text-free behaviour;
semantics/failure fallback; P0 gate; screenshot evidence.

| Section | Owner | Need | Rights | Theme | RTL | Semantics | P0 | Shots |
|---|---|---|---|---|---|---|---|---|
| dashboard | P | ~ | F | ~ | ~ | ~ | F | F |
| agents | P | ~ | F | ~ | ~ | ~ | F | F |
| topologies | P | ~ | F | ~ | ~ | ~ | F | F |
| tunnels | P | ~ | F | ~ | ~ | ~ | F | F |
| cores | P | ~ | F | ~ | ~ | ~ | F | F |
| benchmark | P | ~ | F | ~ | ~ | ~ | F | F |

**Tally: 6 pass / 24 partial / 18 fail of 48.** Ownership is defined; need,
theme, RTL, and semantics are process-defined but not evidenced per asset.
Rights, both P0s, and screenshot evidence fail in all six sections.
Screenshots remain **0/108** and there is no sign-off.

## 9. Queue

| ID | Work | Owner |
|---|---|---|
| IL1 | Inventory every shipped illustration-like asset on merged `dev` with a declared denominator | UI/UX + Frontend #1 |
| IL2 | Record provenance and rights for each inventoried asset; mark unknowns `unproven` | UI/UX + manager |
| IL3 | Classify each asset decorative or informative and remove baked-in copy | UI/UX |
| IL4 | Map artwork colour to tokens and prove light/dark/forced-colors behaviour | Frontend #1 |
| IL5 | Prove FA/EN parity, RTL mirroring decisions, and text-free derivatives | Frontend #2 + UI/UX |
| IL6 | Add alt/decorative semantics and image-failure fallback without losing actions | Frontend #1/#2 |
| IL7 | Measure actual asset bytes and rendering cost; propose a budget only from evidence | Frontend #1 + QA |
| IL8 | Sanitise SVG/derivatives and prove no script, external reference, secret, or private data | Frontend #1 + QA |
| IL9 | Close both P0s and wire SC9 before visual acceptance is claimed | Frontend #1/#2 |
| IL10 | Capture and review the 108-shot denominator, then re-measure this matrix | QA + UI/UX |

## 10. Dependency and order

This process has no hard dependency and should receive a fresh manager verdict
and exact place before the next illustration is proposed or any external asset
is introduced. It does not authorise an asset purchase, download, generation,
licence claim, implementation, or merge. The design-docs index remains last
and must be recounted after merges.
