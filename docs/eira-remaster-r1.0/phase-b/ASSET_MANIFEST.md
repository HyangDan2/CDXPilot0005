# WO-EIRA-ART-01 Phase B — Asset Manifest (R1.0)

Generated: 2026-12-12 (KST). All assets produced by Muse (AI image generation + local keying/packing) for the Valkyrie Eira Remaster R1.0, under the approved art direction (Dark Nordic Fantasy x Celestial Valkyrie). No external game resources were used. Source/creation method per asset is recorded in PHASE_B_REPORT.md; this manifest records the deliverable files and their SHA-256 hashes.

**Contract notes**
- B01 sheets preserve the SD v3 sheet contract: frame counts, frame order, cell size 512px, origin (0.375, 0.8203125), scale 0.5. The pack script (`scripts/sd-atlas.mjs`) resamples each frame into a 512px cell at the per-sheet scale anchored at the per-frame `root`; roots must be re-measured in Phase C.
- B02 layers: far 960x270 (drawn at x1, scroll factor 0.25), mid/fore 1800x270 (drawn at x2, mid scroll factor 0.5, fore 1.0). Mid layer depth -75 in Phase C.
- B03 sheets: 4x4 grid (boss 6x4), per-sheet scales per the live spec (see PHASE_B_REPORT.md).
- B04 sheets: 4x2 grid, 8 frames each, progress 0..1 (frame = floor(progress*8), clamped to 7). Frames are cells, not connected components (effects are inherently multi-part).
- B05: full-bleed images (title-bg 960x540, cover-og 1200x630) and UI art (panels, logo mark, favicon). No text is baked into any B05 asset; all wording stays in the DOM.

## B01 — Eira (SD v14) (14 files)

| File | Size | Dimensions | SHA-256 |
|---|---|---|---|
| `attack.png` | 2834687 B | 1536x2048 | `783b8edcc3d92f2f97308ddfaa65729cee499d284b68448c2775d8ba88a08076` |
| `bow-run.png` | 2704122 B | 2240x1120 | `98414868ad5c0fe983b4f1e2c37fba36cad6c640c46b6bd140bea3598ff3d43b` |
| `bow-walk.png` | 2532828 B | 2240x1120 | `c30f4185e8b9cbf7d5f9aa92fbd579d8c711343917a097266d55f362dab6ed16` |
| `bow.png` | 3477187 B | 2048x2048 | `c9172c2a3f49a34465eb74c4c1c929f2494a7d7db5e9dd8d4a20cd3f14394082` |
| `combo.png` | 3627273 B | 2048x3072 | `9984f57e61e348f1353e9aeb0bdba30d51cf3f4392ef476ce22c7b95ed4b2ed4` |
| `defense.png` | 3668808 B | 2048x2048 | `9aae97ba9755d2cca50500e49cf460de4031ebbad852f5c36e0c18446acdb893` |
| `idle.png` | 2607343 B | 1792x1344 | `40b0c97944227171c8c24aa499aac134b0894358460b75f58142debb73f894e9` |
| `move.png` | 2895869 B | 1600x1600 | `26b46060b749d10faad84048fe6272331162ee8d943b9158c4d23ae649e6eca8` |
| `oathblade.png` | 255 B | 52x12 | `9c75a9b9a719f35dfdcaeea02ba788bec37a3f4b174e009431f92b38b782c3d0` |
| `portrait.png` | 56919 B | 140x160 | `7ea43e6affab89f3031cf0772838ffc9ed68caf2da9a330f12f8f29314988483` |
| `reaction.png` | 3668565 B | 2048x2048 | `69eaeb534923bce7118a69f6560bb318aa1685a5a47a7b3a8f9d5aff86d31218` |
| `roll.png` | 2249890 B | 2736x912 | `4288dc3b18f387311d3d81b32b7bba9decb00278b343685a8d4a4599e9cd1bd6` |
| `stop.png` | 2415355 B | 1920x1280 | `2061e795a1d12dd8caae421c7356ad7febbe7b8c2fb0f604fce33a275150490b` |
| `sword-walk.png` | 2323989 B | 2240x1120 | `845107752dbdc9ebdf86399b487a6029c7e491250ad910b42bba52516b50a856` |

## B02 — Environments (9 files)

| File | Size | Dimensions | SHA-256 |
|---|---|---|---|
| `forge-far.png` | 238176 B | 960x270 | `21604ed44a9facf0fe8876dfd30526cdacde1ab7add77eaa6b3f79a3ac09fa16` |
| `forge-fore.png` | 746714 B | 1800x270 | `591617f630e2413c539df6225502b7f7db09e4d8042f27a900e710d8a06c1969` |
| `forge-mid.png` | 647296 B | 1800x270 | `c9497a3d0ee98746e358dca17297827e6cdcb0cef39dfea24c84fb176a20ceff` |
| `gate-far.png` | 252399 B | 960x270 | `3fe8a0322f751044702da52b1e59bd489ef83290a348f3b3d3bc2f6d5f4ad9ac` |
| `gate-fore.png` | 778844 B | 1800x270 | `06351a3dc1c3f1acdc348cdf9e2c02ce7435d59865de7ac108ebeaa7bb2b54cc` |
| `gate-mid.png` | 744120 B | 1800x270 | `ed2b6ed508ebcd35e6fd04c27c2b811d517e1b8875c90d2076b6502ad3498ba9` |
| `monastery-far.png` | 301114 B | 960x270 | `0f7e52dff27c0dc9061ed1f37099764d7f90233f802a65318841a6040c067985` |
| `monastery-fore.png` | 804575 B | 1800x270 | `77cdfe8d8febbfe77c04838ddcc70048df007e7f4d0718bfcf399c290b12ad4f` |
| `monastery-mid.png` | 857940 B | 1800x270 | `7174a76da1b985ee3ef3ce1cf264c368643b41e146a34e95e21b7ae0cf4e2833` |

