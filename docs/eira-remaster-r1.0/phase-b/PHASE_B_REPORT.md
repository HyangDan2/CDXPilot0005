# WO-EIRA-ART-01 Phase B 보고서 — Artwork Production (R1.0)

## 1. 결론 (요약)

- Phase B 완료. B01~B05 전 영역 산출물 44개 파일, 총 62,922,269 bytes.
- B01 Eira SD v14 12종 시트 154포즈 + 초상화 + 실검(52×12) — 전수 검증 완료.
- B02 환경 3스테이지 × 3레이어 9종 — 치수·시각 검증 완료.
- B03 적 6종 96포즈 + 보스 24포즈 — 전수 검증 완료.
- B04 이펙트 7종 × 8프레임 — 셀 기준 검증 완료 (progress 매핑 설계).
- B05 UI/브랜딩 7종 — 치수·시각 검증 완료.
- 결정 3건 확정(D-1 패럴랙스 3층, D-2 oathblade-v2 미활성화, D-3 이펙트 컨셉보드 런타임 미연결) — 근거는 `DECISIONS.md`.
- Gate A 결정 사항 전부 준수: 프레임 증강 없음, eira-v2 아카이브 전용, Warden/Mage 전용 아트 범위 외, SD v3 시트 계약 유지, 실검 그립 유지, DOM 구조·기존 문구 유지.
- **텍스트 산출물 push 미완료 — 승인 대기**: `beta` HEAD는 여전히 `3a036985`이며, 텍스트 4종(`docs/eira-remaster-r1.0/phase-b/` 하위 PHASE_B_REPORT.md, ASSET_MANIFEST.md, DECISIONS.md, ARCHIVE.md)의 push는 수행되지 않았다. 첫 시도(2026-12-12 21:44 KST경)는 서비스 재시작으로 중단되어 무효였고(beta HEAD 변경 없음 확인), 재시도는 승인 카드 시간 만료(`approval_expired`, connector-attempt-80950733c03680ac62cd30ed15bc03d27c958a9f04e1adadd8a41325fae9ad33)로 수행되지 않았다. PO가 다시 시도해달라고 하면 재시도한다. 스테이징은 준비되어 있다: `push-beta/` 디렉토리 + `push-beta-paths` 매니페스트.
- `assets:check`, `verify`, E2E, 스크린샷은 Phase C 범위이며 Phase B에서는 NOT RUN이다. Phase B 검증은 시트별 시각 검사 + 로컬 포맷/치수/알파/실루엣 수 검사가 전부이다.

## 2. 작업 방법

- 생성 → 키잉 → 검증 → (부족 시 꼬리 보충 + repack) 파이프라인.
- 생성: AI 이미지 생성(픽셀아트, 1990s JRPG 클러스터 질감). 생성기는 투명도를 출력하지 못하므로 모든 시트는 흰 배경으로 도착한다.
- 키잉: `remove_bg.py` — 경계에서 시작하는 flood-fill, 임계값 245. 닫힌 흰색(아이보리 스커트 등)은 보존된다.
- 검증: `check_sheet.py` — 전체 해상도 scipy 라벨링, 알파 ≥ 128, 8-connectivity, 2000px 초과 컴포넌트 수 = 기대 프레임 수. 이펙트(B04)는 다부품(멀티파트) 특성상 셀 기준 검증(4×2 그리드 셀별 알파 픽셀 수)을 별도로 수행했다.
- 보충: `repack.py` v3 — 컴포넌트 기반, 전체 해상도, 6px 팽창 보존, 첫 소스 중앙 높이로 정규화, 512×512 셀 합성. 프레임 수가 부족한 시트는 재생성 대신 꼬리 스트립 + repack으로 완성했다.
- 레거시 v0.2.0 타이틀 스크린샷은 참조로 사용하지 않았다(한 손·검 위쪽 자세로 잘못 고정됨). 기준은 라이브 빌드 v0.7.1(양손 그립, 검 아래-왼쪽).
- 모든 프롬프트에 정면 방향을 명시했다(오른쪽을 향함). 방향 오류는 재생성으로 수정했다.

