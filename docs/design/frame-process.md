# Frame process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (aspect-ratio frame
presentation, naming, ratio, fit, crop, placeholder,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every surface that reserves a shaped box for real content —
chart and graph frames, sparkline frames, logo and flag
frames, icon frames, media or embed frames if one is ever
approved, and the loading, empty, and broken states of each —
and how the ratio and the fit inside it are declared. It
changes no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Frame presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared frame treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Content meaning, eligibility, grouping and priority semantics | Backend | Backend | QA |
| Release, server, and credential-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
content exists and what priority means; UI/UX states how that
content is framed. Neither may invent the other's half:
framing never promotes, groups, or demotes content Backend
did not publish, and no priority or eligibility rule is
derived from a frame size or a local guess.

## 2. Frames on merged `dev` today

No frame component ships, and no `aspect-ratio` declaration
exists anywhere in the ten panel files. Shaped boxes are
rebuilt per surface from fixed pixel pairs, full-width plus
fixed-height pairs, and SVG viewBoxes. `viewBox` appears 325
times, `object-fit` only four times, `preserveAspectRatio`
six times, and there is no `<iframe>` and no `<video>` at
all, so a future embed would invent its frame from nothing.
The only global guard is `img, canvas, table { max-width:
100% }` (`index.html:69`), which caps width and says nothing
about ratio, height, crop, or the space reserved before the
content arrives.

Chart frames stretch by design and disagree about it. Six
SVG surfaces declare `preserveAspectRatio="none"`, so the
drawing distorts to whatever box it is given: the latency
history is a 300×60 viewBox forced into full width at 80px
tall (`index.html:3314`), the tunnel chart
(`meshtabs.js:1567`), the fleet sparkline
(`app.js:9122`, framed at full width by 44px in
`enterprise.css:326`), two dashboard chart hosts
(`app.js:12217`, `12657`), and the health wires
(`app.js:3789`). Neighbouring charts keep their ratio by
default instead: mesh traffic, map, and history SVGs
(`mesh.js:698`, `1061`, `1342`) and the topology graph
(`topology.js:908`) declare a viewBox with no
`preserveAspectRatio`, so the same kind of series is
distorted in one section and letterboxed in another, and no
surface states which behaviour its data needs. The topology
graph frame also forces `min-width: 640px` under a 900px cap
(`enterprise.css:1386`), so on a phone the framed graph is
wider than its container. Loading frames reserve a different
shape again: the MTR chart reserves 240px, or 180px under
640px, while loading and while empty
(`enterprise.css:504-515`), a height no loaded chart is
required to match, so content can still jump when it lands.

Image frames crop and contain by local accident. Engine
logos sit in a 40px square with the image capped at 28px and
`object-fit: contain` (`enterprise.css:1999-2002`), in a 46px
circle with the image at full size and `object-fit: contain`
(`enterprise.css:2986-2987`), and in a 16px badge, 13px in
the agents tab (`enterprise.css:3199-3201`), while flag
images fill a fixed 20×14 box with `object-fit: cover`
(`enterprise.css:2810`), cropping whatever does not match
that ratio, and the topology flag is a 20×14 SVG frame
(`enterprise.css:1292`; `topology.js:456`). No frame declares
its ratio as a ratio, no `object-position` exists, and a
missing or broken image has no named state: the box keeps
its pixels and says nothing. `forced-colors` appears nowhere
in the ten panel files, so a frame whose edge, ring, or
background carries meaning has no system-colour survival
story.

## 3. The frame contract

- **A frame must earn its ratio.** Content is framed only
  when it is real, Backend-published content and a manager
  verdict records why an unframed, natural-size layout would
  show it worse: a chart that must not jump, a logo that
  must align, a diagram whose geometry is the data. A frame
  never creates priority, grouping, or importance Backend
  did not publish, never crops data to look tidy, and never
  substitutes for a heading, label, or empty state.
  Inventing a frame dialect per section is forbidden.
- **One family, named variants, named ratio.** A framed
  surface is exactly one of: chart frame (series or graph in
  a reserved box); diagram frame (topology or map geometry);
  logo frame (engine or brand mark); flag frame (country or
  locale mark); icon frame (glyph in a fixed box); or embed
  frame (approved external media, none today). Each variant
  has one class or utility, defined once, and states its
  ratio as a ratio — `aspect-ratio` or an explicit viewBox
  contract — in the same rule, never as an unexplained
  pixel pair a later edit can drift apart.
- **Fit is declared, distortion is a decision.** Every frame
  states how content fits: contain, cover, fill, or stretch.
  `preserveAspectRatio="none"` and `object-fit: cover` are
  verdict-backed choices recorded per variant, because one
  distorts data and the other discards it; neither is a
  default copied from a neighbour. Cropped content keeps a
  named route to the whole — the full value, image, or
  series reachable without hover — and `object-position`
  or its SVG equivalent is stated wherever the crop is not
  centred.
- **The reserved box is the landed box.** Loading, empty,
  error, and loaded states of one surface share one frame:
  the placeholder reserves exactly the ratio and height the
  content will take, at every width, so nothing jumps,
  reflows, or changes ratio when data arrives, fails, or is
  absent. Unknown, unmeasured, and broken content is a named
  state in words inside the same frame, never a collapsed
  box, a zero-height frame, or the previous content shown
  as current.
- **Frames never overflow or hide.** At 1440/1024/768/375
  and 200% zoom, no frame forces a minimum width wider than
  its container, there is no page horizontal scroll, and a
  diagram that cannot shrink scrolls inside its own
  labelled region or restacks with its labels restated in
  words — never silently clipped to keep its ratio. Frame
  height caps and ratio changes at collapse widths are
  declared per variant, not discovered per surface.
