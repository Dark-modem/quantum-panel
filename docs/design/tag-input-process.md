# Tag input process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (multi-value field anatomy,
token presentation, delimiter and duplicate semantics as
presented, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs how
a field that holds several values at once — forwarded ports,
allowed IPs, source lists — is entered, tokenised, validated,
removed, and reported, in FA/RTL and EN/LTR, both themes,
forced-colors, narrow width, and zoom. It changes no token
grammar, no limit, and no endpoint, implements nothing, waives
no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

Related merged standards: [design standard](design-standard.md),
[form and validation](form-validation-standard.md),
[empty and error state](empty-error-state-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[typography and spacing](typography-spacing-standard.md),
[search, filter and toolbar](search-filter-toolbar-standard.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Tag anatomy, token text, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Tag component, tokenising pilot | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Token grammar, limits, duplicate truth | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
one token may be — its grammar, its bounds, how many tokens a
field may hold, whether duplicates, ranges, or mappings are
legal, whether order means anything, and what an empty list
means. UI/UX states how that truth is presented: the delimiter
in words, the token chip, the per-token error, and the count.
Presentation never invents a grammar, never silently drops a
token the operator typed, and never lets a parse fallback send
a different list than the one on screen. A design token is
never a credential token; server and credential-token matters
stay with DevOps.

## 2. Multi-value surfaces on merged `dev` today

No tag-input component ships: the words `tag-input` and
`chip-input` appear nowhere in the ten panel files read, and
multi-value entry is four local dialects. Exactly one surface
tokenises — the edit-peer ports editor, with a chip box
(`index.html:3813`), a labelled add field and Add button
(`index.html:3818-3821`), and per-token removal
(`app.js:9600-9611`). Everywhere else the list is one string
the operator must punctuate correctly: comma-separated port
fields (`index.html:3709-3711`, `3875`; `app.js:1970`), and
one-per-line textareas for the terminal allowlist
(`index.html:3389`), spoof sources (`app.js:6656-6657`), and
tester sources (`app.js:6790-6791`). The same quantity —
forwarded ports — is therefore chips in one dialog, a comma
string in three others, and the operator cannot tell from the
silhouette which grammar governs.

Parsing is silent and divergent. The allowlist splits on any
whitespace or comma (`app.js:5621`) although its label says
one per line; the spoof and tester lists split on newline
only (`app.js:6719`, `6808`), so a comma-joined paste that the
allowlist accepts becomes one invalid token there. Port
strings split on comma or space and are coerced with `Number`
and filtered to positive values (`app.js:2040`,
`topology.js:2214`), so a mistyped token vanishes without a
word — the list sent is shorter than the list typed, and
nothing says so. The Xray wizard keeps unparseable tokens as
`NaN` and validates afterwards (`app.js:7442-7448`), the
honest pattern, but it exists once. No surface states a token
count, a maximum, or what empty means beside the field,
except the allowlist's honest "empty = any"
(`index.html:3389`) and the agents hint that port 22 is not
allowed (`index.html:3711`), a rule no client check enforces
before submit.

The one tokenising surface is also the strongest validation
in the panel and still falls short of a family contract. It
checks grammar, range direction, and bounds per token and
rejects an exact duplicate by name (`app.js:9619-9655`), and
refuses to save an empty list (`app.js:9662-9666`). But its
remove control is a bare `×` named only by a hover `title`
(`app.js:9603-9604`), below the 32px fine-pointer and 44px
touch floors, unreachable by name for touch and assistive
technology; the chip box has no list semantics, no count, and
no live announcement when a token is added or removed; the
warning box is not wired to the field with
`aria-describedby` — that attribute appears only six times
panel-wide — and its text is hardcoded English beside
localised neighbours. Paste of several values at once is not
handled: the add field takes one token, so pasting
"443, 8080" fails the grammar instead of becoming two chips.
The shared `setFieldError` helper still has zero call sites
(`app.js:122`), so every other multi-value field reports a
bad token as a toast or raw Backend text, never beside the
token that failed. `forced-colors` appears nowhere in the ten
panel files read, so chip, remove glyph, and invalid state
are unproven in that mode.

## 3. The tag input contract

One tag family with named variants — chip editor, delimited
string, and line list — over one Backend-published token
grammar per field. The variant is a presentation choice, not
a grammar choice: the same list edited on two surfaces
accepts the same tokens, the same delimiters, and the same
duplicates rule, or the difference is named on the field
itself. A field declares its token grammar, its delimiters,
its maximum count, its duplicate rule, and its empty meaning
before the operator types; none of it is discoverable only by
failing.

Entry is tokenising wherever tokens are discrete. Typing a
delimiter, pressing Enter, or leaving the field commits the
pending text as a token; pasting a delimited block commits
every value in it at once, each validated, none silently
dropped. The delimited-string and line-list variants remain
only where the Backend grammar genuinely is free text, and
they state their delimiter in the label — "one per line" or
"comma separated" — and parse exactly that, never a wider or
narrower set than the words promise. Whitespace around a
token is trimmed by declared rule, and the committed token
shows the value that will be sent, so what is on screen is
what leaves the panel.

Validation is per token and beside the token. A token that
fails grammar, bounds, or eligibility stays visible, marked
invalid in words — not colour alone — with the failed rule
named beside the field through `aria-describedby`, and the
valid tokens around it are neither discarded nor blocked
from inspection. A duplicate is rejected or merged by the
declared rule and says which, naming the token, as the ports
editor already proves. A token the client cannot judge is
sent only under a declared server-checks rule, and a server
rejection names the offending token in mapped copy; raw
Backend text is never the message, and a parse fallback that
quietly shortens the list is forbidden.

Removal and editing are complete by keyboard and touch.
Each token's remove control is named in words for assistive
technology — "Remove port 8080", never a bare `×` with a
hover title — and meets the 32px fine-pointer and 44px touch
floors. The token list is one Tab stop with arrow-key travel
across tokens in inline direction, correct in FA/RTL and
EN/LTR; Backspace on an empty entry field reaches the last
token only by declared rule and never deletes silently.
Removing a token announces the removal and the remaining
count once, without stealing focus; editing a token in place
or returning it to the entry field never loses the rest of
the list. Clear-all, where offered, is a labelled action with
its blast radius stated, distinct from removing one token.

Count, limit, and empty are stated, not implied. The field
shows its token count against the Backend-published maximum
where one exists — the agents label already promises 1-20 —
and reaching the limit says so in words instead of refusing
keystrokes silently. Empty has one declared meaning per
field, stated beside it: no restriction, none forwarded, or
not yet set are three different sentences, and an empty list
that may not be saved says so before submit, not after.
Order is Backend truth: where order matters the field says
so and tokens can be reordered by keyboard; where it does
not, no presentation sort is imposed.

Geometry and direction are declared, not local. One token
treatment for chip, entry field, remove control, count, and
invalid mark in both themes and every accent preset; tokens
wrap without hiding the entry field or the count at narrow
width, and the surface never scrolls the page sideways at
the acceptance widths 1440, 1024, 768, and 375 or at 200%
zoom. Technical tokens — ports, IPs, CIDRs — stay
`dir="ltr"` and mono inside an RTL page, bidi-isolated so a
range or mapping never reorders. State survives in
forced-colors system colours with words: committed, invalid,
duplicate, at-limit, and disabled are each readable with
colour removed. A token that is a secret is never a chip:
secret values follow the masked-secret contract, not this
one.

## 4. States on the tag surface

The five states reach the field honestly. Empty distinguishes
no tokens yet, tokens removed down to none, and a list the
Backend has not loaded, each with its own copy and next
action; an unloaded list never renders as an empty one.
Loading reserves the field's final geometry and keeps typed
tokens intact. Error in the underlying data keeps the tokens
visible and labelled, never collapsing into an empty field
that invites re-entry over live values. A stale list is
labelled with its Backend timestamp rather than dressed as
current, and no stale threshold is invented. Partial data —
some tokens accepted, others rejected by the server — states
which tokens stand and which failed, by name, so a partial
save is never read as a complete one.

## 5. What this process forbids

- A section-local multi-value grammar beside the shared
  family; the same list as chips here and a comma string
  there with no named difference.
- A label promising one delimiter while the parser splits on
  another, or a paste that commits fewer tokens than it held.
- A token silently dropped, coerced, or filtered by a parse
  fallback; the sent list differing from the shown list.
- A bare `×` remove control named by hover title alone, below
  the 32px/44px floors, or a token list with no keyboard model.
- An invalid token reported only by toast or raw Backend
  text, with the token itself unmarked and unnamed.
- A maximum, duplicate rule, or empty meaning discoverable
  only by failing; keystrokes refused silently at a limit.
- Backspace or clear-all deleting tokens without a declared
  rule, an announcement, and a stated blast radius.
- A secret rendered as a readable chip, or a token echoed
  into a toast or log line.

## 6. Acceptance evidence

A tag change is accepted on evidence, not on one happy list:
every variant proving its stated grammar against the
Backend-published rule, including a boundary token, a
duplicate, a range or mapping where legal, and a token the
grammar excludes; paste of a delimited block proving every
value commits or is named invalid, none dropped; the same
list on two surfaces proving one grammar, one delimiter
statement, and one duplicate rule; removal by pointer, by
keyboard, and by touch proving the named control, the
32px/44px floors, focus retention, and the announced count;
the limit proving the stated maximum in words with no silent
refusal; empty proving its declared meaning distinct from
unloaded and from error; a screen-reader pass proving token
add, remove, invalid, and count each announced once with no
focus theft; FA/RTL proving technical tokens unreordered and
arrow travel mirrored; both themes, every accent preset, and
forced-colors with every state readable in words; and the
acceptance widths and 200% zoom with no page sideways scroll.
Green CI alone is not acceptance, and no tally moves without
merged evidence re-measured on its own denominator.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and
  exact FA/EN text of #77 are the single source for state text. No
  parallel system, synonymous key, or new hardcoded text may be
  created. Implementation wires the same 62 keys, adds
  `tuNoVitals` with the approved #200 text, and removes the 29 dead
  keys only after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX owns text
  and acceptance; QA verifies. Zero of 62 keys are wired today.
  Delimiter statements, duplicate sentences, limit text, and
  empty meanings are copy and follow the same rule.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer
  shell and the agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer connection only
  in its own sections. A tag field inside that drawer keeps its
  tokens, count, and invalid marks intact across open and return;
  until the drawer lands, the page drill-in is recorded debt, and
  this document claims no drawer exists. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117`
  versus `1542`) with dead `aria-busy` block acceptance in every
  section until closed with merged evidence. A tag surface whose
  destructive confirmation focuses the danger action, or whose
  applying state nobody can announce, inherits both wounds and
  is not accepted while they stand.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand, so a token list is never a bulk-selection column and no
  presentation sort reorders a list whose order is Backend truth.
  No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no token list is aged or expired from presentation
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
one number score. A tag change names the single denominator
it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one tag family with named variants,
C3 grammar, delimiter, and limit stated in words,
C4 per-token validation beside the token,
C5 named removal with keyboard model and count,
C6 truthful empty, duplicate, and partial states,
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
the only pass; the one-family, grammar, validation, removal,
and state checks are partial because no tag component ships
and multi-value entry today is four local dialects — one
chip editor (`index.html:3813`, `app.js:9600-9611`), comma
strings (`index.html:3709-3711`; `app.js:1970`), and
one-per-line textareas (`index.html:3389`; `app.js:6656`,
`6790`) — with parsers that split wider or narrower than
their labels promise (`app.js:5621` versus `6719`) and
coerce-and-filter fallbacks that silently shorten the list
(`app.js:2040`), while real strengths exist locally: the
ports editor's per-token grammar, bounds, and named duplicate
rejection (`app.js:9619-9655`), the allowlist's stated empty
meaning, and the wizard's validate-after-parse honesty
(`app.js:7442-7448`), while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| TGI1 | Manager verdict adopting this tag input process | Manager, UI/UX |
| TGI2 | One tag family: chip editor, delimited, line list | Frontend #1, QA |
| TGI3 | Published token grammar, limit, duplicate rule | Backend, Frontend #1 |
| TGI4 | Delimiter statement matching the parser exactly | Frontend #1, UI/UX |
| TGI5 | Per-token validation beside the token, named rule | Frontend #1, UI/UX |
| TGI6 | Named removal, keyboard model, announced count | Frontend #2, QA |
| TGI7 | Paste commits every value or names the invalid | Frontend #2, UI/UX |
| TGI8 | Stated count, limit, and empty meaning per field | Backend, Frontend #2 |
| TGI9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TGI10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next ports, allowlist, source-list, or
multi-value field change so grammar, delimiter, and duplicate
semantics apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
