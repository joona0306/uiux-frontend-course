# F05. Variables와 스타일 (디자인 토큰)

> 📅 과정 51~52일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 83분 · 훈련생 실습 총 317분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> W17에서 CSS 변수 `--color-primary` 를 만들고 `var(--color-primary)` 로 꺼내 썼죠? Figma에도 똑같은 기능이 있어요. **Variables(변수)** 예요.
> 오늘은 F04 컴포넌트의 숫자에 이름을 붙이고, 라이트·다크 **모드**를 만들고, 글자 스타일 4개를 정리해요. 이 이름들은 Day 25에서 **그대로** 코드가 됩니다.

> 🎨 **오늘의 약속**: 변수 이름은 아래 표를 보고 **한 글자씩 직접** 치세요. 이름이 하나라도 다르면 나중에 코드와 짝이 안 맞아요.
> 막히면 `examples/completion-criteria.md` 와 한 줄씩 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 색·간격·모서리 변수 15개를 Day 25와 같은 이름·값으로 만들고 F04 컴포넌트에 연결할 수 있다.
- [ ] Light/Dark 두 모드를 만들고 프레임마다 모드를 바꿔 볼 수 있다.
- [ ] 텍스트 스타일 4개(Title·Body·Label·Caption)를 만들고, 변수에 코드 표기(code syntax)를 붙여 CSS 변수 이름과 짝지을 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 디자인 토큰 (Design token) | 디자인 결정(색·간격·모서리·글자)에 **이름을 붙인 값**. `color/primary = #2563EB` |
| Variables (베리어블, Figma 변수) | Figma에서 토큰을 저장하는 기능. Color·Number·String·Boolean 종류 |
| 컬렉션 (Collection) | 변수를 묶는 큰 폴더. 모드는 컬렉션 단위로 생긴다 |
| 그룹 (Group) | 컬렉션 안의 작은 폴더. 그룹 `color` 안의 `primary` → `color/primary` |
| 모드 (Mode) | 같은 변수의 **다른 값 세트**. Light에서는 흰 배경, Dark에서는 어두운 배경 |
| 변수 연결 (Apply variable) | 레이어의 색·간격 칸에 숫자 대신 변수를 넣는 것. CSS의 `var()` 와 같다 |
| 텍스트 스타일 (Text style) | 글꼴·크기·줄 높이·굵기를 묶어 이름 붙인 것 |
| 코드 표기 (Code syntax) | 변수에 붙여 두는 **코드용 이름**. Dev Mode의 코드 보기에 그 이름이 나온다 |
| Dev Mode (데브 모드) | 개발자용 Figma 화면(`Shift + D`). 값과 코드를 보여 준다. Education 플랜에서 쓸 수 있다 |
| Appearance (어피어런스) 영역 | 오른쪽 사이드바에서 불투명도(Opacity)·모드 같은 "보이는 방식"을 정하는 곳. 모드 바꾸기(**Apply variable mode**)가 여기 있다 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 27분 · 훈련생 실습 총 5분 (합계 32분)

⏱ 바로 아래 본문 — 강사 설명 2분 · 훈련생 실습 5분

1. `my-shop-design` 파일(Education 팀)을 엽니다.
2. **Pages** 옆 **+** → 새 페이지 이름 `Design System`.
3. 모드(Light/Dark)는 Education·유료 플랜 기능이에요(공식 도움말). 우리 파일이 **Education 팀 안에** 있어야 해요. 확인: `Shift + D` 를 눌러 Dev Mode가 열리면 OK (다시 `Shift + D` 로 돌아오기).

### 오늘 만들 토큰 표 — Day 25와 **같은 이름·같은 값**

⏱ 강사 설명 25분

