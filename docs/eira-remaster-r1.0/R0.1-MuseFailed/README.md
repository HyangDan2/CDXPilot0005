# R0.1-MuseFailed — rejected Eira remaster work, uploaded for PO review

This branch preserves Muse's WO-EIRA-ART-01 work for PO review after closure.
It is **not** an approved release and must not be merged or deployed as-is.

## Status

- WO-EIRA-ART-01 closed 2026-12-12 16:11 KST.
- PO decision: **all in-game art improvements rejected** ("인게임 아트 개선은 모두 Reject");
  keep the original art and close ("원본 아트 유지하고 종결해").
- Original art and the live build are unchanged. `main` (3a036985) and `beta`
  (8607fe4b, Phase B text documents only) were not modified by this upload.
- This branch was created from `beta` 8607fe4b, so it already contains the
  Phase B report, asset manifest, decisions, and archive note under
  `docs/eira-remaster-r1.0/phase-b/`.
- Cover **v23-D** (sharp noble style) was approved by the PO on
  2026-12-12 16:10 KST. It is a binary PNG and is **not** on this branch
  (see "Binaries" below). The Phase C integration used cover v21.

## What is on this branch

- `docs/eira-remaster-r1.0/R0.1-MuseFailed/FINAL_REPORT.md` — final report.
- `docs/eira-remaster-r1.0/R0.1-MuseFailed/CLOSURE.md` — closure record.
- `docs/eira-remaster-r1.0/R0.1-MuseFailed/PHASE_C_REPORT.md` — Phase C
  integration report (verification, blockers, local commands).
- The UTF-8 text/code files from the Phase C integration commit
  `83ece47` (parent 8607fe4b), at their original paths: `index.html`,
  `src/style.css`, `src/game/**` scene/UI/animation changes,
  `scripts/sd-atlas.mjs`, `art/generated/sd-v14/registration.json`,
  `public/assets/effects/manifest.json`, `public/assets/sd-v3/manifest.json`.

## Binaries — not uploaded

The integration commit changed 105 files: 13 text files (above) and
**92 binary files** (B01–B05 PNG artwork, packed sheets, favicons,
`public/social/valkyrie.jpg`). The GitHub connector available to Muse
supports only UTF-8 text snapshot pushes (max 2,000 files / 16 MiB, no
binary contents, no deletions, no tags), so the binaries could not be
uploaded from the VM. No credentials or workarounds were used.

**This branch is therefore incomplete and not buildable as the remaster**:
code and manifests reference PNG files that are not present here.

The full integrated tree exists locally as git commit
`83ece47eb2f498a52b4b929328ffcac27a1633ca` and as a git bundle
`phase-c-beta-83ece47.bundle` (84,207,688 bytes) in Muse's workspace at
`~/workspace/work-orders/WO-EIRA-ART-01/phase-c/`. The approved cover is at
`~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/b05/cover-og-v23-d.png`.

## Apply the full work locally

With the bundle file on your machine, in a clone of this repository:

```bash
git fetch /path/to/phase-c-beta-83ece47.bundle beta:R0.1-MuseFailed-full
git checkout R0.1-MuseFailed-full
npm install
npm run assets:check
npm run verify
npm run test:e2e
```

To publish the full tree (binaries included) as this branch instead:

```bash
git fetch /path/to/phase-c-beta-83ece47.bundle beta:R0.1-MuseFailed-full
git push --force-with-lease origin R0.1-MuseFailed-full:R0.1-MuseFailed
```

To apply only the approved cover v23-D to the original art:

```bash
cp cover-og-v23-d.png public/assets/ui/cover-og.png
# regenerate public/social/valkyrie.jpg from cover-og-v23-d.png at the
# existing social image dimensions, then commit on the intended branch
```

## Verification record (from Phase C, before rejection)

- `assets:check` PASS (412 frames / 32 sheets)
- `verify` PASS (tests 192/192)
- Alternative browser verification PASS 9/9; integrated screenshots taken
- Official Playwright E2E NOT RUN (environment), Phase D QA G01–G10 NOT RUN