## 3. B01 — Eira (SD v14) — 14개 파일, 154포즈 + 초상화 + 실검

| 시트 | 포즈 | 검증 |
|---|---|---|
| idle | 12 | 12/12 PASS |
| move | 16 | 16/16 PASS |
| sword-walk | 8 | 8/8 PASS (v1 왼쪽向き 재생성) |
| bow-walk | 8 | 8/8 PASS |
| bow-run | 8 | 8/8 PASS |
| combo | 24 | 24/24 PASS (부모 20 + 꼬리 4, repack) |
| attack | 12 | 12/12 PASS (1프레임 교체 — 이중 검 아티팩트 — + 꼬리 3, repack) |
| defense | 16 | 16/16 PASS (부모 12 + 꼬리 4, repack; 가드→받침→유지 아크로 재배열) |
| reaction | 16 | 16/16 PASS (부모 12 + 꼬리 4, repack) |
| stop | 6 | 6/6 PASS (v1 중간 왼쪽向き 재생성) |
| roll | 12 | 12/12 PASS |
| bow | 16 | 16/16 PASS (부모 12 + 꼬리 4, repack) |
| portrait | 140×160 | HUD 슬롯(종횡 0.875) 정확히 일치, PASS |
| oathblade | 52×12 | PIL 수작업, 그립 (8,6), 불투명 219px, 10배 업스케일 확인 PASS |

- 전 시트 오른쪽向き. 해당 시트는 양손 그립·검 아래-왼쪽(타이틀 포즈 정체성).
- 알려진 경미한 아티팩트(팩 무해): reaction 꼬리 14프레임 입가 흰 숨결(별도 소형 컴포넌트, 팩에서 제외됨), bow 꼬리 13프레임 뒤로 넘긴 활 자세, bow 부모 8프레임 비행 화살(별도 게임 오브젝트이므로 팩에서 제외되는 것이 맞음), defense는 가드 계열 포즈 일관.
- SD v3 시트 계약 유지: 프레임 수·순서·셀 512px·원점 (0.375, 0.8203125)·스케일 0.5. 팩이 bounds를 재생성하므로, 보존되는 계약은 프레임 수·순서·셀·원점·스케일이며, 구 `sourceBounds`가 아니다. `root`는 Phase C에서 재측정해야 한다.
- 시트별 스케일(라이브 spec): idle 0.8624, move 0.8334, sword-walk 0.7458, bow-walk 0.7375, bow-run 0.7375, combo 1.3175, attack 0.9935, defense 0.9666, reaction 0.9557, stop 0.5952, roll 0.8625, bow 1.0118.
- eira-v2는 아카이브 전용(Gate A 결정). 런타임 연결 없음.

## 4. B02 — 환경 — 9개 파일

| 파일 | 치수 | 내용 |
|---|---|---|
| gate-far | 960×270 | 봉인문, 달빛, 푸른 룬, 오로라 |
| forge-far | 960×270 | 화산 빛, 용광로 요새, 불씨 |
| monastery-far | 960×270 | 별하늘, 은하수, 달, 첨탑 |
| gate-mid | 1800×270 | 봉인문(푸른 룬), 부서진 기둥, 쇠사슬 |
| forge-mid | 1800×270 | 용광로, 모루, 파이프, 쇠사슬 |
| monastery-mid | 1800×270 | 스테인드글라스, 샹들리에, 달빛 |
| gate-fore | 1800×270 | 폐허 내부, 쓰러진 기둥, 쇠사슬 |
| forge-fore | 1800×270 | 용암 균열, 모루, 석탄, 격자 |
| monastery-fore | 1800×270 | 대리석 바닥(금 별 모자이크), 촛불, 기둥 |

- 생성 이미지가 요청 치수와 달라(가로세로비는 대체로 일치) 중앙 크롭 후 LANCZOS 리사이즈로 계약 치수에 맞췄다.
- 패럴랙스 결정 D-1: 3층 승인. mid 레이어 깊이 −75, 스크롤 팩터 0.5, 소스 1800px(×2 스케일 → 3600 world px, `ruins.png` 커버리지와 일치). 스테이지별 텍스처 키 + ArenaView 스테이지 선택은 Phase C에서.
- far는 x1, mid/fore는 x2로 그려진다(DECISIONS.md D-1 근거 참조).

