# 정보365 · 추천 살림템 & 디지털 도구 허브 (로컬 샘플 v1)

`@info365_official` 스레드 프로필 링크로 연결할 무료 1페이지 허브입니다.
**현재는 로컬 완성본(배포 전 샘플)**이며, GitHub Pages 푸시·쿠팡 매체 등록·스레드 프로필 링크 변경은 하지 않았습니다.

## 구성 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 마크업 + 필터/렌더링 스크립트(인라인) |
| `styles.css` | 모바일 퍼스트 스타일 (최대 폭 480px 중앙 정렬) |
| `items.js` | **추천 살림템 1~8호 데이터** — 새 회차는 여기만 수정 |
| `assets/item_N.png` | 쿠팡 상품 사진 (2~8호, `downloads/coupang_post_N.png` 원본 그대로 복사) |
| `assets/item_1.svg` | 1호(청소티슈)는 상품 사진이 없어 기본 일러스트로 대체 |
| `assets/product_1.png`, `product_2.png` | 래피드 1·2호 오픈 특가 썸네일 (480×480로 축소) |
| `assets/logo.png`, `logo_64.png` | 정보365 프로필 로고 (160px / 64px) |
| `README.md` | 이 문서 (구조·추가 방법·배포 체크리스트) |

## 새 회차(9호, 10호…) 추가하는 법 — 10초

1. 상품 사진을 `assets/item_9.png`로 넣기 (없으면 `assets/item_1.svg`처럼 일러스트 경로 사용).
2. `items.js`의 `window.INFO365_ITEMS = [` 바로 아래에 개체 하나를 복사해 값만 바꿔서 붙여넣기.
   - `date` 기준 **최신순 자동 정렬**이고, 필터 탭 숫자·전체 개수도 자동 계산됩니다.
   - `category`는 `"주방"` / `"욕실·청소"` / `"수납·정리"` / `"생활·무드"` 중 하나.
   - 할인이 없으면 `originalPrice: null, discount: null`, 평점이 없으면 `rating: null`.
   - `url`에는 쿠팡 파트너스 `간편 링크 만들기`로 발급받은 단축 링크.
3. 저장 후 브라우저 새로고침 — 끝.

## 반드시 유지해야 하는 규칙 (쿠팡파트너스 최종 승인 조건)

- **대가성 고지 문구는 페이지 최상단에 고정**되어 있어야 합니다. 지우거나 접지 마세요.
  - 문구: `[광고] 이 페이지의 쿠팡 상품 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.`
  - 배너는 스크롤해도 화면 상단에 붙어 있고, 글자 크기는 본문(15px)과 같게 설정했습니다.
  - 푸터에도 같은 문구를 한 번 더 넣었습니다.
- 모든 쿠팡 상품 링크에는 `target="_blank" rel="sponsored noopener noreferrer"`가 붙어 있습니다 (자동 생성).
- 가격·할인율·리뷰 수는 `notes.md`에 기록된 발행 시점 값입니다. 변동 가능 안내를 푸터에 넣었습니다.

## 로컬에서 확인하기

```bash
cd deliverables/info365_hub
python3 -m http.server 8765
# 브라우저에서 http://127.0.0.1:8765/index.html  (모바일 뷰 390×844)
```

자동 검수 스크립트: `tools/hub_check.py` (무결성 검사 + `work/hub_tmp/` 스크린샷 + `downloads/info365_hub_preview.png` 저장)
실행 시 `LD_LIBRARY_PATH=/workspace/.libs:/workspace/.libs/root/usr/lib/x86_64-linux-gnu` 필요.

## 배포 체크리스트 (쿠팡 최종 승인 후)

1. **쿠팡파트너스 최종 승인 결과 확인** — `partners.coupang.com` 홈 배너 / 가입 이메일(jdl***@naver.com) 메일. (2026-12-24 재검토 신청 완료 상태)
2. **GitHub 공개 저장소 생성** — 예: `info365-hub` (public, README·license 없이 빈 저장소).
3. **이 폴더 내용을 저장소 루트에 푸시** — `index.html`, `styles.css`, `items.js`, `assets/`, `README.md` (README는 Pages에 영향 없음).
4. **GitHub Pages 활성화** — Settings → Pages → Source: `Deploy from a branch` → `main` / `(root)` → Save → 1~3분 뒤 `https://jdl840-hub.github.io/<저장소>/` 열림 확인. (모든 경로가 상대경로라 하위 경로 배포 그대로 동작)
5. **쿠팡파트너스 활동 채널에 허브 URL 추가 등록** — 파트너스 가입 정보의 웹사이트/채널 목록에 허브 주소 추가(기존 `https://www.threads.com/@info365_official`는 유지). 승인 후 반영 확인.
6. **스레드 프로필 `@info365_official` 링크 교체** — 현재 최신 블로그 글 링크로 돌아가는 프로필 링크를 허브 URL로 변경. (교체 전후 스크린샷 보관)
7. **배포 후 최종 점검** — 실제 폰에서 배너 표시·이미지 로드·필터 탭·`쿠팡에서 보기` 링크 열림 확인. 쿠팡 링크는 클릭 수가 집계되므로 테스트 클릭은 최소화(1회씩).
8. **(선택) 유입 통계** — Pages만으로는 클릭 분석이 안 되므로, 필요하면 GA4 측정 ID를 `index.html` `<head>`에 추가하거나 스레드 인사이트로 유입을 본다.
9. **운영** — 새 회차는 `items.js`만 수정해 커밋·푸시 → 1분 내 자동 반영.
