# W10. Flexbox ① 방향·간격·정렬

> 📅 과정 19~20일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 80분 · 훈련생 실습 총 320분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 **Auto Layout**을 써 본 적이 있다면 Flexbox(플렉스박스)는 이미 반쯤 아는 거예요. 아직이라도 괜찮아요 — 오늘 CSS로 먼저 익히고, 43~44일차 F01에서 Figma로 다시 만나요.
> 오늘은 상자들을 **한 줄로 세우고, 사이를 띄우고, 정렬하는 법**을 CSS로 배우고, MY SHOP 헤더·필터·상품 카드를 정리합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `display: flex` 와 `flex-direction` 으로 요소들을 가로·세로 한 줄로 세울 수 있다.
- [ ] `gap`, `justify-content`, `align-items` 로 간격과 정렬을 원하는 대로 맞출 수 있다.
- [ ] 방향·간격·패딩·정렬 설정표(Figma Auto Layout과 같은 항목)를 보고 같은 모양의 CSS로 옮길 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| Flexbox (플렉스박스) | 상자들을 **한 줄로 세우고 정렬하는** CSS 배치 방법. Figma의 Auto Layout과 거의 같은 생각 |
| 플렉스 컨테이너 (flex container) | `display: flex` 를 쓴 **부모** 요소. Figma에서 Auto Layout을 켠 프레임 |
| 플렉스 아이템 (flex item) | 플렉스 컨테이너 **바로 안의 자식** 요소들. Auto Layout 프레임 안의 레이어들 |
| 주축 (main axis, 메인 액시스) | 아이템이 **줄 서는 방향**. 기본은 가로(→) |
| 교차축 (cross axis, 크로스 액시스) | 주축과 **직각인 방향**. 주축이 가로면 교차축은 세로(↓) |
| `flex-direction` (플렉스 디렉션) | 주축을 가로로 할지 세로로 할지 정하는 속성 |
| `gap` (갭) | 아이템 **사이** 간격. Figma의 Gap |
| `justify-content` (저스티파이 콘텐트) | **주축** 방향으로 아이템을 어디에 모을지 정하는 속성 |
| `align-items` (얼라인 아이템즈) | **교차축** 방향으로 아이템을 어디에 맞출지 정하는 속성 |
| `stretch` (스트레치) | "꽉 늘이기". `align-items` 의 기본 동작 |
| 오버레이 (overlay) | DevTools가 화면 위에 덧그려 주는 안내선. 컨테이너·간격을 색으로 보여 준다 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 6분 (합계 9분)

0. 강사가 나눠 준 강의 자료 폴더에서 오늘 자료는 `00-web/w10-flex-1/` 안에 있어요. `examples/`(완성본), `exercises/`(실습 파일)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w10` 폴더를 새로 만듭니다. 따라 치기는 **여기에서 직접** 합니다.
2. VS Code 메뉴 **File → Open Folder…** 로 `web-w10` 폴더를 엽니다.
3. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `style.css`, `shop.html`, `shop.css` 네 파일을 만듭니다.
4. 탐색기에서 **새 폴더** 아이콘을 눌러 `images` 폴더를 만듭니다.
5. 윈도우 파일 탐색기(Mac은 Finder)로 강의 자료의 `docs/shared/images/` 폴더를 열고, `shirt.jpg`, `knit.jpg`, `denim.jpg` 세 파일을 VS Code의 `images` 폴더 위로 끌어다 놓습니다. (같은 그림이 `00-web/w10-flex-1/examples/images/` 에도 있어요.)

```
web-w10/
├─ images/
│  ├─ shirt.jpg
│  ├─ knit.jpg
│  └─ denim.jpg
├─ index.html   ← 1~2절 플렉스 놀이터
├─ style.css
├─ shop.html    ← 3절 MY SHOP
└─ shop.css
```

> 💡 HTML 파일은 VS Code에서 마우스 오른쪽 버튼 → **Open with Live Server** 로 엽니다. 저장(`Ctrl + S`, Mac은 `Cmd + S`)하면 브라우저가 알아서 새로고침돼요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. Flexbox — 상자를 한 줄로 세우기

> ⏱ [첫날 1~2교시] 강사 설명 총 4분 · 훈련생 실습 총 32분 (합계 36분)

### 개념 이해

⏱ 강사 설명 4분

Figma에서는 레이어 몇 개를 선택하고 `Shift + A`(**Add auto layout**)를 누르면, 레이어들이 한 줄로 착 정렬되고 간격(Gap)과 패딩(Padding)이 생겨요. (아직 Figma를 안 써 봤다면 "상자들을 한 줄로 자동 정렬하는 기능"이라고만 알아 두세요.)
CSS에서는 **부모에 `display: flex;` 한 줄**을 쓰면 같은 일이 일어나요.

```
 플렉스 컨테이너 (부모, display: flex)
┌─────────────────────────────────────────┐
│  ┌─────┐  ┌─────────┐  ┌─────┐          │
│  │  1  │  │ 2 두 번째 │  │  3  │          │   ← 플렉스 아이템 (자식들)
│  └─────┘  └─────────┘  └─────┘          │
└─────────────────────────────────────────┘
   ──────────────────────────────→  주축 (기본: 가로)
   │
   ↓  교차축 (주축과 직각)