| 종류 | Figma 이름 | Light 값 | Dark 값 | CSS 변수 (W17·Day 25) |
|---|---|---|---|---|
| Color | `color/primary` | `2563EB` | `60A5FA` | `--color-primary` |
| Color | `color/primary-subtle` | `EFF6FF` | `172554` | `--color-primary-subtle` |
| Color | `color/on-primary` | `FFFFFF` | `111827` | `--color-on-primary` |
| Color | `color/text` | `111827` | `F9FAFB` | `--color-text` |
| Color | `color/text-muted` | `6B7280` | `9CA3AF` | `--color-text-muted` |
| Color | `color/surface` | `FFFFFF` | `1F2937` | `--color-surface` |
| Color | `color/background` | `F3F4F6` | `111827` | `--color-background` |
| Color | `color/border` | `E5E7EB` | `374151` | `--color-border` |
| Number | `space/xs` · `sm` · `md` · `lg` | `4` · `8` · `16` · `24` | (같음) | `--spacing-xs` … `--spacing-lg` |
| Number | `radius/md` · `lg` · `full` | `8` · `16` · `9999` | (같음) | `--radius-md` · `--radius-lg` · `--radius-full` |

> 💡 Dark 값은 글자와 배경의 **명암 대비**를 계산해서 골랐어요. 예: Dark의 `color/text-muted`(9CA3AF) ↔ `color/surface`(1F2937) 대비 약 5.8 : 1 — 작은 글자 기준 4.5 : 1(WCAG AA)을 넘어요. Light의 값은 Day 25 표 그대로예요.

> 💡 간격만 CSS 이름이 `--spacing-` 으로 시작해요(Figma는 `space/`). Day 25에서 Tailwind 이름 규칙에 맞추느라 정한 약속이에요. 그래서 3절에서 **코드 표기**를 붙여 둡니다.
>
> **현업에서는** 처음부터 Figma 이름과 코드 이름을 **똑같이** 짓는 팀이 많아요(예: Figma도 `spacing/xs`). 이름이 같으면 코드 표기를 빠뜨려도 헷갈릴 일이 적어요. 수업에서는 코드 표기가 왜 필요한지 겪어 보려고 일부러 다르게 뒀어요. **프로젝트에서는 팀이 처음에 이름 규칙을 하나로 정하세요.**

**텍스트 스타일 표** (글꼴: Noto Sans KR)
| 이름 | 크기 / 줄 높이 | 굵기 | 어디에 | CSS 변수 |
|---|---|---|---|---|
| `Title` | 20 / 28 | Bold | 상품 이름, 가격 | `--text-title` |
| `Body` | 14 / 20 | Regular | 설명, 개수 | `--text-body` |
| `Label` | 14 / 20 | Bold | 버튼 md 글자 | `--text-label` |
| `Caption` | 12 / 16 | Bold | 태그, 버튼 sm 글자 | `--text-caption` |

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 변수 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 18분 · 훈련생 실습 총 29분 (합계 47분)

### 개념 이해

⏱ 강사 설명 9분

| CSS (W17) | Figma |
|---|---|
| `:root { --color-primary: #2563eb; }` 만들기 | 변수 창에서 `color/primary` = `2563EB` 만들기 |
| `background: var(--color-primary);` 꺼내 쓰기 | 레이어 Fill에 `color/primary` 연결하기 |
| `:root` 값을 고치면 전부 바뀜 | 변수 값을 고치면 연결된 레이어가 전부 바뀜 |
| `@media (prefers-color-scheme: dark)` 에서 값 바꾸기 | **모드**(Light/Dark)마다 값 따로 |

### 🎨 Figma 1. 변수 창 열기

⏱ 훈련생 실습 8분

1. 캔버스 빈 곳을 클릭하거나 `Esc` 를 눌러 **아무것도 선택하지 않은** 상태로 만듭니다.
2. 왼쪽 탐색 막대에서 **Variables** 를 누릅니다(공식 도움말의 현재 방법). 화면 버전에 따라 왼쪽에 이 버튼이 없으면, 오른쪽 사이드바 **Local variables** 영역의 **Open variables** 를 눌러 보세요.
3. 변수 창이 화면 가득 열려요. 작게 보고 싶으면 **Minimize** 를 누르면 작은 창이 돼요.

### 🎨 Figma 2. 색 변수 8개

