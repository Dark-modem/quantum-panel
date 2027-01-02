# Token change process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (token standard, contrast acceptance, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs how a design token is
proposed, changed, deprecated, or removed. It changes no token value,
implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged `dev`
evidence counts. The token source on merged `dev` is
`internal/panel/tokens.css`; a preview page is never the source of truth.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[iconography](iconography-standard.md),
[status and badge](status-badge-standard.md),
[accessibility](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md), and
[frontend pilot acceptance](frontend-pilot-acceptance.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Token names, values, roles, contrast acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Token implementation, pilot adoption, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Backend semantics, timestamps, thresholds, error contracts | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

Design tokens and credential tokens are different things: DevOps owns
credential and server tokens, UI/UX owns design tokens, and neither owner
may approve the other's change. No owner approves its own exception.
QA only verifies and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.

## 2. What a token is

A token is one named design decision with one role: surface, content,
accent, signal, spacing, type, radius, control geometry, motion, or
elevation. One colour carries one meaning; a signal token is never reused
as decoration, and an accent token is never reused as a status. Raw hex,
pixel, and duration values belong in `tokens.css` only; consumers use
`var(--token)` and derive tints from the token, never from a copied
literal. A fallback value is a second, frozen copy of the decision and is
treated as debt with a named owner, not as safety.

## 3. Change classes

- **Add** — a new token with a role no existing token covers. Additive;
  needs the record in section 4 and a named first consumer, so unused
  tokens are not minted speculatively.
- **Change value** — same name and role, new value. Needs contrast
  re-proof for every pair the token participates in (section 5), in both
  themes, before merge.
- **Rename** — breaking. The old name is deprecated, never silently
  deleted; consumers migrate section by section with a call-site
  denominator declared before migration starts.
- **Remove** — breaking. Only after scripted proof of no consumption on
  the merged tree, including a separate check for dynamically built
  references, plus tests. Removal is never bundled with the change that
  made the token unused.
- **Repurpose** — same name, new meaning. Forbidden: mint a new token and
  deprecate the old one, so history stays readable.

No deprecation period, warning surface, or forced migration date is
invented here; any duration needs a manager verdict with Frontend
evidence.

## 4. Change record

Every token change is one record naming: the token and its role; the
class from section 3; old and new value; the sections and surfaces
affected; the call-site denominator before the change; the contrast
pairs re-proven; the owner who executes and the owner who accepts; the
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not queued.
A proposal without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Contrast proof

Contrast is proven per pair, never per token in isolation. The record
lists every foreground/background pair the token participates in, in the
dark theme and the light theme, with the computed ratio for each pair.

- Normal text pairs meet at least 4.5:1 in both themes.
- Large text, essential icons, focus indicators, and control boundaries
  meet at least 3:1 against adjacent colours in both themes.
- A fill that carries text is proven with that text colour on it, not
  against the page background.
- A tint derived with `color-mix` is proven at its rendered strength over
  the surface it actually sits on, not at the parent token's ratio.
- Status is never carried by colour alone; the badge contract (token
  colour plus text plus shape) still applies after any value change.
- `forced-colors` behaviour is stated in the record; a token change may
  not remove the only non-colour cue a surface has.

A pair that cannot be computed because the surface is data-driven is
recorded as unproven with its owner and next step, never rounded up to a
pass. Green CI alone is never contrast acceptance, and code reading
alone never passes a visual item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the call-site
   denominator counted on merged `dev`.
2. **Verdict** — the senior manager decides; UI/UX states the contrast
   and visual effect before the verdict, not after.
3. **Implement** — Frontend #1 changes `tokens.css` and the pilot
   surface in one pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
4. **Verify** — QA re-checks every named pair in both themes and the
   affected denominators; the denominator never silently shrinks during
   migration.
5. **Accept** — UI/UX accepts the visual result; the manager gives the
   final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are re-taken, never
   carried over from the old value.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies.
  Zero of 62 keys are wired today. A token change may not restyle a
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
  closed with merged evidence. No token change waives either gate; in
  particular a focus-ring token change is not a fix for focus landing
  on the danger button.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA evidence.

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

Unlike denominators are never added, averaged, or turned into one token
score. A token change names the single denominator it moves; moving a
tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 token inventory with roles, C3 contrast pair record in both themes,
C4 change record with verdict, C5 migration and deprecation path,
C6 P0 gate closed, C7 SC9 copy wired, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | fail | fail | fail | fail |
| agents | pass | partial | partial | partial | fail | fail | fail | fail |
| topologies | pass | partial | partial | partial | fail | fail | fail | fail |
| tunnels | pass | partial | partial | partial | fail | fail | fail | fail |
| cores | pass | partial | partial | partial | fail | fail | fail | fail |
| benchmark | pass | partial | partial | partial | fail | fail | fail | fail |

Tally: **6 pass / 18 partial / 24 fail of 48**. Ownership is the only
pass; the inventory, pair records, and change records are partial
because this process is not yet adopted by verdict, and migration, both
P0 gates, SC9 wiring, and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TCH1 | Manager verdict adopting this change process | Manager, UI/UX |
| TCH2 | Token inventory with one role per token on merged `dev` | UI/UX, Frontend #1 |
| TCH3 | Contrast pair register, both themes, per token | UI/UX, QA |
| TCH4 | Call-site denominator per token before any migration | Frontend #1, Frontend #2 |
| TCH5 | Deprecation register with replacement or none | UI/UX, Frontend #1 |
| TCH6 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TCH7 | Wire the 62 SC9 keys and `tuNoVitals`; remove dead keys after proof | Frontend #1, Frontend #2 |
| TCH8 | Implement the DD1 drawer shell and agent-detail connection | Frontend #1, QA |
| TCH9 | Re-measure affected denominators after each token merge wave | QA, UI/UX |
| TCH10 | Produce the 108 screenshots and baseline before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next token value change so pair proof and migration
denominators apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update remains last, after
a recount.