## 5. B03 — 적 & 보스 — 7개 파일, 120포즈

| 시트 | 포즈 | 검증 |
|---|---|---|
| grunt | 16 | 16/16 PASS. 뿔 투구, 빨간 스카프(식별자), 노치 클리버. 전진→올림→내리침→회복. |
| rusher | 16 | 16/16 PASS. 후드 창병, 웅크림→질주→찌르기→회복. |
| guard | 16 | 16/16 PASS. 중갑 + 카이트 실드(금 보스) + 단검. 방패 전진 자세. |
| archer | 16 | 16/16 PASS. 녹색 후드, 화살통, 활. 장전→당김→발사→피격. 11프레임 비행 화살은 별도 컴포넌트(팩 제외, 정상). |
| mage | 16 | 16/16 PASS (수정 포함). 보라 후드, 청보라 수정 지팡이. 주문→집중→발사→회복. 11·12프레임 병합 문제를 브리지 스트립(x1182–1188) 제거로 분리 — 13px 얇은 접합부만 제거, 그림 손상 없음. |
| flyer | 16 | 16/16 PASS. Ashwing(회색 날개 인간형, 주황 눈). 비행 0–7, 급강하 8–9, 피격 10–11, 회전 12–13, 추락 14, 회복 15 — 프레임 의미와 일치. |
| boss | 24 | 24/24 PASS. Hroth, The Hollow King(해골 왕, 왕관, 대검, 흑·금 로브). 전진→올림→참격→비틀거림. 6×4 그리드. |

- Warden(SKARN/NERETH), Monastery Mage 전용 아트는 범위 외(Gate A 결정) — 제작하지 않았다.
- 전 시트 오른쪽向き. 적 식별자(스카프/후드 색/방패/지팡이/날개/왕관) 일관.

## 6. B04 — VFX — 7개 파일, 8프레임 × 7종

| 시트 | 설계 | 셀 검증 (성장→소멸 곡선) |
|---|---|---|
| fx-slash-trail | 청백 검기 호 | 8.5k→87.6k→24.1k PASS |
| fx-spark | 금 별 폭발 | 15.4k→152.5k→29.6k PASS |
| fx-arrow | 화살 + 청백 궤적(오른쪽 이동) | 12.4k→40.1k→15.4k PASS |
| fx-magic-bullet | 보라 마법탄 + 꼬리(오른쪽 이동) | 15.9k→105.9k→15.8k PASS |
| fx-potion | 금·녹 치유 반짝임 상승 | 14.5k→134.5k→17.6k PASS |
| fx-telegraph | 주황 경고 링 + 느낌표 | 65.8k→121.1k→66.0k PASS |
| fx-aura | 은·금 신성 불꽃 상승 | 12.5k→89.1k→12.4k PASS |

- 4×2 그리드, 8프레임, progress 0..1 매핑 설계(프레임 = floor(progress×8), 최대 7).
- 이펙트는 본질적으로 다부품이므로 셀 기준 검증을 적용했다. 컴포넌트 수 기준으로는 fx-spark가 7/8인데, 이는 큰 폭발의 광선이 셀 경계를 넘어 인접 폭발과 닿아 병합된 것이며, 셀 단위로는 8프레임 전부 존재한다. Phase C에서 셀 단위 슬라이싱으로 사용한다.
- fx-magic-bullet은 생성 시 왼쪽向き(궤적이 오른쪽)로 나왔으므로, 셀 단위 미러링으로 오른쪽 이동으로 수정하고 프레임 순서를 복원했다(성장→소멸 곡선 유지 확인).
- 색상: AttackEffectsView 팔레트와 일치(청 0x53c9e8, 아이보리 0xe7fbff, 금 0xffd879, 경고 주황 0xffb35c 계열).
- 결정 D-3: 이펙트 컨셉보드 런타임 연결은 보류(Phase B에서 연결하지 않음). 컨셉보드는 단일 정적 참조로 프레임 타이밍 데이터가 없으며, 연결에는 프레임 절단 + progress→프레임 매핑 + AttackEffectsView 스프라이트 렌더링(렌더러 코드 변경, Phase B·무엔진변경 제약 밖)이 필요하다. B04는 대신 progress 매핑용 스프라이트 시트로 제작했다.