⏱ 훈련생 실습 9분

먼저 변수 창 왼쪽의 컬렉션 이름(처음엔 `Collection 1` 같은 기본 이름)을 더블클릭해 `tokens` 로 바꿔요. 오늘 만드는 변수는 모두 이 컬렉션에 넣어요.

1. **+ Create variable** → 종류 **Color**.
2. 첫 칸(이름)에 `primary`, 두 번째 칸(값)에 `2563EB` → Enter.
3. 같은 방법으로 표의 Color 8개를 모두 만듭니다. 이름에는 `color/` 를 **빼고** `primary-subtle`, `on-primary` … 로 써요.
4. 8개를 묶어요: 첫 변수 클릭 → `Shift` + 마지막 변수 클릭 → 선택 위에서 마우스 오른쪽 → **New group with selection** → 왼쪽 사이드바에서 그룹 이름을 더블클릭해 `color` 로.

### 🎨 Figma 3. 숫자 변수 7개

⏱ 훈련생 실습 8분

1. **+ Create variable** → **Number** 로 `xs` = `4`, `sm` = `8`, `md` = `16`, `lg` = `24` → 4개 묶어 그룹 `space`.
2. 같은 방법으로 `md` = `8`, `lg` = `16`, `full` = `9999` → 그룹 `radius`.

> 💡 Figma 숫자에는 단위가 없어요. 화면에서는 px로 쓰이니까, 코드로 옮길 때 **`px` 를 붙여요**(`--spacing-md: 16px;`).

### 🔍 결과 확인

⏱ 훈련생 실습 4분

변수 창 왼쪽에 그룹 `color`(8) · `space`(4) · `radius`(3) 가 보이면 성공! 모두 **15개**예요.

### 💡 현업에서는 — 토큰을 두 층으로 나눠요

⏱ 강사 설명 9분

오늘은 `color/primary` = `2563EB` 처럼 **한 층**으로 만들었어요. 현업 디자인 시스템은 보통 **두 층**이에요.

| 층 | 예 | 뜻 |
|---|---|---|
| 기본 색 (primitive) | `blue/600` = `2563EB`, `blue/400` = `60A5FA` | 팔레트. "어떤 색인가" |
| 쓰임 이름 (semantic) | `color/primary` → **`blue/600`을 가리킴** (Dark에서는 `blue/400`) | "어디에 쓰는가" |

컴포넌트는 **쓰임 이름만** 써요. 브랜드 파랑을 바꾸면 기본 색 하나만 고치면 되고, 다크 모드도 "가리키는 기본 색"만 바꾸면 돼요. CSS로 쓰면 이렇게 돼요(읽기만 하세요).

```css
:root {
  --blue-600: #2563eb;              /* 기본 색 */
  --color-primary: var(--blue-600); /* 쓰임 이름이 기본 색을 가리킴 */
}
```

나중에 배울 Tailwind(Day 19)의 `blue-600` 같은 색 이름이 바로 이 "기본 색" 층이에요. Figma에서는 변수 값 칸에서 숫자 대신 **다른 변수를 고르면**(별칭, alias) 두 층이 돼요. 직접 해 보려면 도전 과제 2를 하세요.

---

## 2. 컴포넌트에 변수 연결하기

> ⏱ [첫날 2~3교시] 훈련생 실습 24분

### 🎨 Figma 4. Button에 연결

⏱ 훈련생 실습 10분

1. 변수 창을 닫고 `Components` 페이지로 갑니다.
2. `Button` 세트 안에서 **primary 변형 4개**를 Layers 패널에서 `Ctrl` + 클릭으로 함께 선택합니다.
3. **Fill** 영역의 **Apply styles and variables** 버튼(점 4개 모양)을 눌러 `color/primary` 를 고릅니다. 4개가 한꺼번에 연결돼요.
4. 같은 방법으로 **secondary 4개**: Fill `color/surface`, Stroke `color/primary`.
5. primary 4개 안의 글자와 아이콘 `glyph` 를 선택해 Fill `color/on-primary`, secondary 4개 안의 글자·`glyph` 는 `color/primary`.
6. md 변형 4개를 선택하고 Padding 칸을 클릭한 뒤 `=` 키 → 변수 고르는 창에서 세로 Padding `space/sm`, 가로 Padding `space/md`. sm 변형 4개는 세로 `space/xs`, 가로 `space/sm`. Gap 은 `space/xs`.
7. 8개 모두 **Corner radius** 드롭다운 → **Apply variable** → `radius/md`.

