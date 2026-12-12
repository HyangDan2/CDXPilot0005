# WO-EIRA-ART-01 Phase C 보고서 — VM 통합 시도 (BLOCKED)

- 일시: 2026-12-12 15:08–15:15 KST
- 대상: HyangDan2/CDXPilot0005, branch `beta`
- PO 지시: "그거는 vm하면되자나" — 로컬 엔지니어 핸드오프 대신 VM에서 수행
- **결론: BLOCKED — 실행 위험 고지로 체크아웃 처리 중단. 통합/검증/푸시 전부 NOT RUN.**

## 1. 수행한 것

1. Phase B 산출물 4종(PHASE_B_REPORT / ASSET_MANIFEST / DECISIONS / ARCHIVE) 및 Phase A PRODUCTION_PLAN 통합 계약 확인.
   - 결정: D-1 패럴랙스 3층(mid depth −75, scroll 0.5, 소스 1800px), D-2 oathblade-v2 미활성화(실검 52×12, 그립 (8,6) 유지), D-3 이펙트 컨셉보드 런타임 미연결(B04는 progress 매핑 시트).
   - 불변식: SD v3 계약(프레임 수·순서, 셀 512, origin (0.375, 0.8203125), scale 0.5), 프레임 증강 없음, 밸런스/충돌 변경 없음, 원본 보존, main 병합·프로덕션 배포 금지.
   - 커버: `phase-b/sources/b05/cover-og-v13.png` 존재 확인(통합 시 사용 예정이었음).
2. GitHub 커넥터 문서 및 snapshot-push 절차 확인 (아래 §3).
3. `git ls-remote`로 원격 확인: `main` = `3a036985ce2cd42b072fd287f4ebe3eecffa1d5f`, `beta` = `8607fe4bff0931c31c05bb7c769b7efc096efc7f` (Phase B 텍스트 push 커밋과 일치).
4. 전체 클론 시도: 약 170 KiB/s로 극히 느려 240초 타임아웃에 걸림(577 오브젝트 중 약 6% 수신). 부분 상태는 제거됨.
5. 부분 클론 재시도: `git clone --depth 1 --branch beta --single-branch --filter=blob:none --sparse` — 루트 파일 19개 체크아웃까지 완료된 시점에 **실행 위험(execution-risk) 보안 고지가 발생**했다.

## 2. 차단 지점 (정확한 경위)

- 부분 클론 결과에 대해 시스템 실행 위험 검사가 실패를 고지했다. 고지 내용 요지: 해당 결과와 그 파일은 일반 처리 과정에서 코드를 실행할 수 있으며, 실행·체크아웃·추출·설치·빌드·테스트·import·git/패키지 매니저 명령( status/diff/log 포함) 실행이 금지된다. 예외는 스스로 만들 수 없고, 필요한 경우 사용자에게 평문으로 진행 여부를 묻고 기다려야 한다.
- 본 작업 지시의 중단 조건("실행 위험 고지가 체크아웃 처리를 막으면 즉시 중단, 우회 금지, 확인 루프 금지, BLOCKED 보고")에 따라 **즉시 중단**했다.
- 체크아웃된 트리(`phase-c/repo/`)는 이후 일절 건드리지 않았다. sparse-checkout 확장, 파일 복사, 스크립트 실행, npm 설치 등 어떤 처리도 하지 않았다.
- 이는 제품 코드 결함이 아니라 실행 환경 제약으로 분류한다(기존 WO-HF-06.1.1 / WO-STATELIA-MCP-01-CLOSE와 동일 패턴).

## 3. 푸시 가능성 판정 (문서 기준, 실행 안 함)

- `/opt/hatch/connectors/github/CONNECTOR.md` 및 `references/snapshot-push.md` 기준: snapshot push(`push_files`)는 **UTF-8 텍스트 파일 전용**이며 바이너리 내용, 삭제, 태그, 브랜치, 파일 모드, 심링크를 지원하지 않는다. 한도: 최대 2,000 파일 / UTF-8 16 MiB. 비UTF-8 내용이 하나라도 있으면 전체 스냅샷이 거부된다.
- Phase C 통합 트리는 PNG 44개(62.9 MB)를 포함하므로 **지원 경로로는 beta에 push할 수 없다.** 원시 자격증명/PAT 사용이나 우회는 하지 않는다.
- 아카이브 태그 `art-archive/r1.0-originals`: 태그 생성 도구가 없어 생성 불가. 기록된 명령 유지:
  ```
  git tag art-archive/r1.0-originals 3a036985
  git push origin art-archive/r1.0-originals
  ```

