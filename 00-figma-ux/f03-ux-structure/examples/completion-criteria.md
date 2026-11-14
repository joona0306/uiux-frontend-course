# F03 완성 기준표

## `F03 와이어프레임` 페이지 Layers (위에서 아래로, 순서 무관)
```
sitemap        (Frame) — node-home, node-list, node-detail, node-cart + 화살표 3개
userflow       (Frame) — 시작·끝(둥근 상자), 화면 상자, 마름모 1개+, 화살표마다 누른 것 글자
wf-mobile      (375 × 812, Vertical, Padding 16, Gap 16)
wf-tablet      (768, product-list Horizontal + Wrap, card W 360 × 2열)
wf-desktop     (1280, Padding 24, header에 search 포함, card W 400 × 3열)
wf-detail      (375 × 812)  ← 기본 과제 할 일 4
wf-cart        (375 × 812)  ← 기본 과제 할 일 4
```

## 🎨 Figma 4. 모바일 와이어프레임 — `wf-mobile` 안 순서
| 순서 | 레이어 | 설정 |
|---|---|---|
| 1 | `header` | Horizontal · W Fill · Gap Auto · `MY SHOP` / `장바구니 0` |
| 2 | `search` | W Fill · H 40 · Stroke 1 · `상품 이름 검색` |
| 3 | `filters` | Horizontal · Gap 8 · Wrap · 버튼 5개 |
| 4 | `result-count` | `8개 상품` |
| 5 | `product-list` | Vertical · W Fill · Gap 16 · `card` 2개 |

`card`: Vertical · W Fill · Padding 16 · Gap 8 · Stroke 1 → `IMG`(Fill × 160) · `상의` · `린넨 셔츠` · `39,000원 [담기]`

## 🎨 Figma 5. 태블릿·데스크톱으로 늘리기 — 숫자 검산
| 프레임 | 안쪽 너비 | 카드 × 열 + Gap | 합 |
|---|---|---|---|
| `wf-tablet` 768, Padding 16 | 768 − 32 = 736 | 360 × 2 + 16 | 736 ✅ |
| `wf-desktop` 1280, Padding 24 | 1280 − 48 = 1232 | 400 × 3 + 16 × 2 | 1232 ✅ |

## 화면 설명 (그림은 README "완성 모습")
- 세 프레임 모두 흰 바탕·회색 상자·검정 글자만.
- 모바일: 카드가 세로로 한 줄씩. 태블릿: 두 장씩. 데스크톱: 세 장씩, 헤더 한 줄에 로고·검색·장바구니.

## 문서 쪽 (페르소나·여정 지도·요구사항)
- 페르소나 모든 칸에 근거 P번호
- 여정 지도 😞 칸 1개+, 그 열 "기회"가 HMW와 연결
- 요구사항: REQ-01~07 + 상세·장바구니 2줄 이상, 모든 줄에 완료 기준·우선순위