> 💡 primary의 **투명 Stroke**(불투명도 0%)는 연결하지 않아도 돼요. 보이지 않고 크기만 맞추는 용도라서요.

### 🎨 Figma 5. ProductCard에 연결

⏱ 훈련생 실습 9분

메인 `ProductCard` 에 아래처럼 연결해요. (인스턴스가 아니라 **메인**에 연결해야 8장 모두 따라와요.)

| 레이어 | 속성 → 변수 |
|---|---|
| `ProductCard` | Fill `color/surface` · Stroke `color/border` · Padding `space/lg` · Gap `space/md` · 모서리 `radius/lg` |
| `image` | 모서리 `radius/md` |
| `tag` | Fill `color/primary-subtle` · Padding 위아래 `space/xs`, 좌우 `space/sm` · 모서리 `radius/full` · 글자 `color/primary` |
| 이름·가격 글자 | `color/text` |
| `description` | `color/text-muted` |
| `footer` | Gap `space/sm` |

### 🤔 예상해 보기

⏱ 훈련생 실습 5분

변수 창에서 `color/primary` 값을 `7C3AED`(보라)로 바꾸면, `Components` 페이지의 카드 8장(F04 기본 과제)과 `F03 와이어프레임` 의 `장바구니 담기` 버튼은 어떻게 될까요?
<details>
<summary>정답 보기</summary>

**전부 동시에 보라색**이 돼요. 버튼 메인에 변수를 연결했고, 카드 8장과 와이어프레임 버튼은 모두 그 메인의 인스턴스니까요. CSS에서 `:root` 의 `--color-primary` 하나만 고친 것과 같아요. 확인했으면 `2563EB` 로 되돌리세요.
</details>

---

## 3. 모드 — Light와 Dark

> ⏱ [첫날 3교시] 훈련생 실습 34분

### 🎨 Figma 6. Dark 모드 추가

⏱ 훈련생 실습 9분

1. 변수 창을 엽니다(Figma 1).
2. 변수 목록 위 열 이름 줄 오른쪽의 **New variable mode** 를 누릅니다. 첫 번째 열의 값이 복사된 새 열이 생겨요.
3. 첫 번째 열 이름(처음엔 `Mode 1` 같은 이름)을 더블클릭해 `Light`, 새 열 이름은 `Dark` 로 바꿉니다. (열 이름 바꾸는 방법은 화면 버전에 따라 다를 수 있어요. 열 이름 위에서 마우스 오른쪽 메뉴도 확인해 보세요.)
4. `Dark` 열의 색 8개 값을 토큰 표의 **Dark 값**으로 바꿉니다. 간격·모서리는 그대로 둬요.

### 🤔 예상해 보기

⏱ 훈련생 실습 5분

`Dark` 열에서 `space/md` 를 16 → 24로 바꾸면 Light 화면의 카드 간격도 바뀔까요?
<details>
<summary>정답 보기</summary>

**안 바뀌어요.** 모드마다 값이 따로라서 Dark 모드를 준 프레임에서만 24가 돼요. 오늘은 간격을 두 모드에서 같게 두기로 했으니 확인만 하고 16으로 되돌리세요. (모드로 간격까지 바꾸면 "다크 모드에서 레이아웃이 달라지는" 이상한 화면이 돼요.)
</details>

### 🎨 Figma 7. 프레임마다 모드 바꾸기

⏱ 훈련생 실습 9분

