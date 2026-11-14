# F04 기본 과제

`my-shop-design` 파일에서 합니다. 할 일은 **4개**예요.

- [ ] **할 일 1. 와이어프레임 버튼을 인스턴스로**
  `F03 와이어프레임` 페이지의 `wf-detail` 에서 `장바구니 담기` 버튼(회색 테두리 상자)을 지우고, Assets의 `Button` 인스턴스로 바꾸세요. 속성: primary · md · `label` `장바구니 담기`, 인스턴스 W **Fill container**.
  (와이어프레임에 파란 버튼이 하나 섞여도 괜찮아요. 컴포넌트를 실제 화면에 쓰는 연습이에요.)

- [ ] **할 일 2. 상품 카드 8개**
  `Components` 페이지 오른쪽에 프레임 `card-sheet` 를 만들고(`Shift + A`, Horizontal, **Wrap**, Gap 24, Padding 24, W Fixed 1400), `ProductCard` 인스턴스 8개를 넣어 `docs/shared/products.json` 의 상품 8개로 바꾸세요(이름·카테고리·가격 속성 + 사진). 상품 데이터에는 설명이 없으니 `description` 은 짧게 직접 써요(예: `오버핏 니트` → `넉넉한 핏의 니트예요.`).

  | 이름 | 카테고리 | 가격 | 사진 |
  |---|---|---|---|
  | 린넨 셔츠 | 상의 | 39,000원 | shirt.jpg |
  | 오버핏 니트 | 상의 | 49,000원 | knit.jpg |
  | 와이드 데님 | 하의 | 59,000원 | denim.jpg |
  | 코튼 치노 팬츠 | 하의 | 45,000원 | chino.jpg |
  | 캔버스 스니커즈 | 신발 | 59,000원 | sneakers.jpg |
  | 레더 로퍼 | 신발 | 89,000원 | loafer.jpg |
  | 미니 크로스백 | 가방 | 35,000원 | crossbag.jpg |
  | 캔버스 토트백 | 가방 | 29,000원 | tote.jpg |

- [ ] **할 일 3. `Tag` 컴포넌트 세트**
  `ProductCard` 안의 태그를 컴포넌트로 따로 만들어 봐요. Variant 속성 `tone`:
  - `primary`: Fill `EFF6FF`, 글자 `2563EB`
  - `neutral`: Fill `F3F4F6`, 글자 `111827` (회색 바탕 위 회색 글자 `6B7280` 은 대비 4.39라 기준 4.5에 모자라요 — W17 Step 9와 같은 규칙)
  공통: Horizontal · Hug · Padding 4·8 · 모서리 9999 · 글자 12/16 Bold. Text 속성 `label`(기본 `상의`)도 연결하세요.
  레이어 이름: `Tag/primary`, `Tag/neutral` → Combine as variants → 속성 이름 `tone`.

- [ ] **할 일 4. 속성 표 쓰기**
  `Tag` 의 속성을 아래 표에 적으세요. Day 26에서 이 표를 보고 React props를 만들어요.

  | 속성 이름 | 종류 | 값 / 기본값 |
  |---|---|---|
  | | | |
  | | | |

## 끝나면 확인
- 메인 `ProductCard` 의 모서리를 바꾸면 카드 8개가 함께 바뀐다 (확인 후 되돌리기)
- `card-sheet` 너비 1400 = 24 + 320 × 4 + 24 × 3 + 24 → 한 줄에 4장씩 2줄