## 4. 항목별 상태

| 항목 | 상태 |
|---|---|
| B01 SD v14 팩 + root 재측정 + manifest/rig 동시 업데이트 | NOT RUN (차단) |
| B02 스테이지 텍스처 키 + ArenaView 선택 (mid −75 / scroll 0.5 / ×2) | NOT RUN (차단) |
| B03 적·보스 팩 + 스케일 적용 | NOT RUN (차단) |
| B04 이펙트 매니페스트 (progress→프레임) | NOT RUN (차단) |
| B05 DOM 연결 (커버 cover-og-v13.png 예정) | NOT RUN (차단) |
| `assets:check` | NOT RUN |
| `verify` | NOT RUN |
| E2E | NOT RUN |
| 통합 스크린샷 (타이틀/스테이지별/HUD) | NOT RUN — 스크린샷 없음 |
| beta push (바이너리 포함) | NOT RUN — 지원 경로 없음 (§3) |
| 아카이브 태그 생성 | NOT RUN — 도구 없음 (§3) |
| main 병합 / 프로덕션 배포 | 수행 안 함 (금지 준수) |

PASS로 승격한 항목 없음. Phase B 검증 결과(44파일 육안/치수/실루엣 검증)는 그대로 유효하나, Phase C 통합 검증은 전혀 수행되지 않았다.

## 5. 재개 조건 / 로컬 엔지니어 실행 명령

PO가 평문으로 VM 내 체크아웃 처리 진행을 승인하면, 그 승인 범위에서만 재개할 수 있다. 승인 없이 재시도하지 않는다.

로컬 엔지니어가 수행할 경우의 정확한 순서(Phase B 인계 §12 기준):

```bash
git clone https://github.com/HyangDan2/CDXPilot0005.git
cd CDXPilot0005
git checkout beta   # 8607fe4b
git tag art-archive/r1.0-originals 3a036985
git push origin art-archive/r1.0-originals

# Phase B PNG 44개를 워크스페이스에서 복사
#  sd-v14 최종 14개 -> art/generated/sd-v14/
#  b02 9개 / b03 7개 / b04 7개 / b05 7개(커버는 cover-og-v13.png 사용) -> 신규 경로
# SD v14 팩 + root 재측정(손 검토) -> manifest + rig 동시 업데이트
node scripts/sd-atlas.mjs
# B02 스테이지 키 + ArenaView, B03 팩+스케일, B04 매니페스트, B05 DOM 연결 후
npm run assets:check
npm run verify
# Playwright E2E + 스크린샷 (타이틀/스테이지별/HUD)
git add -A && git commit -m "WO-EIRA-ART-01 Phase C: integrate R1.0 artwork" && git push origin beta
```

---

# 재개 보고 — PO 승인 후 VM 통합 완료 (2026-12-12 15:30 KST 승인)

- PO 평문 승인: "VM에서 체크아웃 처리 진행 승인해" (2026-12-12 15:30 KST). 승인 범위 내에서 재개했고, 새로운 실행 위험 고지는 발생하지 않았다.
- **결론: B01–B05 통합 완료 + 로컬 커밋 완료. beta push는 지원 경로가 없어 NOT RUN (바이너리). 공식 E2E는 환경 제약으로 NOT RUN, 대체 브라우저 검증 9/9 PASS.**

## 6. 체크아웃 / 베이스라인

- 기존 sparse 체크아웃(`phase-c/repo/`, beta `8607fe4b`)에서 대상 경로만 확장: `src`, `scripts`, `public`, `tests`, `.github`, `art/generated/sd-v14`, `docs/eira-remaster-r1.0` + 루트 파일. 작업 트리 약 255 MB.
- `npm ci` 완료(148 패키지). 통합 전 베이스라인 `assets:check` PASS (레거시 8 PNG, eira-v2 72 키프레임, SD 412프레임/32시트, 음악).

## 7. B01–B05 통합 내역

