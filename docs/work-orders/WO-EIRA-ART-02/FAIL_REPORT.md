# FAIL REPORT — WO-EIRA-ART-02 Artwork Remaster (Valkyrie Eira)

**Final verdict: FAIL / REJECTED. Original art kept.**
PO, 2026-12-14 08:08 KST: "반려해, 원본 유지해" (reject it, keep the original).
Gate D was never started. Live game and original assets are unchanged.
No PASS is claimed for the remaster direction at any point in this report;
structural/automated QA passes recorded along the way were never aesthetic
approval, and every internal selection was explicitly not PO approval.

- Work order: WO-EIRA-ART-02 REV.00, received 2026-12-13 20:10 KST
  (Artwork Engineering Correction & Vertical Slice Qualification,
  repo HyangDan2/CDXPilot0005, branch beta, Engineer Muse,
  target Artwork Remaster R1.0; previous WO-EIRA-ART-01 / R0.1 REJECTED).
- Execution window: 2026-12-13 20:10 KST → 2026-12-14 08:08 KST
  (Gate A→B→C autonomous, then 8 correction rounds + 2 style tests
  + 2 integrations, all inside the mandatory Gate C PO hold).
- Outcome: pipeline qualified, artwork direction never approved.
  The failure is aesthetic/topological (character proportions, style,
  and above all two-hand grip topology), not integration or code.

---

## 1. What was attempted, round by round

### Gate A — Root cause & pipeline correction (complete)
Diagnosed ART-01's structural failures (RC-1…RC-8): reference drift,
mass production before qualification, per-clip whole-sheet generation
(scale factors 0.5952–1.3175), no root/motion contract (move loop
IoU 0.50), flood-fill-only alpha (bow-interior residue 100%),
opaque "layers" hidden by opacity hacks (0.0% real transparency),
unfalsifiable QA, and wrong contract facts (real origin
(0.5, 0.8203125); weapons baked into SD frames, separate sword
fallback-only). Built the corrected pipeline: master-keyframe-first,
reference-conditioned, key poses + rigging/warp interpolation,
whole-sheet prompt generation prohibited, 4-stage alpha (bow residue
100→5.5%, halo 72.7→1.9/1000), magenta cutouts for real-transparency
Mid/Fore layers, procedural VFX retained, `visual_qa.py` gates.
This part succeeded and is reusable (§6).

### Gate B — Minimum viable artwork (complete, direction later rejected)
Master keyframe variant C (crisp high-contrast; attempt-1 variants
rejected for misreading reference mouth shading as a moustache,
fixed by fresh regeneration, not patching). Idle 8f (loop IoU 0.94),
Run 8f (IoU 0.84), Slash1 6 poses (WARN), grunt 16f (walk WARN
IoU 0.64), Gate 3 layers (Mid transparency 83.32%, Fore 81.82%,
magenta residue 0px), HUD (v23-D crop portrait + panel), procedural
VFX retained (sprite VFX FAIL 6/8, recorded, criteria not relaxed).
Known risk flagged at delivery: ~3-head chibi proportions, cuter/
younger than A01 "sharp noble", subject height 77% of cell.

### Gate C — Vertical slice integration (complete → PO HOLD)
Integrated Gate B only into fresh beta `8607fe4b` (v0.7.1) tree,
cell-level composition, untouched cells pixel-identical verified.
Build PASS, unit tests 192/192 PASS, assets:check PASS, before/after
screenshots + gameplay MP4 from the actual running game (headless),
layer originals + composite, grip zoom, performance comparison
(headless software rendering, not representative; real-device FPS
NOT RUN). GitHub Pages BLOCKED (main-Actions production deploy,
~78MB binary dist vs 16MiB text-only connector, no pre-approval
production deployment). Drive R0.2-VerticalSlice delivered private.
Mandatory PO hold entered; Gate D never started.

### Correction 1 — Sharp-noble proportions (cel style)
PO: "캐릭터 비율부터 다시 잡아, sharp noble 방향으로" (2026-12-13
21:12 KST). Five fresh adult master variants; A selected internally
(~5.5–6 head, idle bbox 408px = 97.1% of usable band; corrected the
earlier false premise — original is 57–61% of cell, not ~98%).
Idle/Run/Slash1 re-derived, visual QA PASS (slash tip margin
9→85px), grunt scaled 0.86 (relative ratio restored), tests 192/192.
Defects: slash windup blade disconnect, run passing toe-lean,
skirt billow.
PO: "다른 변형으로 다시 잡아" → variant C, but style wrong:
"C이긴 한데,, 도트그래픽 게임 같이는 안 보이노 발키리 프로파일
느낌인데 원작은" (2026-12-13 21:31 KST). Cel shading rejected.