1. `Design System` 페이지에 Frame 도구로 W `400`, H `600` 프레임을 그리고 이름 `preview-light`. `Shift + A` → Vertical, Padding `space/lg`, Gap `space/md`, Fill `color/background`.
2. Assets에서 `ProductCard` 와 `Button` 을 하나씩 끌어 안에 넣어요.
3. `preview-light` 를 `Ctrl + D` → 이름 `preview-dark`.
4. `preview-dark` 를 선택 → 오른쪽 사이드바 **Appearance** 영역의 **Apply variable mode** → 컬렉션 위에 마우스 → **Dark**.

### 🔍 결과 확인

⏱ 훈련생 실습 4분

두 프레임이 나란히 보이고, 오른쪽은 어두운 배경·밝은 글자·하늘색 버튼이면 성공! **같은 컴포넌트**인데 모드만 다르게 줬어요.

### 💥 일부러 틀려 보기 — 모드 메뉴가 안 나와요

⏱ 훈련생 실습 7분

1. 빈 프레임을 하나 그리고(Fill 은 숫자 `FFFFFF` 그대로, 변수 연결 없이) 선택한 뒤 **Apply variable mode** 를 찾아보세요.
2. 모드를 고를 수 없거나 메뉴가 없을 거예요. 공식 도움말에 따르면 **안쪽 레이어에 변수가 하나라도 연결되어 있어야** 모드를 고를 수 있어요.
3. 교훈: **숫자를 직접 넣은 곳은 모드가 바뀌어도 그대로**예요. 다크 모드에서 혼자 하얗게 남는 곳이 있으면, 거기는 변수 연결을 빠뜨린 곳이에요.
4. 연습한 빈 프레임은 지우세요.

---

## 4. 텍스트 스타일

> ⏱ [첫날 3~4교시] 훈련생 실습 21분

### 🎨 Figma 8. 스타일 4개 만들기

⏱ 훈련생 실습 9분

1. `Design System` 페이지에 텍스트 `Title — 린넨 셔츠` 를 쓰고, 오른쪽 사이드바 **Typography** 영역에서 글꼴 **Noto Sans KR**, **Bold**, 크기 `20`, 줄 높이 `28`.
2. 글자를 선택한 채로 **Typography** 영역의 **스타일 아이콘**을 눌러 → 새 스타일 만들기 아이콘(**+**) → 이름 `Title` → **Create style**. (아이콘 모양과 위치는 화면 버전에 따라 다를 수 있어요. 마우스를 올리면 이름이 나와요.)
3. 같은 방법으로 `Body`(14/20 Regular), `Label`(14/20 Bold), `Caption`(12/16 Bold). 견본 글자는 `Body — 가볍고 시원한 여름용 셔츠예요.` 처럼 스타일 이름을 앞에 붙여 두면 디자인 시스템 페이지가 돼요.

### 🎨 Figma 9. 컴포넌트에 스타일 적용

⏱ 훈련생 실습 8분

1. `Button` md 변형 4개의 글자 → 스타일 `Label`, sm 변형 4개의 글자 → `Caption`.
2. 메인 `ProductCard` 의 이름·가격 → `Title`, `description` → `Body`, 태그 글자 → `Caption`.

### 🔍 결과 확인

⏱ 훈련생 실습 4분

아무것도 선택하지 않았을 때 오른쪽 사이드바에 **Text styles** 4개가, 글자 레이어를 선택하면 숫자 대신 **스타일 이름**이 보이면 성공!

---

## 5. 코드 표기 — 변수에 CSS 이름 붙이기

> ⏱ [첫날 4교시] 강사 설명 총 10분 · 훈련생 실습 총 20분 (합계 30분)

### 개념 이해

⏱ 강사 설명 10분

Figma 이름 `space/md` 와 CSS 이름 `--spacing-md` 는 생김새가 달라요. **코드 표기(code syntax)** 를 붙여 두면, Dev Mode의 코드 보기에서 개발자가 **그대로 쓸 이름**이 보여요(공식 도움말: Web·Android·iOS 플랫폼마다 하나씩).

