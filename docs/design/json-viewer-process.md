# JSON viewer process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (JSON presentation, tree and
raw-text anatomy, secret presentation, copy/search text, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
structured JSON — a generated client config, an expert override,
an audit detail, or another Backend-published object — is
labelled, expanded, searched, copied, downloaded, masked, and
read in FA/RTL and EN/LTR, both themes, forced-colors, narrow
width, and zoom. It changes no payload or schema, implements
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
| Viewer anatomy, labels, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Viewer component, tree pilot, copy service | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Payload meaning, schema, secret paths, redaction | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
the object means, which paths are secret or redacted, whether
the whole payload may be copied or downloaded, and whether the
raw text or a normalized object is authoritative. UI/UX states
how that truth is presented. Presentation never guesses a
schema, downgrades a secret for convenience, or calls a
normalized rendering the original payload. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. JSON surfaces on merged `dev` today

No JSON viewer component ships. The words `role="tree"` and
`treeitem` appear nowhere in the ten panel files read, there is
no expandable node model, no path display, no in-payload
search, and no shared raw/tree switch. What ships instead is
one pretty-printed preview, one compact detail string, and one
editable expert field, each with its own fidelity and secrecy
behaviour.

The only named preview is the Xray client config:
`JSON.stringify(cfg, null, 2)` is escaped into
`<pre class="jsonpre">` (`mesh.js:1892`), styled as a sunk,
internally scrolling, `direction: ltr` block capped at 52vh
(`quantum-mesh.css:298-303`). Copy and download buttons sit
above it and start disabled until a config loads
(`mesh.js:1883-1884`, `1893-1894`), and the empty state honestly
asks the operator to choose a datacenter first
(`mesh.js:1885`). But the block has no accessible label naming
the payload, no node expansion, no search, no stated size or
node count, and no statement of whether the config contains
secrets or has been redacted. Copy bypasses any shared copy
service with a direct `navigator.clipboard.writeText`
(`mesh.js:1908-1910`); download serializes the same normalized
object to a named `.json` file (`mesh.js:1914-1919`). Neither
action states its payload class before activation.

The audit detail is the opposite dialect: each detail object is
compacted with `JSON.stringify(e.detail)` into one truncated
table cell whose full text lives only in a hover `title`
(`mesh.js:1822-1826`). Structure, types, and nesting are
therefore pointer-only, keyboard and touch get a clipped
string, and a secret-looking value would be exposed in the
cell, the tooltip, and the DOM with no classification step.

The expert override is an editable JSON textarea
(`app.js:7386-7388`, `enterprise.css:1113-1114`) with an honest
merge hint, but validation stops at "is a JSON object"
(`app.js:7457`): no line or column, no path to the offending
key, no duplicate-key or unknown-key statement, and no
distinction in presentation between a syntax error, a schema
error, and a Backend rejection. Its placeholder is an example,
not a label, and nothing states whether pasted secrets are
stored, echoed, or redacted.

`forced-colors` appears nowhere in the ten panel files read,
so every sunk preview surface and border is unproven in that
mode. Direction is the one consistent strength: the preview
and the expert field are both fixed `ltr`, so keys and values
do not reorder inside FA text.

## 3. The JSON viewer contract

One viewer family with named variants — read-only tree, raw
text, editable expert JSON, and detail excerpt — built once
and consumed by every section. A viewer declares its payload
label, its classification, and its fidelity; it does not write
its own expansion, search, masking, or copy rule. Tree and raw
are two views of one payload, never two payloads: switching
views preserves the selected path, the search query, and the
expansion state, and both views state the same label, size,
and classification.

Every viewer is labelled in words before the payload: what
the object is, which entity it belongs to, when Backend
generated it where that is published, and whether it contains
secrets, has been redacted, or is shown once. The label is the
accessible name of the region and of every copy or download
action ("Copy client config JSON", never a bare "Copy" beside
several payloads). Size is stated honestly — bytes and, for
the tree, node count — before the operator expands or copies
a large object.