### Correction 2 — Pixel art, 4px grid (style approved, grip rejected)
Variant-C proportions rendered as true dot graphic: 5 variants,
B fine-grid selected internally (adult 6–7 head, 4px grid /
128 logical, 48-color palette, binary alpha). Idle PASS, Run WARN
(passing flat plant achieved), Slash1 PASS (windup disconnect
fixed), grunt pixel restyle WARN, tests 192/192. Honest note: the
original sheet is technically smooth high-resolution rendering
(~29,934 unique colors, run-length median 1px) that merely *reads*
as dot graphic at game scale; round 2 implemented that read as a
real pixel grid.
PO: "잘했다. 근데 칼 잡은게 어색함 칼자루 방향이랑 손이
얼라인되어야 하는데. 마치 손을 덮은 느낌." / "픽셀은 이쁘다" /
"마음에 들어" / "ㅇㅇ 픽셀이긴하지만 성의는 있어야 해"
(2026-12-13 21:47 KST). Pixel style approved; grip awkward —
hands cover the hilt instead of aligning with its axis.

### Correction 3 — Grip/hilt alignment patch (rejected)
Diagnosis confirmed the PO's read exactly: hands were one gauntlet
blob off-axis, grip core fully occluded, no crossguard/pommel.
Hand-drawn pixel patch in hilt-axis coordinates: crossguard bar,
two fists stacked along grip, finger grooves, grip core exposed,
pommel visible; propagated Idle/Run/Slash1 (windup two-handed).
QA Idle/Slash PASS, Run WARN inherited, tests 192/192.
PO: "그립 다시 잡아" / "칼자루를 그리거" (draw the hilt itself) /
"지금은 칼자루 뒷손이 위로가는데" / "칼자루에 캐릭터 기준
앞손이 위로 가는게 맞음" (2026-12-13 22:52–22:53 KST).
Hand order specified: front hand UPPER, back hand LOWER.

### Correction 4 — Drawn hilt + hand order (all variants rejected)
Generation variants (4) all assembled the hilt wrong (grip between
crossguard and blade, or hands off grip) — rejected. Integrated
drawing adopted: blade → gold crossguard → leather grip core with
wrap lines → back hand LOWER + front hand UPPER → gold pommel,
drawn at 8× supersample, downsampled to frozen grid/palette.
Variant B selected internally. Idle/Slash PASS, Run WARN, 192/192.
PO: "전부이상함" (all of them are weird) / "원본이 제일 나은데"
(the original is best) (2026-12-13 23:01 KST).

### Correction 5 — Fresh whole-character masters (rejected on crossing)
PO: "캐릭터 통째로 새로 뽑아" / "손 순서가 중요할듯" /
"아까 캐릭터는 이쁘더라" (2026-12-13 23:01–23:02 KST).
20 whole-character generations, hand order as pass/fail gate #1;
15 rejected (generator reproduced the pretty character *with its
reversed grip*). Candidates N/Q/R/S/T all front-UPPER/back-LOWER
PASS — but with crossed forearms.
PO: "교차해서 잡으라는게 저 말이 아니잖아 ㅡㅡ 앞손은 정면으로,
뒷손은 후면으로 잡으라고" (2026-12-13 23:15 KST).
Not crossed: front hand grips from the front face, back hand
from the back face. This was the correct topology specification,
arriving after two rounds had optimized for the wrong one.

### Correction 6 — Front-face/back-face grip (all rejected)
38 fresh whole-character variants across 5 batches, **all rejected**:
the generator invariably puts the near/front hand LOWER and far/back
hand UPPER, both front-face — an anatomical prior no prompt, pose
guide, mirror, or edit instruction broke. Correct topology finally
appeared in a grip close-up generation (grip-ref4) and was composited
by hand onto a pretty base with redrawn forearms (candidates
AT/AS/AU, all gates PASS on paper).
PO: "전부 반려해" / "라운드5에서 자세를 원본이랑 더 비슷하게
해봐, 새로 그려" (2026-12-13 23:48 KST). Compositing read as
compositing; angular forearms, skirt clone seam.

