# WO-EIRA-ART-01 — Original Asset Archive (R1.0)

## 1. 목적

리마스터(R1.0) 전에 존재하던 모든 원본 에셋을 영구 보존한다. 원본은 삭제하거나 덮어쓰지 않으며, 리마스터 자산은 별도 버전 디렉토리(`art/generated/sd-v14/`, 스테이지·이펙트·UI 신규 경로)로 들어간다. 교체는 기존 ART_PIPELINE.md 워크플로(원본 → 검토 → 팩 → manifest+rig 동시 업데이트 → assets:check → verify → E2E → 스크린샷)를 따른다.

## 2. 아카이브 태그 — NOT RUN (connector 제한)

- 태그: `art-archive/r1.0-originals`
- 대상 커밋: `3a036985` (main, v0.7.1)
- 상태: **NOT RUN** — GitHub connector 카탈로그에 태그 생성 도구가 없다(`get_tag`/`list_tags`/`get_release_by_tag`/`push_files`만 존재하며, `push_files`는 태그를 명시적으로 제외한다).
- PO 또는 로컬 엔지니어 실행 명령:
  ```
  git tag art-archive/r1.0-originals 3a036985
  git push origin art-archive/r1.0-originals
  ```

## 3. 보존 목록 (v0.7.1 기준, `main` 3a036985)

다음은 Phase A 조사(`phase-a/ASSET_INVENTORY.md`)에서 확인된 원본 자산이며, 태그가 가리키는 커밋에 모두 포함되어 있다.

### 3.1 캐릭터 (SD v3 — 리마스터 대상, 원본 보존)

- `public/assets/sd-v3/manifest.json` (버전 3, 셀 512, 원점 (0.375, 0.8203125), 스케일 0.5)
- `public/assets/sd-v3/` 시트 12종 (154포즈): smooth-idle, smooth-move, smooth-sword-walk, smooth-bow-walk, smooth-bow-run, smooth-combo, smooth-attack, smooth-defense, smooth-reaction, smooth-stop, smooth-roll, smooth-bow
- `art/generated/sd-v7/`, `art/generated/sd-v9/` (팩 소스 PNG)
- `art/generated/sd-v1*/registration.json` (v10/v11/v12 오버라이드)
- `art/generated/sd-v13/bow-run-v2.png`, `art/generated/sd-v13/flyer.png`
- `art/generated/sd-v10/style-reference.png` (HUD 초상화 크롭 원본: rect x 535–835, y 295–638 → 140×160)
- `scripts/sd-atlas.mjs`, `scripts/sprite-components.mjs` (팩 파이프라인)
- 실검: `public/assets/weapons/oathblade` (라이브 검, 52×12, 그립 (8,6))

### 3.2 아카이브 전용 (런타임 미연결 — 원본 그대로 보존)

- eira-v2 고해상도 세트 (`art/generated/eira-v2/` 계열, 런타임 미로드 데드 코드)
- oathblade-v2 (`public/assets/weapons/oathblade-v2.json`, 그립 (90, 85.5), 팁 (491, 85.5), 스케일 0.21) — Gate A 결정으로 활성화 보류, Phase B에서 미활성화 확정(D-2)

### 3.3 환경 (리마스터 대상, 원본 보존)

- `public/assets/backgrounds/distant.png`, `public/assets/backgrounds/ruins.png` (유일한 이미지 배경 2종)
- 스테이지별 절차적 그래픽: `ArenaView.ts`, `ForgeView.ts`, `MonasteryView.ts`, `EnvironmentView.ts` (코드 — 변경 없음)

### 3.4 적 & 보스 (리마스터 대상, 원본 보존)

- 적 시트 6종 (96포즈): smooth-grunt, smooth-rusher, smooth-guard, smooth-archer, smooth-mage, smooth-flyer
- 보스 시트 1종 (24포즈): smooth-boss (Hroth, The Hollow King)
- 관련 스펙: `scripts/sd-atlas.mjs` 내 시트별 count/columns/scale

### 3.5 VFX (절차적 — 코드 보존, 스프라이트 없음)

- `AttackEffectsView.ts` (renderPlayerAttackEffect, swordEffect/airEffect/risingEffect/spinEffect/bowEffect — 전부 Phaser Graphics 절차 렌더링)
- 이펙트 컨셉보드: `art/generated/effects/eira-attack-effects-concept-2026-10-24.png` (정적 참조, 런타임 미연결 — D-3)

### 3.6 UI & 브랜딩 (원본 보존)

- 타이틀 화면 DOM/CSS 및 기존 문구 (변경 없음)
- HUD DOM/CSS (변경 없음)
- 전용 로고 PNG 없음 (B05에서 신규 제작)

## 4. 교체 규칙 (PRODUCTION_PLAN §9)

1. 원본 파일을 직접 덮어쓰지 않는다. 리마스터 자산은 신규 버전 디렉토리/경로로 들어간다.
2. 교체는 ART_PIPELINE.md 순서로 한다: 원본 확인 → 리마스터 검토 → 팩 → manifest + rig 동시 업데이트 → `assets:check` → `verify` → E2E → 스크린샷.
3. manifest와 rig는 반드시 동시에 업데이트한다(한쪽만 바꾸면 애니메이션이 깨진다).
4. 프레임 수·순서·셀 크기·원점·스케일(SD v3 계약)은 변경하지 않는다. 변경이 필요하면 PO 승인을 받아 manifest + rig 동시 변경으로만 수행한다.
5. eira-v2와 oathblade-v2는 아카이브 전용으로 남긴다. 활성화는 별도 PO 결정이 필요하다.
6. Warden(SKARN/NERETH) 및 Monastery Mage 전용 아트는 본 리마스터 범위 밖이다. 별도 제안으로만 다룬다.
7. 교체 후에도 원본은 태그(`art-archive/r1.0-originals`)와 본 목록으로 복원 가능해야 한다.

## 5. Phase B 산출물 위치 (리마스터 자산)

- `~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/sd-v14/` — B01 (14개)
- `~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/b02/` — B02 (9개)
- `~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/b03/` — B03 (7개)
- `~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/b04/` — B04 (7개)
- `~/workspace/work-orders/WO-EIRA-ART-01/phase-b/sources/b05/` — B05 (7개)
- 해시: `phase-b/ASSET_MANIFEST.md` 참조.
- PNG는 GitHub connector로 push할 수 없어(텍스트 전용) 워크스페이스 로컬에 보관된다. Phase C 통합 시 로컬 엔지니어가 git으로 `beta`에 push한다.