| Figma 이름 | 코드 표기 (Web) |
|---|---|
| `color/primary` | `var(--color-primary)` |
| `color/text-muted` | `var(--color-text-muted)` |
| `space/md` | `var(--spacing-md)` |
| `radius/full` | `var(--radius-full)` |

규칙: **`/` 를 `-` 로, 앞에 `--`, 단 `space` 는 `spacing`.** (W17·Day 25와 같은 규칙)

### 🎨 Figma 10. 코드 표기 붙이기

⏱ 훈련생 실습 8분

1. 변수 창에서 `color/primary` 줄에 마우스를 올리고 **Edit variable** 아이콘을 누릅니다.
2. 열린 창의 **Code syntax** 영역에서 **Add code syntax** → **Web** → `var(--color-primary)` 입력 → Enter.
3. 나머지 14개도 같은 규칙으로 붙입니다. (시간이 모자라면 color 8개는 수업 중에, 나머지는 기본 과제로.)

### 🔍 결과 확인 — Dev Mode에서 보기

⏱ 훈련생 실습 5분

1. `Shift + D` 로 Dev Mode를 켜고 `preview-light` 안의 Button 인스턴스를 클릭합니다.
2. 오른쪽 **Inspect** 패널의 코드(CSS) 보기에서 배경색 자리에 `var(--color-primary)` 가 보이면 성공!
3. 만약 `var(var(--color-primary))` 처럼 **두 번 감싸져** 보이면, 코드 표기를 `--color-primary` 로만 고쳐 넣으세요. (Figma 화면 버전에 따라 표시 방식이 다를 수 있어 확인하는 단계예요.)
4. `Shift + D` 로 돌아옵니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 7분

`color/border` 의 코드 표기를 일부러 `var(--color-line)` 으로 바꾸고 Dev Mode에서 카드를 보세요. 이름이 `--color-line` 으로 보여요. 코드 쪽엔 그런 변수가 없으니 개발자는 **없는 변수**를 쓰게 돼요. 이름이 어긋나면 이렇게 조용히 문제가 생겨요. 확인 후 `var(--color-border)` 로 되돌리세요.

---

## 실습 과제

> ⏱ [첫날 4교시~둘째 날 4교시] 훈련생 실습 179분

### 기본 과제

⏱ 훈련생 실습 113분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

`exercises/basic.md` 할 일 **4개**: 코드 표기 15개 완성, `Tag`(F04)에 변수 연결, `Design System` 페이지에 색 견본 8개, Dark 모드에서 혼자 안 바뀌는 곳 찾아 고치기.

### 도전 과제

⏱ 훈련생 실습 36분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` — `color/danger` 토큰을 Light/Dark로 추가하고, 내가 만든 Dark 값의 대비를 직접 검사하기. 시간이 남으면 **도전 과제 2 (선택)** 로 토큰을 두 층(기본 색 → 쓰임 이름)으로 나눠 봐요.

### 🤖 AI 실무 — 토큰 표 교차 검증 (W17 ↔ F05)

⏱ 훈련생 실습 30분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 검수자 | 두 문서의 **불일치 찾기** |

1. **맥락 주기**: W17 토큰 표와 F05 Variables 목록(이름·값)을 함께 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
두 표에서 이름이나 값이 다른 줄만 찾아 표로 줘. 추측하지 말고 두 표에 있는 글자만 비교해.
[W17 표]
[F05 표]
```

3. **검증**: Figma Variables 패널과 `tokens.css` 를 **직접 열어** 확인한 뒤 맞춰요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 완성 모습 — 강사 완성본

> ⏱ [둘째 날 4교시] 강사 설명 9분

**실습 과제를 먼저 해 본 뒤** 펼쳐 비교하세요. 강사가 따라 하기·기본 과제를 마친 모습이에요. 숫자는 `examples/completion-criteria.md` 로 확인해요.

![글자 스타일 4개, preview-light/dark, 색 견본 Light/Dark (빨강 color/danger 는 도전 과제)](examples/images/f05-design-system.png)
*글자 스타일 4개, preview-light/dark, 색 견본 Light/Dark (빨강 color/danger 는 도전 과제)*

