# Code block process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (code-block anatomy, payload
classification presentation, copy and reveal text, and visual
acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a block of literal text — a command, a config, a log excerpt,
a bundle, a token, or recovery codes — is labelled, wrapped,
scrolled, selected, copied, masked, and revealed, and how it
is read in FA/RTL and EN/LTR, both themes, forced-colors,
narrow width, and zoom. It changes no payload, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.

Related merged standards: [design standard](design-standard.md),
[typography and spacing](typography-spacing-standard.md),
[empty and error state](empty-error-state-standard.md),
[feedback and toast](feedback-toast-standard.md),
[form and validation](form-validation-standard.md),
[modal and dialog](modal-dialog-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Block anatomy, label/copy text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Block component, pilot, copy service | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Payload meaning, secret classification, redaction | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend classifies every
payload before it reaches a block — public, operational, or
secret — states whether it is shown once, whether it may be
downloaded or shared, and what is redacted; UI/UX states how
that classification is presented. Neither may invent the
other's half: presentation never downgrades a secret to a
convenience, and a payload Backend has not classified does not
ship in a block until it is classified. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Code blocks on merged `dev` today

No code-block component ships. The words `code-block` and
`codeblock` appear nowhere in the ten panel files read, there
is no syntax highlighting, no line numbering, and no shared
header with label and copy action. What ships instead is at
least seven local dialects, each with its own surface, wrap
rule, scroll cap, and copy path, so the next literal-text
surface inherits whichever dialect its author copied.

The named class is the emptiest dialect: `.ent-code` declares
only the mono font, the 12px `--ent-code-fs` size, and tabular
figures (`enterprise.css:209`, `tokens.css:470`) — no surface,
border, padding, wrap, scroll, or direction. Its consumers
therefore look unrelated: cluster rules and join output are
bare hidden `<pre>` elements (`index.html:2255`, `2280`,
`app.js:11951`, `12004`), while the join code adds `.cl-code`
with pre-wrap, break-all, and select-all
(`enterprise.css:669`, `index.html:4014`). The fullest surface
is `pre.logs` (`index.html:231-234`): sunk background, border,
14px padding, internal scroll capped at 340px, pre-wrap — but
it is named for logs and reused for setup, join, and peer
output (`index.html:2412`, `2462`, `2520`), so one class means
both "log excerpt" and "command result" with no label saying
which.

The strongest anatomy is the agent outbox
(`meshtabs.js:2485-2493`, `enterprise.css:2791-2795`): a
header naming the payload, a labelled copy button, and a body
whose `<code>` is `dir="ltr"`, pre-wrapped, and break-word.
Beside it, an injected `.mtb-token` style re-implements the
same idea with frozen hex fallbacks and select-all
(`meshtabs.js:536`). The remaining dialects are one-offs: the
JSON preview `.jsonpre` with its own surface and 52vh cap
(`quantum-mesh.css:298-304`, `mesh.js:1892`), the Xray log
`.xr-log` capped at 180px with the last twelve lines only
(`enterprise.css:1024`, `app.js:6954`), `.ops-out`
(`enterprise.css:1633`), error `<pre>` inside `.eng-error`
(`enterprise.css:2052`, `app.js:13712`, `14375`), TLS snippets
composed from utilities with select-all and two different
height caps (`index.html:3439`, `3443`), and the wizard
install command `<pre class="cmd">` (`wizard.js:160`).

Secrets ride the weakest dialect. The metrics token and the
2FA recovery codes render in `<pre class="ent-help
u-select-all">` (`index.html:3320`, `3368`) — help-text styling
carrying a shown-once credential (`index.html:3319`,
`app.js:5477`, `5585`) — with no mask, no reveal toggle, no
copy button, and no warning beside the payload itself; the
recovery-code warning is baked into the copied text
(`app.js:5585`), so the operator copies the warning with the
codes. Copy itself is split: the shared `copyTextSafe` helper
(`app.js:10638`) is honest about failure, but its last
fallback is `window.prompt` carrying the payload, which puts
a secret in a browser prompt; and twenty-one direct
`clipboard.writeText` sites across five files bypass the
helper entirely. Copy buttons that exist use `u-btn-xs`
(`base.css:154`), below the 32px fine-pointer and 44px touch
floors. Direction is local too: some bodies declare
`dir="ltr"`, others inherit, so a command inside FA text can
reorder. `forced-colors` appears nowhere in the ten panel
files read, so every sunk surface and border is unproven in
that mode.

## 3. The code block contract

One block family with named variants — command, config, log
excerpt, bundle, and secret — built once and consumed by every
section. A block declares its payload class, its label, and
its wrap rule; it does not write its own surface, copy path,
or masking rule. Inline `<code>` inside a sentence is not a
block and keeps the inline treatment; a block is literal text
the operator reads whole, selects, or copies.

Every block is labelled in words before the payload: what it
is, where it runs or belongs, and — for a secret — that it is
secret and whether it is shown once. The label is the
accessible name of the region and of its copy action ("Copy
install command", never a bare "Copy" beside three blocks).
Payload text is literal and complete: never silently
truncated, tailed, or head-sliced without a stated count and
a way to the whole text; a log excerpt says how many of how
many lines it shows. Redaction is Backend truth applied
before the block, and a redacted block says it is redacted
rather than presenting the remainder as the whole payload.

Geometry is declared, not local. One token surface, border,
radius, and padding in both themes and every accent preset;
mono type at or above the 12px floor with tabular figures;
line height that survives 200% zoom. Wrap is a named choice
per variant: commands and bundles wrap with break-anywhere so
nothing is clipped, configs and logs scroll inside a labelled
region with contained overscroll and a stated height cap, and
no block scrolls the page sideways at the acceptance widths
1440, 1024, 768, and 375. A wrap toggle, where offered, is a
labelled pressed-state control that never changes the payload.
Line numbers, where a variant declares them, are decorative
for assistive technology, never copied, and never the only
reference to a line that matters. Syntax colour, if ever
introduced, is redundant decoration: meaning survives with
colour removed, in forced-colors system colours, and no
token colour implies a status Backend did not publish.

Selection and copy are honest. The payload is selectable text,
never an image, never `user-select: none`; select-all on
click, where used, is declared in the label and never traps
partial selection. One copy service serves every block: the
copy action names its payload, success is announced only
after the write settles, failure offers an in-panel selectable
fallback and never `window.prompt`, and no toast, log, or
announcement ever contains the payload — least of all a
secret. Copy controls keep the 32px fine-pointer and 44px
touch floors and full keyboard operation. Download, where
Backend permits it, names the file before activation; share
is never offered for a secret or bundle payload.

Secrets get the strictest variant. A secret block is masked
by default with a reveal toggle carrying `aria-pressed`, copy
works without reveal, and reveal is an explicit operator act
that re-masks on close, navigation, or section change. A
shown-once secret says so beside the payload, in the label,
not inside the copied text, and its block never persists the
payload in page memory, storage, URL, or a screenshot fixture
beyond the stated moment. Recovery codes copy as codes only,
one per line, with the save-now warning as label text outside
the payload. An unclassified payload is treated as secret
until Backend classifies it.

Direction is fixed and stated. Code, commands, paths, and
identifiers are `dir="ltr"` and bidi-isolated inside FA text;
the label and surrounding explanation follow the interface
language. Mirroring never reverses a command, a flag, or a
path, and selection order follows the payload, not the page
direction. In forced-colors the block survives in system
colours with label, boundary, masked state, and copy action
still distinguishable; a block that reads only as a dark sunk
rectangle there has failed, not degraded.

## 4. States on the code block

The five states reach the block honestly. Loading reserves
the final block geometry with no invented payload lines.
Empty states which emptiness it is — nothing generated yet,
payload unavailable, or payload withheld — each with its own
copy and, where one exists, its next action; an empty block
never renders as a blank sunk rectangle. Error keeps no stale
payload dressed as current: a failed regeneration clears or
labels the previous payload with its Backend timestamp.
Partial payload — a tailed log, a redacted config — is
labelled partial with its count or redaction stated. State
text comes from the single copy system in section 7; a block
is never a second wording for a state.

## 5. What this process forbids

- A section-local surface, wrap rule, scroll cap, or copy
  path beside the shared block family.
- A secret in help-text styling, unmasked by default, or
  copied with its warning baked into the payload.
- `window.prompt` as a copy fallback, or any toast, log, or
  announcement containing the payload.
- Silent truncation, tailing, or redaction presented as the
  whole payload.
- A bare "Copy" beside several blocks, or a copy control
  below the 32px/44px floors.
- Payload as image, `user-select: none`, or select-all that
  traps partial selection.
- Syntax colour, line numbers, or surface tint carrying
  meaning that words do not.
- A command or path reordered by page direction, or a block
  scrolling the page sideways at narrow width.

## 6. Acceptance evidence

A block change is accepted on evidence, not on one calm
snippet: every variant proving label, payload class, and wrap
rule; a shown-once secret proving mask by default, copy
without reveal, re-mask on navigation, and warning outside
the payload; a failed copy proving the in-panel fallback with
no prompt and no payload in any toast; a tailed log and a
redacted config proving stated counts and redaction; keyboard
and touch proving selection, copy, reveal, and wrap toggle
without hover; FA/RTL proving commands unreordered inside
Persian labels; both themes, every accent preset, and
forced-colors with label and masked state distinguishable;
and the acceptance widths and 200% zoom with internal scroll
and no page sideways scroll. Green CI alone is not
acceptance, and no tally moves without merged evidence
re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Empty, withheld, partial, and stale-payload summaries are copy
  and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A token or install-command block inside
  that drawer keeps this contract at drawer width; until the
  drawer lands, the page drill-in is recorded debt, and this
  document claims no drawer exists. This is a decision, not an
  implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A block whose
  regenerate or reveal confirms through the shared confirmation,
  or whose loading state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk copy or export of payloads is
  introduced. No stale threshold is invented; D3/D12/Q1 require
  Backend/QA evidence, so no payload is aged or expired from
  presentation judgement.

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
one block score. A block change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one block family with named variants,
C3 payload class and label stated in words,
C4 secret masked, copy without reveal, warning outside payload,
C5 one copy service, honest failure, no payload in feedback,
C6 geometry at narrow width and zoom, direction fixed,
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
the only pass; the one-family, payload-class, secret, copy,
and geometry checks are partial because no code-block
component ships and literal text today is scattered local
dialects — a named class with font only, a log surface reused
for command output, an honest labelled outbox beside an
injected hex-fallback twin, JSON and error one-offs, TLS
snippets composed from utilities, shown-once secrets in
help-text styling with the warning baked into the copied
text, a copy helper whose fallback is `window.prompt` beside
twenty-one direct clipboard sites, and copy buttons below
the target floors — while real strengths exist locally: the
outbox header with named copy action and `dir="ltr"` body,
select-all on join and TLS payloads, and a copy helper that
announces only settled success, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| CBP1 | Manager verdict adopting this code block process | Manager, UI/UX |
| CBP2 | One block family: variants, label, wrap, scroll | Frontend #1, QA |
| CBP3 | Payload classification and redaction per block | Backend, Frontend #1 |
| CBP4 | Secret variant: mask, reveal, shown-once label | Frontend #1, UI/UX |
| CBP5 | One copy service; prompt fallback removed | Frontend #1, QA |
| CBP6 | Named copy actions at 32px/44px floors | Frontend #2, UI/UX |
| CBP7 | Stated truncation and partial-payload counts | Frontend #2, QA |
| CBP8 | Fixed LTR payload; forced-colors survival | Frontend #1, UI/UX |
| CBP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CBP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next command, config, bundle, token, or
recovery-code surface change so classification, masking, and
copy semantics apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