### B01 Eira SD v14 — 완료
- 최종 14파일을 `art/generated/sd-v14/`에 배치(중간 산출물 제외). `registration.json` 신규: 시트별 root/scale를 기존 packed bounds 중앙값 높이 기준으로 재측정해 화면상 크기·지면 앵커 유지. 프레임 수·순서 무변경(프레임 증강 없음), 셀 512, scale 0.5.
- 계약 정정 사항: manifest 최상위 origin (0.375, 0.8203125)는 레거시 값이고, 실제 런타임 smooth 시트 19종은 per-sheet origin **(0.5, 0.8203125)** 를 쓴다. 이를 유지했다(0.375로 패킹하면 전 캐릭터가 화면 32px 이동).
- `scripts/sd-atlas.mjs`: v14 registration 오버라이드를 마지막에 추가, registration 파일 부재 시 건너뛰고 소스 없는 시트는 기존 manifest 항목 보존(sparse 체크아웃에서도 팩 가능, 전체 체크아웃에서는 전 시트 재팩). 초상화는 sd-v14 portrait(140×160) 복사, 없으면 기존 크롭 폴백.
- 팩 결과: smooth 시트 19종(플레이어 12 + 적 7) 재생성, manifest 동시 업데이트, portrait 교체. 실검 `oathblade.png` 52×12·그립 (8,6) in-place 리마스터(D-2, oathblade-v2 미활성 유지).
- 원본 보존: 기존 시트/초상화/검은 git 히스토리 + 아카이브 태그 계획으로 보존, 신규 소스는 버전 경로에 분리.

### B02 배경 3층 패럴랙스 — 완료 (D-1)
- 소스 `art/generated/remaster-r1.0/b02/`, 런타임 `public/assets/backgrounds/{gate,forge,monastery}-{far,mid,fore}.png`, 텍스처 키 `bg-{stage}-{layer}`.
- far 960×270 scroll 0.25 depth −100, mid 1800×270 scroll 0.5 depth −75, fore 1800×270 scroll 1 depth −50, 전부 ×2. 레이어 x는 scroll factor 보상(`stage.start × factor`)으로 스테이지 구간 전체 커버. far ×1은 우측이 비므로 ×2가 정합(기존 distant도 ×2).
- Phase B 레이어가 전부 불투명 회화라 mid alpha 0.88 / fore alpha 0.5로 합성해 3층 패럴랙스가 모두 보이게 했다.
- Forge/Monastery 절차 백드롭·바닥·props 알파를 낮춰(백드롭 0.28, 바닥 0.55, props 0.55–0.65) 페인팅 레이어가 가려지지 않게 했다. 기믹·판정·충돌 데이터 무변경.
- 스테이지 전환 시 `stageId` 기준 레이어 visibility 토글, 타이틀은 gate 레이어.

### B03 적·보스 — 완료
- 소스 `art/generated/remaster-r1.0/b03/` 7파일, B01과 동일한 SD 팩/manifest 경로로 통합. 프레임 매핑·키 무변경.
- mage 파란 tint 제거(신규 아트가 이미 채색됨). 보스 phase2/forge 신호 tint는 유지.

### B04 이펙트 — 완료 (D-3)
- `public/assets/effects/fx-*.png` 7종 + `manifest.json`(셀 560, 8프레임, progress→프레임 `min(7, floor(progress*8))`).
- 신규 `src/game/animation/EffectSpritesView.ts` 풀 스프라이트: slash-trail(검 공격 active), aura(spin/보스 phase2), spark(히트/힐 이벤트), telegraph(적 startup + 증원 경고), arrow, magic-bullet, potion.
- 절차 이펙트(AttackEffectsView)는 폴백으로 유지 — 텍스처 부재 시 스프라이트는 no-op. 공격 타이밍·히트박스·텔레그래프 판정 무변경.

### B05 UI/브랜딩 — 완료
- `public/assets/ui/{title-bg,hud-panel,dialog-panel,logo-mark,stage-banner,cover-og}.png`. DOM 구조·한국어 라벨 유지, CSS 변수(BASE_URL 절대화)로 연결: 타이틀 배경, player/wave HUD 패널, 메뉴 카드·dialog 패널, 챕터 배너, masthead 로고 마크.
- 커버: **cover-og-v21.png** 사용(통합 시점 최신 완료본). 커버 반복 작업이 병행 중이었으므로(v22 신규 드로잉 진행), PO 승인본이 나오면 `public/assets/ui/cover-og.png` + `public/social/valkyrie.jpg` 교체만으로 반영 가능.
- 소셜 이미지: 기존 파일명 유지해 `public/social/valkyrie.jpg`를 커버 JPEG로 교체(og/twitter 메타 무변경, e2e 단언 유지).
- favicon: B05 favicon에서 16/32 재생성, 64 신규 추가, apple-touch는 logo-mark에서 180 재생성.
- 주의: 타이틀 배경이 불투명이라 캔버스 타이틀 Eira 액터는 오버레이 뒤에 가려진다(hero 캡션 유지). 의도된 합성으로 기록.