```

| 누구에게 쓰나 | 속성 | 하는 일 |
|---|---|---|
| **부모**(컨테이너) | `display`, `flex-direction`, `gap`, `justify-content`, `align-items` | 오늘 배우는 것 전부 |
| 자식(아이템) | `flex-grow`, `flex-shrink`, `align-self` … | 다음 시간(W11) |

> ⚠️ 오늘 배우는 속성은 **모두 부모에** 씁니다. 가장 많이 하는 실수가 자식에 쓰는 거예요.

### ✍️ 따라 치기 — Step 1. 놀이터 준비하기

⏱ 훈련생 실습 30분

먼저 `index.html` 에 기본 뼈대를 칩니다. (VS Code에서 `!` 입력 후 Tab을 누르고 `lang="en"` 을 `"ko"` 로, `<title>` 을 고친 다음 `<link>` 두 줄을 넣어도 돼요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W10 플렉스 놀이터</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
```

이어서 `</head>` **바로 아래**에 칩니다.

```html
<body>
  <h1>플렉스 놀이터</h1>
</body>
</html>
```

이어서 `<h1>플렉스 놀이터</h1>` **바로 아래**에 실험용 상자를 칩니다.

```html
  <h2>Step 1. 아무것도 안 한 상자</h2>
  <div class="demo">
    <div class="box">1</div>
    <div class="box">2 두 번째</div>
    <div class="box">3</div>
  </div>
```

이제 `style.css` 를 열고 기본 스타일을 칩니다. (W08에서 배운 `box-sizing` 과 글꼴·배경색이에요.)

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
body {
  margin: 0;
  padding: 24px;
  font-family: 'Noto Sans KR', sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}