The tree is a real tree, not indented text. Nodes carry
programmatic level, expanded state, and position; containers
state their child count and type (`object · 12 keys`,
`array · 3 items`); leaves state their type in words where
the type is not obvious from the value. `null`, empty string,
empty object, empty array, missing key, and redacted value
are six different presentations, never one blank. One Tab
stop enters the tree; arrow keys move and expand or collapse
with correct inline direction in FA/RTL and EN/LTR, Home and
End reach the ends, and type-ahead or search reaches a key
without tabbing through every node. Expand-all and
collapse-all are labelled controls that state their scope,
and a collapsed container that hides an error, a secret, or a
search match says so on the container row.

Search is declared, not implied. The viewer states whether it
searches keys, values, or both; matches are counted
(`3 matches in 2 branches`), ancestors of a match expand or
are marked, and clearing search restores the prior expansion
state. A masked secret value is never searchable, never
counted as a match, and never revealed by a highlight. The
selected node shows its full path in a copyable, bidi-isolated
form (`outbounds[0].streamSettings.sockopt.tcpKeepAliveIdle`),
and copy offers named scopes — value, subtree, path, or whole
payload — each stating what it will put on the clipboard
before activation.

Fidelity is stated, never assumed. Where Backend publishes
raw text, the raw view shows that text byte for byte and the
tree is labelled a parsed view. Where only a parsed object
exists, copy and download are labelled normalized, because
parsing has already discarded duplicate keys, original
formatting, and any number precision the transport could not
carry; the viewer never presents a re-serialization as the
original document. Large payloads degrade honestly: a stated
node or byte limit, a partial label with counts, and a way to
the whole payload by download where Backend permits it —
never a silent slice, a frozen tab, or a tree that stops
rendering without saying so. Invalid JSON in the editable
variant reports line, column, and nearest path in words,
keeps the operator's text intact, and separates syntax,
schema, and Backend rejection into three named outcomes.

Secrets get the strictest presentation. Backend classifies
secret paths before the payload reaches the viewer; a secret
node is masked by default in tree and raw alike, its key and
type remain visible so structure stays readable, and reveal
is an explicit per-node act with `aria-pressed` that re-masks
on navigation, section change, or view switch. Copy of a
subtree containing a masked secret either excludes the secret
with a stated omission or is refused with a stated reason —
it never silently copies the real value from behind the mask,
and never silently copies the mask as if it were the value.
Download of a payload containing secrets requires the same
classification statement as copy, names the file before
activation, and is never offered for a shown-once payload.
An unclassified payload is treated as secret until Backend
classifies it. No toast, log, announcement, screenshot
fixture, or search index ever contains a secret value.

Geometry and direction are declared, not local. One token
surface, border, radius, and padding in both themes and every
accent preset; mono type at or above the 12px floor; indent
per level from the spacing scale with a stated maximum depth
treatment instead of endless horizontal growth. The viewer
scrolls internally in a labelled region with contained
overscroll and never scrolls the page sideways at the
acceptance widths 1440, 1024, 768, and 375 or at 200% zoom.
Keys, paths, numbers, and identifiers are `dir="ltr"` and
bidi-isolated; string values keep their own direction inside
isolation so a Persian value reads correctly without
reordering the structure around it. Syntax colour, if ever
introduced, is redundant decoration: type and structure
survive with colour removed and in forced-colors system
colours, and no token colour implies a status Backend did not
publish.

## 4. States on the JSON viewer

The five states reach the viewer honestly. Loading reserves
the final viewer geometry with no invented keys. Empty states
which emptiness it is — nothing generated yet, an empty
object or array as a real value, payload unavailable, or
payload withheld — each with its own copy and, where one
exists, its next action; an empty viewer never renders as a
blank sunk rectangle. Error keeps no stale payload dressed as
current: a failed regeneration clears the previous object or
labels it with its Backend timestamp. Partial payload — a
node-limited tree, a redacted subtree, a truncated excerpt —
is labelled partial with its counts or redaction stated, and
the audit excerpt never again hides its whole value in a
hover `title`. State text comes from the single copy system
in section 7; a viewer is never a second wording for a state.

