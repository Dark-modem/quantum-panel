# Confirmation and destructive-action UX — Quantum UI Lead, UI/UX

Status: specification and live-code audit. No code change, no implementation
claim, no visual sign-off. Screenshots **0/108**. Evidence read from live
`dev` `4c782e9`; open/pending PRs received no credit.

Related merged standards: [modal/dialog](modal-dialog-standard.md),
[feedback/toast](feedback-toast-standard.md),
[empty/error state](empty-error-state-standard.md),
[accessibility](accessibility-standard.md),
[state copy FA/EN](state-copy-fa-en.md),
[keyboard/focus audit](keyboard-focus-audit.md),
[agents spec](agents-design-spec.md),
[tunnels spec](tunnels-design-spec.md),
[cores/benchmark spec](cores-benchmark-design-spec.md).

## 1. What ships today (evidence)

Confirmation exists almost everywhere it should, but it ships in three
dialects with three different safety defaults, and the most-used one has
the unsafe default: pressing Enter or Space the moment the dialog opens
executes the destructive action.

1. **`entConfirm` is the shared modal, and it focuses the danger button
   (P0).** One overlay (`index.html:3526-3532`, `role="dialog"`,
   `aria-modal`, labelled by title) serves 42 call sites in `app.js` and
   2 in `meshtabs.js`. It traps Tab, Escape cancels, backdrop click
   cancels, and focus returns to the opener (`app.js:162-180`,
   `:252-274`). But on open it runs `$('entModalYes').focus()`
   (`app.js:260`), so the keyboard default is the destructive verb —
   Remove, Purge, Restore, Kill — and a reflexive Enter confirms. The
   Cancel button (`entModalNo`) is never the initial focus. This is the
   standing P0; every tier below is gated on fixing it. The dialog also
   has no `aria-describedby` for the consequence body, the Yes button is
   always danger-styled even for non-destructive confirms (install,
   optimize, certificate), and one caller passes an options object the
   positional signature silently stringifies (`app.js:7981-7986`).
2. **Consequence copy is often genuinely good.** Tunnel removal names
   what dies, what survives and that the other side keeps its copy
   (`app.js:4641`, `:2072`, `:2189-2193`); purge lists services, units,
   configs and firewall rules and states the SSH keypair is preserved
   (`app.js:10766`); token rotation says the old token stops immediately
   and the new one shows once (`app.js:5476`); backup restore says it
   overwrites configs and units and restarts services (`app.js:8030`).
   But the quality is per-caller, not contractual: several confirms are
   English-only hardcoded strings (terminal `app.js:5643-5645`,
   `:5739`; restore `:8030`; purge `:10766`), and none state
   reversibility in a consistent place — "cannot be undone" appears in
   the agent flow only.
3. **Agent delete is the only type-to-confirm, and it is a separate
   modal system.** Deleting an agent opens an `.mtb-modal` that shows
   the agent name, status badge, a copy button and a paste button, and
   keeps Delete disabled until the typed name matches exactly
   (`meshtabs.js:82`, `:3636-3651`, `:3664-3668`). That is the right
   friction for an irreversible delete. But it bypasses `entConfirm`
   entirely: no focus trap wiring, no initial focus on the input or on
   Cancel, Escape handling is not the shared contract, and the disabled
   Delete is the only mismatch signal (no described-by hint state).
   Copy/paste helpers also weaken the intent slightly — they prove the
   operator can see the name, not that they read the consequence — so
   they stay only if the consequence text remains unavoidable.
4. **Inline arm/Undo is a third dialect, and its "Undo" is not undo.**
   Peer removal arms for 5 s: the button relabels `Confirm 5s` with a
   countdown and an inline box offers Undo (`app.js:1574-1593`,
   `:2244-2250`). Nothing has happened yet, so Undo only disarms; after
   the second click the delete is immediate and final, with a success
   toast and no recovery (`app.js:1595-1605`). The same entity confirms
   through the modal from the table view (`app.js:2183-2195`), so one
   action has two confirmation grammars depending on where it was
   clicked. The armed state is not announced, focus is not moved to the
   inline box, Escape does not disarm, and the 5 s window is a
   time-pressure pattern with no pause on hover/focus.
5. **There is no real undo anywhere.** No toast offers Undo after a
   destructive action; the only "undone" in the UI is the carrier swap
   reverting itself on failure (`app.js:6575`), which is backend
   rollback, not user undo. Restore points exist in places (network
   settings saved before Optimize, `app.js:6106-6119`; backup files
   before restore) but the confirm dialogs do not consistently name
   them, so reversibility is undiscoverable at the decision moment.
6. **Busy and double-submit protection is hand-rolled.** After confirm,
   some flows disable the trigger and show a spinner (`app.js:1597`),
   agent delete disables its button (`meshtabs.js:3690-3705`), others
   rely on `setBtnLoading`, which is defined twice and shadowed so
   `aria-busy` is dead (`app.js:117` vs `app.js:1542`, the second P0).
   The confirm dialog itself closes before the action runs, so a slow
   destructive call has no in-dialog progress, no cancelling state and
   no protection against re-opening the same confirm.