### Correction 7 — Original pose, fresh redraw (grip still failing)
Pose landmarks measured from original (bbox 270×308, hilt center
waist, blade tip down-left, wide A-stance). 20 fresh generations;
pose gate PASS in candidates B3/C1/E4/D4/E1, but **no variant
strictly passed grip topology** — one fist covering hilt, second
hand hidden, or side-by-side fists. Pose and grip traded off
directly: original pose ⇒ generator converges to original's
overlapping-hands grip.
PO: "나쁘진 않은데, Round5 그림체로 해당 자세 가능한가?"
(2026-12-13 23:53 KST).

### Correction 8 — Round-5 style × round-7 pose (B4 picked, PARTIAL)
12 fresh generations; style + pose combined cleanly (honest trade:
original pose pulls proportions back toward original). Candidates
A1/A3/B4/C1/C3, grip strict PASS still not achieved; B4 best
readability (two hands, fingers over crossguard, both front-face,
pommel hidden). No forearm crossing.
PO picked B4 (2026-12-13 23:58 KST), grip PARTIAL accepted for
derivation, then supplied a fine-detail reference sprite:
"이 그림체로는 어렵나?" / "손이랑 자세가 마음에 안들어서" /
"폐기하긴 했는데" (2026-12-13 23:58 KST).

### B4 integration (4px baseline, completed in parallel)
Idle PASS (IoU 0.96), Run PASS (IoU 0.85), Slash1 FAIL root_jitter
only (bbox proxy artifact, recorded honestly, not relabeled),
build PASS, tests 192/192, assets:check PASS, evidence + Drive
delivered. Defects: in-game height 408px vs original ~313px
(visibly larger), grip PARTIAL inherited, background/HUD style
clash, walk cells still original art (style switch on transition).

### Style test 1 — Fine reference style (feasible, spec change)
Answer: not difficult, but requires spec change. Reference measured
603×826, clusters ≈4–5px ⇒ logical height ≈160–190px. Proposed
2px grid / 256 logical / 204px character / 96-color palette
(cell geometry unchanged, drop-in; all assets re-derive).
4 candidates, hands+pose improved vs B4, grip face assignment
PARTIAL in all, helm disc gold instead of red.
PO: "손 교차 ㄴㄴ" / "이거 손교차 ㄴㄴ" / "자세를 조금 더
원본같이 다이내믹하게" / "자세만임" (2026-12-14 00:01 KST).

### Style test 2 — No crossing, dynamic pose (master I picked)
12 fresh fine-style generations, dynamic original pose, red disc
12/12. Batch 1 mostly rejected (forearm diagonal across waist =
perceived crossing); batch 2 parallel-vertical forearms passed:
candidates D/I/J/L, arm-path overlays as evidence. Grip face
assignment still PARTIAL in all — no-crossing was the passed gate.
PO: "I로 가, 2px 스펙 승인해" (2026-12-14 07:48 KST).

### Master-I integration (2px, final attempt — REJECTED)
Master I normalized (height 404px), Idle PASS (IoU 0.86), Run PASS
(IoU 0.75), Grunt 2px PASS (IoU 0.98), Slash1 FAIL root_jitter
only (same proxy artifact), build PASS, tests 192/192,
assets:check PASS, console errors none, evidence + Drive delivered.
Defects: scale 404px vs original ~313px, grip face PARTIAL,
background/HUD clash, original-art transition switch.
PO final verdict: "반려해, 원본 유지해" (2026-12-14 08:08 KST),
then "fail report 작성" (write the fail report).

---

## 2. PO verdicts, verbatim (chronological)