```

`style.css` 맨 아래에 이어서 칩니다.

```css
h2 {
  margin: 0 0 8px;
  font-size: 1rem;
}
```

`style.css` 맨 아래에 이어서 칩니다. 점선은 **부모가 어디까지인지** 눈으로 보려고 그리는 선이에요.

```css
.demo {
  margin-bottom: 24px;
  padding: 16px;
  border: 2px dashed #6b7280;
  background-color: #fff;
}
```

`style.css` 맨 아래에 이어서 칩니다. 파란 상자가 **자식(아이템)** 이에요.

```css
.box {
  padding: 16px;
  border-radius: 8px;
  background-color: #2563eb;
  color: #fff;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`index.html` 을 **Open with Live Server** 로 엽니다.
회색 화면에 `플렉스 놀이터` 제목, 그 아래 `Step 1. 아무것도 안 한 상자` 가 보이고, 점선 상자 안에 **파란 막대 3개(`1`, `2 두 번째`, `3`)가 위아래로 쌓여** 있어요. 막대는 모두 점선 상자 너비만큼 **가로로 꽉** 차 있습니다.
`<div>` 는 W09에서 배운 **block** 요소라서 한 줄을 통째로 차지하기 때문이에요.

---

## 2. 방향·간격·정렬

> ⏱ [첫날 2~4교시] 강사 설명 총 31분 · 훈련생 실습 총 82분 (합계 113분)

### ✍️ 따라 치기 — Step 2. display: flex로 한 줄 세우기

⏱ 훈련생 실습 9분

`index.html` 에서 Step 1 상자 묶음(`</div>`로 끝나는 부분) **바로 아래**에 칩니다. (앞으로 놀이터 HTML은 따로 말이 없으면 **`</body>` 바로 위**에 이어서 칩니다.)

```html
  <h2>Step 2. display: flex</h2>
  <div class="demo demo-flex">
    <div class="box">1</div>
    <div class="box">2 두 번째</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다. (앞으로 CSS는 따로 말이 없으면 `style.css` 맨 아래에 이어서 칩니다.)

```css
.demo-flex {
  display: flex;
}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

저장하기 전에 적어 보세요. 파란 상자 3개는 어떻게 놓일까요? 상자 너비는 Step 1과 같을까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Step 2의 점선 상자 안에서 세 상자가 **왼쪽부터 가로로 나란히** 붙어 있어요.
- 각 상자 너비가 **글자만큼**으로 줄었어요. (`2 두 번째` 상자가 제일 넓어요.)
- 상자 사이 간격은 **0** — 딱 붙어 있어요. (간격은 Step 4에서)
- 오른쪽에는 빈 공간이 남아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `class="demo demo-flex"` | 클래스 두 개. `.demo`(점선 모양)도 받고 `.demo-flex`(배치)도 받는다 |
| `display: flex;` | "내 **자식들**을 주축(가로) 방향으로 한 줄로 세워 줘" |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

`style.css` 의 `display: flex;` 를 `display: flx;` 로 바꾸고 저장해 보세요. 상자들이 다시 위아래로 쌓입니다.
CSS는 틀려도 **빨간 오류 메시지를 띄우지 않아요.** 대신 이렇게 찾아요.

1. 브라우저에서 파란 상자 `1` 위에 마우스 오른쪽 → **검사(Inspect)** → **Elements** 패널이 열려요.
2. 왼쪽 HTML에서 한 줄 위의 `<div class="demo demo-flex">` 를 클릭해요.
3. 오른쪽 **Styles** 탭에서 `.demo-flex` 규칙을 보면 `display: flx;` 줄에 **줄이 그어져** 있고 경고 표시가 붙어 있어요. "이 값은 모르는 값이라 무시했어요"라는 뜻이에요. (모양은 Chrome 버전에 따라 조금 다를 수 있어요.)

확인했으면 다시 `flex` 로 고쳐 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

예전에는 가로로 늘어놓으려고 `float` 나 `inline-block` 을 썼어요(W09). 그러면 사이에 생기는 틈, 높이 맞추기, 세로 가운데 맞추기가 모두 골칫거리였죠. Flexbox는 이 일들을 **부모의 속성 몇 줄**로 해결해요. 지금은 한 줄 배치에 Flexbox를 쓰는 것이 기본입니다.

---

### 개념 이해 — 주축과 교차축

⏱ 강사 설명 4분

`flex-direction` 은 **주축의 방향**을 정해요. 주축이 바뀌면 교차축도 같이 돌아갑니다.

| `flex-direction` | 주축 | 교차축 | Figma |
|---|---|---|---|
| `row` (로우, **기본값**) | 가로 → | 세로 ↓ | Horizontal |
| `column` (컬럼) | 세로 ↓ | 가로 → | Vertical |
| `row-reverse` / `column-reverse` | 반대 방향 | | (뒤집기 — 화면 순서와 HTML 순서가 달라져서 W11에서 주의점을 배워요) |

```
 row (기본)                      column
 ┌──────────────────┐            ┌──────────────────┐
 │ [1] [2] [3]  →   │            │ [1]              │
 └──────────────────┘            │ [2]              │
                                 │ [3]   ↓          │
                                 └──────────────────┘
```

### ✍️ 따라 치기 — Step 3. flex-direction으로 방향 바꾸기

⏱ 훈련생 실습 9분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 3. flex-direction: column</h2>
  <div class="demo demo-column">
    <div class="box">1</div>
    <div class="box">2 두 번째</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-column {
  display: flex;
  flex-direction: column;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

세 상자가 **위아래로** 쌓이고, 가로로 꽉 차 있어요. 어? Step 1과 똑같아 보이죠?
겉모양은 같지만 이제 이 상자들은 **플렉스 아이템**이라서, 다음 Step의 `gap`·정렬 속성이 먹혀요. 바로 아래 바꿔보기에서 차이를 확인해 봅시다.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `.demo-column` 규칙 안, `flex-direction: column;` **아래 줄**에 `align-items: flex-start;` 를 추가하고 저장해 보세요.
  → 세 상자가 **글자만큼 좁아지고 왼쪽에 붙어요.** 가로로 꽉 찼던 건 `align-items` 의 기본값 `stretch`(꽉 늘이기) 때문이었어요. Step 6에서 자세히 배웁니다. 확인했으면 이 줄은 지워 주세요.
- `flex-direction: column;` 의 `column` 을 `row-reverse` 로 바꿔 보세요. → 상자들이 **오른쪽 끝에 붙고**, 화면 왼쪽부터 읽으면 `3 · 2 · 1` 순서예요(1이 맨 오른쪽). 확인했으면 `column` 으로 돌려 두세요.

---

### ✍️ 따라 치기 — Step 4. gap으로 간격 주기

⏱ 훈련생 실습 9분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 4. gap</h2>
  <div class="demo demo-gap">
    <div class="box">1</div>
    <div class="box">2 두 번째</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-gap {
  display: flex;
  gap: 16px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Step 2처럼 가로로 나란히지만, 상자 **사이**마다 16px 틈이 생겼어요.
점선과 첫 상자 사이의 여백은 Step 2와 똑같아요. 그 여백은 `.demo` 의 `padding: 16px` 이고, `gap` 은 **아이템 사이에만** 생기기 때문이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 3분

| 코드 | 뜻 |
|---|---|
| `gap: 16px;` | 아이템과 아이템 **사이** 간격 16px. Figma Auto Layout의 **Gap** 칸에 16을 쓴 것과 같아요 |

### 💡 왜 margin 대신 gap?

⏱ 강사 설명 2분

상자마다 `margin-right: 16px` 을 주면 **마지막 상자 뒤에도** 16px이 남아서 따로 지워야 해요. `gap` 은 처음부터 "사이"에만 생기니 그런 뒤처리가 없어요. Figma의 Gap과 생각이 같아서 시안 값을 그대로 옮기기도 쉽고요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `gap: 16px;` 의 `16px` 을 `24px` 로 바꿔 보세요. → 틈이 1.5배로 넓어져요. 확인했으면 `16px` 으로 돌려 두세요.
- Step 3의 `.demo-column` 규칙 안에 `gap: 8px;` 을 한 줄 추가해 보세요. → 세로로 쌓인 상자 **사이**에 8px 틈이 생겨요. 방향이 바뀌어도 gap은 "사이"예요. (이 줄은 남겨 둬도 됩니다.)

---

### 개념 이해 — justify-content: 주축 방향 정렬

⏱ 강사 설명 6분

`justify-content` 는 **주축 방향으로 남는 공간을 어떻게 나눌지** 정해요. 주축이 가로(row)일 때 그림입니다.

| 값 | 모양 (가로 주축) | 뜻 |
|---|---|---|
| `flex-start` (기본처럼 보임) | `[1][2][3]          ` | 앞(왼쪽)에 모으기 |
| `center` | `     [1][2][3]     ` | 가운데에 모으기 |
| `flex-end` | `          [1][2][3]` | 끝(오른쪽)에 모으기 |
| `space-between` (스페이스 비트윈) | `[1]      [2]      [3]` | 처음과 끝은 벽에 붙이고, 사이를 같게 |
| `space-around` (스페이스 어라운드) | `  [1]    [2]    [3]  ` | 양 끝 공간이 사이 공간의 **절반** |
| `space-evenly` (스페이스 이븐리) | `   [1]   [2]   [3]   ` | 양 끝과 사이가 **모두 같게** |

### ✍️ 따라 치기 — Step 5. justify-content로 주축 정렬하기

⏱ 훈련생 실습 9분

`index.html` 의 `</body>` 바로 위에 칩니다.

```html
  <h2>Step 5. justify-content</h2>
  <div class="demo demo-justify">
    <div class="box">1</div>
    <div class="box">2 두 번째</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-justify {
  display: flex;
  justify-content: space-between;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`1` 은 점선 안쪽 **왼쪽 끝**, `3` 은 **오른쪽 끝**에 붙고, `2 두 번째` 는 그 사이에 왼쪽·오른쪽 틈이 **같게** 놓여요. 브라우저 창 너비를 바꿔 보면 틈만 늘었다 줄었다 해요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`space-between` 을 `center` 로 바꾸면 어떻게 될까요? 먼저 적고 바꿔서 확인해 보세요.

<details>
<summary>정답 보기</summary>

세 상자가 **딱 붙은 채로** 점선 상자의 **가운데**에 모여요. `center` 는 사이를 벌리지 않고 묶음째 가운데로 옮기는 거예요. 사이를 띄우고 싶으면 `gap` 을 함께 쓰면 돼요.
</details>

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`justify-content: space-between;` 의 값을 `flex-end` → `space-around` → `space-evenly` 순서로 바꿔 보며 위 표의 그림과 비교해 보세요. 마지막엔 `space-between` 으로 돌려 두세요.

---

### 개념 이해 — align-items: 교차축 방향 정렬

⏱ 강사 설명 5분

`align-items` 는 **교차축 방향**(가로 주축이면 세로)으로 아이템을 어디에 맞출지 정해요.

| 값 | 모양 (교차축 = 세로) | 뜻 |
|---|---|---|
| `stretch` (**기본 동작**) | 모두 위아래로 꽉 | 높이를 정하지 않은 아이템을 컨테이너 높이만큼 늘이기 |
| `flex-start` | 모두 위에 붙음 | 교차축의 시작에 맞추기 |
| `center` | 모두 세로 가운데 | 가운데에 맞추기 |
| `flex-end` | 모두 아래에 붙음 | 교차축의 끝에 맞추기 |
| `baseline` (베이스라인) | 글자 밑선이 한 줄로 | 첫 줄 글자의 밑선 맞추기 (이름만 알아 두기) |

> 💡 `stretch` 는 **높이를 따로 정하지 않은** 아이템만 늘여요. `height: 50px` 처럼 높이를 정한 아이템은 늘어나지 않고 위(시작)에 붙어요.

### ✍️ 따라 치기 — Step 6. align-items로 교차축 정렬하기

⏱ 훈련생 실습 10분

`index.html` 의 `</body>` 바로 위에 칩니다. 두 번째 상자만 `<br>` 로 두 줄을 만들어 **키를 다르게** 했어요.

```html
  <h2>Step 6. align-items</h2>
  <div class="demo demo-align">
    <div class="box">1</div>
    <div class="box">2<br>두 줄</div>
    <div class="box">3</div>
  </div>
```

`style.css` 맨 아래에 이어서 칩니다.

```css
.demo-align {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 140px;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

점선 상자가 140px로 높아졌고, 세 상자가 그 안에서 **세로 가운데**에 놓여요. `1` 과 `3` 은 키가 작고, `2 / 두 줄` 상자만 키가 커요. 세 상자의 **가운데 높이가 한 줄로** 맞아요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `align-items: center;` | 교차축(세로) 방향 가운데 정렬 |
| `height: 140px;` | 컨테이너를 일부러 높게. **움직일 공간이 있어야** 정렬 차이가 보여요 |
| `<br>` | 줄바꿈 태그(W02). 상자 안 글자를 두 줄로 |

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`align-items: center;` 줄을 **지우면** 세 상자는 어떻게 될까요? 적어 본 다음, 줄을 지우고 저장해 확인하세요.

<details>
<summary>정답 보기</summary>

세 상자 모두 **위아래로 꽉 늘어나** 점선 상자 안쪽을 가득 채워요(높이 약 104px = 140px − 위아래 padding 32px − 점선 테두리 4px). 글자는 각 상자 위쪽에 있고요. 아무것도 안 쓰면 기본 동작 `stretch`(꽉 늘이기)가 적용되기 때문이에요. 확인했으면 `align-items: center;` 를 다시 쳐 두세요.
</details>

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `center` 를 `flex-start` 로 → 세 상자가 **위에** 붙어요. `flex-end` 로 → **아래에** 붙어요. 확인했으면 `center` 로 돌려 두세요.
- `.demo-align` 규칙 안 `display: flex;` 아래에 `justify-content: center;` 를 추가해 보세요. → 세 상자가 점선 상자의 **정가운데**(가로도 세로도)에 모여요. **가로 가운데 + 세로 가운데**, 이 두 줄 조합은 아주 자주 써요.

---

### DevTools로 flex 들여다보기

⏱ 강사 설명 1분 · 훈련생 실습 3분

CSS가 생각대로 안 될 때는 DevTools로 확인하는 습관을 들여요.

1. 아무 파란 상자 위에서 마우스 오른쪽 → **검사(Inspect)** 를 눌러 **Elements** 패널을 엽니다.
2. 왼쪽 HTML 목록을 보면 `display: flex` 를 쓴 `<div class="demo demo-...">` 옆에 작은 **`flex` 배지**가 붙어 있어요. Step 1의 `<div class="demo">` 에는 없죠.
3. `flex` 배지를 클릭하면 화면에 **오버레이**(안내선)가 켜져서 컨테이너 테두리와 `gap` 자리가 색으로 표시돼요. 다시 누르면 꺼져요.
4. 그 줄을 선택한 채 오른쪽 **Styles** 탭에서 `display: flex;` 줄 옆의 작은 아이콘(**flexbox editor**)을 누르면, `justify-content`·`align-items` 값을 그림 버튼으로 바꿔 볼 수 있어요.

> 여기서 바꾼 값은 **새로고침하면 사라져요.** 마음에 드는 값을 찾으면 `style.css` 에 직접 옮겨 적으세요.

---

## 3. Figma Auto Layout ↔ CSS 대응표

> ⏱ [첫날 4교시] 강사 설명 총 11분 · 훈련생 실습 총 2분 (합계 13분)

⏱ 바로 아래 본문 — 강사 설명 11분

> 🎨 Figma를 써 본 적이 있다면 Auto Layout과 똑같아요. 아직이라도 괜찮아요 — 43~44일차 F01에서 이 표를 거꾸로(Figma → CSS) 다시 봐요.

디자이너가 Auto Layout으로 만든 시안은 거의 그대로 Flexbox로 옮길 수 있어요. 오늘 배운 속성은 **모두 부모 프레임(= 플렉스 컨테이너)** 의 설정과 짝이에요.

| Figma Auto Layout (오른쪽 패널) | CSS (부모에 씀) | 예 |
|---|---|---|
| **Add auto layout** (`Shift + A`) | `display: flex;` | |
| Direction **Horizontal** (→) | `flex-direction: row;` (기본값이라 생략 가능) | 헤더, 버튼 줄 |
| Direction **Vertical** (↓) | `flex-direction: column;` | 카드 안 글자 묶음 |
| **Gap** 숫자 (예: 16) | `gap: 16px;` | |
| **Gap → Auto → Between** | `justify-content: space-between;` | 로고 ↔ 검색창 |
| Gap → Auto → Around / Evenly | `justify-content: space-around;` / `space-evenly;` | |
| **Padding** 하나 (예: 24) | `padding: 24px;` | |
| Padding 세로·가로 (예: 16, 24) | `padding: 16px 24px;` | |
| Padding 네 칸 따로 | `padding: 위 오른 아래 왼;` | |
| 정렬 상자(alignment box, 9칸) | `justify-content` + `align-items` (아래 표) | |

정렬 상자 9칸은 **방향에 따라 짝이 바뀌어요.** 주축은 `justify-content`, 교차축은 `align-items` 라는 규칙만 기억하면 됩니다.

| Figma 정렬 상자에서 고른 위치 | Horizontal 일 때 | Vertical 일 때 |
|---|---|---|
| 가로 위치 (왼쪽 · 가운데 · 오른쪽) | `justify-content: flex-start / center / flex-end` | `align-items: flex-start / center / flex-end` |
| 세로 위치 (위 · 가운데 · 아래) | `align-items: flex-start / center / flex-end` | `justify-content: flex-start / center / flex-end` |

예: Horizontal 프레임에서 정렬 상자의 **가운데 왼쪽** 칸 → `justify-content: flex-start; align-items: center;`

> 💡 Gap의 Auto 옵션 이름(Between·Evenly·Around)과 Padding 입력 방법, Dev Mode에서 보이는 코드 모양은 Figma 화면 버전에 따라 다를 수 있어요. 표는 "어떤 설정이 어떤 CSS와 짝인지"를 보는 용도로 쓰고, 세부 화면은 F01에서 직접 확인해요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

Figma에서 이렇게 설정한 프레임이 있어요. CSS 다섯 줄로 옮겨 적어 보세요.
> Direction **Vertical**, Gap **8**, Padding **24**, 정렬 상자 **위쪽 가운데** 칸

<details>
<summary>정답 보기</summary>

```css
display: flex;
flex-direction: column;
gap: 8px;
padding: 24px;
align-items: center;
```
Vertical이라 주축이 세로예요. "위쪽"은 세로(주축) 시작이라 `justify-content` 기본 그대로(생략), "가운데"는 가로(교차축)라서 `align-items: center` 예요.
</details>

---

## 4. MY SHOP에 적용하기

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 12분 · 훈련생 실습 총 107분 (합계 119분)

지금까지 배운 것으로 MY SHOP 화면의 헤더·필터 버튼·상품 카드를 정리해 봅시다. 클래스 이름은 W05에서 마크업한 MY SHOP 구조와 같아요. (나중에 JavaScript·React 단원에서도 이 이름을 그대로 써요.)

### ✍️ 따라 치기 — Step 7. MY SHOP 헤더 — 양 끝 정렬

⏱ 훈련생 실습 32분

`shop.html` 을 열고 기본 뼈대를 칩니다. Step 1과 거의 같지만 **`<title>` 과 CSS 파일 이름(`shop.css`)이 달라요.**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W10 MY SHOP</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="shop.css">
</head>
```

이어서 `</head>` **바로 아래**에 칩니다.

```html
<body>
</body>
</html>
```

`<body>` 와 `</body>` **사이**에 헤더를 칩니다.

```html
  <header class="header">
    <h1>MY SHOP</h1>
    <input class="search" type="text" placeholder="상품 이름 검색" aria-label="상품 이름 검색">
  </header>
```

`shop.css` 를 열고 기본 스타일을 칩니다.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
body {
  margin: 0;
  font-family: 'Noto Sans KR', sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}
```

`shop.css` 맨 아래에 이어서 칩니다. 버튼과 입력창은 기본으로 부모의 글꼴을 **물려받지 않아서**, 직접 물려받게 해 줘요.

```css
button,
input {
  font-family: inherit;
}
```

`shop.css` 맨 아래에 이어서 헤더를 칩니다.

```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
  background-color: #fff;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.header h1 {
  margin: 0;
  font-size: 1.5rem;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.search {
  width: 240px;
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`shop.html` 을 **Open with Live Server** 로 엽니다. 화면 맨 위에 흰 띠가 생기고, **왼쪽 끝에 `MY SHOP`**, **오른쪽 끝에 검색창**이 놓여요. 둘의 세로 가운데가 맞아 있고, 띠 아래쪽에 연한 회색 선이 있어요. 창 너비를 바꿔도 둘은 계속 양 끝에 붙어 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `justify-content: space-between;` | 아이템이 둘뿐이니 "첫째는 왼쪽 끝, 마지막은 오른쪽 끝". Figma의 Gap **Auto → Between** |
| `align-items: center;` | 글자 크기가 다른 로고와 검색창의 세로 가운데 맞추기 |
| `padding: 16px 24px;` | 위아래 16, 좌우 24 (값 두 개 = 위아래, 좌우) |
| `aria-label="상품 이름 검색"` | 화면에 `<label>` 이 없는 입력창에 화면 낭독기용 이름을 붙이는 속성(W05 접근성) |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

`.header` 의 `justify-content: space-between;` 줄 앞에 `/*`, 뒤에 `*/` 를 붙여 **주석 처리**하고 저장해 보세요. → 검색창이 `MY SHOP` 바로 옆으로 붙어요(기본은 앞쪽에 모으기). 확인했으면 `/*` 와 `*/` 를 지워 되돌리세요.

---

### ✍️ 따라 치기 — Step 8. MY SHOP 필터 버튼 줄

⏱ 훈련생 실습 19분

`shop.html` 의 `</header>` **바로 아래**에 칩니다. `<main>` 안에 앞으로 필터와 상품 목록이 들어가요.

```html
  <main>
    <nav class="filters">
      <button class="filter-btn is-active" type="button">전체</button>
      <button class="filter-btn" type="button">상의</button>
      <button class="filter-btn" type="button">하의</button>
      <button class="filter-btn" type="button">신발</button>
      <button class="filter-btn" type="button">가방</button>
    </nav>
  </main>
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.filters {
  display: flex;
  gap: 8px;
  padding: 16px 24px 0;
}
```

`shop.css` 맨 아래에 이어서 버튼 모양을 칩니다. (`.filter-btn.is-active` 는 "두 클래스를 **모두** 가진 요소" — W06 선택자예요.)

```css
.filter-btn {
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background-color: #fff;
  font-size: 0.875rem;
  cursor: pointer;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.filter-btn.is-active {
  border-color: #2563eb;
  background-color: #2563eb;
  color: #fff;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

헤더 아래에 알약 모양 버튼 5개(`전체` `상의` `하의` `신발` `가방`)가 가로로 놓이고, 버튼 사이가 **똑같이 8px** 씩 떨어져 있어요. `전체` 버튼만 파란 바탕에 흰 글자예요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

버튼은 원래도 옆으로 나란히 서는 요소(inline-block)예요. 하지만 그렇게 두면 HTML에서 줄을 바꾼 자리마다 **글자 한 칸만 한 틈**이 생겨서 간격이 정확하지 않아요. 플렉스 컨테이너 안에서는 그 틈이 사라지고, 간격을 `gap: 8px` 하나로 **시안과 똑같이** 맞출 수 있어요.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`.filters` 의 `display: flex;` 줄만 지우면(`gap` 은 그대로) 버튼 사이 간격은 어떻게 될까요?

<details>
<summary>정답 보기</summary>

버튼은 여전히 가로로 놓이지만, 사이가 8px이 아니라 **좁은 틈(띄어쓰기 한 칸 정도)** 이 돼요. `gap` 은 **플렉스(또는 그리드) 컨테이너에서만** 동작해서, `display: flex` 가 없으면 무시돼요. 확인했으면 `display: flex;` 를 다시 쳐 두세요.
</details>

---

### ✍️ 따라 치기 — Step 9. MY SHOP 상품 카드 — 세로 쌓기와 가격 줄

⏱ 훈련생 실습 42분

`shop.html` 의 `</nav>` **바로 아래**(아직 `</main>` 위)에 상품 목록과 카드 하나를 칩니다.

```html
    <ul class="product-list">
      <li class="product-card">
        <img class="product-image" src="images/shirt.jpg" alt="린넨 셔츠">
        <div class="product-info">
          <span class="product-category">상의</span>
          <h2 class="product-name">린넨 셔츠</h2>
        </div>
      </li>
    </ul>
```

방금 친 `<h2 class="product-name">린넨 셔츠</h2>` **바로 아래**(아직 `</div>` 위)에 가격 줄을 칩니다.

```html
          <div class="product-meta">
            <p class="product-price">39,000원</p>
            <button class="like-btn" type="button" aria-label="좋아요">♡</button>
          </div>
```

> 💡 가격과 하트를 한 줄(`.product-meta`)로 묶는 `<div>` 는 flex 연습을 위해 오늘만 넣는 거예요. JS·React 단원의 공통 MY SHOP 카드에는 이 `<div>` 가 없어요. W12에서 하트를 `absolute` 로 카드 구석에 얹으면서 이 줄을 빼요.

첫 번째 `</li>` **바로 아래**에 같은 모양의 카드를 두 개 더 칩니다. 바뀌는 값은 아래 표와 같아요.

| 이미지 `src` | `alt` · 상품 이름 | 카테고리 | 가격 |
|---|---|---|---|
| `images/knit.jpg` | 오버핏 니트 | 상의 | 49,000원 |
| `images/denim.jpg` | 와이드 데님 | 하의 | 59,000원 |

이제 `shop.css` 맨 아래에 이어서 목록과 카드 겉모양을 칩니다.

```css
.product-list {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 16px 24px 24px;
  list-style: none;
}
```

`shop.css` 맨 아래에 이어서 칩니다. (W09에서 배운 `overflow`, `border-radius`, `box-shadow`, `object-fit` 이에요.)

```css
.product-card {
  width: 220px;
  overflow: hidden;
  border-radius: 16px;
  background-color: #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 8%);
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-image {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
}
```

`shop.css` 맨 아래에 이어서 카드 안쪽 글자 묶음을 칩니다. 여기가 오늘의 핵심 — **세로 방향 플렉스**예요.

```css
.product-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-category {
  font-size: 0.75rem;
  color: #6b7280;
}
```

`shop.css` 맨 아래에 이어서 칩니다. 가격과 하트를 **양 끝**에 놓는 가로 플렉스예요.

```css
.product-name {
  margin: 0;
  font-size: 1rem;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.product-price {
  margin: 0;
  font-weight: 700;
}
```

`shop.css` 맨 아래에 이어서 칩니다.

```css
.like-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background-color: #fff;
  font-size: 1.125rem;
  color: #ef4444;
  cursor: pointer;
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

필터 버튼 아래에 흰 카드 3개(`린넨 셔츠`, `오버핏 니트`, `와이드 데님`)가 **가로로 16px 간격**을 두고 놓여요. 각 카드는
- 위에 높이 160px의 상품 그림,
- 그 아래 회색 작은 글씨 `상의`, 굵은 `린넨 셔츠` 가 **4px 간격으로 위아래**로,
- 맨 아래 줄 **왼쪽에 굵은 가격 `39,000원`, 오른쪽 끝에 동그란 하트 `♡`** 가 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `.product-list { display: flex; }` | 카드(`<li>`)들이 아이템 → 가로로 나란히 |
| `list-style: none;` | `<ul>` 앞의 점(•) 없애기 |
| `.product-info { flex-direction: column; gap: 4px; }` | Figma로 치면 **Vertical, Gap 4** 프레임 |
| `.product-meta { justify-content: space-between; }` | Figma로 치면 **Horizontal, Gap Auto(Between)** 프레임 |

플렉스 안에 플렉스가 또 들어 있죠? Figma에서 Auto Layout 프레임 안에 Auto Layout 프레임을 넣는 것과 같아요.

```
.product-list (Horizontal, Gap 16)
 └ .product-card
    ├ .product-image
    └ .product-info (Vertical, Gap 4)
       ├ .product-category
       ├ .product-name
       └ .product-meta (Horizontal, Gap Auto=Between, 세로 가운데)
          ├ .product-price
          └ .like-btn
```

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `.product-info` 의 `gap: 4px;` 를 `gap: 16px;` 로 바꿔 보세요. → 카테고리·이름·가격 줄 사이가 넓어져요. 확인했으면 `4px` 로 돌려 두세요.
- 브라우저 창을 **아주 좁게** 줄여 보세요. 카드에 `width: 220px` 을 줬는데도 **카드가 220px보다 좁아지는** 걸 볼 수 있어요. 왜 그럴까요? → 다음 시간(W11) `flex-shrink` 에서 답을 배워요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 86분

### 기본 과제 — MY SHOP 장바구니 화면

⏱ 훈련생 실습 54분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `index.html` 을 Live Server로 엽니다. HTML과 기본 스타일은 이미 되어 있어요. `style.css` 의 **TODO** 를 순서대로 채우세요.
`/* TODO */` 는 주석(메모)이에요. 지우지 마세요.
- TODO 1~3: 이미 있는 규칙 안의 `/* TODO 1 여기에 */` 같은 표시 **바로 아래 줄**에 속성을 추가해요. (`}` 바깥에 치면 안 돼요!)
- TODO 4~6: TODO 주석 **아래 빈 줄**에 규칙을 처음부터(`.cart-item-main {` … `}`) 새로 만들어요.

할 일 요약:
1. `.cart-header` — 제목과 "계속 쇼핑하기" 링크를 양 끝에, 세로 가운데로
2. `.cart-list` — 장바구니 상품 줄들을 세로로 쌓고 사이 16px
3. `.cart-item` — 한 줄 안에서 [그림+정보] 묶음과 가격을 양 끝에, 세로 가운데로
4. `.cart-item-main` — 그림과 정보를 가로로 놓고 사이 16px, 세로 가운데로
5. `.cart-item-info` — 카테고리·이름·수량을 세로로 쌓고 사이 4px
6. `.cart-actions` — 버튼 두 개를 오른쪽 끝에 모으고 사이 8px

### 도전 과제 — Figma 시안을 CSS로 옮기기

⏱ 훈련생 실습 17분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 을 Live Server로 열고, `challenge.css` 에 직접 설계해 보세요. (HTML은 완성되어 있고, CSS는 힌트만 있어요!)
- `challenge.css` 맨 위 주석에 **Figma Auto Layout 설정표**가 있어요. 오늘 3절 대응표를 보며 한 줄씩 CSS로 옮겨 보세요.
- 대상은 "무료 배송 알림 배너"와 "카드 하단 버튼 줄"이에요.
- 정렬 상자 칸이 **Horizontal인지 Vertical인지**에 따라 `justify-content` / `align-items` 짝이 바뀌는 것에 주의하세요.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — Figma Auto Layout 설명 → flex 코드 비교

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **1단계 · 대화형 AI를 리뷰어·튜터로** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 번역가 | 디자인 속성을 **사양으로 써서** 코드 받기 |

1. **맥락 주기**: Auto Layout 설정을 말로 적어요(방향, 간격, 정렬, 패딩).
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
Figma Auto Layout: 가로, 간격 16, 가운데 정렬, 패딩 24 인 카드 줄을 CSS flex로 바꿔 줘.
클래스 이름은 [.card-row], 값은 CSS 변수 없이 px로.
```

3. **검증**: 내가 따라 치기로 쓴 코드와 **한 줄씩 비교**해서 다른 줄의 이유를 적어요. 화면 결과가 같은지 브라우저로 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

CSS는 틀려도 빨간 오류 메시지가 나오지 않아요. **"화면이 생각과 다르다"** 가 증상이에요. DevTools **Elements → Styles** 에서 줄이 그어졌는지, 규칙이 적용됐는지부터 확인하세요.

| 증상 | 원인 | 해결 |
|---|---|---|
| 상자들이 여전히 위아래로 쌓임 | `display: flex` 를 **자식**(`.box`)에 씀 | 줄 세우고 싶은 요소들의 **부모**에 쓰기 |
| Styles에서 `display: flx;` 에 줄이 그어지고 경고 표시 | 값 오타 (`flx`, `flex;;`, `felx`) | 철자 확인. 속성 이름 오타(`dispaly`)도 같은 모양 |
| `gap` 을 썼는데 간격이 안 생김 | 같은 규칙에 `display: flex` 가 없음 | `gap` 은 플렉스·그리드 컨테이너에서만 동작 |
| `align-items: center` 인데 세로 가운데로 안 가는 것 같음 | 컨테이너 높이가 내용만큼이라 **움직일 공간이 없음** | 컨테이너에 높이를 주거나, 더 키 큰 형제가 있는지 확인 |
| `justify-content` 를 바꿔도 변화가 없음 | ① 남는 공간이 없음(아이템이 꽉 참) ② `column` 인데 컨테이너 높이가 내용만큼 | 방향과 남는 공간 확인, DevTools `flex` 배지로 오버레이 켜 보기 |
| 아이템이 위아래(또는 좌우)로 쭉 늘어남 | `align-items` 기본 동작 `stretch` | 원하는 값(`center`, `flex-start`)을 직접 쓰기 |
| 버튼·입력창 글꼴만 다르게 보임 | 폼 요소는 기본으로 부모 글꼴을 물려받지 않음 | `button, input { font-family: inherit; }` |
| 그림이 안 보이고 깨진 아이콘만 | `images` 폴더나 파일 이름 오타, 그림을 복사 안 함 | `준비하기` 5번 다시 확인, `src="images/shirt.jpg"` 철자 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `display: flex` 는 **부모**에 쓴다는 것을 설명할 수 있다
- [ ] `flex-direction` 에 따라 주축과 교차축이 바뀌는 것을 그림으로 그릴 수 있다
- [ ] `gap` 과 `margin` 의 차이를 한 문장으로 말할 수 있다
- [ ] `justify-content` 는 주축, `align-items` 는 교차축이라는 것을 구분해 쓴다
- [ ] Figma Auto Layout 설정(방향·Gap·Padding·정렬)을 CSS로 옮길 수 있다
- [ ] DevTools에서 `flex` 배지를 눌러 오버레이를 켜 볼 수 있다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 카드에 `width: 220px` 을 줬는데 창을 줄이니 카드가 줄어들었죠? 그리고 상품이 8개라면 한 줄에 다 못 들어갈 거예요.
다음 시간(W11)에는 **아이템 쪽 속성** — 남는 공간을 채우는 `flex-grow`, 줄어드는 정도를 정하는 `flex-shrink`, 넘치면 다음 줄로 넘기는 `flex-wrap` 을 배우고, Figma의 **Hug · Fill · Fixed** 를 CSS로 옮기며 MY SHOP 상품 8개 목록을 완성합니다.