## 7. B05 — UI & 브랜딩 — 7개 파일

| 파일 | 치수 | 내용 |
|---|---|---|
| title-bg | 960×540 | 봉인문 + 푸른 룬 봉인 + 부서진 기둥 + 달 + 오로라. 중앙은 타이틀 합성용. |
| hud-panel | 960×160 | 짙은 청색 패널, 금 테두리, 모서리 장식, 별 엠보싱. |
| dialog-panel | 960×200 | 짙은 남색 패널, 금 테두리, 날개검 모서리, 룬 테두리. |
| logo-mark | 512×512 | 날개검 + 4각 금별 + 금 원, 투명 배경. |
| cover-og | 1200×630 | Eira(청·금 갑주, 날개 투구, 양손 그립·검 아래-왼쪽) + 폐허 + 오로라 + 달. 왼쪽 1/3은 타이틀 문구용 여백. |
| favicon | 64×64 | 날개 투구 아이콘, 투명 배경. |
| stage-banner | 960×120 | 짙은 남색 리본, 금 테두리, 중앙 금별, 양끝 날개 문양. |

- 모든 B05 자산에 텍스트를 굽지 않았다. 기존 문구와 DOM 구조는 유지되며, 워드마크는 DOM 텍스트로 남는다.
- 패널은 불투명 배경 이미지로 제작했다. DOM에서 반투명 패널이 필요하면 Phase C에서 CSS opacity로 조정한다(생성기는 반투명을 출력할 수 없음).

## 8. 결정 (요약 — 근거 전문은 DECISIONS.md)

- **D-1 패럴랙스 3층 승인.** ArenaView/ForgeView/MonasteryView/EnvironmentView 깊이 배치 검토 결과, mid 레이어 깊이 −75·스크롤 0.5가 충돌 없이 들어간다. 소스 1800px 필수.
- **D-2 oathblade-v2 미활성화(실검 유지).** `ActorView.ts`의 v2 경로는 `detailed`가 항상 false라 도달 불가하며, Gate A eira-v2 아카이브 전용 결정도 활성화 경로를 닫는다. B01 검 작업은 실검 52×12를 제자리에서 리마스터(그립 (8,6) 유지)한 것이다.
- **D-3 이펙트 컨셉보드 런타임 연결 보류.** 시간 기반 progress와 정적 컨셉보드는 직접 연결할 수 없다. B04를 progress 매핑용 시트로 제작했다.
- 보류/범위 외(변경 없음): Warden/Mage 전용 아트(별도 제안), 프레임 증강(하지 않음), 아카이브 태그(connector 제한으로 NOT RUN — 아래 §10 참조).

## 9. 제약 준수 확인

- 엔진/플레이 로직/밸런스/충돌 변경 없음. 코드 변경 없음(Phase B는 에셋 제작만).
- 프레임 증강 없음 — 기존 프레임 수 유지(SD v3 154포즈, 적 120포즈).
- SD v3 시트 계약 유지(§3 참조).
- 실검 그립 (8,6) 유지; oathblade-v2 미활성화.
- 무단 외부 게임 리소스 없음. 모든 자산은 AI 생성 + 로컬 가공이며, 출처/제작 방법은 본 보고서와 매니페스트에 기록됐다. 원본 리소스는 삭제·덮어쓰기하지 않았다.
- 원본 보존: 아카이브 계획(ARCHIVE.md) 참조. 태그 생성만 connector 제한으로 NOT RUN.
- 기존 DOM 구조·문구 유지(B05 텍스트 없음).

## 10. NOT RUN / 미결 사항