| Date (KST) | Verdict |
|---|---|
| 2026-12-13 21:12 | "캐릭터 비율부터 다시 잡아, sharp noble 방향으로" |
| 2026-12-13 21:30 | "다른 변형으로 다시 잡아" |
| 2026-12-13 21:31 | "C이긴 한데,, 도트그래픽 게임 같이는 안 보이노 발키리 프로파일 느낌인데 원작은" |
| 2026-12-13 21:47 | "잘했다. 근데 칼 잡은게 어색함 칼자루 방향이랑 손이 얼라인되어야 하는데. 마치 손을 덮은 느낌." / "픽셀은 이쁘다" / "마음에 들어" / "ㅇㅇ 픽셀이긴하지만 성의는 있어야 해" |
| 2026-12-13 22:52 | "그립 다시 잡아" / "칼자루를 그리거" |
| 2026-12-13 22:53 | "지금은 칼자루 뒷손이 위로가는데" / "칼자루에 캐릭터 기준 앞손이 위로 가는게 맞음" |
| 2026-12-13 23:01 | "전부이상함" / "원본이 제일 나은데" / "캐릭터 통째로 새로 뽑아" / "손 순서가 중요할듯" / "아까 캐릭터는 이쁘더라" |
| 2026-12-13 23:15 | "교차해서 잡으라는게 저 말이 아니잖아 ㅡㅡ 앞손은 정면으로, 뒷손은 후면으로 잡으라고" |
| 2026-12-13 23:48 | "전부 반려해" / "라운드5에서 자세를 원본이랑 더 비슷하게 해봐, 새로 그려" |
| 2026-12-13 23:53 | "나쁘진 않은데, Round5 그림체로 해당 자세 가능한가?" |
| 2026-12-13 23:58 | B4 pick; "이 그림체로는 어렵나?" / "손이랑 자세가 마음에 안들어서" / "폐기하긴 했는데" |
| 2026-12-14 00:01 | "손 교차 ㄴㄴ" / "이거 손교차 ㄴㄴ" / "자세를 조금 더 원본같이 다이내믹하게" / "자세만임" |
| 2026-12-14 07:48 | "I로 가, 2px 스펙 승인해" |
| 2026-12-14 08:08 | "반려해, 원본 유지해" / "fail report 작성" |

Pattern: every approval was partial and immediately bounded
(style yes / grip no; pose yes / style change; master pick /
integration reject). No round ever received an unqualified
direction approval, and the two master picks (B4, I) were both
"least-bad candidate, proceed to evidence" decisions, not
direction approval. Treating picks as momentum was a process
error on our side: each integration was built on a PARTIAL.

---

## 3. Root causes of this failure

1. **Generator grip prior is effectively unbreakable at whole-
   character scale.** Across ~110 fresh whole-character generations
   (rounds 5–8 + style tests), the model invariably produced
   near-hand-lower / far-hand-upper, both front-face, second hand
   hidden or merged. Prompts, pose guides, mirroring, edit
   instructions, and reference conditioning on correct-grip images
   all failed to move it. Correct topology appeared exactly once,
   in a grip close-up (grip-ref4, round 6) — i.e. only when hands
   filled the frame.
2. **Hand topology is sub-resolution at sprite scale.** At 102
   logical px (4px) and even 204px (2px), front-face vs back-face
   assignment, finger wrap, and thumb side are a handful of pixels.
   Every round's honest verdict was the same: stack reads, face
   assignment PARTIAL/ambiguous. The PO could see it was wrong;
   the asset could not carry the information to be right. This is
   a specification-vs-medium conflict that was never escalated as
   a decision (accept ambiguity vs change pose/weapon vs hand-draw
   at production resolution) until it had consumed 5 rounds.
3. **Style / proportion / pose form a three-way tradeoff with no
   free corner.** Adult sharp-noble ⇒ side profile, legs together
   (round 5). Original pose ⇒ proportions pulled back to original
   (round 8). Fine detail ⇒ spec change + full re-derivation
   (style tests). Each round bought one axis by spending another,
   and the PO's target was all three at once — which is precisely
   the original sprite, hence "원본이 제일 나은데".
4. **Patch compositing reads as patch compositing.** Rounds 3, 4,
   and 6 (drawn fists, drawn hilt, composited close-up grip) all
   passed structural QA and all were rejected on sight
   ("전부이상함", "전부 반려해"). Pixel patches drawn in axis
   coordinates are geometrically correct and aesthetically foreign:
   angular forearms, clone seams, texture mismatch. The work
   order's own rule — repeated partial-fix failure ⇒ change method
   — was applied late; three patch rounds ran before fresh
   generation became the default.
5. **Specification arrived incrementally, and we optimized each
   increment as if final.** Hand order (round 4) → crossing
   interpretation wrong (round 5) → front/back face (round 6) →
   no crossing at all (style test 2). Each clarification was
   legitimate PO direction; the failure was ours for not
   consolidating the full grip specification (order + face +
   crossing + axis + hilt visibility) into one gate checklist
   before round 3, and for presenting PARTIAL-grip candidates
   as pickable masters instead of stopping at the blocker.
