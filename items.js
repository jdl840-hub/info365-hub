/* =====================================================================
   정보365 · 추천 살림템 데이터
   ---------------------------------------------------------------------
   ▶ 새 회차(9호, 10호…) 추가하는 법 (10초)
     1) 상품 사진을 assets/ 폴더에 넣어요. (예: assets/item_9.png)
     2) 아래 목록 맨 위에 개체 하나를 복사해서 값만 바꿔요.
     3) 끝! 날짜(date) 기준 최신순으로 자동 정렬되고,
        카테고리 개수·필터 탭 숫자도 자동으로 다시 계산돼요.

   ▶ 필드 설명
     id            회차 번호 (숫자)
     category      "주방" | "욕실·청소" | "수납·정리" | "생활·무드" 중 하나
     title         상품명 (쿠팡 표기 그대로)
     option        옵션·구성 한 줄 (없으면 "")
     hook          실사용 포인트 한 줄 (없으면 "")
     price         현재 판매가(원, 숫자만)
     originalPrice 정가(원, 숫자만 / 할인 없으면 null)
     discount      할인율(%, 숫자만 / 할인 없으면 null)
     reviews       리뷰 수 — 숫자면 "37,375개"로, 글자면 그대로 표시 ("약 4.49만 개")
     rating        평점 (없으면 null)
     rocket        로켓배송 여부 (true/false)
     image         assets/ 안의 사진 경로
     url           쿠팡 파트너스 단축 링크
     date          스레드 게시일 "YYYY-MM-DD"
   ===================================================================== */

window.INFO365_CATEGORIES = ["주방", "욕실·청소", "수납·정리", "생활·무드"];

window.INFO365_ITEMS = [
  {
    id: 8,
    category: "주방",
    title: "홈플래닛 스테인레스 디지털 백라이팅 주방저울 1kg (HDS-01)",
    option: "스테인레스, 1개",
    hook: "1g 단위 · 영점(TARE) 버튼 · LCD 백라이트",
    price: 6590,
    originalPrice: 11900,
    discount: 44,
    reviews: "약 4.49만",
    rating: 4.7,
    rocket: true,
    image: "assets/item_8.png",
    url: "https://link.coupang.com/a/jKa6y7PY7g",
    date: "2026-12-24"
  },
  {
    id: 7,
    category: "주방",
    title: "코멧 싱크대 배수구 거름망, 500개",
    option: "100매×5팩",
    hook: "고무밴드형 촘촘한 망 · 개당 10원",
    price: 4990,
    originalPrice: 15700,
    discount: 68,
    reviews: "약 2.18만",
    rating: 4.6,
    rocket: true,
    image: "assets/item_7.png",
    url: "https://link.coupang.com/a/jFccC6eFy0",
    date: "2026-12-21"
  },
  {
    id: 6,
    category: "수납·정리",
    title: "코멧 코팅 논슬립 옷걸이, 그레이, 50개",
    option: "그레이 50개",
    hook: "PVC 논슬립 코팅 · 개당 263원 · 역대최저가",
    price: 13130,
    originalPrice: 14990,
    discount: 12,
    reviews: 76651,
    rating: 4.8,
    rocket: true,
    image: "assets/item_6.png",
    url: "https://link.coupang.com/a/jzWyi8g3Z6",
    date: "2026-12-18"
  },
  {
    id: 5,
    category: "주방",
    title: "락앤락 비스프리 모듈러 정사각 밀폐용기, 4개",
    option: "정사각 600ml 4개",
    hook: "트라이탄 소재 · 전자레인지 사용 가능 · 히든캡 적층",
    price: 15900,
    originalPrice: 41000,
    discount: 61,
    reviews: 21123,
    rating: 5.0,
    rocket: true,
    image: "assets/item_5.png",
    url: "https://link.coupang.com/a/jtBrUDksa4",
    date: "2026-12-14"
  },
  {
    id: 4,
    category: "생활·무드",
    title: "SUNJIN 16색 감성 달 무드등 + 리모컨",
    option: "혼합색상 · 지름 약 13cm",
    hook: "16색 · 리모컨·타이머 · USB 충전식",
    price: 12830,
    originalPrice: null,
    discount: null,
    reviews: 7313,
    rating: 4.6,
    rocket: true,
    image: "assets/item_4.png",
    url: "https://link.coupang.com/a/joB6WhZnyK",
    date: "2026-12-11"
  },
  {
    id: 3,
    category: "생활·무드",
    title: "탐사 국내생산 3중 단열뽁뽁이 에어캡 무지, 10m, 1개",
    option: "폭 100cm · 두께 약 4mm",
    hook: "3중 단열 · 창문 방한 · 웰컴백 쿠폰 적용가",
    price: 8890,
    originalPrice: 10900,
    discount: 18,
    reviews: 25830,
    rating: null,
    rocket: true,
    image: "assets/item_3.png",
    url: "https://link.coupang.com/a/jjCMJwzTBk",
    date: "2026-12-08"
  },
  {
    id: 2,
    category: "욕실·청소",
    title: "해피달링 720도 세면대 각도조절 워터탭 + 수전 교체 필터",
    option: "69×28mm, 1개",
    hook: "720도 회전 워터탭 · 한 달간 3,000명 이상 구매",
    price: 14500,
    originalPrice: 19900,
    discount: 27,
    reviews: 13316,
    rating: 4.6,
    rocket: true,
    image: "assets/item_2.png",
    url: "https://link.coupang.com/a/jeDyRUUasu",
    date: "2026-12-05"
  },
  {
    id: 1,
    category: "욕실·청소",
    title: "스카트 유리 거울 세정 청소티슈, 4개",
    option: "30매×4개 (총 120매)",
    hook: "거울·유리 한 장으로 끝내는 세정 티슈",
    price: 9680,
    originalPrice: null,
    discount: null,
    reviews: 37375,
    rating: null,
    rocket: false,
    image: "assets/item_1.svg",
    url: "https://link.coupang.com/a/i9xKZIY7oa",
    date: "2026-12-02"
  }
];
