# F01 완성 기준표 (따라 하기를 모두 마친 모습)

완성된 모습을 **그림**(`images/`, README "완성 모습")과 **글·표**(이 문서)로 적었어요. 강사 완성본 Figma 파일도 있어요. 내 화면과 한 줄씩 비교하세요. 단계 이름은 README의 🎨 Figma 단계 이름과 같아요.

## 파일과 페이지
- 위치: **Education 팀** 안 (파일 이름 옆에 팀 이름이 보여요)
- 파일 이름: `my-shop-design`
- 페이지: `F01 연습` 하나

## 🎨 Figma 1. 프레임 만들기 / 2. 도형과 글자 / 3. 이미지 넣기 / 4. 이름 붙이고 묶기
`F01 연습` 페이지 Layers 패널 (순서는 달라도 됨):
```
practice            (Frame, 400 × 300)
├─ shapes           (Group)
│  ├─ circle        (Ellipse, 정원)
│  └─ blue-box      (Rectangle, Fill 2563EB)
└─ MY SHOP          (Text)
ProductCard         (Frame, Auto layout)  ← Figma 7에서 shirt 이미지를 여기로 옮겼어요
```

## 🎨 Figma 5. 정렬 버튼 쓰기
- `MY SHOP` 과 이미지의 왼쪽 끝이 맞춰졌던 것을 확인했으면 통과 (이미지는 이후 카드로 옮겨요)

## 🎨 Figma 6~8. 상품 카드
| 레이어 | 설정 |
|---|---|
| `ProductCard` | Vertical · W **Fixed** 320 · H **Hug** · Padding 24 · Gap 16 · Fill FFFFFF · Stroke 1 E5E7EB · 모서리 16 |
| └ `image` | W **Fill container** · H **Fixed** 160 · 모서리 8 · 이미지 `shirt.jpg` |
| └ `tag` | Horizontal · W·H **Hug** · Padding 위아래 4 / 좌우 8 · Fill EFF6FF · 모서리 9999 |
| &nbsp;&nbsp;└ `상의` | 12 · Bold · 2563EB |
| └ `린넨 셔츠` | Noto Sans KR · 20 / 28 · Bold · 111827 |
| └ `footer` | Horizontal · W **Fill container** · Gap 8 · 세로 가운데 |
| &nbsp;&nbsp;└ `39,000원` | 20 / 28 · Bold · 111827 · W **Fill container** |
| &nbsp;&nbsp;└ `button` | Horizontal · **Hug** · Padding 위아래 8 / 좌우 16 · Fill 2563EB · 모서리 8 |
| &nbsp;&nbsp;&nbsp;&nbsp;└ `담기` | 14 / 20 · Bold · FFFFFF |

## 화면 설명 (그림은 README "완성 모습")
- 흰 카드, 연회색 테두리, 둥근 모서리. 위에 셔츠 사진이 카드 안쪽 너비를 꽉 채움.
- 그림 아래 왼쪽에 작은 하늘색 알약 모양 `상의`.
- 그 아래 굵은 `린넨 셔츠`.
- 맨 아래 줄: 왼쪽 `39,000원`, **오른쪽 끝**에 파란 `담기` 버튼.
- 카드 전체 높이 = 24 + 160 + 16 + 태그 높이 + 16 + 28 + 16 + 가격 줄 높이 + 24 (Hug라 저절로 계산됨).

## 같은 카드를 CSS로 쓰면 (읽기만 하세요 — Day 25에서 직접 칩니다)
```css
.product-card { display: flex; flex-direction: column; width: 320px; padding: 24px; gap: 16px; }
.product-card .tag { align-self: flex-start; padding: 4px 8px; }  /* Hug는 CSS에서 따로 */
.product-card .footer { display: flex; gap: 8px; align-items: center; }
.product-card .price { flex: 1; }                                  /* Fill container */
```
