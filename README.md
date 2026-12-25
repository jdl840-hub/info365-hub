# 정보365 · 추천 살림템 & 디지털 도구 허브

`@info365_official` 스레드 프로필 링크로 연결하는 무료 1페이지 허브입니다.

- **라이브**: https://jdl840-hub.github.io/info365-hub/
- **저장소**: https://github.com/jdl840-hub/info365-hub (공개 · GitHub Pages `main` / root)

> 2026-12-26 갱신: 2026-12-25 오픈한 크티(CTEE) 상품 4종 + 플레이스 바로가기를 허브에 반영했습니다.

## 구성 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 마크업 + 필터/렌더링 스크립트(인라인) |
| `styles.css` | 모바일 퍼스트 스타일 (최대 폭 480px 중앙 정렬) |
| `items.js` | **추천 살림템 1~8호 데이터** — 새 회차는 여기만 수정 |
| `assets/item_N.png` | 쿠팡 상품 사진 (2~8호, `downloads/coupang_post_N.png` 원본 그대로 복사) |
| `assets/item_1.svg` | 1호(청소티슈)는 상품 사진이 없어 기본 일러스트로 대체 |
| `assets/product_1.png`, `product_2.png` | 래피드 1·2호 오픈 특가 썸네일 (480×480) |
| `assets/product_3.png`, `product_4.png` | 크티 3호 굿노트 플래너 · 4호 스티커 24종 썸네일 (480×480) |
| `assets/ctee_logo.png` | 크티 플레이스 바로가기 버튼용 정보365 프로필 이미지 (160×160) |
| `assets/logo.png`, `logo_64.png` | 정보365 프로필 로고 (160px / 64px) |
| `README.md` | 이 문서 (구조·추가 방법·배포 체크리스트) |

## 섹션 1 '인기 블로그 & 디지털 도구' 구성 (크티 4종 반영)

1. **네이버 블로그** 카드
2. **디지털 도구 1호** — 래피드 `2dCj4` 카드 그대로 + 바로 아래 **CTEE 듀얼 링크**(`ctee.kr/item/store/139570`)
3. **디지털 도구 2호** — 래피드 `uvcsk` 카드 그대로 + 바로 아래 **CTEE 듀얼 링크**(`ctee.kr/item/store/139576`)
4. **크티(CTEE) 스토어 헤더** — `플레이스 전체 보기` 버튼 → https://ctee.kr/place/info365
5. **크티 3호** 굿노트 플래너(`139586`) · **크티 4호** 스티커 24종(`139600`) 카드

### 크티(CTEE) 상품 4종 (2026-12-25 오픈 · 판매 중)

| 회차 | 상품 | 가격(정가 → 특가) | URL |
|---|---|---|---|
| 1호 | 2027 자동 가계부 + 연말정산 환급 계산기 엑셀 | 9,000 → **4,900원** | https://ctee.kr/item/store/139570 |
| 2호 | 2027 정미년 맞춤 신년운세 PDF 리포트 (10건 한정) | 12,000 → **5,900원** | https://ctee.kr/item/store/139576 |
| 3호 | 2027 미니멀 올인원 굿노트 디지털 플래너 PDF (80p · 하이퍼링크 1,640개) | 9,900 → **5,900원** | https://ctee.kr/item/store/139586 |
| 4호 | 블로그·다이어리 꾸미기용 손그림 투명 스티커 24종 풀세트 (1500px PNG) | 4,900 → **2,900원** | https://ctee.kr/item/store/139600 |
| — | 크티 플레이스 `정보365 @info365` | — | https://ctee.kr/place/info365 |

- 크티 링크는 쿠팡파트너스 링크가 아니므로 `target="_blank" rel="noopener noreferrer"`만 붙이고 `sponsored`는 붙이지 않습니다.
- 크티 강조색은 크티 브랜드 오렌지(`#FF6200`)를 쓰고, 래피드/쿠팡의 코발트·민트와 구분됩니다.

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
- 가격·할인율·리뷰 수는 발행 시점 값입니다. 변동 가능 안내를 푸터에 넣었습니다.

## 로컬에서 확인하기

```bash
cd deliverables/info365_hub
python3 -m http.server 8765
# 브라우저에서 http://127.0.0.1:8765/index.html  (모바일 뷰 390×844)
```

자동 검수 스크립트: `tools/hub_check.py` (무결성 검사 + `work/hub_tmp/` 스크린샷 + `downloads/info365_hub_preview.png` 저장)
실행 시 `LD_LIBRARY_PATH=/workspace/.libs:/workspace/.libs/root/usr/lib/x86_64-linux-gnu` 필요.
크티 반영분 전용 검수: `work/hub_ctee_tmp/local_check.py` (390×844 캡처 `work/hub_ctee_tmp/local_mobile_*.png`).

## 배포·수정 방법

- `gh` CLI 토큰은 이 저장소에 읽기 전용이라 `git push`가 막혀 있습니다.
- 수정은 **브라우저의 `jdl840-hub` 로그인 세션**으로 GitHub 웹 업로드(`https://github.com/jdl840-hub/info365-hub/upload/main`, `.../upload/main/assets`)를 사용해 같은 이름의 파일을 덮어쓰기 → 1~2분 뒤 라이브 반영 확인.
- GitHub 쓰기 권한을 연결하면 `git push origin main`으로도 갱신할 수 있습니다. 로컬 클론: `work/info365-hub`.

## 배포 체크리스트

1. ~~GitHub 공개 저장소 `info365-hub` 생성·Pages 활성화~~ — 완료 (2026-12-25)
2. ~~허브 페이지 업로드~~ — 완료 (2026-12-25), 2026-12-26 크티 4종 반영 재업로드
3. **쿠팡파트너스 최종 승인 결과 확인** — `partners.coupang.com` 홈 배너 / 가입 이메일(jdl***@naver.com) 메일. (최종승인 재검토 결과 대기 중 — 승인 전까지 매체 등록·스레드 프로필 링크 교체·쿠팡 단축 링크 테스트 클릭은 하지 않음)
4. **쿠팡파트너스 활동 채널에 허브 URL 추가 등록** — 승인 후 진행 (기존 `https://www.threads.com/@info365_official`는 유지)
5. **스레드 프로필 `@info365_official` 링크 교체** — 승인 후 진행. (교체 전후 스크린샷 보관)
6. **배포 후 최종 점검** — 실제 폰에서 배너 표시·이미지 로드·필터 탭·링크 열림 확인. 쿠팡 링크는 클릭 수가 집계되므로 테스트 클릭은 최소화(1회씩).
7. **(선택) 유입 통계** — Pages만으로는 클릭 분석이 안 되므로, 필요하면 GA4 측정 ID를 `index.html` `<head>`에 추가하거나 스레드 인사이트로 유입을 본다.
8. **운영** — 새 회차는 `items.js`만 수정해 커밋·푸시 → 1분 내 자동 반영.