7. **Copy is not on the single system.** Zero of the 62 approved
   `state.*` keys from [state copy FA/EN](state-copy-fa-en.md) are wired
   into code, and `tuNoVitals` still renders as a raw key
   (`meshtabs.js:1756`). Per the SC9 manager verdict (2026-12-28): one
   copy system only, the 62 keys with exact FA/EN text are the sole
   source for state text, no parallel system, synonymous key or new
   hardcoded text; implementation wires the same 62 keys, adds
   `tuNoVitals` with the approved #200 text, and removes the 29 dead
   keys only after proof of no consumption, with tests. Confirmation
   verbs and consequence templates are UI/UX-owned text under the same
   rule; raw backend error text never reaches the user.

## 2. Confirmation tiers

Every destructive or hard-to-reverse action declares one tier. The tier
is chosen by reversibility and blast radius, never by which surface the
button happens to live on; the same entity uses the same tier from card,
table, detail and command palette.

| Tier | When | Pattern |
|---|---|---|
| T0 No confirm | Reversible in one click, no data loss, no service impact (toggle, dismiss, mark read) | Act immediately; result toast names the action; undo offered where Backend proves it |
| T1 Inline arm | Single entity, recoverable or low blast radius, context must stay visible | Arm in place with explicit Confirm/Cancel pair (not a countdown alone); no time pressure; Escape and focus loss disarm |
| T2 Modal confirm | Irreversible single entity, service restart, credential invalidation, security posture change | `entConfirm` contract §3: consequence, scope, reversibility, verb-labelled danger button, focus on Cancel |
| T3 Type-to-confirm | Irreversible and identity-bearing (agent delete), bulk/multi-entity, overwrite/restore, purge, anything that destroys other people's state | T2 plus typing the exact entity name (or count for bulk); Delete disabled until match; consequence unavoidable |

Rules:

- **Tier follows the action, not the surface.** Peer tunnel removal is
  one tier from card and table; today it is T1 in one place and T2 in
  another (§1.4) and that split is a defect, not a feature.
- **Bulk is always T3** and names the count and the entities; no bulk
  destructive action ships without manager verdict (D1: no bulk in
  phase 2) — this spec does not introduce one.
- **Security-posture changes are at least T2** (enable terminal, rotate
  token, remove domain/TLS, disable rescue): the consequence states the
  new exposure, not only the mechanics.
- **Overwrite is T3** (backup restore, replace tunnel, install over an
  existing engine): the dialog names what is overwritten and whether a
  safety copy is taken first; if none is taken, it says so.
- **A confirm is never a substitute for authorization.** Re-auth
  (password/2FA) stays where Backend requires it (terminal, backup key);
  type-to-confirm proves attention, not identity, and the copy must not
  imply otherwise.

## 3. The modal contract (T2/T3)

One component, one contract, replacing the `entConfirm` and `.mtb-modal`
delete dialects:

- **Focus starts on Cancel** (T2) or on the type-to-confirm input (T3,
  with Cancel one Tab away and Escape cancelling). The danger button is
  never the initial focus and never the Enter default. This closes the
  P0 at `app.js:260`.
- **Title is the verb plus the entity**: "Remove tunnel «name»?",
  "Delete agent «name»" — never bare "Confirm" or "Are you sure?".
  Entity names render in `<bdi>` so Latin names keep order in RTL.
- **Body is three short blocks, always in this order**: (1) what happens,
  (2) scope — what else is affected and what is explicitly not affected,
  (3) reversibility — "cannot be undone", or the named restore path.
  The tunnel-removal copy (§1.2) is the model; the blocks are
  `aria-describedby` targets so AT reads consequence with the title.
- **Buttons are verb-labelled**: Cancel (ghost) and the destructive verb
  (danger) — "Remove tunnel", "Purge services", "Restore backup".
  Non-destructive confirms (install, optimize, get certificate) use the
  primary style, not danger; danger styling means data loss or exposure.
- **Keyboard**: Escape and backdrop cancel; Tab traps inside; focus
  returns to the opener, or to the nearest surviving control when the
  opener's row was deleted. Enter activates only the focused button.
- **Type-to-confirm (T3)**: exact-match against the entity name as
  displayed, trimmed; mismatch keeps Delete disabled **and** shows the
  hint as text (not disabled-state alone); paste is allowed but the
  consequence block stays above the input; the input is `dir="ltr"` for
  Latin names with a localized label. For bulk, type the count.
- **Busy**: on confirm, both buttons disable, the danger button shows
  progress with `aria-busy`, and the dialog stays until the terminal
  result or hands off to a durable job surface; double-confirm and
  re-open during flight are impossible. This depends on the
  `setBtnLoading` P0 fix.
- **Result**: success and failure render as mapped, localized text on
  the owning surface plus toast; failure keeps the entity visible with
  its state re-read from Backend, never assumed. Raw backend text never
  reaches the user (SC9).

