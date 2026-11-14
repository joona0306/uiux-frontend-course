# F05 기본 과제

`my-shop-design` 파일에서 합니다. 할 일은 **4개**예요.

- [ ] **할 일 1. 코드 표기 15개 완성**
  README 🎨 Figma 10의 규칙(`/` → `-`, 앞에 `--`, `space` 는 `spacing`)으로 15개 변수 모두에 Web 코드 표기를 붙이세요. 붙이기 전에 아래 표를 먼저 **손으로** 채워 보세요.

  | Figma 이름 | 코드 표기 (내가 쓴 답) |
  |---|---|
  | `color/primary-subtle` | |
  | `color/on-primary` | |
  | `space/xs` | |
  | `space/lg` | |
  | `radius/lg` | |

- [ ] **할 일 2. `Tag` 에 변수 연결**
  F04 기본 과제에서 만든 `Tag` 세트(`tone` = primary / neutral)에 변수를 연결하세요.
  - primary: Fill `color/primary-subtle`, 글자 `color/primary`
  - neutral: Fill `color/background`, 글자 `color/text` (회색 바탕 위라서 `text-muted` 가 아니라 `text` — W17에서 잰 대비 4.39 기억나죠?)
  - 공통: Padding `space/xs`·`space/sm`, 모서리 `radius/full`, 글자 스타일 `Caption`

- [ ] **할 일 3. 색 견본 8개**
  `Design System` 페이지에 프레임 `colors`(Horizontal, Gap `space/md`, Wrap)를 만들고, 견본 8개를 넣으세요.
  견본 하나 = Vertical 프레임 안에 사각형 64 × 64(Fill에 그 색 변수 연결, 모서리 `radius/md`, Stroke `color/border`) + 글자 `color/primary` + 글자 `--color-primary`.
  `colors` 를 복제해 Dark 모드를 주면 Dark 견본도 저절로 생겨요.

- [ ] **할 일 4. 다크 모드 구멍 찾기**
  `Screens`·`Components` 페이지는 아직 없거나 Light예요. `Components` 페이지의 `card-sheet`(F04) 프레임을 선택해 **Apply variable mode → Dark** 를 주고, 혼자 하얗게(또는 검게) 남는 곳을 찾아 변수를 연결하세요. 찾은 곳을 아래에 적으세요. 끝나면 `card-sheet` 를 다시 Light로 돌려 둡니다.

  | 레이어 | 안 바뀐 속성 | 연결한 변수 |
  |---|---|---|
  | | | |

## 끝나면 확인
- 변수 창의 모든 변수에 코드 표기가 있다 (Edit variable 창에서 확인)
- `colors` Light / Dark 두 벌이 나란히 있다