## 8. 검증 결과 (정직 보고)

| 항목 | 상태 | 증거 |
|---|---|---|
| `assets:check` | **PASS** | SD 412프레임/32시트 unclipped, 레거시·eira-v2·음악 통과 |
| `verify` (check-env+assets+lint+typecheck+vitest+build) | **PASS** | 테스트 29파일 **192/192 PASS**, vite build 성공 |
| 공식 Playwright E2E | **NOT RUN** | Chromium 다운로드 정책 차단 + 샌드박스 브라우저가 로컬 서버에 접속 불가(net namespace 분리, ERR_CONNECTION_REFUSED), 직접 Chromium은 정책 없이 기동 거부. 우회 안 함 |
| 대체 브라우저 검증 (route interception으로 dist 서빙) | **PASS 9/9** | 타이틀 버튼, playing 전이, 이동, 전투 히트(grunt 62→39), 일시정지 메뉴, 보스 HUD, 페이지 에러 0, PNG 차단 시 폴백 플레이 가능 + 에러 0 |
| 통합 스크린샷 | **완료** | `phase-c/screenshots/{title,stage-select,gate-combat,forge,monastery,boss-hud,paused-dialog}.png` 육안 확인 |
| beta push | **NOT RUN** | §3과 동일: 커넥터 snapshot push는 UTF-8 텍스트 전용, 바이너리 불가. 원시 자격증명/PAT 우회 안 함 |
| 아카이브 태그 | **NOT RUN** | 태그 도구 없음. 명령 유지 (§3) |
| main 병합 / 프로덕션 배포 | 수행 안 함 | 금지 준수 |

NOT RUN을 PASS로 승격한 항목 없음. 공식 E2E는 로컬 머신에서 `npm run test:e2e`로 실행해야 한다.

## 9. 로컬 커밋 / 전달물

- 로컬 커밋: **`83ece47eb2f498a52b4b929328ffcac27a1633ca`** (beta, 부모 `8607fe4b`, 105파일)
  - 메시지: `feat(eira): integrate R1.0 remaster artwork B01-B05 (WO-EIRA-ART-01 Phase C)`
- 번들: `phase-c/phase-c-beta-83ece47.bundle` (81 MB, `8607fe4b..beta`증분)
- 스크린샷: `phase-c/screenshots/`
- 측정/검증 스크립트: `phase-c/measure-registration.mjs`, `phase-c/shot.mjs`, `phase-c/verify-browser.mjs` (레포 미포함)

## 10. 로컬 엔지니어 push 명령 (정확한 순서)

방법 A — 워크스페이스 트리를 그대로 받은 경우:
```bash
cd <phase-c/repo 경로>
git log --oneline -2        # 83ece47 / 8607fe4 확인
git push origin beta        # 본인 자격증명으로 push (main 금지)
git tag art-archive/r1.0-originals 3a036985
git push origin art-archive/r1.0-originals
npm run test:e2e            # 공식 E2E (VM에서 NOT RUN이었던 항목)
```

방법 B — 번들만 받은 경우:
```bash
git clone https://github.com/HyangDan2/CDXPilot0005.git
cd CDXPilot0005
git checkout beta           # 8607fe4b
git fetch /path/to/phase-c-beta-83ece47.bundle beta
git merge --ff-only FETCH_HEAD   # 83ece47로 fast-forward
git push origin beta
git tag art-archive/r1.0-originals 3a036985
git push origin art-archive/r1.0-originals
npm ci && npm run verify && npm run test:e2e
```

push 후 원격 beta HEAD가 `83ece47`인지 확인하고, 커버 승인본이 v21과 다르면 커버 2파일만 교체 커밋한다. Phase D QA(G01–G10)는 별도 승인 후 진행한다.