6. **Scale was never reconciled with the original.** Every
   integrated candidate stood 404–408px in-cell vs original
   ~313px — visibly larger in game, flagged as a defect in every
   integration report and never fixed, because height was locked
   to "97.1% of usable band" from a premise correction (original
   ≠ 98% of cell) that overshot into a new wrong constant.
7. **Automation PASS kept substituting for progress.** Tests
   192/192, assets:check PASS, loop IoU PASS in every integration.
   None of it was evidence the art was approvable, yet each
   integration consumed a full derivation+evidence cycle. The
   Gate C hold worked as designed (nothing shipped), but inside
   the hold we spent effort proving integration of unapproved art
   twice (B4, Master-I) instead of resolving the master first.

## 4. What was learned / qualified (real, reusable)

- **Pipeline (Gate A) is sound and proven end-to-end three times**
  (Gate C, B4, Master-I): master-first, key poses + rig/warp,
  cell-level composition into original geometry, untouched cells
  pixel-identical, sword+arms as one unit so grip cannot separate.
- **Alpha pipeline qualified**: 4-stage + despill; magenta keying
  honored by generator (border uniformity 0.99–1.0); real-
  transparency parallax (Mid 83% / Fore 82%, zero residue, no
  opacity hacks) — the ART-01 layer fraud is structurally fixed.
- **Visual QA gates work**: loop IoU, root jitter, boundary,
  transparency, scale; known proxy artifact (slash bbox root
  jitter from blade extremes, bottom-y std 0.0) characterized and
  recorded honestly instead of relabeled.
- **Pixel spec ladder measured**: 4px/128/48-color and
  2px/256/96-color both drop into unchanged 512-cell geometry;
  reference-style density quantified (≈2.4px cluster).
- **Original-sprite facts established**: origin (0.5, 0.8203125),
  weapons baked in frames, subject 57–61% of cell, smooth-render
  texture reading as dot graphic, pose landmarks measured.
- **Generator capability boundary mapped**: pretty sharp-noble
  pixel character — yes, repeatedly. Correct two-hand grip
  topology at character scale — no, ~110 attempts. Grip close-up
  topology — yes once. This boundary is the single most valuable
  fact for any revisit.

## 5. Preserved archives

All rounds preserved locally under
`~/workspace/work-orders/WO-EIRA-ART-02/` (gate-a … gate-c-master-i,
style-test, style-test2; ~13,400 files incl. checkouts) and in
Google Drive `(Agent)AICP/CDXPilot0005/R0.2-VerticalSlice/`
(private sharing), including split archives with SHA256SUMS +
restore instructions per integration:

- Gate C vertical slice: https://drive.google.com/drive/folders/1Lx4fulJOxtyFULTnPaItPdUKwOPx2sPU
- Correction 1 (sharp noble): https://drive.google.com/drive/folders/1ssGjJGQuhx7MYyp6ifApBgy30Aqr9q0f
- Correction 2 (pixel 4px): https://drive.google.com/drive/folders/1H4gu1W5XerHVpm8Aq0TwR0udkQz0GxV2
- Correction 3 (grip patch): https://drive.google.com/drive/folders/1caoqIRadLSdUS_kXI2DiGjknt_XldtB-
- Correction 4 (drawn hilt): https://drive.google.com/drive/folders/1Xa5n3Ahayhrz-jZYnDIayOsOxsXobgAc
- Correction 5 (fresh masters): https://drive.google.com/drive/folders/1wd2zd2Q9YhxSezfs3Gfjy11wuoAF-LLv
- Correction 6 (front/back face): https://drive.google.com/drive/folders/1ClWULisUT7lXsc0Imx8kJTeoEWNem-v0
- Correction 7 (original pose): https://drive.google.com/drive/folders/1DA9TkHmzmbanOIgibYKQbuD2BLIWKtOY
- Correction 8 (round5 style × pose): https://drive.google.com/drive/folders/18EYEDxx0BoEjmOyJWaA6Fw8Q9UzHWOo-
- B4 integration: https://drive.google.com/drive/folders/1e70vaDC7uzDMlLD_PSivIjLfHPRdaXcl
- Master-I integration: https://drive.google.com/drive/folders/1DE2rvSo1Chci_lRQkW-10zsVMbFKHFYz
- R0.1 failure archive (ART-01, untouched):
  https://drive.google.com/file/d/1hRrH37-SUpKXltgENhmra8Cciwi0KCNn/view
