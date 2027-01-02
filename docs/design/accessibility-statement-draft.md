# Accessibility statement — draft

Owner: Quantum UI Lead — UI/UX. Status: draft for manager verdict; not published.
Scope: the six sections dashboard, agents, topologies, tunnels, cores, benchmark.
This draft makes **no compliance claim**: no WCAG conformance level is claimed,
because assistive-technology execution has not happened and known limitations
below are still open. Screenshots are 0/108 taken (94 shootable, 14 blocked);
there is no sign-off.

## 1. What this statement is

A user-facing accessibility statement may only be published after manager
verdict, after the limitations in §3 are either closed with merged evidence
or explicitly accepted for publication by the manager, and after a real
contact route exists. No contact address, response time, or legal wording is
invented here; those are manager/Backend/DevOps inputs (queue AS1–AS3).

## 2. Measured baseline (merged evidence only)

Pending pull requests receive no credit; only merged `dev` evidence counts.

| Denominator | Measured result |
| --- | --- |
| Visual criteria | 7 pass / 41 partial / 11 fail of 59 |
| Accessibility re-audit matrix | 0 pass / 43 partial / 5 fail of 48 |
| Keyboard / focus audit | 11 pass / 32 partial / 5 fail of 48 |
| RTL / theme review | 12 pass / 35 partial / 1 fail of 48 |
| Frontend pilot acceptance | 0 pass of 48 |
| Screenshots | 0 taken of 108 (94 shootable, 14 blocked) |
| State copy wiring (SC9) | 0 of 62 approved keys wired |

Unlike denominators are never summed, averaged, or turned into one score.

## 3. Known limitations (must stay in any published statement until closed)

1. **P0 — danger confirmation focus.** `entConfirm` initially focuses the
   danger button (`app.js:260`), so a stray Enter can confirm a destructive
   action. Gate: Frontend #1 fixes focus to Cancel; QA verifies by keyboard.
2. **P0 — loading state.** `setBtnLoading` is shadowed (`app.js:117` versus
   `1542`) and `aria-busy` is dead, so busy state is not announced reliably.
   Gate: Frontend #1; QA verifies with a screen reader.
3. **State copy not wired (SC9).** One copy system only: the 62 approved
   `state.*` keys are the single source, `tuNoVitals` takes its approved
   text, and 29 dead keys are removed only after proof of no consumption
   plus tests. No parallel system, synonymous key, or new hardcoded text.
   Until wired, some state text may be missing, raw, or inconsistent.
   Owners: Frontend #1 and Frontend #2 in their own sections; UI/UX owns
   text and acceptance; QA verifies.
4. **Agent detail surface (DD1).** D5 is formally amended: agent detail is
   an inline-end detail drawer, the separate detail page is removed, and
   dialog is only for confirmation or a limited form. Drawer shell and
   agent-detail connection are both Frontend #1; text and acceptance are
   UI/UX; QA verifies; Frontend #2 connects the drawer only in its own
   sections. This is a decision, not an implementation claim; until merged
   and verified, detail navigation and focus behaviour remain a limitation.
5. **Forced-colors.** No forced-colors layer exists yet, so status and
   chart encoding may not survive Windows High Contrast / forced-colors.
6. **Charts and graphs.** Inspection is pointer-led on some surfaces;
   keyboard and touch equivalents and text alternatives are not complete.
7. **No assistive-technology execution yet.** Screen-reader, device, zoom,
   and forced-colors runs are planned, not executed; zero valid AT runs are
   claimed. Code audit results are not presented as AT results.

## 4. Publication rules

- The statement names the exact build/commit it describes; evidence never
  transfers between commits.
- Every limitation removed from the statement needs merged evidence plus a
  re-measurement on the same denominator; a green CI alone is not acceptance.
- No percentage, conformance level, or “accessible” claim appears without
  executed keyboard, AT, device, and screenshot evidence on that build.
- FA and EN versions carry identical limitations; neither language may
  soften a limitation the other states. State text follows SC9 only.
- The statement itself meets the standard it describes: semantic headings,
  no information by colour alone, 200% zoom without loss, RTL and LTR.

## 5. Readiness matrix (6 sections × 8 checks = 48)

Checks: (1) limitations disclosed, (2) owner named, (3) keyboard evidence,
(4) AT execution, (5) forced-colors, (6) zoom/reflow evidence,
(7) SC9 copy wired, (8) screenshot evidence.

| Section | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | pass | partial | fail | fail | partial | fail | fail |
| agents | pass | pass | partial | fail | fail | partial | fail | fail |
| topologies | pass | pass | partial | fail | fail | partial | fail | fail |
| tunnels | pass | pass | partial | fail | fail | partial | fail | fail |
| cores | pass | pass | partial | fail | fail | partial | fail | fail |
| benchmark | pass | pass | partial | fail | fail | partial | fail | fail |

Tally: 12 pass / 12 partial / 24 fail of 48. Disclosure and ownership pass
everywhere; AT execution, forced-colors, SC9 wiring, and screenshot evidence
fail in all six sections. Screenshots 0/108; no compliance or sign-off claim.

## 6. Queue

| ID | Item | Owner |
| --- | --- | --- |
| AS1 | Verdict: publish, hold, or rewrite this draft | Manager |
| AS2 | Real contact route and response commitment, or none claimed | Manager / Backend |
| AS3 | Legal wording review for the deployment's jurisdiction | Manager |
| AS4 | Fix P0 danger-confirmation focus; keyboard proof | Frontend #1, QA |
| AS5 | Fix P0 `setBtnLoading` shadow and dead `aria-busy`; AT proof | Frontend #1, QA |
| AS6 | Wire the 62 SC9 keys and `tuNoVitals`; remove 29 dead keys after proof + tests | Frontend #1 / #2, UI/UX, QA |
| AS7 | Implement DD1 drawer shell and agent-detail connection | Frontend #1, UI/UX, QA |
| AS8 | Forced-colors layer and chart text alternatives | Frontend #1 / #2, QA |
| AS9 | Execute AT, device, zoom runs; record evidence per build | QA, DevOps |
| AS10 | Take and approve the 108 screenshots; then re-measure this matrix | QA, UI/UX |

Dependency: none hard; this draft is independent and should receive a fresh
verdict and exact place before any publication. The design index update
remains last, after a recount.