## 5. What this process forbids

- A section-local preview, excerpt, or expert field beside
  the shared viewer family.
- Indented text dressed as a tree, with no programmatic
  level, expanded state, or keyboard model.
- A secret value visible by default, searchable behind its
  mask, or copied from behind the mask without a stated
  omission or refusal.
- A re-serialized object presented as the original document,
  or duplicate keys and number precision lost without a
  normalized label.
- Silent truncation, node limits, or redaction presented as
  the whole payload; a full value reachable only by hover.
- A bare "Copy" beside several payloads, or copy/download
  controls below the 32px/44px floors.
- `null`, empty, missing, and redacted rendered as one blank.
- Syntax colour or indent carrying meaning that words and
  programmatic structure do not.
- Keys or paths reordered by page direction, or a viewer
  scrolling the page sideways at narrow width.

## 6. Acceptance evidence

A viewer change is accepted on evidence, not on one small
config: every variant proving label, classification, and
fidelity statement; a deep payload proving tree keyboard
operation, expand/collapse-all scope, and focus survival
across refresh; search proving match counts, ancestor
marking, and restoration of prior expansion; a masked secret
proving reveal, re-mask on navigation, unsearchability, and
copy omission or refusal; a large payload proving the stated
limit and partial label without a frozen surface; invalid
expert JSON proving line, column, and path with the text
intact; FA/RTL proving keys and paths unreordered around a
Persian string value; both themes, every accent preset, and
forced-colors with structure and masked state distinguishable;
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
  in its own sections. A JSON viewer inside that drawer keeps this
  contract at drawer width; until the drawer lands, the page
  drill-in is recorded debt, and this document claims no drawer
  exists. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A viewer whose
  reveal or download confirms through the shared confirmation,
  or whose loading state nobody can announce, inherits both
  wounds and is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand, so no bulk export of payloads and no
  presentation-side key sorting is introduced; key order is
  Backend truth. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no payload is aged or
  expired from presentation judgement.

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
one viewer score. A viewer change names the single denominator
it moves; moving a tally requires merged evidence re-measured
on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one viewer family with named variants,
C3 real tree semantics and complete keyboard model,
C4 secret paths masked, unsearchable, copy-safe,
C5 declared search, path display, named copy scopes,
C6 fidelity, states, geometry, and direction stated,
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
the only pass; the one-family, tree, secret, search/copy, and
fidelity checks are partial because no JSON viewer component
ships and structured payloads today are three local dialects —
a pretty-printed client-config preview with copy and download
but no label, tree, search, size, or classification statement,
an audit detail compacted into a truncated cell whose full
value lives only in a hover `title`, and an expert JSON
textarea whose validation stops at "is a JSON object" with no
line, column, or path — while real strengths exist locally:
the preview and expert field are fixed `ltr`, copy and
download start disabled until a payload exists, the empty
state asks for a datacenter before building, and the expert
field states its merge rule in words, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| JSV1 | Manager verdict adopting this JSON viewer process | Manager, UI/UX |
| JSV2 | One viewer family: tree, raw, expert, excerpt variants | Frontend #1, QA |
| JSV3 | Secret-path classification and redaction per payload | Backend, Frontend #1 |
| JSV4 | Masked secret nodes: reveal, re-mask, copy omission | Frontend #1, UI/UX |
| JSV5 | Tree keyboard model and expand/collapse scope | Frontend #1, QA |
| JSV6 | Declared search, match counts, path display | Frontend #2, UI/UX |
| JSV7 | Named copy scopes and download classification | Frontend #2, QA |
| JSV8 | Fidelity labels, large-payload limits, invalid-JSON paths | Frontend #1, Backend |
| JSV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| JSV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next generated-config, expert-JSON,
audit-detail, or structured-payload surface change so tree,
secret, and fidelity semantics apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