- **Identity and state are stated in words.** A frame is
  layout, not meaning: the chart title, logo name, or flag
  country is stated in words beside the frame or as its
  accessible name, a decorative frame is hidden from
  assistive technology so identity is announced once, and
  removing the frame loses no information, only arrangement.
  Ring, disc, crop, and background alone never encode
  status, freshness, or severity; unknown or stale content
  is named in words under D3/D12/Q1, never framed apart to
  imply it. Latin identifiers and numbers stay isolated in
  `<bdi>` under Q4.
- **Direction is logical, never physical.** Frames use
  logical properties and inline-axis alignment; a chart or
  diagram that must stay LTR inside FA/RTL says so as a
  recorded decision with its axis labels still readable,
  and FA/RTL and EN/LTR frame identically otherwise. A
  crop anchor is stated in logical terms where the content
  has a reading direction.
- **Keyboard, touch, and motion agree.** With no pointer at
  all, every action inside or beside a frame is reachable
  in logical order with visible focus the frame never
  clips, and the frame adds no tab stop or announcement of
  its own. A frame that is also a control keeps the 32px
  fine-pointer and 44px touch floors (`tokens.css:77-78`,
  `base.css:191-194`); a decorative frame takes no tab
  stop. In forced-colors, frame edges and marks survive in
  system colours and words; under reduced-motion, any frame
  resize or reveal transition stills without moving content.

## 4. Proposal gate

Every frame change is one record naming: the change
class (add, re-variant, re-ratio, re-fit, re-crop,
restyle, remove); why natural-size layout cannot show the
content as well; the content and priority as published by
Backend, including what frame size means; the
variant, ratio, and fit; the surfaces and sections affected; the
frame and call-site denominator counted on merged `dev`
before the change, script-injected styles included; measure
token and overflow behaviour; dialog geometry at collapse
widths where relevant; text and number alignment rule;
direction behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert.
A record missing any field is returned, not queued.
Repurposing a frame to fake priority, crop away
required content, or carry state is forbidden. No
priority, grouping, or eligibility is invented here; an unproven frame
stays unbuilt. A proposal without a
manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Frame proof, every change

Proof is per surface, never per framed box in isolation, in
FA and EN, light and dark.

- Every framed surface actually takes effect at its declared
  ratio and fit: the variant rule applies at that call site,
  verified in the rendered layout, not assumed from the
  class name.
- Loading, empty, error, and loaded states share one frame;
  nothing jumps or changes ratio when content lands or
  fails, and broken content is named in words.
- At 1440/1024/768/375 and 200% zoom, no frame overflows its
  container, no data is cropped or hidden without a named
  route to the whole, and no page horizontal scroll appears.
- Distortion and crop match the recorded verdict per
  variant; series geometry is never silently stretched in
  one section and letterboxed in another.
- Identity and state read from words beside the frame or
  its accessible name; removing the frame loses no
  information.
- FA/RTL and EN/LTR frame identically by logical
  properties; any LTR-locked diagram is recorded with
  readable labels.
- With no pointer at all, every framed action is reachable
  in logical order with visible, unclipped focus, and
  control frames keep the 32/44 floors.
- In forced-colors, no state signal was secretly carried by
  a frame edge, ring, or background; under reduced-motion,
  frame transitions still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never frame acceptance, and code reading alone
never passes an overflow, crop, or placeholder item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected styles included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, ratio, and fit before the verdict,
   not after.
3. **Implement** — Frontend #1 changes the shared frame
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2 adopts
   in its own sections. Variant, ratio, fit, and parity
   change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both
   directions; the denominator never silently shrinks, and a
   removed dialect needs scripted proof of no consumption on
   the merged tree, including dynamically built references,
   plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Framed state blocks follow
  the same rule; no label is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Framed content
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No frame change waives either gate; a framed
  destructive action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no content is framed or
  labelled fresh, stale, online, or offline from an invented
  age, and no bulk-selection frame pattern is introduced
  under D1.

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
one frame score. A frame change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and ratio only, C3 fit and
crop declared, C4 placeholder and landed geometry declared,
C5 direction logical in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and ratio, fit and crop, placeholder
geometry, logical direction, and keyboard/touch/RTL/
forced-colors are partial because no `aspect-ratio` exists,
shaped boxes are rebuilt from pixel pairs and viewBoxes,
six chart surfaces stretch with `preserveAspectRatio="none"`
while neighbours letterbox, flags crop with `object-fit:
cover` and no route to the whole, loading frames reserve
heights no loaded chart must match, a framed graph forces a
minimum width wider than a phone, and no forced-colors layer
exists, while both P0 gates and screenshot evidence fail in
every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| FRM1 | Manager verdict adopting this frame process | Manager, UI/UX |
| FRM2 | One frame family, named variants and ratio; retire dialects | Frontend #1, UI/UX |
| FRM3 | Fit and crop declared; distortion verdict per variant | Frontend #1, Backend |
| FRM4 | Placeholder and landed geometry share one frame | Frontend #1, QA |
| FRM5 | Logo and flag frames named; broken state in words | Frontend #2, Backend |
| FRM6 | Logical direction only; record LTR-locked diagrams | Frontend #2, UI/UX |
| FRM7 | Control frames keep 32/44 floors when controls | Frontend #1, QA |
| FRM8 | Framed state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| FRM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| FRM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next chart frame, diagram frame, logo
frame, flag frame, or embed change so variant, ratio, fit,
and placeholder geometry apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