> 🎨 강사 팀의 Figma 파일 **"MY SHOP 완성본 — F01~F07 (강사 예시)"** 에서 직접 열어 볼 수도 있어요(링크는 강사가 알려 줘요). F07까지 끝난 모습이라 오늘 단원보다 **뒤에서 바뀐 부분**(변수 연결 등)이 보일 수 있어요.

> 🧭 **오늘 단원을 다 못 끝냈나요?** 다음 시간(F06)에 뒤처지지 않도록 강사에게 Figma 파일 **"F06 수업 시작용 — F01~F05 완성"** 링크를 받아 이렇게 복제해요. ① 링크로 파일을 연다 ② 왼쪽 위 파일 이름 옆 **⌄** 메뉴 → **Duplicate**(복제. 보기 권한으로 열면 이름이 조금 다를 수 있어요) ③ 복제본이 `261023_uiux디자인과정` 팀의 내 **Drafts**(개인 초안)에 있는지 확인해요. 다른 팀(개인 Starter 팀)에 생겼으면 같은 메뉴 → **Move file…** → `261023_uiux디자인과정` 팀의 Drafts로 옮겨요 ④ 같은 메뉴 **Rename** 으로 이름을 `my-shop-design` 으로. (안 되면 강사가 복제해서 공유해 줘요.) 오늘 단원은 **나중에 꼭 다시** 해 보세요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 | 원인 | 해결 |
|---|---|---|
| **New variable mode** 가 없거나 업그레이드 안내 | 파일이 Education 팀 밖(개인 Starter 팀의 Drafts 등)에 있음 | **Move file…** 로 Education 팀의 Drafts(또는 폴더)로 옮기기. 그래도 안 되면 강사에게 |
| 변수 이름이 `color/primary` 가 아니라 그냥 `primary` | 그룹으로 안 묶음 | **New group with selection** → 그룹 이름 `color` |
| 다크 모드에서 어떤 글자·배경만 그대로 | 그 레이어는 숫자를 직접 넣음 (변수 연결 안 됨) | 그 레이어에 변수 연결 |
| 인스턴스 하나만 변수가 안 먹음 | 인스턴스에서 색을 오버라이드함 | 인스턴스 메뉴 **Reset** |
| 변수 고르는 창에 숫자 변수가 안 보임 | Color 칸에서 찾음 (종류가 다름) | 간격 칸에서 `=` 를 눌러 Number 변수 고르기 |
| Dev Mode 코드에 `--space-md` 처럼 다른 이름이 보임 | 코드 표기를 안 붙여서 Figma가 이름을 자동으로 바꿈 | **Edit variable** → **Code syntax** 에 `var(--spacing-md)` |
| 글꼴 목록에 Noto Sans KR이 없음 | 글꼴을 찾지 못함 | 글꼴 칸에 `Noto` 를 쳐서 검색. 그래도 없으면 강사에게 (Day 25 코드와 글꼴이 같아야 해요) |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 변수 15개가 Day 25 표와 이름·값이 같다 (`color` 8, `space` 4, `radius` 3)
- [ ] Button·ProductCard 메인에 변수가 연결되어 `color/primary` 하나로 전체 색이 바뀐다
- [ ] Light/Dark 모드가 있고, `preview-dark` 에서 안 바뀌는 곳이 없다
- [ ] 텍스트 스타일 4개가 있고 컴포넌트 글자에 적용됐다
- [ ] Dev Mode에서 `var(--color-primary)` 같은 코드 이름이 보인다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

지금까지는 카드 한 장, 버튼 하나를 다듬었어요. F06에서는 이 부품으로 **화면 전체**를 짓습니다. 모바일·태블릿·데스크톱 3가지 크기의 상품 목록 화면, 앱 화면의 기본 크기와 **손가락으로 누르기 좋은 크기**(44 / 48), 그리고 오늘 만든 토큰과 컴포넌트를 한 페이지에 모은 **작은 디자인 시스템**을 만들어요.