## 4. Undo and recovery honesty

- **Undo means post-action recovery.** A pre-action disarm is labelled
  Cancel, not Undo (§1.4). The word Undo appears only where Backend
  proves a restore path and its window; UI/UX invents no window length.
- **Where undo exists, the toast carries it** with the entity name, and
  the toast does not auto-dismiss before the proven window ends;
  keyboard and AT can reach the Undo action.
- **Where no undo exists, the dialog says so** in the reversibility
  block; silence is not neutrality. Agent delete already does this
  (`meshtabs.js:82`) and it becomes the norm.
- **Rollback claims require receipts.** "Restored", "reverted" and
  "cleaned up" render only on backend confirmation (swap revert,
  benchmark cleanup); otherwise the UI says unverified and names the
  manual step.
- **Safety copies are named before overwrite**: if restore/replace
  takes a pre-action backup, the dialog names it and where to find it;
  if it does not, T3 applies and the dialog states there is no safety
  copy.

## 5. Audit matrix (6 families × 8 checks = 48)

Checks: C1 tier fit and consistency across surfaces · C2 consequence +
scope + reversibility stated · C3 safe focus default (Cancel/input,
never danger) · C4 keyboard contract (Escape, trap, focus return) ·
C5 type-to-confirm where irreversible/identity-bearing · C6 undo/
recovery honesty · C7 busy, double-submit and terminal result ·
C8 single copy system, localized, no raw backend text.

| Family | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| Generic `entConfirm` (42+2 call sites) | partial | partial | fail | pass | fail | partial | partial | fail |
| Inline peer arm/Undo | fail | pass | partial | fail | fail | fail | partial | fail |
| Agent delete type-to-confirm | pass | partial | partial | partial | pass | pass | partial | partial |
| Tunnel/engine removal confirms | partial | pass | fail | pass | fail | partial | partial | partial |
| Backup restore / purge / overwrite | partial | pass | fail | pass | fail | fail | partial | fail |
| Terminal / token / domain security confirms | partial | pass | fail | pass | partial | partial | partial | fail |

**Tally: 11 pass / 21 partial / 16 fail of 48.** Safe focus (C3) fails in
four of six families because of the single P0 at `app.js:260`; fixing
that one line plus the `setBtnLoading` shadow (`app.js:117` vs
`app.js:1542`) moves more cells than any other change. Type-to-confirm
(C5) exists exactly once. No family passes C8 until the SC9 wiring
lands. Screenshots **0/108**, no sign-off.

## 6. Fix queue

| ID | Item | Owner |
|---|---|---|
| CD1 | Fix both P0s as gates: `entConfirm` initial focus to Cancel (`app.js:260`), `setBtnLoading` shadow so `aria-busy` lives | Frontend #1 |
| CD2 | One confirmation component implementing §3 (tiers, three-block body, verb buttons, danger only for loss/exposure, described-by, busy state); migrate `entConfirm` callers and the `.mtb-modal` agent delete onto it | Frontend #1 |
| CD3 | Tier registry: every destructive action declared T0–T3 with reversibility and blast radius; same tier from every surface (peer removal card/table split closed) | UI/UX, Frontend #1/#2 |
| CD4 | T3 for overwrite/purge/restore and identity-bearing deletes (backup restore, purge, replace tunnel); type entity name or count; hint text on mismatch | Frontend #1/#2 |
| CD5 | Inline arm rebuilt: explicit Confirm/Cancel, no countdown pressure, Escape/focus-loss disarm, announced state; relabel pre-action Undo to Cancel | Frontend #1 |
| CD6 | Reversibility block on every T2/T3 dialog; name safety copies and restore paths or state none exists; undo in toast only where Backend proves window | Frontend #1/#2, Backend evidence |
| CD7 | Busy/double-submit: dialog stays or hands to job surface, re-open blocked in flight, terminal result mapped and surface-persistent | Frontend #1 |
| CD8 | Localize all confirm copy (terminal, restore, purge, token, domain) through the single copy system; wire the 62 `state.*` keys (SC9), `tuNoVitals` #200 text, remove 29 dead keys only after proof + tests; no raw backend text | Frontend #1/#2, UI/UX text/acceptance |
| CD9 | Fix the options-object `entConfirm` caller (`app.js:7981-7986`) and audit all call sites for title/verb/consequence completeness | Frontend #1 |
| CD10 | QA evidence: Enter-on-open never confirms, Escape/backdrop cancel, focus return incl. deleted-row case, type-to-confirm mismatch, RTL/theme/forced-colors, keyboard/AT; screenshots stay 0/108 until executed | QA |

Acceptance: opening any destructive confirmation and pressing Enter
does nothing destructive; every T2/T3 dialog states what happens, what
else is affected and whether it can be undone, in the user's language;
irreversible identity-bearing and overwrite actions require typing the
name; Undo appears only where recovery is proven; and no destructive
action confirms differently depending on which surface launched it.