- **PNG push 불가**: `push_files`는 UTF-8 텍스트 전용이라 PNG 44개를 `beta`에 push할 수 없다. PNG는 워크스페이스 로컬(`phase-b/sources/`)에 보관된다. Phase C 통합은 로컬 엔지니어의 git push 또는 향후 connector 기능이 필요하다.
- **아카이브 태그 `art-archive/r1.0-originals` 생성 NOT RUN**: connector 카탈로그에 태그 생성 도구가 없다(`get_tag`/`list_tags`/`get_release_by_tag`/`push_files`만 존재, `push_files`는 태그 제외). PO 또는 로컬 엔지니어가 git으로 생성: `git tag art-archive/r1.0-originals 3a036985 && git push origin art-archive/r1.0-originals`.
- **`assets:check`, `verify`, E2E, 스크린샷 NOT RUN**: Phase C 범위(통합된 트리 + 체크아웃 필요).
- **Phase C 통합 NOT RUN**: 본 턴 범위 밖. Phase C에서 할 일: SD v14 팩(`scripts/sd-atlas.mjs` + `root` 재측정), B02 스테이지별 텍스처 키 + ArenaView 선택 + mid 레이어(depth −75, scroll 0.5, ×2), B03 시트 팩 + 스케일 적용, B04 이펙트 매니페스트(progress→프레임) + AttackEffectsView 연동 설계, B05 DOM 연결, 그 후 `assets:check` → `verify` → E2E → 스크린샷.
- **Phase D QA NOT RUN**: Phase C 이후.
- 본 턴 중 실행 위험/보안 고지 없음. GitHub 쓰기 403 없음(텍스트 push 결과는 §11 참조).

## 11. 제출물 목록

- `phase-b/PHASE_B_REPORT.md` (본 문서)
- `phase-b/ASSET_MANIFEST.md` (44개 파일, SHA-256 포함)
- `phase-b/DECISIONS.md` (D-1/D-2/D-3, 근거 포함)
- `phase-b/ARCHIVE.md` (보존 목록 + 교체 규칙 + 태그 명령)
- `phase-b/sources/sd-v14/` (B01 최종 14개 + 중간 파일)
- `phase-b/sources/b02/` (B02 최종 9개 + 생성 원본)
- `phase-b/sources/b03/` (B03 최종 7개 + 생성 원본)
- `phase-b/sources/b04/` (B04 최종 7개 + 생성 원본)
- `phase-b/sources/b05/` (B05 최종 7개 + 생성 원본)
- `phase-b/remove_bg.py`, `phase-b/check_sheet.py`, `phase-b/repack.py` (파이프라인 도구)
- `beta` 브랜치: `3a036985`에서 생성됨(Phase B 시작 시). 텍스트 산출물 push 결과: **미완료 — 승인 시간 만료로 수행되지 않음**(§10 참조). beta HEAD는 `3a036985` 그대로이며, 부분 상태 없음. 재시도는 PO 승인 후 `push-beta/` + `push-beta-paths`로 수행한다.

## 12. Phase C 인계 사항

1. SD v14 팩: `art/generated/sd-v14/`에 최종 시트 배치 → `scripts/sd-atlas.mjs` 실행 → `root` 재측정(손 검토) → manifest + rig 동시 업데이트.
2. B02: 스테이지별 텍스처 키(`<stage>-far/mid/fore`) + ArenaView 스테이지 선택 + mid 레이어 depth −75·scroll 0.5·×2 스케일. far는 x1, mid/fore는 x2.
3. B03: 적 시트 팩 + 스케일 적용(grunt 0.95, rusher 0.93, guard 0.95, archer 1.2, mage 1.2, flyer 0.82, boss 1.65). flyer 프레임 의미(§5) 확인.
4. B04: 이펙트 매니페스트(progress→프레임, 8프레임) 작성 + AttackEffectsView 연동 설계. 컨셉보드 직접 연결은 하지 않는다(D-3).
5. B05: title-bg / hud-panel / dialog-panel / logo-mark / cover-og / favicon / stage-banner DOM 연결. 문구는 DOM 유지.
6. 그 후 `assets:check` → `verify` → E2E → 스크린샷 순으로 검증한다.
