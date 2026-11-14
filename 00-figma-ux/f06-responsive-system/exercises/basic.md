# F06 기본 과제

`my-shop-design` 파일에서 합니다. 할 일은 **4개**예요.

- [ ] **할 일 1. 세 화면 Dark 점검**
  `list-mobile` · `list-tablet` · `list-desktop` 을 각각 복제해 이름 끝에 `-dark` 를 붙이고, **Apply variable mode → Dark** 를 주세요. 하얗게 남는 곳이 0개가 될 때까지 변수 연결을 고치세요.

- [ ] **할 일 2. 너비 700 프레임**
  README 1절 "예상해 보기"의 답대로 `list-700`(W 700)을 만드세요. 몇 열이고 헤더는 어떤 모양이어야 하는지 **표를 보고** 정한 뒤 만들고, 아래에 근거를 적으세요.
  ```
  열 수:        근거:
  헤더 모양:    근거:
  ```

- [ ] **할 일 3. 상세 화면 모바일 시안**
  F03의 `wf-detail` 을 시안으로 바꾼 `detail-mobile`(375 × 812)을 `Screens` 에 만드세요. F07에서 바로 써요.
  - 위에 `back-bar`: Horizontal, Gap `space/sm` — `←`(Title) + `상품 상세`(Body). **높이 44 이상**(누르는 곳이니까요).
  - `image`: W Fill · H 280 · 모서리 `radius/lg` · `shirt.jpg`
  - `Tag`(primary, `상의`) · `린넨 셔츠`(Title) · `39,000원`(Title)
  - 맨 아래 `Button`: primary · md · `label` `장바구니 담기` · W **Fill container** · min height 44

- [ ] **할 일 4. 디자인 시스템 표**
  `Design System` 페이지 `ds-rules` 에 아래 표 내용을 글자로 옮기고, 빈칸을 채우세요.

  | 규칙 | 값 | 근거 (어디서 확인했나) |
  |---|---|---|
  | 2열이 되는 너비 | 640 이상 | W14 / Tailwind `sm` |
  | 헤더 한 줄이 되는 너비 | | |
  | 3열이 되는 너비 | | |
  | 모바일 터치 최소 | | Apple HIG / Android 접근성 문서 |

## 끝나면 확인
- `-dark` 세 화면에 흰 덩어리가 없다
- `detail-mobile` 의 누르는 것(뒤로·담기)이 모두 높이 44 이상