- Cover v23-D: frozen, sha256 verified unchanged throughout.

Rejected variants were preserved in every round (not deleted,
not presented as candidates). This FAIL_REPORT is filed alongside
them in the same Drive folder.

## 6. Original / live unchanged verification

- beta/main: no push, no merge, no deployment in any round.
  All integration happened in local fresh-copy trees; cell-level
  replacement with untouched cells pixel-identical verified,
  originals backed up per integration (`originals-backup/`,
  integration manifests with hashes).
- Live game https://hyangdan2.github.io/CDXPilot0005/ unchanged
  (Pages BLOCKED throughout: main-Actions = production deploy,
  dist ~76–78MB > 16MiB text connector, workflow files prohibited;
  no workaround attempted).
- Cover v23-D frozen; R0.1 archive untouched; gameplay/balance/
  collision code untouched (presentation-only changes in local
  trees, none shipped).
- Gate D (production expansion) and Gate E never started.
  NOT RUN items remain NOT RUN: real-device FPS/touch, official
  Playwright E2E, PO approval of any remaster direction.

## 7. Cost / effort summary

- Wall clock: ~12 hours across two days (2026-12-13 20:10 →
  2026-12-14 08:08 KST), of which Gate A–C ≈ 45 minutes and
  correction rounds ≈ 11 hours. The qualified slice was ready
  at 20:55 on day one; everything after was the grip/style/
  proportion search.
- Generations: ~150+ character/master variants across rounds
  (20 + 38 + 20 + 12 + 12 + style tests + Gate B/C sets), of
  which 5+3+5+5+4+4 were ever presented as candidates and
  2 (B4, I) reached integration. Candidate yield < 5%.
- Integrations built and evidenced: 3 (Gate C, B4, Master-I),
  each with derivation, build, 192/192 tests, captures, MP4,
  Drive archive. Zero shipped — correctly, per the hold.
- PO interactions: ~15 verdicts/picks, each short; the PO's
  direction was consistent throughout (original-like, pretty,
  hands correct, no crossing). The churn was on our side.

## 8. Reusable assets if revisited

- Gate A pipeline + `visual_qa.py` + alpha/despill tooling.
- Rig/warp derivation scripts (B4/Master-I `build_*.py`),
  sword+arms single-unit method, per-frame anchor manifests.
- Real-transparency Gate background layers + HUD panel/portrait.
- Pixel grunt (4px and 2px), palette sets (48/96), spec ladder.
- Pretty masters: round-2 B, round-5 N, round-8 B4, style-test2 I
  — all grip-PARTIAL, all preserved with metrics.
- Grip close-up grip-ref4 (only correct-topology generation).
- Pose landmark measurements + arm-path overlay evidence method.

## 9. Recommendations if revisited

1. **Decide the grip specification-vs-medium conflict first, on
   paper, before any generation**: accept original-style
   overlapping hands (ambiguity at sprite scale), change the
   pose/weapon so topology is readable (one-hand, raised guard,
   larger sprite), or commission hand-drawn production art.
   Do not re-enter generation hoping the prior breaks.
2. **If generating: grip close-up first, character second.**
   The one success came from hands filling the frame. Generate/
   approve the grip unit, then build the character around it —
   or accept compositing and budget real repainting, not patches.
3. **Match original scale (~313px in-cell)** unless a scale
   change is an explicit PO decision with in-game comparison.
4. **One consolidated gate checklist** (proportions, style, pose
   landmarks, hand order, face assignment, crossing, axis,
   hilt visibility, scale) applied before presenting candidates;
   PARTIAL on any gate = not pickable, report blocker instead.
5. **No integration before master approval.** Evidence cycles
   (derivation/build/capture/archive) only after an unqualified
   direction approval; master UAT sheets are enough until then.
6. Keep the Gate C hold discipline — it is the reason this
   failure cost time instead of shipping rejected art.

---

*Filed 2026-12-14. WO-EIRA-ART-02 closed as FAIL/REJECTED,
original art retained. No PASS promotion anywhere in this report.*
