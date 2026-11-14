# F01 도전 과제 — MY SHOP 헤더와 카테고리 버튼 줄

`docs/shared/product-app-markup.html` 의 화면 윗부분을 Figma로 만들어 보세요. 단계 안내 없이 **힌트만** 있어요.

```
┌──────────────────────────────────────────────┐
│ MY SHOP                  [ 상품 이름 검색      ] │  ← header
└──────────────────────────────────────────────┘
 [전체] [상의] [하의] [신발] [가방]                   ← filters
 8개 상품                                          ← result-count
```

## 조건
1. 전체를 감싸는 프레임 `page-top` (W 1024 Fixed, Vertical, Gap 16, Padding 24).
2. `header`: 로고는 왼쪽, 검색창은 오른쪽 끝. (힌트: Gap을 **Auto** 로)
3. 검색창 `search`: W 280 Fixed, Padding 위아래 8 / 좌우 16, Stroke 1 `E5E7EB`, 모서리 8, 안에 회색 글자 `상품 이름 검색`.
4. `filters`: 버튼 5개가 Gap 8로 나란히. 버튼 하나를 먼저 완성하고 복제하세요. `전체` 만 파란 배경(`2563EB`)·흰 글자, 나머지는 흰 배경·테두리.
5. 레이어 이름은 HTML 클래스 이름(`header`, `search`, `filters`, `filter-btn`, `result-count`)과 같게.

## 힌트
- 양 끝 정렬 = CSS `justify-content: space-between` = Figma Gap **Auto**.
- 버튼 5개를 Horizontal로 묶었는데 너무 길면 **Wrap** 을 켜 보세요. W를 좁히면 다음 줄로 넘어가요(CSS `flex-wrap: wrap`).
- 버튼 5개를 하나씩 고치기 귀찮죠? F04에서 **컴포넌트**를 배우면 한 번에 고칠 수 있어요.