## B03 — Enemies & Boss (7 files)

| File | Size | Dimensions | SHA-256 |
|---|---|---|---|
| `archer.png` | 2114515 B | 1600x1600 | `ee70a2fdff5f7d983dea0a03e09f03abf2b2520abe945bc98068d9cd2503b729` |
| `boss.png` | 2686992 B | 1920x1280 | `8c2af528c13141ea233465f8ea4c864515dd21a65f62fd85912b384cd7c2e57b` |
| `flyer.png` | 1773957 B | 1600x1600 | `c56bd94f2f56137b64b79da7ed533e19cde0aca80f2422698a4ef3c1371ffab3` |
| `grunt.png` | 1775147 B | 1600x1600 | `23bc47f0a2b2ad6da8ebcf5825de7ed2d0d22c84ac90d0566625dd44aa1cdf90` |
| `guard.png` | 2371906 B | 1600x1600 | `f09fb32858d4b71760c7e25ae37980a0cea268390b5620165426e6758e8ef5a6` |
| `mage.png` | 1857052 B | 1600x1600 | `464ba505785b84fc662b8d9f57c64183f0640c8f189088cdda1ad25a532dc14a` |
| `rusher.png` | 2022918 B | 1600x1600 | `1da849f24263b56cb560dada3d3d0774de2f755827834630d9053a1a79054e32` |

## B04 — VFX (7 files)

| File | Size | Dimensions | SHA-256 |
|---|---|---|---|
| `fx-arrow.png` | 448653 B | 2240x1120 | `559a05a23a6009f3525e015ca3248edc3a1e5e70f29dfbcbc1f83b45db334902` |
| `fx-aura.png` | 774174 B | 2240x1120 | `b8846773058143f297a6655b81a900d0345446fabe925725fac1e88e6768cb3e` |
| `fx-magic-bullet.png` | 582573 B | 2240x1120 | `0dfa11076dddf52d7f91f86450b50efaef8a8518661b0ac349a8a8f1cb9f073d` |
| `fx-potion.png` | 1037997 B | 2240x1120 | `2010b77afdd01f16a888c45609eccfa44f187e457c7b8cf8dbb561c9d2fc3b27` |
| `fx-slash-trail.png` | 645316 B | 2240x1120 | `fbae84bfee91631e1c342c8d5d6264ea3712e5aa9c2c705b465fa5d22a982519` |
| `fx-spark.png` | 1300916 B | 2240x1120 | `f175608a8ceb5dcf8b014a4d6946a44bb8761177434624b3b62659980ca2943a` |
| `fx-telegraph.png` | 630884 B | 2240x1120 | `e6c8eaf4ccc6772054310113b6823902df9b380ee5c1978f6c87faeeb666a0a0` |

## B05 — UI & Branding (7 files)

| File | Size | Dimensions | SHA-256 |
|---|---|---|---|
| `cover-og.png` | 1140807 B | 1200x630 | `3bfb88bdce6f76a487f7c737f18d13f4aa8ab62874a8ddc2d1bf346969ac5fb0` |
| `dialog-panel.png` | 113126 B | 960x200 | `6a6704a284550ef7844878cee2a7322df4679c9134e30866ab1505497a052dd8` |
| `favicon.png` | 6307 B | 64x64 | `0eddf0e22979412d47a0b6d69299cc13baec5932a769f7ffcf995f98acb39d56` |
| `hud-panel.png` | 81435 B | 960x160 | `53773d5bac765a90bd1f409277a0d5a2b68268f9a7120a4395d9825af78c98cf` |
| `logo-mark.png` | 159281 B | 512x512 | `fb063a3706d3a809c5fe1d382cbe98e63c259546732b96eeceba35b73c1c79b8` |
| `stage-banner.png` | 79967 B | 960x120 | `8be037cd5a3c63a38783a509a07facf78fb300137d3d1cccb6fea6b650f94b74` |
| `title-bg.png` | 884078 B | 960x540 | `679172b5b2938dfeb9b1196ce01889865298ce2eb86050c6cd90fa9a97f595d0` |

**Total: 44 files, 62922269 bytes.**

Intermediates kept alongside the finals (not deliverables): raw `media-generation-*.png` files, `*-parent.png` / `*-tail.png` repack sources, `portrait-master.png`, `oathblade-master.png`, `oathblade-10x.png`.