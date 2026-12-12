# WO-EIRA-ART-01 Phase B — Decisions (evidence-based)

**Date:** 2026-12-12 · **Branch:** beta (from main 3a036985) · **Status:** decided in Phase B, before production

## D-1 — Parallax: 3 layers APPROVED

**Decision:** B02 produces 3 layers per stage (far / mid / fore), not 2.

**Evidence (code review, read-only):**
- `src/game/scenes/ArenaView.ts` (constructor): far background `distant` uses `.setScrollFactor(0.25).setDepth(-100)`; midground `ruins` uses `.setScale(2).setDepth(-50)` (scrollFactor default 1.0); light-ray graphics at depth -40; sealed gate at -30/-29.
- `src/game/scenes/ForgeView.ts`: backdrop graphics at depth -45; props -27/-26/-25; floor -19; devices 297.
- `src/game/scenes/MonasteryView.ts`: backdrop -46; props -17/-16; floor -19; water 296.
- `src/game/scenes/EnvironmentView.ts`: floor graphics at depth -20; ground/walls at 298.
- The renderer already supports per-image scroll factors (Phaser `setScrollFactor`) and depth layering. A mid layer at depth **-75** with scrollFactor **0.5** fits cleanly between `distant` (-100) and `ruins` (-50) with no overlap against any procedural backdrop (-46/-45) or light (-40).
- Adding it follows the existing `distant` pattern (one `scene.add.image(...).setScrollFactor(0.5).setDepth(-75)` in the ArenaView constructor) — content addition, no engine or gameplay change.

**Constraints recorded for Phase C:**
- Mid-layer source must be **1800px wide** (×2 scale → 3600 world px, matching `ruins.png` coverage) so no gap appears at the far end of the stage (world x up to ~3600).
- `distant` / `ruins` are currently shared across all 3 stages. Per-stage color differentiation requires per-stage texture keys (e.g. `distant-gate`, `mid-gate`, …) + selection by `stageId` in the ArenaView constructor — content wiring in Phase C, not gameplay logic.

## D-2 — oathblade-v2: NOT ACTIVATED (keep live sword)

**Decision:** Keep the live sword `public/assets/weapons/oathblade.png` (52×12, grip (8,6)). Do not activate `oathblade-v2`.

**Evidence (code review, read-only):**
- `src/game/animation/ActorView.ts`: `const newSword = detailed && this.scene.textures.exists('sword-v2')`, where `detailed = a.kind === 'player' && this.scene.textures.exists('eira-' + pose.clip)`.
- `eira-*` textures are never preloaded (`preloadAssets` loads SD v3 only — Phase A F2), so `detailed` is always false and `newSword` is always false in the live game. The v2 sword path is reachable ONLY through the eira-v2 texture path.
- `src/game/animation/rig.ts`: `SWORD = { width: 52, height: 12, gripX: 8, gripY: 6, bladeLength: 39 }` (live); `SWORD_V2` is imported from `public/assets/weapons/oathblade-v2.json` (grip (90,85.5), tip (491,85.5), scale 0.21 — numbers exist and are internally consistent).
- Gate A decision 4 already fixed eira-v2 as **archive-only**. Activating oathblade-v2 would require loading eira-v2 textures — the runtime contract change the PO already declined.

**Consequence for B01:** sword work = remaster the live 52×12 sword in place (same dimensions, same grip point (8,6)); no swap, no `sword-v2` wiring.

## D-3 — Effect concept board runtime connection: DEFERRED (do not connect in Phase B)

**Decision:** The concept board `art/generated/effects/eira-attack-effects-concept-2026-10-24.png` stays reference-only. Do not connect it to runtime in Phase B.

**Evidence (code review, read-only):**
- `src/game/animation/AttackEffectsView.ts`: `renderPlayerAttackEffect(graphics, actor)` is called every frame from `ArenaView.render`; `progress = (attack.elapsed - activeStart) / (activeFrames / 60)` — a TIME-based 0..1 value from `attacks[attack.id]` startup/active frames (60 fps timebase).
- All effect functions (`swordEffect`, `airEffect`, `risingEffect`, `spinEffect`, `bowEffect`) take `progress` and draw procedural arcs with time-parameterized sweep/fade. They position from `sd.sheets[...].origin` and `sd.scale` — so they stay aligned as long as origin/scale/frame counts are preserved.
- The concept board is a single static reference image with **no frame-timing data**. There is no progress→frame mapping to sync. Connecting it would require cutting it into frames, defining a per-attack progress→frame map, and adding sprite rendering to AttackEffectsView (a renderer code change — outside Phase B art production and outside the no-engine-change constraint).
- B04 produces sprite effect sheets (7 types) designed for progress-mapping (frame sequences with the same cyan/ivory/gold 3-layer progression and progress-based fade), so a future mapping in Phase C is trivial. The board itself is the design reference for those sheets, not a runtime asset.

## Deferred / out of scope (unchanged)

- Warden (SKARN / NERETH) and Monastery Mage dedicated art: OUT of Phase B scope per Gate A decision 6 — separate proposal only.
- Frame doubling: NOT DONE per PO decision 2026-12-12 06:10 KST — existing frame counts kept.
- Archive tag `art-archive/r1.0-originals`: NOT creatable via the GitHub connector (no tag-creation tool advertised; `push_files` excludes tags). To be created by the PO / local engineer with git: `git tag art-archive/r1.0-originals 3a036985 && git push origin art-archive/r1.0-originals`. Originals are otherwise preserved per PRODUCTION_PLAN §9 (no deletion/overwrite in this turn).
